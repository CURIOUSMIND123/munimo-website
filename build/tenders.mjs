/* The tender centre: tenders.html, one page per kind of work and "how to read and apply". The rows live in tenders-data.mjs; every rule
   named here has its source linked beside it. Money lines are counted from the paper itself, never guessed. */
import { SITE, DATE, esc, cta, heroPic } from './site.mjs';
import { faqLd, faq, list, facts, btn } from './pages.mjs';
import { day, slug, pageOf } from './pieces.mjs';
import { TENDERS, ALL, KINDS, READ, PORTALS, money, emdOf } from './tenders-data.mjs';

const ORG = { '@id': SITE.domain + '/#org' }, inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const GUIDE = 'how-to-apply-railway-tender.html', READ_ON = day(READ);
const S = {
  nit: ['East Central Railway, Samastipur, tender ENHANCED-OBHS-SPJ-26-28 (closed 30 Oct 2026)', 'https://www.ireps.gov.in/ireps/works/pdfdocs/102026/92380727/viewNitPdf_5567554.pdf'],
  r16: ['Railway Board, revised guidelines for on-board housekeeping, February 2016, No. 2006/M(C)/165/19', 'https://rskr.irimee.in/forum/wp-content/uploads/2023/08/Revised-guidelines-for-On-Board-Housekeeping-Services-OBHS-17.02.16.pdf'],
};
const src = (k, words) => `<a class="link" href="${S[k][1]}" target="_blank" rel="noopener">${words || S[k][0]}</a>`;
const portal = (t) => /^GEM/.test(t.no) ? ['GeM', PORTALS[0][2]] : /^RLDA/.test(t.no) ? null : ['IREPS', PORTALS[1][2]];
const by = (k) => TENDERS.filter((t) => t.k === k).sort((a, b) => a.close < b.close ? -1 : a.close > b.close ? 1 : b.v - a.v);
const val = TENDERS.filter((t) => t.v), sum = val.reduce((a, t) => a + t.v, 0), lim = TENDERS.filter((t) => t.l), gem = TENDERS.filter((t) => /^GEM/.test(t.no));
const years = (m) => m % 12 ? `about ${m} months` : m === 12 ? 'one year' : `${m / 12} years`;

/* One tender in full: found by its number, its place or its railway. */
const card = (t) => { const p = portal(t); return `<article class="tn" id="${slug(t.no)}" data-close="${t.close}">
  <header><h3><a href="/${pageOf(t)}">${t.place}, ${t.state}</a></h3><em>Closes ${day(t.close)}</em></header>
  <p>${t.say}</p>
  <dl><div><dt>Value</dt><dd class="num">${money(t.v)}</dd></div><div><dt>Deposit (EMD)</dt><dd class="num">${money(t.e)}</dd></div>${t.m && t.v ? `<div><dt>For ${years(t.m)}, so a month</dt><dd class="num">${money(t.v / t.m)}</dd></div>` : ''}<div><dt>Last date</dt><dd class="num">${day(t.close)}</dd></div>${t.k === 'obhs' ? `<div><dt>One similar work of 35%</dt><dd class="num">${money(t.v * 0.35)}</dd></div><div><dt>Receipts of 150%</dt><dd class="num">${money(t.v * 1.5)}</dd></div>` : ''}</dl>
  <p class="no">${t.by}. Tender <b>${esc(t.no)}</b>, out since ${day(t.open)}.${t.l ? ' <b class="lim">Only firms on the railway’s approved list.</b>' : ''}</p>
  <p class="go"><a class="link" href="${t.url}" target="_blank" rel="noopener">Read the notice</a>${p ? `<a class="link" href="${p[1]}" target="_blank" rel="noopener">Find the official paper on ${p[0]}</a>` : ''}</p>
</article>`; };
const row = (t) => `<li data-close="${t.close}" data-k="${t.k}" data-s="${t.state}"><a href="/${pageOf(t)}"><b>${KINDS[t.k][1]}</b><span>${t.place}, ${t.state}</span><span>${t.by}<small>${esc(t.no)}</small></span><strong class="num">${money(t.v)}<small>Deposit ${money(t.e)}</small></strong><em>Closes ${day(t.close)}</em></a></li>`;
const itemList = (path, name, l) => ({ '@type': 'ItemList', '@id': `${SITE.domain}/${path}#list`, name, numberOfItems: l.length, itemListElement: l.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: `${t.by}, ${t.place}: ${KINDS[t.k][1]}, tender ${t.no}, closes ${day(t.close)}`, url: `${SITE.domain}/${pageOf(t)}` })) });
const article = (path, q, desc) => ({ '@type': 'Article', '@id': `${SITE.domain}/${path}#article`, headline: q, description: desc, author: ORG, publisher: ORG, mainEntityOfPage: `${SITE.domain}/${path}`, datePublished: READ, dateModified: DATE, inLanguage: 'en-IN', image: SITE.domain + '/assets/og-cover.png' });
const hero = (im, h, answer, acts, film, top = '') => `<section class="hero dark pic"${film ? ' data-loop' : ''}>${heroPic(im)}${film ? `<video class="hero-bg op-bg" data-src="/assets/bg/${film}.mp4" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>` : ''}<div class="wrap">${top}<h1>${h}</h1><p class="answer">${answer}</p><div class="acts">${acts}${film ? '<button class="btn btn-s" type="button" data-loop-toggle>Pause</button>' : ''}</div></div></section>`;
const wa = (s) => `https://wa.me/${SITE.wa}?text=${encodeURIComponent(s)}`;
const note = `<p class="cap">Read by us on ${READ_ON} from the public notices at <a class="link" href="https://www.tenderdetail.com/" target="_blank" rel="noopener">TenderDetail</a>, one by one. Dates and values change: the railway’s own paper on IREPS or GeM is the one that counts. Munimo is not the railway and does not sell tenders.</p>`;

/* What every one of these papers comes down to, and what Munimo gives for it. */
const munimo = `<section class="sec dark c-ai"><div class="wrap split"><div><h2>The bill is paid on people who came.</h2><p class="lead" style="margin-top:20px">Every tender on this page lives on one question: how many were there? Munimo Workforce answers it with a face, a place and a time, and makes the register for your bill and the wages for your people from the same record.</p><div class="acts" style="margin-top:28px">${btn('/workforce.html', 'See Workforce')}${btn(wa('Hello, I have a railway tender. Number: '), 'Send us a tender number', 's')}</div></div>
  <ul class="ticks">${['Face check with a blink on the phone, GPS at the start and at the end', 'One supervisor’s phone for the whole crew', 'Works with no signal, on the train and at the depot', 'Register by train, station or post, in Excel and PDF, for the monthly bill', 'EPF, ESI, salary slips and the bank file from the same days', 'Your office sees at 8 am who is missing, not at the end of the month'].map((x) => `<li>${x}</li>`).join('')}</ul></div></section>`;

