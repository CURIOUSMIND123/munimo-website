/* Every page of munimo.online. Short words, real screens. */
import { SITE, PRODUCTS, esc, leadForm, cta, heroPic } from './site.mjs';
import { SAMPLE, SIGNS, opener, whoFor, tenderBand, langWall, stage, tour, story, ask, book, profit, job, screen, phoneShot, day } from './pieces.mjs';
import { SLABS, CONSTRUCTPRO, ADDONS, TERMS, quote } from './pricing-data.mjs';
import { CLIENTS } from './clients-data.mjs';
import { NEWS, FIGURES } from './news-data.mjs';

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const REAL = 'Real screens from a live contract. Names, train numbers and amounts changed.';
const ORG = { '@id': SITE.domain + '/#org' };
export const faqLd = (list) => ({ '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: String(a).replace(/<[^>]+>/g, '') } })) });
const app = (name, path, desc, cat, offers) => ({ '@type': 'SoftwareApplication', '@id': SITE.domain + '/' + path + '#app', name, url: SITE.domain + '/' + path, description: desc,
  applicationCategory: cat, operatingSystem: 'Android, Web', inLanguage: ['en', 'hi', 'bn', 'as'], publisher: ORG, provider: ORG, image: SITE.domain + '/assets/og-cover.png', ...(offers ? { offers } : {}) });
const WF_OFFER = { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: SLABS[0].monthFloor, highPrice: SLABS[SLABS.length - 1].monthFloor, offerCount: SLABS.length, url: SITE.domain + '/pricing.html',
  priceSpecification: { '@type': 'UnitPriceSpecification', priceCurrency: 'INR', price: SLABS[0].monthFloor, unitText: 'MONTH', valueAddedTaxIncluded: false } };
const CP_OFFER = { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: CONSTRUCTPRO[0].monthly, highPrice: CONSTRUCTPRO[CONSTRUCTPRO.length - 1].monthly, offerCount: CONSTRUCTPRO.length, url: SITE.domain + '/pricing.html#erp' };
const WF_APP = { ...app('Munimo Workforce', 'workforce.html', 'Face and GPS attendance app with payroll for field crews of railway and construction contractors in India: bedroll and on-train cleaning (OBHS), station duty, construction sites and track patrol. Works offline, in English, Hindi, Bengali and Assamese.', 'BusinessApplication', WF_OFFER), sameAs: ['https://www.g2.com/products/munimo-workforce/reviews', 'https://www.capterra.com/p/10329807/Munimo-Workforce/'] };
const KH_APP = app('Munimo Khata', 'cash-book.html', 'Cash book for contractors: every rupee in and out by site, person and head, bank statement matching, daily cash count and month closing, on a phone or a computer.', 'FinanceApplication');
const AI_APP = { ...app('Munimo AI', 'munimo-ai.html', 'Ask your own attendance, wages and cash book in Hindi, Hinglish or English. It answers from your records, opens the page with the filters set and makes the Excel. Works inside Munimo Workforce and Munimo Khata; no data goes to an outside AI company.', 'BusinessApplication'), inLanguage: ['en', 'hi'], operatingSystem: 'Web' };
const HAND_APP = { ...app('Munimo Hand', 'munimo-hand.html', 'Android app that does a job on the phone after one Start, only in the apps named on its card, and tells the whole story afterwards. Early access by invitation; not on sale yet.', 'BusinessApplication'), inLanguage: 'en', operatingSystem: 'Android' };
const CP_APP = app('Munimo ConstructPro', 'full-erp.html', 'ERP for Indian contractors: running-account (RA) bills, retention, GST returns (GSTR-1, GSTR-3B), TDS 194C, purchases, stock, subcontractors and site P&L.', 'BusinessApplication', CP_OFFER);
const HOME_FAQ = [
  ['What is Munimo?', 'Munimo is software by Awdhex Technologies, Noida, for businesses whose people work in the field. Munimo Workforce proves each duty with the worker’s face and GPS and turns it into payroll. Munimo Khata is the cash book. Munimo ConstructPro is the contractor’s ERP for bills, GST and TDS. Munimo AI answers questions from your own records. Munimo Hand, in early access, does jobs on a phone.'],
  ['Must I take all of them?', 'No. Most start with Workforce or Khata. Munimo AI comes inside both.'],
  ['Which attendance app works for Indian Railways contract staff?', 'Munimo Workforce is used on Indian Railways contracts for bedroll attendants, on-train cleaning (OBHS), station duty and track staff. It checks the boarding station and destination by GPS against the train’s own route, works with no signal on moving trains, and pays by the days the train ran.'],
  ['Does it work on construction sites?', 'Yes. Site fences approved by the office, a supervisor’s phone that marks a whole crew by face, random re-checks during the shift, night shifts and 24-hour sites.'],
  ['How much does it cost?', 'Workforce is ₹55 to ₹85 a worker a month depending on team size, plus 18% GST. The smallest plan is ₹6,500 a month for up to 76 workers. It can also be bought once as a perpetual licence. Exact prices for every size are on the pricing page.'],
  ['Does my data go to an outside AI company?', 'No. Munimo AI runs on our own server, or on yours if you keep Munimo there. It reads only what the signed-in person may already see.'],
];
const WF_FAQ = [
  ['Do workers need a smartphone each?', 'No. A supervisor’s phone can mark his whole crew by face. Men with their own phones can mark themselves.'],
  ['What if there is no network on the train?', 'Everything is recorded on the phone first and sent when the network returns — hours or days later. Nothing is lost.'],
  ['Can someone mark attendance with a photo or video?', 'The camera asks for a blink and checks for screens and photos. A caught attempt reaches your office bell with the picture.'],
  ['Where is the data kept?', 'On our cloud in India, or on your own server. It is yours — export to Excel at any time.'],
  ['How do updates reach the phones?', 'Most updates arrive silently over the internet. A rare new app version is one tap to install, and nothing on the phone is lost.'],
];

const quoteCard = (c) => `<div class="card quote"><q>${esc(c.quote)}</q><div class="who"><i>${esc(c.initials)}</i><div><b>${esc(c.name)}</b><span>${esc(c.role)}, ${esc(c.sector)}</span></div></div></div>`;
export const faq = (list) => `<div class="qa">${list.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</div>`;
export const facts = (l) => `<ul class="facts">${l.map(([h, p]) => `<li><b>${h}</b><span>${p}</span></li>`).join('')}</ul>`;
export const list = (l) => `<ul class="list">${l.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul>`;
export const top = (h, p, go = '') => `<div class="top"><h2>${h}</h2><div><p class="lead">${p}</p>${go ? `<div class="go">${go}</div>` : ''}</div></div>`;
export const btn = (href, label, kind = 'p') => `<a class="btn btn-${kind}" href="${href}">${label}</a>`;
const VIDEO = { '@type': 'VideoObject', name: 'Munimo Workforce: the real product in 3 minutes', description: 'A worker’s phone and the office dashboard side by side: train duty with face and GPS, a photo held up to the camera caught, no signal, and payroll.', thumbnailUrl: SITE.domain + '/assets/video/demo-wide.jpg', contentUrl: SITE.domain + '/assets/video/demo-wide.mp4', uploadDate: '2026-12-14', duration: 'PT3M26S', publisher: ORG };
/* Munimo Hand at work: made from the phone's own pictures of job 11, 30 Dec 2026. */
const SECS = 40; // the film's length: change it with the film
const HAND_FILM = { '@type': 'VideoObject', name: 'Munimo Hand: one job on a real phone', description: 'After one Start, Munimo Hand opens a railway tender on a real phone, types its value into a calculator, fills a form, and refuses to press Send because it was not on the card.', thumbnailUrl: SITE.domain + '/assets/video/hand.jpg', contentUrl: SITE.domain + '/assets/video/hand.mp4', embedUrl: 'https://www.youtube.com/embed/6VlQ0j01kq0', uploadDate: '2026-12-30', duration: `PT${SECS}S`, publisher: ORG };
const handFilm = `<figure class="tall"><video src="/assets/video/hand.mp4" poster="/assets/video/hand.jpg" controls playsinline preload="none" width="1080" height="1920" aria-label="Film, ${SECS} seconds, with sound: Munimo Hand does one job on a real phone"></video></figure>`;
const FILM_SAYS = 'One real job on our own phone, 30 December 2026, shown with the phone’s own pictures. The waiting is cut and the steps are put in order. The voice is a computer’s.';
const caught = `<div class="caught" role="img" aria-label="Eight real attempts, blurred, each marked Refused">${Array.from({ length: 8 }, (_, i) => `<figure><div class="ct" style="background-position:${((i % 4) * 33.333).toFixed(2)}% ${i < 4 ? 0 : 100}%"></div><figcaption>Refused</figcaption></figure>`).join('')}</div>`;
const tried = (say) => `<section class="sec dark"><div class="wrap tried"><div class="head"><h2>They tried. The phone said no.</h2><p class="lead">${say}</p></div>${caught}</div></section>`;
const said = `<blockquote><p class="feat-q">“${esc(CLIENTS[0].quote)}”</p><footer class="who"><i>${CLIENTS[0].initials}</i><div><b>${esc(CLIENTS[0].name)}</b><span>${esc(CLIENTS[0].role)}, ${esc(CLIENTS[0].sector)}</span></div></footer></blockquote>`;
/* The market, by kind of product (no company names). Prices are the published
   ones as listed in December 2026, before GST, worked out per worker per month;
   what each kind does and lacks is from the owner's competitor research. Prices
   change: re-check before quoting them in a deal. */
const MKT = ['Face attendance app for contract staff', 'Staff attendance and payroll app', 'GPS tracker for field staff', 'Time-tracking kiosk app'];
const CMP = [
  ['Price a worker a month', ['m', 'About ₹55–60 for 200 workers (₹69,000 a year base fee)'], ['m', 'About ₹58; ₹117 with face kiosk; about ₹500 more for live GPS'], ['m', '₹270–575'], ['m', 'Free basic; paid about ₹220–970, priced in dollars'], '₹55–85, everything below included'],
  ['Catches a photo or screen held up', ['y', 'Yes'], ['n', 'No on-phone check'], ['n', 'No face check'], ['m', 'Only on some iPhones'], 'Yes, on budget Android phones'],
  ['One supervisor phone for a crew with no phones', ['y', 'Shared kiosk'], ['m', 'Kiosk device you buy'], ['n', 'Every worker needs a smartphone'], ['y', 'Shared kiosk'], 'Yes, and men are re-checked during the shift'],
  ['Train duty, boarding to destination', ['n', 'No'], ['n', 'No'], ['n', 'No'], ['n', 'No'], 'Paid by the train’s own running days'],
  ['Location switched off on duty', ['n', 'Not rung'], ['n', 'Not rung'], ['m', 'Shown in a report'], ['n', 'Not rung'], 'His phone is rung until it is back on'],
  ['Payroll with EPF, ESI and bank file', ['n', 'Exports timesheets'], ['y', 'Yes'], ['n', 'No'], ['n', 'No Indian payroll'], 'Yes, from proven duty only'],
];
const mark = { y: '✓', n: '✕', m: '~' };
const compare = `<div class="cmp mkt" role="table" aria-label="Munimo compared with four kinds of product on the market">
  <div class="cmp-r cmp-h" role="row"><span role="columnheader"></span>${MKT.map((m) => `<span role="columnheader">${m}</span>`).join('')}<span role="columnheader">Munimo</span></div>
  ${CMP.map(([k, ...cols]) => { const mine = cols.pop(); return `<div class="cmp-r" role="row"><span role="rowheader">${k}</span>${cols.map((c, i) => `<span role="cell" data-k="${MKT[i]}"><i class="${c[0]}" aria-hidden="true">${mark[c[0]]}</i>${c[1]}</span>`).join('')}<span role="cell" data-k="Munimo"><i class="y" aria-hidden="true">✓</i>${mine}</span></div>`; }).join('')}
</div>
<p class="cap">Kinds of product contractors already use, at their published prices in December 2026, before GST. Prices change; ask each seller.</p>`;
const PZ = JSON.stringify(SLABS.map((s) => ({ name: s.name, max: s.max === Infinity ? 1e9 : s.max, mf: s.monthFloor, mr: s.monthRate, yf: s.yearFloor, yr: s.yearRate, setup: s.setup, lic: s.licence, amc: s.amc })));
const pricer = (id) => `<div class="pz" data-pz='${PZ}' id="${id}">
  <div class="pz-in">
    <span class="pz-q">How many workers?</span>
    <div class="pz-n"><span data-o="w">200</span><small>workers</small></div>
    <input class="range" type="range" min="10" max="1500" step="10" value="200" aria-label="Number of workers">
    <div class="marks">${[50, 100, 200, 500, 1000].map((n) => `<button type="button" data-w="${n}">${n}</button>`).join('')}</div>
    <div class="ways" role="group" aria-label="How you pay">
      <button type="button" class="way" data-m="m" aria-pressed="true"><span><b>Pay every month</b><span>Stop any time</span></span><em data-o="em-m"></em></button>
      <button type="button" class="way" data-m="y" aria-pressed="false"><span><b>Pay once a year</b><span>Costs less</span></span><em data-o="em-y"></em></button>
      <button type="button" class="way" data-m="l" aria-pressed="false"><span><b>Buy it once</b><span>Own the licence</span></span><em data-o="em-l"></em></button>
    </div>
  </div>
  <div class="pz-out" aria-live="polite">
    <span class="pz-q">Your price</span>
    <div class="big-p" data-o="big">₹15,000<small>/month</small></div>
    <p class="gst" data-o="gst"></p>
    <span class="per-day" data-o="day"></span>
    <p class="pz-note" data-o="setup"></p>
    <ul class="incl"><li>Worker app + office</li><li>Payroll, EPF/ESI, bank file</li><li>Face, GPS, works offline</li><li>Support and updates</li></ul>
    <a class="btn btn-p btn-lg" href="/contact.html?p=Workforce">Get this exact quote</a>
  </div>
</div>`;

const film = `<div class="film" data-yt="RXZDZ7Rdojk" role="button" tabindex="0" aria-label="Play the Munimo film on YouTube">
    <img src="https://i.ytimg.com/vi/RXZDZ7Rdojk/maxresdefault.jpg" alt="The Munimo film: workforce management for every kind of duty" width="1280" height="720" loading="lazy" decoding="async" onerror="this.src='https://i.ytimg.com/vi/RXZDZ7Rdojk/hqdefault.jpg'">
    <div class="play"><span></span></div><div class="vt">The film</div>
  </div>`;
const reel = `<figure class="reel" data-loop>
    <video src="/assets/video/demo-wide.mp4" poster="/assets/video/demo-wide.jpg" muted loop playsinline preload="none" width="1280" height="720" aria-label="The real product, 3:26: a worker’s phone beside the office dashboard"></video>
    <div class="bar"><button class="btn btn-s" type="button" data-sound>Watch with sound</button><button class="btn btn-s" type="button" data-loop-toggle>Pause</button></div>
  </figure>`;
const walk = `<figure class="shot loop walk" data-loop><video poster="/assets/video/ai-walk.jpg" muted loop playsinline preload="none" width="1280" height="800" aria-label="Recording, 11 seconds: the question is typed in Hindi, Munimo AI opens the Sites page, sets the dates and downloads the Excel register"><source media="(max-width: 48rem)" src="/assets/video/ai-walk-n.mp4" type="video/mp4"><source src="/assets/video/ai-walk.mp4" type="video/mp4"></video><div class="bar"><button class="btn btn-s" type="button" data-loop-toggle>Pause</button></div></figure>`;

/* ═══ WHAT IS NEW: the month, day by day (build/news-data.mjs) ═══ */
const days = [...new Set(NEWS.map(([d]) => d))], MONTH = new Date(days[0] + 'T00:00:00Z').toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const url = (h) => /^https:/.test(h) ? h : '/' + h.replace(/index\.html$/, '');
const newsItem = ([, c, n, t, s, h]) => `<li><span class="tag ${c}">${n}</span><h3>${h ? `<a href="${url(h)}">${t}</a>` : t}</h3><p>${s}</p></li>`;
const newsBand = `<section class="sec chap mist"><div class="wrap">
  ${top(`${NEWS.length} new things in one month.`, `Here are the latest three. ${MONTH} stands on its own page, day by day.`, btn('/whats-new.html', 'See the whole month') + btn('/labs.html', 'Open Munimo Labs', 's'))}
  <ul class="nw-i nw-3">${NEWS.filter((n, i, l) => l.findIndex((m) => m[1] === n[1]) === i).slice(0, 3).map(newsItem).join('')}</ul>
</div></section>`;
/* ═══ HOME ═════════════════════════════════════════════════════════════ */
const home = {
  meta: { path: 'index.html', js: 'stage.js', title: 'Attendance app for railway and labour contractors: Munimo',
    desc: 'For contractors in India: face and GPS attendance at every site and train, wages with EPF and ESI, a cash book and GST bills. From ₹55 a worker a month.', schema: [WF_APP, AI_APP, KH_APP, CP_APP, HAND_APP, faqLd(HOME_FAQ)] },
  body: `
${opener(`<h1>Every worker on duty, on one screen.</h1>
    <p class="lead">Munimo is the attendance and payroll app for railway and labour contractors in India. Every duty is proven by face and place. With a cash book, GST bills, and an AI that answers from your own records.</p>
    <div class="acts"><a class="btn btn-p btn-lg" href="/contact.html">Book a demo</a><a class="btn btn-s btn-lg" href="https://live.munimo.online/">Try the live demo</a></div>`)}

<nav class="five" aria-label="Five products, five questions">${PRODUCTS.map(([, n, c, q], i) => `<a class="${c}" href="#${['workforce', 'ai', 'khata', 'constructpro', 'hand'][i]}">${SIGNS[i]}<q>${q}</q><span><b>${n}</b> ${['attendance and payroll', 'answers from your records', 'the cash book', 'bills, GST, site profit', 'early access'][i]}</span></a>`).join('')}</nav>

${whoFor}

<section class="sec"><div class="wrap"><div class="head"><h2>One record. Four people stop asking.</h2></div>
  ${facts([['The owner', 'Opens one page: who is on duty, what today costs, what needs an answer, which site loses money.'], ['The supervisor', 'Marks a crew in a few seconds each, with one phone, in a language they read. No register to fill at night.'], ['The accountant', 'Gets wages, EPF, ESI, slips and the bank file from days that are already proven. Then closes the month.'], ['The worker', 'Sees the duty on the phone and every paid day on the slip: the train or the site, time in, time out, amount.']])}
</div></section>

${stage(`<h2><span>Every train and every site,</span> <span>live on the map.</span></h2>`)}

<section class="sec chap mist" id="workforce"><div class="wrap">
  ${top('From a face to a salary slip.', 'One duty on a phone, and the month’s wages build up from it. This is the whole way, in four pictures.', btn('/workforce.html', 'See Workforce') + btn('/workforce.html#watch', 'Watch 3 minutes', 's'))}
  ${story}
  <p class="cap">${SAMPLE}</p>
</div></section>

${tried('Real attempts from a live contract: a photo or a screen held up in place of a face. Your office gets the clear picture, with the name.')}

<section class="sec chap dark c-ai" id="ai"><div class="wrap">
  ${top('Ask it the way you ask your accountant.', 'Hindi, English or both in one line. Munimo AI reads your own records and shows the figure with where it came from. Press a question.', btn('/munimo-ai.html', 'See Munimo AI'))}
  ${ask}
  ${facts([['It saves nothing by itself', 'An entry waits on its card until you press the button.'], ['Your data stays home', 'It runs on our server or yours. No outside AI company gets it.'], ['It comes inside', 'Workforce and Khata have it already, with no charge per question.']])}
</div></section>

<section class="sec chap dark c-kh" id="khata"><div class="wrap">
  ${top('Type one line. The entry is ready.', 'Khata is your cash book, on the phone and the computer. Write what happened the way you would say it. Then press Save and watch the balance.', btn('/cash-book.html', 'See Khata'))}
  ${book}
  ${facts([['Every account, one balance', 'Cash in hand and each bank, to the rupee.'], ['The bank statement is matched', 'What the bank says and what the book says, line by line.'], ['The month can be closed', 'After that nobody changes an old entry quietly.']])}
</div></section>

<section class="sec chap c-cp" id="constructpro"><div class="wrap">
  ${top('Five sites. One is losing money.', 'ConstructPro puts every bill, purchase, wage and subcontractor against its site, and works out GST and TDS from the same entries. Press a site.', btn('/full-erp.html', 'See ConstructPro'))}
  ${profit}
  <p class="cap">Figures from ConstructPro’s own report for a made-up company.</p>
</div></section>

<section class="sec dark c-hand" id="hand"><div class="wrap hx">
  <div class="hx-t"><h2>One Start. Then it works your phone.</h2><p class="lead" style="margin-top:20px">Tell Munimo Hand the job. It shows a card with the apps it may touch and the buttons it may press. You press Start once, and it opens, types and presses by itself.</p>
    <ul class="ticks"><li><b>It stops when you say stop.</b> The red button stays on the screen.</li><li><b>Banks and passwords are closed to it.</b> You sign in yourself.</li><li><b>You get the whole story,</b> line by line, afterwards.</li></ul>
    <div class="acts">${btn('/munimo-hand.html', 'See Munimo Hand')}${btn('/munimo-hand.html#film', 'Watch the film', 's')}</div>
    <p class="cap">Early access by invitation. Here you see a job it did for us.</p></div>
  ${job}
</div></section>

${tenderBand()}

<section class="sec"><div class="wrap">${said}</div></section>

<section class="sec mist" id="price"><div class="wrap">
  <div class="head"><h2>₹55 to ₹85 a worker, for the whole month.</h2><p class="lead">About ₹2.50 a day for Workforce with Munimo AI inside. Move the slider to your number.</p></div>
  ${pricer('home-pz')}
</div></section>

${langWall}

${newsBand}

<section class="sec"><div class="wrap faq-w"><h2>Plain answers.</h2>${faq(HOME_FAQ)}</div></section>
${cta('See it on your own team.')}`,
};

/* ═══ WORKFORCE ════════════════════════════════════════════════════════ */
const wf = {
  meta: { path: 'workforce.html', title: 'Attendance and payroll app for contract workers: Munimo Workforce',
    desc: 'Attendance for train, station, site and track crews: face check, GPS at the right place, works offline. Live office dashboard, payroll, EPF/ESI and bank file from proven duty.', schema: [WF_APP, faqLd(WF_FAQ), VIDEO] },
  body: `
<section class="hero dark pic">${heroPic('station')}<div class="wrap hx">
  <div class="hx-t"><h1>Attendance you can show an auditor.</h1>
    <p class="lead">For people on trains, at stations, on sites and on the track, where a signed register proves nothing.</p>
    <div class="acts"><a class="btn btn-p btn-lg" href="/contact.html?p=Workforce">Book a demo</a><a class="btn btn-s btn-lg" href="#watch">Watch 3 minutes</a></div></div>
  <img src="/assets/shots/wf-phones.webp" alt="Two screens of the Munimo app: a supervisor’s home with the attendance kiosk, and Duties at my site listing train runs and their crews" width="1200" height="1010" fetchpriority="high">
</div></section>

<section class="sec chap mist"><div class="wrap">
  ${top('The whole company, the moment you open it.', 'Four pages the office lives in. Press one.')}
  ${tour}
  <p class="cap">${SAMPLE}</p>
</div></section>

<section class="sec"><div class="wrap split slip">
  <figure class="shot"><img src="/assets/p/st-slip.webp" alt="A salary slip: 15 days at 620 rupees, 9,300 to pay, and a register with each day, train, time in and time out" width="1100" height="847" loading="lazy" decoding="async"></figure>
  <div><h2>Every rupee has a day behind it.</h2><p class="lead" style="margin-top:20px">A train duty is paid by the days the train’s own timetable takes. The slip shows each one, so nobody has to argue on pay day.</p>
    <ul class="ticks"><li>EPF, ESI, overtime, leave and advances worked out</li><li>PF and ESI files for the portals, and the bank file</li><li>The worker sees the slip on the phone</li></ul></div>
</div></section>

${tried('Photos and screens held up in place of a face, from a live contract. Blurred here; your office sees them clearly, with the name.')}

<section class="sec"><div class="wrap faq-w"><h2>Set to the way your work runs.</h2>
  ${list([
    ['Bedroll and on-train cleaning', 'Boarding to destination by GPS and the train’s own route. Paid by the days the train ran.'],
    ['Stations and sanitation', 'Shifts inside the station fence, random face checks, posts that run round the clock.'],
    ['Construction and workshops', 'Fences you approve, any shape. One supervisor phone for the crew. Night shifts.'],
    ['Track patrol', 'Walked on the mapped rail section, with the face and the trail.'],
    ['Security, housekeeping, offices', 'Fixed posts at the client’s place, and a register for the client’s bill.'],
    ['Supervisors', 'They mark, re-check, enrol and end a crew’s duty by face. A phone whose Location is off is rung.'],
  ])}
</div></section>

<section class="sec dark" id="watch"><div class="wrap">
  <div class="head"><h2>See it work, then decide.</h2><p class="lead">First the film. Then the real product: a worker’s phone and the office side by side.</p></div>
  <div class="films">${film}${reel}</div><p class="cap">${REAL}</p>
</div></section>

<section class="sec mist"><div class="wrap">
  <div class="head"><h2>What else is on the market.</h2><p class="lead">Four kinds of product contractors already use. Each does part of the job.</p></div>
  ${compare}
</div></section>
<section class="sec"><div class="wrap faq-w"><h2>Questions contractors ask</h2>${faq(WF_FAQ)}</div></section>
${cta()}`,
};

/* ═══ MUNIMO AI ════════════════════════════════════════════════════════ */
const AI_FAQ = [
  ['What does Munimo AI cost?', 'It comes inside Munimo Workforce and Munimo Khata. There is no charge per question.'],
  ['Does my data go to ChatGPT or another AI company?', 'No. Munimo AI runs on our own server, or on yours if you keep Munimo there. The figures are counted by Munimo itself, from your own records.'],
  ['Which languages does it understand?', 'English, Hindi written in English letters, and both mixed in one line. It answers the way you ask.'],
  ['Can it change something by mistake?', 'It shows a card first. Nothing is saved, paid or ended until a person presses the button, and that person needs the same rights as for doing it by hand.'],
  ['What if it does not understand me?', 'It asks back. When you pick what you meant, it remembers that for your office.'],
  ['Can we have Munimo AI for our own software?', 'Ask us. We can teach it the words and records of another system as a custom project.'],
];
const ai = {
  meta: { path: 'munimo-ai.html', title: 'Munimo AI: ask your attendance, wages and cash book',
    desc: 'Ask your own records in Hindi, Hinglish or English. Munimo AI answers with the figure, opens the page and makes the Excel. No data goes to an outside AI company.', schema: [AI_APP, faqLd(AI_FAQ)] },
  body: `
<section class="hero dark c-ai"><div class="wrap">
  <h1>Just ask.</h1>
  <p class="lead">Your attendance, wages and cash book answer in the words you use. Press a question and see what Munimo AI said.</p>
  <div style="margin-top:clamp(30px,4vw,56px)">${ask}</div>
  <p class="cap">Real answers, word for word, from a made-up company.</p>
</div></section>

<section class="sec chap mist"><div class="wrap">
  ${top('Or let it do the clicking.', '“December ka attendance register excel me nikalo.” It goes to the page, sets the dates, and the Excel is in your downloads. You watch, and Stop is always there.', btn('/contact.html?p=Munimo%20AI', 'See it live'))}
  ${walk}
  <p class="cap">An 11-second recording of the real product, at its real speed, on a made-up company.</p>
</div></section>

<section class="sec"><div class="wrap faq-w"><h2>Things people ask it.</h2>
  ${list([
    ['Who and where', 'Who is on duty now. Who did not come today. Which train is late.'],
    ['Wages', 'What each site cost in December. How many duties a worker did. What one train’s crew cost.'],
    ['Money', 'How much went on cement. Which site burns the diesel. What is in the bank.'],
    ['Side by side', 'This month against last month. Every site in one list, dearest first.'],
    ['Do it for me', 'Write the entry. Open the page with the filters set. Make the register in Excel or PDF.'],
  ])}
</div></section>

<section class="sec dark"><div class="wrap">
  <div class="head"><h2>It works in your office, by your rules.</h2></div>
  ${facts([['It sees what you may see', 'A person who cannot open Payroll gets no wages from the AI either.'], ['The computer counts', 'Every figure is the page’s own figure. The AI never makes one up.'], ['You press, then it happens', 'Entries, leave and ending a duty wait on a card for your button.'], ['It learns your words', 'Show it once what you meant. The next time it knows.'], ['It runs at home', 'On our server or on yours. Your questions are not sold and train nobody else’s AI.'], ['No meter', 'You are not charged by the question. The price of the plan stays the same.']])}
</div></section>

<section class="sec mist"><div class="wrap faq-w"><h2>Straight answers.</h2>${faq(AI_FAQ)}</div></section>
${cta('Ask it about your own work.', 'A 20-minute call with the real product open. You ask, it answers.')}`,
};

/* ═══ KHATA ════════════════════════════════════════════════════════════ */
const KH_FAQ = [
  ['Is Khata an app or a website?', 'It opens in the browser, on a phone and on a computer, and shows the same book on both.'],
  ['Can two people write in the same book?', 'Yes, each with their own login. Every entry’s number carries the initials of whoever made it.'],
  ['Does it work with Munimo Workforce?', 'Yes. Both sit behind one login, and you move from one to the other with one press.'],
  ['What if I need GST and bills later?', 'That is ConstructPro. Your cash book comes along.'],
];
const khata = {
  meta: { path: 'cash-book.html', title: 'Munimo Khata: the site cash book on your phone',
    desc: 'Every rupee in and out, by site, person and head. Type an entry in one line, match the bank statement, count the cash and close the month. On the phone and the computer.', schema: [KH_APP, faqLd(KH_FAQ)] },
  body: `
<section class="hero dark c-kh"><div class="wrap hx">
  <div class="hx-t"><h1>Your cash book, on your phone.</h1>
    <p class="lead">Every rupee in and out, by site, by person, by head. Written the moment it moves.</p>
    <div class="acts"><a class="btn btn-p btn-lg" href="/contact.html?p=Khata">Get Khata</a><a class="btn btn-s btn-lg" href="/pricing.html">Pricing</a></div></div>
  <div style="display:flex;gap:18px;justify-content:center;align-items:flex-start">${phoneShot('kh-book-n', 'The cash book on a phone: balances on top, one line to type an entry, and the entries of the day')}<div style="margin-top:52px;flex:0 1 270px;min-width:0">${phoneShot('kh-dash-n', 'The cash book’s dashboard on a phone: balance, money in and money out')}</div></div>
</div></section>

<section class="sec chap"><div class="wrap">
  ${top('Type one line. The entry is ready.', 'The amount, the head, the name and the account are filled in for you. Add the site, press Save, and every balance moves with it. Try it.')}
  ${book}
  <p class="cap">What the real entry line made of these three sentences, in a made-up company’s book.</p>
</div></section>

<section class="sec mist"><div class="wrap faq-w"><h2>Closed to the rupee.</h2>
  ${list([
    ['Match the bank statement', 'Give it the bank’s file. It pairs line by line and shows what is left over on either side.'],
    ['Count the cash', 'Type what is in the drawer tonight. The difference is there at once.'],
    ['Close the month', 'A closed month stays closed. Old entries cannot be changed quietly.'],
    ['Rent and salaries repeat', 'Monthly entries come up by themselves and wait for your yes.'],
    ['Cheques and vouchers', 'A cheque waits in its own list until you mark it passed. Any entry prints as a voucher.'],
    ['Ask it', 'Munimo AI is inside: “diesel kis site pe zyada gaya”.'],
  ])}
</div></section>

<section class="sec chap"><div class="wrap">
  ${top('Where did it all go?', 'Money in, money out and the balance, by month, by site and by head.')}
  ${screen('kh-dash', 'The cash book’s dashboard: balance, money in, money out and the trend')}
</div></section>
<section class="sec mist"><div class="wrap faq-w"><h2>Before you ask.</h2>${faq(KH_FAQ)}</div></section>
${cta('Close every day to the rupee.', 'A 20-minute call with the real book open, on your kind of entries.')}`,
};

/* ═══ CONSTRUCTPRO ═════════════════════════════════════════════════════ */
const cpShot = (f, alt, w, h) => `<figure class="shot${w > 1500 ? ' crop' : ''}"><img src="/assets/p/${f}.webp" alt="${esc(alt)}" width="${w}" height="${h}" decoding="async" loading="lazy"></figure>`;
const erp = {
  meta: { path: 'full-erp.html', title: 'Munimo ConstructPro: contractor ERP for RA bills, GST and TDS',
    desc: 'Running-account bills, retention, GST returns, TDS 194C, purchases, stock, subcontractors and site-wise P&L in one system built for Indian contractors.', schema: [CP_APP] },
  body: `
<section class="hero c-cp"><div class="wrap">
  <h1>Which site makes money?</h1>
  <p class="lead">RA bills, GST, TDS, purchases, stock, subcontractors and the profit of every site, in one book.</p>
  <div class="acts"><a class="btn btn-p btn-lg" href="/contact.html?p=ConstructPro">Book a demo</a><a class="btn btn-s btn-lg" href="/pricing.html#erp">See pricing</a></div>
  <div style="margin-top:clamp(34px,5vw,68px)">${profit}</div>
  <p class="cap">Press a site. The figures are ConstructPro’s own report for a made-up company.</p>
</div></section>

<section class="sec chap"><div class="wrap">
  ${top('GST, worked out while you bill.', 'GSTR-1 and 3B come from the invoices and purchases you already entered. Send the portal’s own JSON, or Excel to your CA.')}
  <div class="two"><div>${cpShot('cp-gst', 'GSTR-1 in ConstructPro: ten invoices, taxable value 3,12,50,000 and GST 56,25,000, client by client', 1240, 1063)}<p class="cap">GSTR-1, invoice by invoice.</p></div><div>${cpShot('cp-gst3b', 'GSTR-3B in ConstructPro: tax on sales, input credit and the GST to pay', 1240, 1063)}<p class="cap">GSTR-3B, down to what is payable.</p></div></div>
</div></section>

<section class="sec chap dark"><div class="wrap">
  ${top('Who owes you, and since when.', 'Every bill with its client, its date, what came in and what is still open.')}
  ${cpShot('cp-invoices', 'ConstructPro sales invoices: each bill with its client, project, dates, amount, what was paid and what is still open', 1600, 772)}
  <p class="cap">Real screens from the product, with sample data.</p>
</div></section>

<section class="sec mist"><div class="wrap split">
  <div><h2>What needs you today.</h2><p class="lead" style="margin-top:20px">Bills past their date, payments to make, money to collect. The first page says it before anybody calls.</p></div>
  <figure class="shot port"><img src="/assets/p/cp-today.webp" alt="ConstructPro’s Today page: in the bank, to collect, to pay, and what is overdue" width="1210" height="1341" loading="lazy" decoding="async"></figure>
</div></section>

<section class="sec"><div class="wrap faq-w"><h2>The contractor’s whole office.</h2>
  ${list([
    ['RA bills and retention', 'Running-account bills, retention money and what each client still owes.'],
    ['GST and TDS', 'GSTR-1 and 3B, input credit, TDS 194C and its challans.'],
    ['Purchases and stock', 'Purchase orders, vendor bills and material by site.'],
    ['Subcontractors', 'Their work, their bills, their TDS.'],
    ['Labour', 'Muster rolls, wages and advances.'],
    ['Profit by site', 'Revenue, material, labour and what is left, site against site.'],
  ])}
</div></section>
${cta('Bill on time. File on time.', 'A 20-minute call with the real product open, on your kind of bills.')}`,
};

/* ═══ MUNIMO HAND ══════════════════════════════════════════════════════ */
const HAND_FAQ = [
  ['Can I buy it today?', 'No. We use it ourselves and are opening it to a few people by invitation. Ask, and we call you.'],
  ['Which phones?', 'Android 11 and newer. iPhones do not allow an app to work other apps.'],
  ['What is the brain behind it?', 'Today it is Claude, an AI by Anthropic, under our own account. Munimo Hand is made by us; Anthropic has no part in it.'],
  ['Is it on the Play Store?', 'No. Google does not accept apps there that plan and press by themselves in other apps. Our plan for companies is their own office phones, with fixed jobs set in advance.'],
  ['What can it never do?', 'Open bank and payment apps, read or write a password, read SMS, or change the phone’s settings. If it is not on the card, it is not pressed.'],
  ['Does somebody see my screen?', 'It works only while a job runs, and only in the apps on the card. Our server keeps no picture of your screen.'],
];
const hand = {
  meta: { path: 'munimo-hand.html', title: 'Munimo Hand: an app that does the work on your phone',
    desc: 'Tell Munimo Hand the job and press Start once. It opens the apps on its card, types and presses by itself, and tells you the whole story. Early access by invitation.', schema: [HAND_APP, HAND_FILM, faqLd(HAND_FAQ)] },
  body: `
<section class="hero dark c-hand"><div class="wrap hx">
  <div class="hx-t"><h1>One Start. It does the rest.</h1>
    <p class="lead">Uploading, renaming, posting, filling the same form again. Munimo Hand does it on your own phone, in the apps you already use.</p>
    <div class="acts"><a class="btn btn-p btn-lg" href="/contact.html?p=Munimo%20Hand">Ask for early access</a></div>
    <p class="cap">Not on sale yet. Press Start on the phone to see a job it did for us.</p></div>
  ${job}
</div></section>

<section class="sec dark" id="film"><div class="wrap hx">
  <div class="hx-t"><h2>Watch it work. Then watch it refuse.</h2>
    <p class="lead" style="margin-top:20px">It finds a railway tender, types the value into a calculator and fills a form. Then it comes to Send, and Send was not on its card.</p>
    <p class="cap">${FILM_SAYS}</p></div>
  ${handFilm}
</div></section>

<section class="sec mist"><div class="wrap faq-w"><h2>One job, start to end.</h2>
  <ol class="list">
    <li><h3>You say it</h3><p>Write or speak: “Put these four films on YouTube, one every day at midnight.”</p></li>
    <li><h3>It shows its card</h3><p>Which apps it will touch, and which buttons it may press. This is the only question it asks.</p></li>
    <li><h3>It works</h3><p>It opens, types, scrolls and presses. A red STOP stays on the screen the whole time.</p></li>
    <li><h3>You sign in, when it comes to that</h3><p>It hands the phone back to you, waits, and goes on when you are in.</p></li>
    <li><h3>It tells the story</h3><p>Every step it took, and what it did not do and why. Then it goes to sleep until the next job.</p></li>
  </ol>
</div></section>

<section class="sec dark"><div class="wrap">
  <div class="head"><h2>Closed doors, for good.</h2><p class="lead">An app that can press buttons must have places it cannot go. These are built in, and no job opens them.</p></div>
  ${facts([['Money', 'Bank apps, UPI apps and payment pages.'], ['Passwords and codes', 'It neither reads nor writes them. SMS is closed too.'], ['Your phone’s settings', 'And the questions the phone itself asks you.'], ['Anything off the card', 'Send, delete, publish: pressed only if the card said so before you pressed Start.']])}
</div></section>

<section class="sec"><div class="wrap faq-w"><h2>What it is meant for.</h2>
  ${list([
    ['The office phone', 'The daily work that lives only in apps: uploads, listings, renaming, filling the same form again.'],
    ['The owner’s phone', 'The ten small things that eat an hour in the evening.'],
    ['Company phones, later', 'Fixed jobs, set in advance by the office, on phones the company owns.'],
  ])}
</div></section>
<section class="sec mist"><div class="wrap faq-w"><h2>Honest answers.</h2>${faq(HAND_FAQ)}</div></section>
<section class="cta"><div class="wrap cta-in"><div><h2>Which job would you give it?</h2><p class="lead">Tell us in one line. We pick the first users by the jobs they bring.</p></div><div class="acts"><a class="btn btn-p btn-lg" href="/contact.html?p=Munimo%20Hand">Ask for early access</a></div></div></section>`,
};

/* ═══ PRICING ══════════════════════════════════════════════════════════ */
const pricing = {
  meta: { path: 'pricing.html', title: 'Munimo pricing — Workforce from ₹6,500 a month',
    desc: 'Move one slider to your number of workers and see your Munimo price, with GST. Pay monthly, yearly or buy the licence once.', schema: [WF_APP, CP_APP, faqLd(TERMS)] },
  body: `
<section class="hero dark center" style="padding-bottom:clamp(40px,5vw,72px)"><div class="wrap">
  <span class="eyebrow">Pricing</span><h1 data-split>Your price. <em>No maths.</em></h1>
  <p class="lead">Move the slider to your number of workers. That’s it.</p>
</div></section>
<section class="sec-tight"><div class="wrap">
  ${pricer('pz')}
  <p class="cap center">Munimo Workforce. Prices exclude 18% GST; the line under each price includes it.</p>
</div></section>
<section class="sec-tight" id="erp"><div class="wrap">
  <div class="head center"><span class="eyebrow">Munimo ConstructPro</span><h2 style="font-size:clamp(32px,4vw,52px)">Bills, GST and site P&amp;L. <em>Three sizes.</em></h2></div>
  <div class="plans">${CONSTRUCTPRO.map((p, i) => `<div class="card plan rv${i === 1 ? ' pop' : ''}">${i === 1 ? '<span class="badge">Most chosen</span>' : ''}<h3>${esc(p.name)}</h3><span class="band">${esc(p.band)}</span>
    <span class="amt">${inr(p.monthly)}<small>/month</small></span><span class="tot">${inr(p.monthly * 1.18)} with GST</span>
    <ul><li>Or buy once: ${inr(p.licence)}</li><li>Setup ${inr(p.setup)}, one time</li><li>RA bills, GST, TDS, site P&amp;L</li></ul>
    <a class="btn ${i === 1 ? 'btn-p' : 'btn-s'}" href="/contact.html?p=ConstructPro">Choose this</a></div>`).join('')}</div>
  <p class="center muted" style="margin-top:18px;font-size:15px">Take Workforce and ConstructPro together: <b>25% off ConstructPro</b>.</p>
</div></section>
<section class="sec-tight"><div class="wrap" style="max-width:860px">
  <h2 style="font-size:28px;margin-bottom:14px">Add-ons</h2>
  <table class="tbl"><thead><tr><th>Add-on</th><th>Price</th><th>Billed</th></tr></thead><tbody>${ADDONS.filter(([a]) => !/WhatsApp|SMS/i.test(a)).map(([a, p, b]) => `<tr><td>${esc(a)}</td><td data-label="Price">${esc(p)}</td><td data-label="Billed">${esc(b)}</td></tr>`).join('')}</tbody></table>
  <div style="margin-top:40px">${faq(TERMS.map(([q, a]) => [q, esc(a)]))}</div>
</div></section>
${cta('Want it in <em>writing?</em>', 'Tell us your headcount. We send the exact quote, with GST, the same day.')}`,
};

/* ═══ CUSTOM SOFTWARE ══════════════════════════════════════════════════ */
const custom = {
  meta: { path: 'custom-software.html', title: 'Custom software by Awdhex Technologies',
    desc: 'Software built around how your business works — clinics, schools, HR firms, retailers and contractors. Changes in days, with AMC included.', schema: [{ '@type': 'Service', name: 'Custom software development', provider: ORG, areaServed: 'IN', serviceType: 'Custom business software' }] },
  body: `
<section class="hero dark center pic">${heroPic('workshop')}<div class="wrap">
  <span class="eyebrow">Custom software · Awdhex Technologies</span>
  <h1 data-split>Built around how you <em>actually</em> work.</h1>
  <p class="lead">The team behind Munimo also builds software to order — for clinics, schools, HR firms and retailers. Your process, not a template.</p>
  <div class="acts"><a class="btn btn-p btn-lg" href="/contact.html?p=Custom%20software">Tell us what you need</a></div>
</div></section>
<section class="sec-tight"><div class="wrap"><div class="steps3">
  <div class="card"><h3>A call, not a form</h3><p>We sit with the people who will use it and write down how the day really goes.</p></div>
  <div class="card"><h3>Working screens in weeks</h3><p>You use it early. Changes land in days, not after a change request.</p></div>
  <div class="card"><h3>Yours to keep</h3><p>Your data, your server if you want it, and AMC that actually fixes things.</p></div>
</div></div></section>
<section class="sec-tight"><div class="wrap"><div class="scroller">${CLIENTS.filter((c) => c.sector !== 'Railway contracts').map(quoteCard).join('')}</div></div></section>
${cta('Nobody’s software <em>fits?</em>', 'Tell us in a 20-minute call. We will say honestly whether we can build it.')}`,
};

/* ═══ CUSTOMERS ════════════════════════════════════════════════════════ */
const clients = {
  meta: { path: 'clients.html', title: 'Munimo customers — what they say',
    desc: 'Railway contractors, clinics, schools, HR firms and retailers on software from Awdhex Technologies.', schema: CLIENTS.map((c) => ({ '@type': 'Review', itemReviewed: ORG, reviewRating: { '@type': 'Rating', ratingValue: c.rating || 5, bestRating: 5 }, author: { '@type': 'Person', name: c.name }, reviewBody: c.quote })) },
  body: `
<section class="hero dark center pic">${heroPic('coach')}<div class="wrap"><span class="eyebrow">Customers</span><h1 data-split>Real customers. <em>Their words.</em></h1><p class="lead">Named with their permission.</p></div></section>
<section class="sec-tight"><div class="wrap">
  <div class="card" style="padding:clamp(28px,5vw,56px);margin-bottom:16px"><p class="feat-q">“${esc(CLIENTS[0].quote)}”</p>
    <div class="who" style="margin-top:22px"><i>${CLIENTS[0].initials}</i><div><b>${esc(CLIENTS[0].name)}</b><span>${esc(CLIENTS[0].role)}, ${esc(CLIENTS[0].sector)}</span></div></div>
    <p class="muted" style="margin-top:18px;font-size:15px">${esc(CLIENTS[0].built)}</p></div>
  <div class="bento">${CLIENTS.slice(1).map((c) => quoteCard(c).replace('class="card quote"', 'class="card quote w3"')).join('')}</div>
</div></section>
${cta()}`,
};

/* ═══ CONTACT ══════════════════════════════════════════════════════════ */
const contact = {
  meta: { path: 'contact.html', title: 'Book a demo — Munimo', desc: 'Book a 20-minute demo of Munimo Workforce, Munimo AI, Khata or ConstructPro, or ask for early access to Munimo Hand. We call back within one working day.', schema: [{ '@type': 'ContactPage', name: 'Book a demo', about: ORG }] },
  body: `
<section class="hero pic">${heroPic('tracks')}<div class="wrap split" style="align-items:start">
  <div><span class="eyebrow">Book a demo</span><h1 style="margin:14px 0 16px;font-size:clamp(48px,6.4vw,92px)" data-split>See it on your <em>own</em> duties.</h1>
    <p class="lead">Twenty minutes, on a call. We open the real product on your kind of work — trains, stations or sites — and answer straight.</p>
    <ul class="ticks"><li><b>We call within one working day</b> from ${SITE.telPretty}.</li><li><b>No slides.</b> The live product.</li><li><b>An exact quote</b> with GST, the same day.</li></ul>
    <div class="card" style="margin-top:28px;padding:20px;display:grid;gap:10px">
      <div class="row" style="padding:4px 0"><span class="muted">Call</span><a class="link" href="tel:${SITE.tel}">${SITE.telPretty}</a></div>
      <div class="row" style="padding:4px 0"><span class="muted">WhatsApp</span><a class="link" href="https://wa.me/${SITE.wa}" target="_blank" rel="noopener">Message us</a></div>
      <div class="row" style="padding:4px 0;border:0"><span class="muted">Email</span><a class="link" href="mailto:${SITE.email}">${SITE.email}</a></div>
    </div></div>
  ${leadForm()}
</div></section>`,
};

/* ═══ HELLO: who we are. Every letter of ours links here, so it opens with the voice, then the film, then one thing to press. ═══ */
const SAY = [['en', 'English', '25 seconds'], ['hi', 'हिन्दी', '25 seconds']];
const hello = {
  meta: { path: 'hello.html', title: 'Who we are: Munimo by Awdhex Technologies, Noida', desc: 'Munimo is a platform by Awdhex Technologies, Noida, customised for any kind of duty: attendance by face, then register, wages and salary slips. A short voice note and the 3-minute film.',
    schema: [{ '@type': 'AboutPage', '@id': SITE.domain + '/hello#about', url: SITE.domain + '/hello', about: ORG, inLanguage: ['en', 'hi'] }, VIDEO] },
  body: `
<section class="hero hello" style="padding-bottom:clamp(24px,4vw,48px)"><div class="wrap" style="max-width:1040px">
  <h1>Hello, we are Munimo.</h1>
  <p class="lead" style="max-width:58ch">We are Awdhex Technologies, a small software company in Noida. We build a platform that can be customised for any kind of duty. People give their face at the place of work, and your office gets the live screen, the register, the wages and the salary slip.</p>
  <div class="voices">${SAY.map(([l, n, t]) => `<div class="card voice"><b lang="${l}">${n}</b><span class="muted">${t}, read by a computer voice</span><audio controls preload="none" src="/assets/social/hello-${l}.mp3" aria-label="Who we are, voice note in ${l === 'hi' ? 'Hindi' : 'English'}"></audio></div>`).join('')}</div>
</div></section>
<section class="sec-tight hello"><div class="wrap" style="max-width:1040px">
  <h2>The real product, 3 minutes, no slides</h2>
  <video class="hello-film" src="/assets/video/demo-wide.mp4" poster="/assets/video/demo-wide.jpg" controls playsinline preload="none" width="1280" height="720" aria-label="The real product, 3:26: a worker’s phone beside the office dashboard"></video>
  <p class="cap">${REAL}</p>
</div></section>
<section class="sec-tight hello"><div class="wrap" style="max-width:1040px">
  <h2>What you get</h2>
  <ul class="ticks">
    <li><b>Who is really there.</b> The face with a blink, inside the fence of the site, at the station or on the train. Also with no signal.</li>
    <li><b>One screen for the office.</b> Who is on duty now at every site, and what needs your answer.</li>
    <li><b>The register for your client.</b> One for each site and month, in PDF and Excel.</li>
    <li><b>Wages from the same record.</b> Days, EPF, ESI, salary slips and the bank file.</li>
    <li><b>One phone is enough.</b> A supervisor’s phone can mark the whole crew.</li>
  </ul>
  <p style="margin-top:28px">It is in daily use on an Indian Railways contract with more than 440 field workers. The price is ₹55 to ₹85 a worker a month, at least ₹6,500 a month, plus 18% GST and a one-time setup: <a class="link" href="/pricing.html">see yours</a>.</p>
</div></section>
<section class="cta"><div class="wrap cta-in">
  <div><h2>See it with your own kind of duty.</h2><p class="lead">20 minutes on a call. You ask, we show it on the real thing.</p></div>
  <div class="acts"><a class="btn btn-p btn-lg" href="https://wa.me/${SITE.wa}?text=${encodeURIComponent('Hello Munimo, please show it to me live. My company: ')}" target="_blank" rel="noopener">Write on WhatsApp</a><a class="btn btn-s btn-lg" href="/contact.html">Ask for a call</a></div>
</div></section>`,
};

/* ═══ LABS: what we are proud of, working, and honest about how far it is ═══ */
const state = (t) => `<p class="state">${t}</p>`;
const labs = {
  meta: { path: 'labs.html', js: 'stage.js', title: 'Munimo Labs: our newest work, working',
    desc: 'The newest things from Munimo, and you can press them: an app that works a phone by itself, an AI that answers in Hindi from your own records, live trains on a map and a face check you can try.', schema: [HAND_FILM, HAND_APP, AI_APP] },
  body: `
<section class="hero dark"><div class="wrap hx">
  <div class="hx-t"><h1>Our newest work. Go on, press it.</h1>
    <p class="lead">Munimo Labs is where we show what we are building: a phone that works by itself, an AI for your own records, trains on a live map. Beside each one stands how far it is.</p>
    <div class="acts">${btn('#ai', 'Ask the AI')}${btn('/whats-new.html', 'What we built this month', 's')}</div>
    <p class="cap">${FILM_SAYS}</p></div>
  ${handFilm}
</div></section>

<section class="sec chap dark c-hand" id="hand"><div class="wrap">
  ${state('Early access, by invitation')}
  ${top('A phone that does the job itself.', 'We are its first user. These three jobs were ours, all on 30 December 2026, each after one Start.', btn('/munimo-hand.html', 'See Munimo Hand'))}
  ${facts([['17 minutes: four films', 'Checked our cloud account, put four films on YouTube, published one and set the dates of three.'], ['18 minutes: Google and Bing', 'Handed this website in at both, and asked Google to read our newest pages.'], ['4 minutes: one tender', 'Found it, worked out the deposit, filled a form and refused to press Send. That is the film above.']])}
</div></section>

<section class="sec chap dark c-ai" id="ai"><div class="wrap">
  ${state('Inside Workforce and Khata today')}
  ${top('An AI that knows only your business.', 'It reads your own duty, wages and cash book and answers in Hindi, English or both. It needs no AI subscription, and no outside AI company gets your data. Press a question.', btn('/munimo-ai.html', 'See Munimo AI'))}
  ${ask}
  <p class="cap">${SAMPLE}</p>
</div></section>

<section class="sec chap dark"><div class="wrap">
  ${state('Inside Workforce and Khata today')}
  ${top('Say it, and it goes there by itself.', 'Asked for a register, it opens the page, sets the dates and hands you the Excel. You see every press, and Stop is always there.')}
  ${walk}
</div></section>

${stage(`<h2><span>Every train on its line,</span> <span>every site on the map.</span></h2>`)}

<section class="sec"><div class="wrap faq-w"><h2>Smaller things to try.</h2>
  <ol class="list">
    <li><h3>Follow the dot</h3><p>A face check made as a game: turn your head until the ring sits on the dot. A flat photo cannot do that. It is an experiment and not in the product; nothing leaves your phone.</p><p><a class="link" href="https://demo.munimo.online/face-trial/" target="_blank" rel="noopener">Try it with your camera</a></p></li>
    <li><h3>A voice that is not a person</h3><p>Our films speak with a computer voice. This one says who we are, in Hindi.</p><audio controls preload="none" src="/assets/social/hello-hi.mp3" aria-label="Who we are, in Hindi, read by a computer voice"></audio></li>
    <li><h3>The tender desk</h3><p>Railway tenders for cleaning, linen and stations, with the money worked out and a calculator for the deposit. Free, no sign-in.</p><p><a class="link" href="/tenders.html">Open the tenders</a></p></li>
  </ol>
</div></section>
<section class="cta"><div class="wrap cta-in"><div><h2>Bring us the job nobody has solved for you.</h2><p class="lead">We build to order too. Tell us in one line what eats your time.</p></div><div class="acts"><a class="btn btn-p btn-lg" href="/contact.html?p=Custom%20software">Tell us the job</a></div></div></section>`,
};

const news = {
  meta: { path: 'whats-new.html', title: `What we built in ${MONTH}: Munimo`,
    desc: `Everything new in Munimo in ${MONTH}, day by day: PF and ESI files, registers, an AI without a subscription, a phone that works by itself, railway tenders and more.`,
    schema: [{ '@type': 'ItemList', name: `What Munimo built in ${MONTH}`, numberOfItems: NEWS.length, itemListElement: NEWS.map(([d, , n, t], i) => ({ '@type': 'ListItem', position: i + 1, name: `${n}: ${t} (${day(d)})` })) }] },
  body: `
<section class="hero dark"><div class="wrap">
  <h1>What we built in ${MONTH}.</h1>
  <p class="lead">One month, day by day. All of it is live, except Munimo Hand, which is open by invitation.</p>
  <ul class="facts four">${FIGURES.map(([n, p]) => `<li><b class="num">${n}</b><span>${p}</span></li>`).join('')}</ul>
</div></section>
<section class="sec"><div class="wrap nw">
  ${days.map((d) => `<div class="nw-d"><h2><time datetime="${d}">${day(d).replace(/ \d{4}$/, '')}</time></h2><ul class="nw-i">${NEWS.filter((n) => n[0] === d).map(newsItem).join('')}</ul></div>`).join('')}
</div></section>
${cta('What should we build next?', 'Show us your duty on a 20-minute call, and tell us what is missing.')}`,
};

export const PAGES = [home, wf, ai, khata, erp, hand, labs, news, pricing, custom, clients, contact, hello];
export const REDIRECTS = { 'ownership.html': 'pricing.html', 'ai.html': 'munimo-ai.html', 'software.html': '', 'engines.html': 'custom-software.html', 'legacy-vs-custom.html': 'custom-software.html', 'clinic-erp.html': 'custom-software.html', 'school-erp.html': 'custom-software.html', 'mobile-app.html': 'workforce.html',
  /* public from 12 July to 3 Aug 2026, then "page not found" */
  'about.html': 'clients.html', 'start.html': 'contact.html', 'khata.html': 'cash-book.html', 'lite.html': 'cash-book.html', 'constructpro.html': 'full-erp.html', 'schools.html': 'custom-software.html', 'custom.html': 'custom-software.html' };