const table = (cap, rows) => `<table class="tbl"><caption>${cap}</caption><tbody>${rows.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>`;
const PENALTY = table(`Railway Board rules of 2016 for on-board cleaning. Your own paper wins where it says something else.`, [
  ['One of your people absent', 'Three coaches unpaid'], ['More than one absent', 'The whole train’s score is zero: no payment, and a 50% penalty'], ['Somebody without uniform', '₹100 a person a trip'], ['A passenger’s complaint', 'At least ₹1,000'],
  ['Passenger score 85% and more', 'Full payment'], ['75 to 85%', '20% cut'], ['60 to 75%', '30% cut'], ['40 to 60%', '50% cut'], ['Below 40%', 'Nothing'],
]);
const OBHS_PAY = table('What one real paper pays for: on-board cleaning with linen, two years, value ₹14,59,45,204', [
  ['On-board cleaning', '6,85,845 workstation-hours at ₹95.44'], ['Linen', '5,88,077 workstation-hours at ₹89.90'], ['A control room at the depot, complaints, and a phone app for monitoring', '₹15,17,473 as its own line'], ['Six workers and one in-charge round the clock', '₹4,681 a day for 730 days'],
]);

const KIND = {
  obhs: {
    title: 'OBHS tenders open now: value, deposit, last date, who can apply', h1: 'OBHS tenders, open now.',
    desc: 'Open on-board housekeeping (OBHS) tenders of Indian Railways with value, EMD and last date, how the work is paid, what one absent janitor costs, and who can apply.',
    say: (l) => `OBHS is on-board housekeeping: your people travel with the train and keep toilets, berths and floors clean on the way. On ${READ_ON} we read ${l.length} of these tenders, from ${money(Math.min(...l.map((t) => t.v)))} to ${money(Math.max(...l.map((t) => t.v)))}. ${l.filter((t) => t.l).length} of them take offers only from firms on the railway’s approved list.`,
    sec: [
      ['How the money comes', `<p>By the hour, not by the head. In ${src('nit', 'a real OBHS paper from Samastipur')} the unit is one workstation for one hour.</p>${OBHS_PAY}<p><b>Three things to see in it.</b> The four lines with 18% GST come to about ₹14.5 crore, so the printed value has the GST inside: your own turnover is nearer ₹12.4 crore. ₹95.44 an hour is ₹763 for eight hours, and wage, bonus, leave, uniform, relievers and your profit all come from it (EPF and ESIC had a line of their own). And monitoring is no longer a promise in your letter: it is a line with its own money.</p>`],
      ['What loses the money', `${PENALTY}<p>Source: ${src('r16')}. A train of 18 coaches needs six janitors and one executive housekeeper under the same rules, so one absent janitor is a sixth of what that trip pays. <a class="link" href="/${GUIDE}#absent">Count it for your own train</a>.</p>`],
      ['Who can apply', `<p>By the 2016 rules you show <b>one similar work of at least 35%</b> of the tender’s value, done in this financial year or the three before it, and <b>receipts of at least 150%</b> of the value in the same years. We have worked both out on each card above.</p><p><b>What counts as similar work</b> is wider than most firms think: mechanised coach cleaning, clean train station, on-board cleaning, and other cleaning the railway’s mechanical chief approves. A <a class="link" href="/${KINDS.coach[0]}">coach cleaning</a> certificate can open the door to OBHS.</p>`],
      ['What the new papers add', `<p>Titles now say “enhanced”, “reformed” or “centralized monitoring”. Cleaning, linen and AC coach attendants move into one contract, so one attendance record has to cover all three. A Hindi trade report says <a class="link" href="https://railhunt.com/south-eastern-railway-obhs-ai-train-cleaning/" target="_blank" rel="noopener">South Eastern Railway’s new system</a> joins GPS attendance and photos with time and place. Read the scope of work in your own paper for the exact words.</p>`],
    ],
    faq: [['What is OBHS in railways?', 'On-board housekeeping service. A contractor’s janitors travel with the train and clean toilets, berths, floors and doorways during the journey. An executive housekeeper leads them.'],
      ['How many janitors does a train need?', 'The Railway Board’s 2016 rules ask for one janitor for every three coaches and one executive housekeeper a train: 18 coaches need six and one. Newer papers can ask for more. Your own tender paper decides.'],
      ['What happens if one janitor is absent?', 'Under the 2016 rules, payment for three coaches is lost. If more than one is absent, the train’s score is zero: no payment and a 50% penalty.'],
      ['What is Special Limited or an approved list?', 'Only firms the railway has already empanelled may offer. If you are not on the list, look for the zone’s expression of interest for empanelment, and bid meanwhile for open coach and station cleaning.']],
  },
  linen: {
    title: 'Bedroll and linen tenders of Indian Railways: open now, with dates', h1: 'Bedroll and linen tenders, open now.',
    desc: 'Open bedroll, linen washing and mechanised laundry tenders of Indian Railways with value, EMD and last date, what each kind asks, and what a missing attendant costs.',
    say: (l) => `Four different jobs hide behind the word linen: running the railway’s own laundry, washing in yours, loading and handing out bedrolls on the train, and selling bedrolls on demand. On ${READ_ON} we read ${l.length} of these tenders. The largest is ${money(Math.max(...l.map((t) => t.v)))}, at Patna.`,
    sec: [
      ['Know which of the four it is', table('One word, four businesses', [['Run the railway’s laundry', 'Machines are theirs, people and chemicals are yours. Ask what happens when a machine stands still.'], ['Wash in your own laundry', 'You collect, wash, iron, pack and bring back. Distance and rewash eat the profit.'], ['Hand out on the train', 'Attendants travel with the coach. The bill follows who was on board.'], ['Bedroll on demand', 'No bill to the railway at all: you pay a licence fee and sell to passengers.']])],
      ['What a missing attendant costs', `<p>In a 2026 linen tender of Central Railway, Solapur division, the paper asks for attendance by GPS and face, arranged by the contractor within 15 days, and prints these figures: <b>₹1,000 a day for each missing attendant</b>, with that coach unpaid; ₹500 without ID card or uniform; ₹250 for a complaint. We went through that paper line by line: <a class="link" href="/railway-tender-gps-face-attendance.html">what a railway tender asks for attendance</a>.</p>`],
      ['Ask these before you quote', list([['Who pays for lost and torn linen?', 'Look for the price list of a bedsheet, a blanket, a towel, and the share of loss that is allowed. What a court said about it in 2025, and the new ₹2,000 fine: <a class="link" href="/missing-railway-linen-contractor.html">missing linen, who pays</a>.'], ['How many packets a day, at the least?', 'Your people cost the same on a thin day. A rate per packet with no smallest number is a risk.'], ['Who counts?', 'Packets loaded, packets handed out, packets back. Three counts, and one paper the railway signs.'], ['Who gives water and power?', 'In a laundry these are the second cost after people. The paper says who pays.']])],
    ],
    faq: [['How do I get a railway bedroll contract?', 'Watch IREPS and GeM for linen, laundry and OBHS tenders of the zones you can reach, show similar work and receipts as the paper asks, and pay the deposit before the last date. New OBHS papers often include linen distribution, so read those too.'],
      ['What is in a bedroll packet?', 'In a current North Eastern Railway notice one packet is two bed sheets, one pillow cover and one hand towel. The paper of each zone says its own.'],
      ['Does a linen tender ask for GPS and face attendance?', 'Some do. The 2026 linen tender of Solapur division asks for it on page 24, clause VII, and the contractor arranges the system.'],
      ['Is on-demand bedroll the same as linen service?', 'No. It is an auction for the right to sell bedrolls in sleeper coaches. You pay the railway, and passengers pay you.']],
  },
  coach: {
    title: 'Railway coach cleaning tenders: open now, with value and last date', h1: 'Coach and depot cleaning tenders, open now.',
    desc: 'Open mechanised coach cleaning, depot cleaning and Clean Train Station tenders of Indian Railways with value, EMD, last date, and how the labour and machine parts are priced.',
    say: (l) => `This is the cleaning a train gets between two journeys, at the depot or in a short halt. On ${READ_ON} we read ${l.length} tenders, together worth ${money(l.reduce((a, t) => a + t.v, 0))}. Three of them are depots in and near Chennai, out at the same time.`,
    sec: [
      ['How the price is built', `<p>The three Chennai papers split it in two: <b>labour in one schedule, and consumables, tools, machines and uniforms in another</b>, both with 18% GST. So there are two sums to get right. Labour is people × days × minimum wage, with EPF, ESI, bonus and relievers for the weekly day off. The second schedule is where a careless offer loses money: a machine that breaks is yours to replace.</p>`],
      ['Clean Train Station is a race', `<p>At Kharagpur and Hijli the work is done while the train stands: toilets, doorways and water in a few minutes. You pay people to be ready, not only to clean. Look for the number of trains a day, the shortest halt, and what happens when a train is late and two come together.</p>`],
      ['Why this work opens doors', `<p>Under the railway’s 2016 rules for on-board cleaning, mechanised coach cleaning and clean train station both count as <b>similar work</b> for an <a class="link" href="/${KINDS.obhs[0]}">OBHS tender</a> (${src('r16', 'source')}). Ask your officer for the certificate with value, start and end date while the work still runs.</p>`],
    ],
    faq: [['What is mechanised coach cleaning?', 'Cleaning of coaches at the depot with machines: high-pressure jets, scrubbers and vacuum cleaners, inside and outside, between two journeys.'],
      ['What is Clean Train Station (CTS)?', 'Toilets, doorways and sometimes watering are done during a halt on the way, at a station chosen by the railway.'],
      ['Which certificate do I need for coach cleaning tenders?', 'A completion or running certificate for similar work with its value and dates, from the client. Each paper prints how large that work must be.']],
  },
  station: {
    title: 'Railway station cleaning tenders: open now, small and large', h1: 'Station cleaning tenders, open now.',
    desc: 'Open railway station cleaning, colony cleaning and station facility management tenders with value, EMD and last date: from ₹26 lakh to nine-year contracts, and how outcome payment works.',
    say: (l) => `From one small station to nine years of a whole terminal. On ${READ_ON} we read ${l.length} tenders between ${money(Math.min(...l.filter((t) => t.v).map((t) => t.v)))} and ${money(Math.max(...l.map((t) => t.v)))}. ${l.filter((t) => t.v && t.v < 2e7).length} of them are under ₹2 crore: a size a first-time railway bidder can carry.`,
    sec: [
      ['By hand, by machine, or by result', table('Three words in the title change the whole price', [['Non-mechanised', 'People and hand tools. Minimum wage is nearly the whole price.'], ['Mechanised', 'You bring scrubbers, jets and somebody who can repair them.'], ['Outcome basis', 'The place is marked, not the number of people. Fewer people is allowed, dirty is not. Ask who gives the marks and how often.']])],
      ['Four years is a long promise', `<p>1,461 days is four years with the leap day. Central minimum wages move twice a year, in April and October. Before you sign a four-year rate, find the <b>price variation clause</b> and check that the labour part follows the minimum wage. The Ujjain paper gives minimum wages, EPF, ESIC and bonus a schedule of their own, which makes this easy to see.</p>`],
      ['The nine-year station contracts', `<p>The Rail Land Development Authority asks one firm to keep a whole station: housekeeping, operation and maintenance together. Four are out at once, in Delhi, Gurugram and Bhubaneswar. The deposit alone is ₹65 lakh to ₹1.39 crore. A smaller firm can still come in as the winner’s cleaning partner, with attendance it can show every day.</p>`],
    ],
    faq: [['How do I get a railway station cleaning contract?', 'Register on GeM, where most station cleaning bids are now, and on IREPS. Start with a single small station: the deposit is about ₹2 lakh for a ₹1.2 crore work. Its certificate is your ticket to a larger one.'],
      ['What does outcome basis mean?', 'You are paid for the result. An official or a passenger score decides how clean the station was, and the payment follows the score.'],
      ['What is the EMD for a station cleaning tender?', 'In the papers of the railway zones we read, the deposit fits the works rule: 2% up to ₹1 crore of value, then ₹2 lakh plus half a percent of the rest.']],
  },
  running: {
    title: 'Railway running room tenders: open now, cleaning, linen and meals', h1: 'Running room tenders, open now.',
    desc: 'Open railway running room and crew lobby tenders with value, EMD and last date: cleaning, linen, subsidised meals, reception and watch and ward, and how each part is counted.',
    say: (l) => `A running room is where loco pilots and guards sleep and eat between two trains. One contractor does the cleaning, the linen, the kitchen and the door. On ${READ_ON} we read ${l.length} of these tenders, from ${money(Math.min(...l.map((t) => t.v)))} to ${money(Math.max(...l.map((t) => t.v)))}.`,
    sec: [
      ['Count four things, not one', table('What each part is paid by', [['Cleaning', 'Square feet or days. At Fatuha the schedule says 93,46,500 square feet over the contract.'], ['Meals', 'Each meal cooked and served: 1,20,600 in the same paper. The crew pays little, the railway pays the rest.'], ['Linen', 'Fresh sheets for each guest, so it follows the number of crews, not the number of beds.'], ['Reception and watch', 'Round the clock means three shifts and a reliever: four to five people for one chair.']])],
      ['Why small is not simple', `<p>A cook who does not come cannot be hidden: a crew that has driven all night is waiting. Two shifts must meet, the register has to show both, and the wage is a minimum wage. Contracts like these are won on price and lost on relievers. Put the relievers into the first quote.</p>`],
      ['A good first railway contract', `<p>The deposit is ₹1.8 to ₹2.9 lakh, the place is one building, and nothing travels. What you learn here (bills, EPF and ESIC proof, wages through the bank) is what the large papers ask for.</p>`],
    ],
    faq: [['What is a running room?', 'A rest house for railway running staff: loco pilots, assistant loco pilots and train managers. They sleep, wash and eat there between duties.'],
      ['Who pays for the food?', 'The papers call it subsidised meals: the crew pays a small amount and the contractor is paid per meal by the railway. Read who buys the raw material in your own paper.'],
      ['How many people does a running room need?', 'It depends on beds and trains. As a rule of arithmetic, one post that is filled day and night, every day, needs four to five people with days off and leave.']],
  },
};

const kindPage = (k) => { const [path, name, , im] = KINDS[k], d = KIND[k], l = by(k), others = Object.entries(KINDS).filter(([x]) => x !== k);
  return { meta: { path, title: d.title, desc: d.desc, schema: [article(path, d.h1, d.desc), itemList(path, name + ' tenders', l), faqLd(d.faq)] }, body: `
${hero(im, d.h1, d.say(l), btn('/' + GUIDE, 'How to read and apply') + btn('/tenders.html', 'All tenders', 's'))}
<section class="sec-tight mist"><div class="wrap"><h2 class="h-s">The tenders, closing first</h2><div class="tn-g">${l.map(card).join('\n')}</div>${note}</div></section>
<section class="sec"><div class="wrap guide" style="max-width:980px">${d.sec.map(([h, b]) => `<h2>${h}</h2>\n${b}`).join('\n')}
  <h2>Questions people ask</h2>${faq(d.faq)}</div></section>
${munimo}
${kindsRow(others, 'Other railway work')}
${cta('Bring the tender. We bring the register.', 'A 20-minute call with your paper open: which of its attendance and wage clauses Munimo covers, and which it does not.')}` }; };
const kindsRow = (l, h) => `<section class="sec-tight"><div class="wrap"><h2 class="h-s">${h}</h2><div class="kinds">${l.map(([k, [p, n, d, im]]) => `<a href="/${p}" style="--im:url(/assets/bg/${im}-n.webp)"><b>${n}</b><span>${d}</span><i>${by(k).length} tenders read</i></a>`).join('')}</div></div></section>`;

/* ── the hub ── */
const states = [...new Set(TENDERS.map((t) => t.state))].sort();
const HUB_FAQ = [
  ['Where are railway tenders published?', 'Works and many service contracts on IREPS (ireps.gov.in), the railway’s own portal. A growing part of cleaning and linen on GeM (gem.gov.in). A number that starts with GEM/ is on GeM; the others here are on IREPS or, for the nine-year station contracts, with the Rail Land Development Authority.'],
  ['Can a small firm apply?', `Yes. ${val.filter((t) => t.v < 2e7).length} of the tenders we read are under ₹2 crore and the deposit for those is about ₹50,000 to ₹2.4 lakh. Firms with an Udyam certificate for the service may be free of the deposit on GeM service bids; claim it with the certificate.`],
  ['How is the deposit (EMD) counted?', 'On railway works: 2% of the value up to ₹1 crore, then ₹2 lakh plus half a percent of the rest, and never more than ₹1 crore. We checked it on the railway tenders of this list, and it fits.'],
  ['Does Munimo sell tenders or fill in the bid?', 'No. We make the software that proves attendance and pays wages once you have won. We read these papers to know what they ask, and share it here for nothing.'],
  ['How fresh is this list?', `We read it on ${READ_ON}. The page counts the days itself and takes a tender away when its last date has passed.`],
];
export const CSV = 'railway-tenders.csv', FEED = 'tenders.xml';
const dataset = { '@type': 'Dataset', '@id': SITE.domain + '/tenders.html#data', name: 'Railway cleaning, linen and on-board tenders in India', description: `${TENDERS.length} public tenders of Indian Railways and its bodies for on-board housekeeping, linen, coach and station cleaning and running rooms, with number, value, deposit and last date, read on ${READ_ON}.`,
  url: SITE.domain + '/tenders.html', creator: ORG, dateModified: READ, isAccessibleForFree: true, spatialCoverage: 'India', keywords: ['railway tender', 'OBHS tender', 'bedroll tender', 'coach cleaning tender', 'station cleaning tender', 'running room tender'],
  variableMeasured: ['Tender number', 'Railway', 'Place', 'State', 'Value in rupees', 'Deposit (EMD) in rupees', 'Date published', 'Last date'], distribution: [{ '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE.domain}/${CSV}` }] };
const small = [...val].sort((a, b) => a.v - b.v)[0], big = [...val].sort((a, b) => b.v - a.v)[0];
const hub = { meta: { path: 'tenders.html', title: 'Railway tenders open now: OBHS, linen, cleaning, with last date', desc: `${TENDERS.length} railway tenders for on-board housekeeping (OBHS), bedroll and linen, coach and station cleaning and running rooms: number, value, EMD, last date and the link to the official paper.`,
  schema: [article('tenders.html', 'Railway tenders open now', 'Railway service tenders with number, value, deposit, last date and what each asks.'), dataset, itemList('tenders.html', 'Railway cleaning, linen and on-board tenders', [...TENDERS].sort((a, b) => a.close < b.close ? -1 : 1)), faqLd(HUB_FAQ)] }, body: `
${hero('cleaner', 'Railway tenders, open now.', `On-board housekeeping, bedroll and linen, coach cleaning, stations, running rooms: ${TENDERS.length} railway tenders worth ${money(sum)}, read one by one on ${READ_ON}. Each has its number, last date, deposit, the way to the official paper, and what one absent person costs.`, btn('#list', 'Find a tender') + btn('/' + GUIDE, 'How to apply', 's'), 'yard')}
<section class="sec dark" id="list"><div class="wrap" data-tf>
  <div class="tf"><div class="tabs" role="group" aria-label="Kind of work"><button type="button" data-k="" aria-pressed="true">All</button>${Object.entries(KINDS).map(([k, [, n]]) => `<button type="button" data-k="${k}" aria-pressed="false">${n}</button>`).join('')}</div>
    <div class="tf-r"><label>State <select><option value="">All states</option>${states.map((s) => `<option>${s}</option>`).join('')}</select></label><label>Number, railway or place <input type="search" autocomplete="off"></label><output aria-live="polite">${TENDERS.length} tenders</output></div></div>
  <ul class="tl tl-6">${[...TENDERS].sort((a, b) => a.close < b.close ? -1 : a.close > b.close ? 1 : b.v - a.v).map(row).join('')}</ul>
  <button class="btn btn-s more" type="button" hidden>Show all</button>
  <p class="none" hidden>Nothing open with these words. Take one away, or look on the official portals below.</p>
  ${note}
  <p class="cap">Take the list with you: <a class="link" href="/${CSV}" download>all ${TENDERS.length} as an Excel sheet (CSV)</a>, or <a class="link" href="/${FEED}">follow it as a feed (RSS)</a>.</p></div></section>
<section class="sec"><div class="wrap"><div class="head"><h2>What ${TENDERS.length} papers tell you.</h2></div>
  ${facts([
    [`${TENDERS.length - lim.length} of ${TENDERS.length} need no approved list`, `Only ${lim.length} are for the railway’s approved list, and all ${lim.length} are on-board cleaning. For station, coach, linen and running room work you need the papers and past work each tender names, not a place on a list.`],
    [`${gem.length} of ${TENDERS.length} are on GeM`, 'A firm that watches only IREPS misses more than half of this work.'],
    ['The deposit grows slowly', `${money(1.21e7)} of station work needs ${money(emdOf(1.21e7))}. ${money(41.58e7)} of on-board cleaning needs ${money(emdOf(41.58e7))}: 34 times the work, 11 times the deposit.`],
    [`From ${money(small.v)} to ${money(big.v)}`, `The smallest is ${small.place}. The largest is ${big.place}, for nine years. You can start where your certificates allow.`],
    ['Labour is priced alone', 'At Ujjain, Gandhidham and the Chennai depots, wages with EPF and ESIC are a schedule of their own. Your attendance record is the proof for that schedule.'],
    ['Monitoring is paid work now', `A Samastipur paper gave ₹15,17,473 for a control room and a phone app for monitoring. A Thiruvananthapuram title asks for “centralized monitoring services”. ${src('nit', 'Read the paper')}.`],
  ])}</div></section>
${kindsRow(Object.entries(KINDS), 'Read by kind of work')}
<section class="sec mist"><div class="wrap split"><div><h2>New to this? Start here.</h2><p class="lead" style="margin-top:20px">Seven lines to read first, the papers to keep ready, two calculators, and what happens in the first 45 days after you win.</p><div class="acts" style="margin-top:28px">${btn('/' + GUIDE, 'How to read and apply')}</div></div>
  <div><h3>Official portals</h3><p class="muted" style="margin:8px 0 14px">Always apply here, never through a middleman’s link.</p>${ports()}</div></div></section>
${munimo}
<section class="sec"><div class="wrap faq-w"><h2>Plain answers.</h2>${faq(HUB_FAQ)}</div></section>
${cta('Bring the tender. We bring the register.', 'A 20-minute call with your paper open: which of its attendance and wage clauses Munimo covers, and which it does not.')}` };
function ports() { return `<ul class="ports">${PORTALS.map(([s, n, u]) => `<li><a class="link" href="${u}" target="_blank" rel="noopener">${n || s}</a></li>`).join('')}</ul>`; }

/* ── how to read and apply ── */
const PAPERS = [
  ['The firm', ['PAN and GST registration', 'Proof of the firm: proprietor’s declaration, partnership deed or incorporation certificate', 'Power of attorney for the person who signs, notarised', 'Udyam certificate, if you have one']],
  ['The portal', ['Class 3 digital signature in the signer’s name', 'IREPS vendor account and GeM seller account, tested before the last week', 'Bank account mapped on the portal, for the deposit and its return']],
  ['Your past work', ['Certificates of similar work with value, start and end date, signed by the client', 'Balance sheets audited by your CA for the years the paper names', 'TDS certificates or income tax returns that agree with those receipts', 'List of works in hand']],
  ['Your people', ['EPF code and ESIC code', 'List of staff and machines, where the paper asks for it', 'How you will prove attendance, in one page']],
  ['For this tender', ['Deposit paid, or the exemption claimed with its certificate', 'Declaration that you are not blacklisted', 'Declaration that all papers are true, on the paper’s own form', 'Local content percentage, where asked', 'Every correction (corrigendum) read and accepted']],
];
const G_FAQ = [
  ['What is EMD?', 'Earnest money deposit: money you leave with the offer. It comes back if you lose. On railway works it is 2% up to ₹1 crore of value, then ₹2 lakh plus half a percent of the rest, at most ₹1 crore.'],
  ['Is a small firm free of the deposit?', 'On GeM service bids, a micro or small firm with Udyam registration for that service may be free of it, if it claims so with the certificate. Works contracts are different: read the paper. The performance guarantee after winning is still needed.'],
  ['What is the difference between IREPS and GeM?', 'IREPS is the railway’s own portal, mostly for works and stores. GeM is the government’s market for goods and services, where many cleaning bids now stand. You need an account on both.'],
  ['Can two firms apply together?', 'Only if the paper allows a joint venture. The Samastipur on-board cleaning paper did not: no joint venture, no consortium.'],
  ['How long does the offer stay valid?', 'As long as the paper says. In the Samastipur paper it was 60 days, and your deposit stays there as long.'],
  ['What should I check in the last hour?', 'The last date after the newest correction, the deposit’s receipt, every upload opening as it should, and the digital signature. Do not send in the last hour at all: the portal is slowest then.'],
];
const guide = { meta: { path: GUIDE, title: 'How to apply for a railway tender: papers, EMD and calculators', desc: 'How to read and apply for a railway cleaning, OBHS or linen tender: the seven lines to read first, documents needed, EMD and eligibility calculator, and what absence costs.',
  schema: [article(GUIDE, 'How to read a railway tender, and apply', 'The seven lines to read first, documents, deposit, eligibility and what absence costs.'), faqLd(G_FAQ)] }, body: `
${hero('train', 'How to read a railway tender, and apply.', 'Read seven lines before the other hundred pages: last date, who may apply, value, similar work, period, how the bill is counted, and the penalty page. If all seven suit you, collect the papers, pay the deposit, sign with your digital signature and send it at least a day early.', btn('#can-i', 'Can I apply?') + btn('#papers', 'Papers to keep ready', 's'))}
<section class="sec"><div class="wrap guide" style="max-width:980px">
  <h2>Seven lines to read first</h2>
  <ol class="seven">${[
    ['Last date, and corrections', 'Look for a corrigendum. Two of the tenders on our list have one, and it can move the date or change a quantity.'],
    ['Who may apply', '“Open” is for everybody who qualifies. “Limited” or “Special Limited” is only for firms on the railway’s approved list.'],
    ['Value, and whether GST is inside', 'In the Samastipur paper it was: ₹14.59 crore printed, about ₹12.4 crore without GST. Your profit is a share of the smaller number.'],
    ['Similar work and receipts', 'This line, more than price, throws offers out. Check it against your certificates before you spend a day on the rest.'],
    ['Period, and price variation', 'Two years, four years, nine years. Minimum wages rise in that time. Does your rate rise with them?'],
    ['How the bill is counted', 'By the hour, the coach, the packet, the square foot, the day, or by a mark for cleanliness. Each one needs a different proof.'],
    ['The penalty page', 'Read it with a calculator. One absent person can cost more than a week of that person’s wage.'],
  ].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>

  <h2 id="can-i">Can I apply?</h2>
  <p>Put in the value of the tender. The deposit follows the railway works rule. Similar work and receipts follow the on-board cleaning rules of 2016 (${src('r16', 'source')}); other papers print their own share.</p>
  <div class="calc" data-calc="bid"><div class="calc-in"><label>Tender value in ₹ crore <input type="number" inputmode="decimal" min="0.05" max="500" step="0.01" value="10"></label></div>
    <dl><div><dt>Deposit (EMD)</dt><dd data-o="emd">${money(emdOf(1e8))}</dd></div><div><dt>One similar work of at least</dt><dd data-o="one">${money(3.5e7)}</dd></div><div><dt>Receipts in these years together</dt><dd data-o="all">${money(15e7)}</dd></div><div><dt>Without GST, if it is inside</dt><dd data-o="net">${money(1e8 / 1.18)}</dd></div></dl></div>

  <h2 id="papers">Papers to keep ready</h2>
  <p>Tick what you have. The ticks stay on this phone or computer. Then print the page and take the rest to your CA.</p>
  <div class="papers" data-papers>${PAPERS.map(([h, l]) => `<fieldset><legend>${h}</legend>${l.map((x) => `<label><input type="checkbox"><span>${x}</span></label>`).join('')}</fieldset>`).join('')}
    <p class="papers-f"><output aria-live="polite"></output><button class="btn btn-s" type="button" onclick="print()">Print the list</button></p></div>
  <p>The declarations and the notarised power of attorney are named in ${src('nit', 'the Samastipur paper')}. Your own paper may ask for more: search it for the word “Annexure”.</p>

  <h2>Sending it</h2>
  <ol class="seven">${[
    ['Get the digital signature first', 'Class 3, in the name of the person who has the power of attorney. It takes days, so it comes before everything.'],
    ['Open the accounts', 'IREPS for works and many service contracts, GeM for bids that start with GEM/. Registration on IREPS is free.'],
    ['Download the whole paper', 'Notice, scope of work, special conditions, schedule of rates, corrections. Keep them in one folder with the tender’s number.'],
    ['Price the schedule last', 'First people and relievers, then minimum wage of that place with EPF, ESIC and bonus, then material and machines, then penalties you will meet, then profit.'],
    ['Pay, upload, sign, send', 'At least a day early. Then download the receipt.'],
    ['On GeM, keep the day free', 'Some bids turn into a reverse auction. Decide your lowest price before it starts, on paper.'],
  ].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>

  <h2>Tricks that save a bad tender</h2>
  ${list([
    ['Read the schedule before the scope', 'The schedule is one page and says what the railway pays for. The scope is fifty pages and says what you must do. Where the scope has work the schedule does not pay, you pay.'],
    ['Divide everything by a day', '₹14.59 crore sounds large. Without GST and over 730 days it is about ₹1.7 lakh a day. Now count the people you need each day.'],
    ['Put relievers in the first line', 'A post that is filled every day needs more than one person. The weekly day off alone needs one extra person for every six.'],
    ['Ask for certificates while the work runs', 'Value, start date, end date, signature. After handover the officer has moved to another place.'],
    ['Look for the word “digital”, “GPS” or “biometric”', 'If the paper asks for it, the cost is yours and the date is close: 15 days in the Solapur linen paper.'],
  ])}

  <h2 id="absent">What one absent person costs</h2>
  <p>On-board cleaning, by the railway’s 2016 rules: one absent loses three coaches; more than one loses the whole train and a 50% penalty.</p>
  <div class="calc" data-calc="gone"><div class="calc-in"><label>Coaches in the train <input type="number" inputmode="numeric" min="3" max="26" step="1" value="18" data-i="c"></label><label>Your payment for one coach, one trip, in ₹ <input type="number" inputmode="numeric" min="50" max="20000" step="10" value="500" data-i="r"></label><label>People absent <select data-i="n"><option value="1">One</option><option value="2">Two or more</option></select></label></div>
    <dl><div><dt>The trip pays</dt><dd data-o="pay">₹9,000</dd></div><div><dt>You lose on this trip</dt><dd data-o="lose">₹1,500</dd></div><div><dt>If it happens once a week for a year</dt><dd data-o="year">₹78,000</dd></div></dl></div>
  <p class="cap">₹500 a coach is an example, not a rate. Put your own.</p>

  <h2>After you win</h2>
  ${list([
    ['Start within 45 days', 'The 2016 on-board cleaning rules give 45 days. Your own letter of acceptance prints its date.'],
    ['Police check, medical check, ID card, uniform', 'For each person before the first duty, and the medical again every four months.'],
    ['Wages through the bank', 'With the proof on every bill. No proof, no payment.'],
    ['The bill by the 5th', 'So the month’s attendance has to be ready on the 1st, not collected in the second week.'],
  ])}
  <p>These four come from ${src('r16', 'the Railway Board’s 2016 rules for on-board cleaning')}. One more goes with every bill: the wages of each worker on the railway’s <a class="link" href="/shramik-kalyan-portal.html">Shramik Kalyan portal</a>.</p>

  <h2>Words in the paper</h2>
  <dl class="words">${[['NIT', 'Notice inviting tender: the first page, with number, value and dates.'], ['EMD', 'The deposit you leave with your offer.'], ['LOA', 'Letter of acceptance: you have won, and the clock starts.'], ['PG', 'Performance guarantee: a bank guarantee you give after winning.'], ['PVC', 'Price variation clause: how your rate follows wages and prices.'], ['Corrigendum', 'A correction. The newest one wins.'], ['Single packet', 'Papers and price are opened together. In two packets the price is opened only if your papers pass.'], ['OBHS', 'On-board housekeeping service.'], ['ACCA', 'AC coach attendant.'], ['CTS', 'Clean Train Station: cleaning during a halt.'], ['GCC', 'General conditions of contract: the rules behind every tender of this kind.']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>

  <h2 id="portals">Official portals</h2>
  <p>All India first, then the states. Some open only from inside India.</p>${ports()}
  <h2>Questions people ask</h2>${faq(G_FAQ)}
  <p class="cap">General information, read by us in December 2026. It is no legal advice, and the tender’s own paper always wins.</p>
</div></section>
${kindsRow(Object.entries(KINDS), 'Open tenders by kind of work')}
${munimo}
${cta('Bring the tender. We bring the register.', 'A 20-minute call with your paper open: which of its attendance and wage clauses Munimo covers, and which it does not.')}` };

/* ── one page for one tender. Somebody typed its number or its town into a search: the official paper comes first, then the sums and the
   warnings this very paper needs. A page stays after its closing day and says so; its number is still searched for. ── */
const NAME = { obhs: 'OBHS', linen: 'Bedroll and linen', coach: 'Coach cleaning', station: 'Railway cleaning', running: 'Running room' };
const OWN = { 'GEM/2026/B/8387667': 'Laundry', 'M-41-OPML-L-UL-HTE-97': 'Laundry and linen', 'GEM/2026/B/8422744': 'Linen washing', 'NFR-MAS-VB vend': 'Bedroll on demand', 'GEM/2026/B/8408877': 'Hospital linen', 'M_CTS_KGP_2026': 'Clean Train Station',
  'CleaningShellDivision-26': 'Factory cleaning', 'MECHANISED-CLEAN-FUR-26': 'Factory cleaning', 'C-SRC-Yard-301226': 'Depot cleaning', 'GEM/2026/B/8399191': 'Housekeeping' };
export const nameOf = (t) => OWN[t.no] || (/^RLDA/.test(t.no) ? 'Station management' : NAME[t.k]);
const placeOf = (t) => t.place.replace(/^Running room /, '');
const official = (t) => { const p = portal(t);
  return !p ? ['Rail Land Development Authority', '', `<li>Open the notice with the button above. It names the portal where the authority takes offers for this one.</li><li>Look there for <b>${esc(t.no)}</b>.</li>`]
    : p[0] === 'GeM' ? ['GeM', p[1], `<li>Copy the number: <b>${esc(t.no)}</b></li><li>Open <a class="link" href="${p[1]}" target="_blank" rel="noopener">the bids page of GeM</a> and put the number into its search box.</li><li>Press the bid number. The paper opens as a PDF. To send an offer you need a GeM seller account.</li>`]
    : ['IREPS', p[1], `<li>Copy the number: <b>${esc(t.no)}</b></li><li>Open <a class="link" href="${p[1]}" target="_blank" rel="noopener">IREPS</a>, then Quick Links, Search E-Tenders.</li><li>Without an account it asks for your mobile number and a one-time code. The code comes from the railway’s own phone app, Aapoorti, and works the whole day (<a class="link" href="https://www.ireps.gov.in/eps/guestLogin.do" target="_blank" rel="noopener">guest page of IREPS</a>).</li><li>Search for the number, open the tender and take the document and every correction.</li>`]; };
const WARN = {
  obhs: ['One absent person', `By the railway’s 2016 rules one absent janitor leaves three coaches unpaid. Two or more, and the whole train is unpaid, with a 50% penalty (${src('r16', 'source')}). <a class="link" href="/${GUIDE}#absent">Count it for your train</a>.`],
  linen: ['Three counts, one paper', 'Packets loaded, packets handed out, packets back. If the three do not meet on a paper the railway signs, the difference is yours to pay.'],
  coach: ['Two sums, not one', 'People on one side; machines, chemicals and uniforms on the other. A careless second sum eats the profit of the first.'],
  station: ['Paid for people, or for the result?', 'Look for the word “outcome”. If it stands there, the place is marked and not the head count. Ask who gives the marks, and how often.'],
  running: ['One chair, four to five people', 'A post that is filled day and night, every day, needs that many with days off and leave. Put the relievers into the first quote.'],
};
const WARN_OWN = { 'NFR-MAS-VB vend': ['The money goes the other way', 'You pay the railway a licence fee and passengers pay you. So the sum begins with how many sleeper passengers will buy on each train, not with a bill.'],
  'GEM/2026/B/8387667': ['The day a machine stands still', 'The linen is still due. Look for who repairs the machines, how fast, and who pays when packets are late because of them.'], 'M-41-OPML-L-UL-HTE-97': ['Run it and maintain it', 'Maintenance is part of this one: spare parts, a mechanic and the days without a machine belong into your price.'],
  'GEM/2026/B/8422744': ['Distance and rewash', 'You fetch and bring back every day. Work out the road and the pieces that must be washed twice before you name a rate per packet.'], 'GEM/2026/B/8408877': ['Count it out, count it in', 'Look for the smallest number of pieces a day and for who pays when one comes back torn.'],
  'M_CTS_KGP_2026': ['You pay people to be ready', 'The train stands a few minutes. Look for the shortest halt, the trains a day, and what happens when two come together.'] };
const watch = (t) => [
  WARN_OWN[t.no] || WARN[t.k],
  ...(t.l ? [['Only for the approved list', 'This one takes offers from firms the railway has already empanelled. If you are not on the list, look for the zone’s expression of interest, and bid meanwhile for open coach and station cleaning.']] : []),
  ...(/^GEM/.test(t.no) ? [['It is a GeM bid', 'A micro or small firm with an Udyam certificate for this service may be free of the deposit if it claims so. Some bids turn into a reverse auction: write down your lowest price before it starts.']] : []),
  ...(t.m >= 36 ? [[`The minimum wage will move about ${Math.round(t.m / 6)} times`, `Central minimum wages change every April and October, and this work runs ${years(t.m)}. Find the price variation clause and check that the labour part of your rate moves with them.`]] : []),
  ...(t.v && t.v < 2e7 ? [['A size for a first railway contract', `The deposit is ${money(t.e)}. Its completion certificate, with value and dates, is what the next larger tender will ask you for.`]] : []),
  ...(t.v >= 1e8 ? [['Similar work comes before the price', 'At this size the line about past work and receipts decides first. Check your certificates against it before you spend a day on the rest.']] : []),
];
const SELL = {
  obhs: ['Every janitor on board, proven.', 'One supervisor’s phone marks the crew by face on the platform, and GPS checks the boarding station and the destination. The register for this bill and the wages come from the same record.'],
  linen: ['Who was there, day by day?', 'Attendants on the train and people in the laundry give their face with a blink, at the right place. The register for the railway’s bill and the wages come from the same days.'],
  coach: ['Every shift at the depot, by face.', 'Attendance opens only inside the depot’s own fence, night shift too. The labour schedule of your bill, EPF, ESI and the bank file come from the same days.'],
  station: ['Every post at the station, shift by shift.', 'A face with a blink inside the station’s fence, asked for again during the shift. You see at 8 am who is missing, and the register for the bill is ready on the 1st.'],
  running: ['Day and night, nobody missing at the door.', 'Two shifts meet and the register shows both, by face and place. Relievers, wages, EPF and ESI come from the same record.'],
};
const tenderPage = (t) => { const [kindPath, kind, , im] = KINDS[t.k], nm = nameOf(t), pl = placeOf(t), path = pageOf(t), [where, url, steps] = official(t), last = day(t.close);
  const like = TENDERS.filter((x) => x !== t && (x.k === t.k || x.state === t.state)).sort((a, b) => (nameOf(b) === nm) - (nameOf(a) === nm) || (b.k === t.k) - (a.k === t.k) || (b.state === t.state) - (a.state === t.state) || (a.close < b.close ? -1 : 1)).slice(0, 10);
  const h = `${nm} tender, ${pl}`, desc = `Value ${money(t.v)}, EMD ${money(t.e)}, last date ${last}: tender ${t.no} of ${t.by} at ${pl}, ${t.state}. The way to the official paper, and what to check in it.`;
  const sums = [['Value in the notice', money(t.v)], ...(t.v ? [['Without GST, if the 18% is inside', money(t.v / 1.18)]] : []), ...(t.v && t.m ? [[`A month, over ${years(t.m)}`, money(t.v / t.m)], ['A day, every day of it', money(t.v / (t.m * 365 / 12))]] : []), ['Deposit (EMD)', money(t.e)],
    ...(t.k === 'obhs' ? [['One similar work of 35%, by the 2016 rules', money(t.v * 0.35)], ['Receipts of 150% in the same years', money(t.v * 1.5)]] : [])];
  return { meta: { path, title: `${nm} tender ${pl.replace(/ \(.*\)/, '')}: ${t.no}`, desc, crumbs: [['tenders.html', 'Railway tenders'], [kindPath, kind]], schema: [article(path, h, desc)] }, body: `
${hero(im, h + '.', `${t.by}, ${t.state}. Tender number <b>${esc(t.no)}</b>. Value <b>${money(t.v)}</b>, deposit <b>${money(t.e)}</b>, last date <b>${last}</b>. ${t.say}`,
    `${url ? `<a class="btn btn-p" href="${url}" target="_blank" rel="noopener">Official paper on ${where}</a>` : ''}<a class="btn btn-${url ? 's' : 'p'}" href="${t.url}" target="_blank" rel="noopener">Read the notice</a><button class="btn btn-s" type="button" data-copy="${esc(t.no)}">Copy the number</button>`, '',
    `<p class="crumbs"><a href="/tenders.html">Railway tenders</a><a href="/${kindPath}">${kind}</a><span class="when" data-close="${t.close}"><em>Closes ${last}</em></span></p>`)}
<section class="sec"><div class="wrap guide" style="max-width:980px">
  <h2>Open the official paper</h2><ol class="seven one">${steps.replace(/<li>([\s\S]*?)<\/li>/g, '<li><span>$1</span></li>')}</ol>
  <h2>The money, worked out</h2>${table(`Counted from the notice of ${day(t.open)}. The paper itself is the one that counts.`, sums)}
  <h2>What to check in this one</h2>${list(watch(t))}
  <p>Papers to keep ready, the deposit and a calculator for “can I apply?”: <a class="link" href="/${GUIDE}">how to read a railway tender, and apply</a>. After you win, every wage you pay goes on the <a class="link" href="/shramik-kalyan-portal.html">Shramik Kalyan portal</a> too.</p>
</div></section>
<section class="sec-tight dark"><div class="wrap"><h2 class="h-s">Like this one</h2><ul class="tl" data-tl="5">${like.map(row).join('')}</ul>${note}</div></section>
${cta(...SELL[t.k])}` }; };

/* The list as a sheet and as a feed. */
const cell = (x) => /[",\n]/.test(x) ? `"${String(x).replace(/"/g, '""')}"` : x;
export const csv = () => '\ufeff' + [['Kind of work', 'Railway', 'Place', 'State', 'Tender number', 'Published', 'Last date', 'Value in rupees', 'Deposit (EMD) in rupees', 'Months', 'Only approved list', 'Notice', 'Explained at munimo.online'],
  ...[...TENDERS].sort((a, b) => a.close < b.close ? -1 : 1).map((t) => [KINDS[t.k][1], t.by, t.place, t.state, t.no, t.open, t.close, t.v ? Math.round(t.v) : '', t.e ? Math.round(t.e) : '', t.m || '', t.l ? 'yes' : 'no', t.url, `${SITE.domain}/${pageOf(t)}`])].map((l) => l.map(cell).join(',')).join('\r\n') + '\r\n';
export const feed = () => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Railway tenders, read by Munimo</title><link>${SITE.domain}/tenders.html</link><description>On-board housekeeping, linen, coach and station cleaning and running room tenders of Indian Railways, with value, deposit and last date.</description><language>en-in</language><lastBuildDate>${new Date(READ + 'T06:00:00Z').toUTCString()}</lastBuildDate><atom:link href="${SITE.domain}/${FEED}" rel="self" type="application/rss+xml"/>
${[...TENDERS].sort((a, b) => a.open < b.open ? 1 : -1).map((t) => `<item><title>${esc(`${nameOf(t)} tender, ${placeOf(t)}: ${money(t.v)}, last date ${day(t.close)}`)}</title><link>${SITE.domain}/${pageOf(t)}</link><guid>${SITE.domain}/${pageOf(t)}</guid><pubDate>${new Date(t.open + 'T06:00:00Z').toUTCString()}</pubDate><category>${esc(KINDS[t.k][1])}</category><description>${esc(`${t.by}, tender ${t.no}, deposit ${money(t.e)}. ${t.say}`)}</description></item>`).join('\n')}
</channel></rss>
`;

export const TENDER_PAGES = [hub, ...Object.keys(KINDS).map(kindPage), guide, ...ALL.map(tenderPage)];
