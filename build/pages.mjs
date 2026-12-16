/* Every page of munimo.online. Short words, real screens. */
import { SITE, esc, ic, leadForm, cta } from './site.mjs';
import { SLABS, CONSTRUCTPRO, ADDONS, TERMS, quote } from './pricing-data.mjs';
import { CLIENTS } from './clients-data.mjs';

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const shot = (f, alt, w, h, extra = '') => `<img src="/assets/shots/${f}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"${extra}>`;
const BOARD = [['12424', 'DBRG RAJDHANI', 'NDLS', 'ON DUTY'], ['15909', 'AVADH ASSAM EXP', 'LGH', 'PROVEN ✓'], ['12067', 'GHY JTTN JANSHTBDI', 'JTTN', 'BOARDING'],
  ['15960', 'KAMRUP EXP', 'HWH', 'ON DUTY'], ['22503', 'VIVEK EXP', 'CAPE', 'PROVEN ✓'], ['12516', 'SCL TVC EXP', 'TVC', 'ON DUTY'], ['20505', 'NDLS RAJDHANI', 'DBRG', 'BOARDING'], ['15926', 'DGHR EXP', 'DGHR', 'PROVEN ✓']];
const STATIONS = ['Dibrugarh', 'Guwahati', 'New Delhi', 'Howrah', 'Kanyakumari', 'Silchar', 'Lumding', 'Rangiya', 'Deoghar', 'New Jalpaiguri', 'Agartala', 'Thiruvananthapuram'];
const REAL = 'Real screens from a live contract. Names, train numbers and amounts changed.';
const ORG = { '@id': SITE.domain + '/#org' };
const faqLd = (list) => ({ '@type': 'FAQPage', mainEntity: list.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: String(a).replace(/<[^>]+>/g, '') } })) });
const app = (name, path, desc, cat, offers) => ({ '@type': 'SoftwareApplication', '@id': SITE.domain + '/' + path + '#app', name, url: SITE.domain + '/' + path, description: desc,
  applicationCategory: cat, operatingSystem: 'Android, Web', inLanguage: ['en', 'hi', 'bn', 'as'], publisher: ORG, provider: ORG, image: SITE.domain + '/assets/og-cover.png', ...(offers ? { offers } : {}) });
const WF_OFFER = { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: SLABS[0].monthFloor, highPrice: SLABS[SLABS.length - 1].monthFloor, offerCount: SLABS.length, url: SITE.domain + '/pricing.html',
  priceSpecification: { '@type': 'UnitPriceSpecification', priceCurrency: 'INR', price: SLABS[0].monthFloor, unitText: 'MONTH', valueAddedTaxIncluded: false } };
const CP_OFFER = { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: CONSTRUCTPRO[0].monthly, highPrice: CONSTRUCTPRO[CONSTRUCTPRO.length - 1].monthly, offerCount: CONSTRUCTPRO.length, url: SITE.domain + '/pricing.html#erp' };
const WF_APP = app('Munimo Workforce', 'workforce.html', 'Face and GPS attendance app with payroll for field crews of railway and construction contractors in India: bedroll and on-train cleaning (OBHS), station duty, construction sites and track patrol. Works offline, in English, Hindi, Bengali and Assamese.', 'BusinessApplication', WF_OFFER);
const KH_APP = app('Munimo Khata', 'cash-book.html', 'Site cash book app for contractors: money in and out per site on the phone.', 'FinanceApplication');
const CP_APP = app('Munimo ConstructPro', 'full-erp.html', 'ERP for Indian contractors: running-account (RA) bills, retention, GST returns (GSTR-1, GSTR-3B), TDS 194C, purchases, stock, subcontractors and site P&L.', 'BusinessApplication', CP_OFFER);
const HOME_FAQ = [
  ['What is Munimo?', 'Munimo is software by Awdhex Technologies, Noida, for contractors whose people work in the field. Munimo Workforce proves each duty with the worker’s face and GPS and turns proven duty into payroll; Munimo Khata is a site cash book; Munimo ConstructPro is a contractor ERP for bills, GST and TDS.'],
  ['Which attendance app works for Indian Railways contract staff?', 'Munimo Workforce is used on Indian Railways contracts for bedroll attendants, on-train cleaning (OBHS), station duty and track staff. It checks the boarding station and destination by GPS against the train’s own route, works with no signal on moving trains, and pays by the days the train ran.'],
  ['Does it work on construction sites?', 'Yes. Site fences approved by the office, a supervisor’s phone that marks a whole crew by face (kiosk mode), random re-checks during the shift, night shifts and 24-hour sites.'],
  ['How much does it cost?', 'Munimo Workforce starts at ₹6,500 a month (plus 18% GST) for up to 76 workers, or can be bought once as a perpetual licence. Exact prices for every size are on the pricing page.'],
  ['Can a photo or video fool the face check?', 'The camera asks for a blink and checks for screens and photos held up to it. Caught attempts are sent to the office with the picture.'],
];
const WF_FAQ = [
  ['Do workers need a smartphone each?', 'No. A supervisor’s phone can mark his whole crew by face. Men with their own phones can mark themselves.'],
  ['What if there is no network on the train?', 'Everything is recorded on the phone first and sent when the network returns — hours or days later. Nothing is lost.'],
  ['Can someone mark attendance with a photo or video?', 'The camera asks for a blink and checks for screens and photos. A caught attempt reaches your office bell with the picture.'],
  ['Where is the data kept?', 'On our cloud in India, or on your own server. It is yours — export to Excel at any time.'],
  ['How do updates reach the phones?', 'Most updates arrive silently over the internet. A rare new app version is one tap to install, and nothing on the phone is lost.'],
];

const quoteCard = (c) => `<div class="card quote"><q>${esc(c.quote)}</q><div class="who"><i style="background:${c.tint}">${esc(c.initials)}</i><div><b>${esc(c.name)}</b><span>${esc(c.role)} · ${esc(c.sector)}</span></div></div></div>`;
const faq = (list) => `<div class="rv">${list.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</div>`;

/* ═══ HOME ═════════════════════════════════════════════════════════════ */
const home = {
  meta: { path: 'index.html', title: 'Munimo — Face and GPS attendance for railway and construction contractors',
    desc: 'Proof of every duty: face, GPS and time from the worker’s phone, payroll from proven duty. Live on Indian Railways contracts. Works offline, in four languages.', schema: [WF_APP, KH_APP, CP_APP, faqLd(HOME_FAQ)] },
  body: `
<section class="hero"><div class="wrap hero-grid">
  <div>
    <span class="pill"><span class="dot"></span><b>Live</b> on Indian Railways contracts</span>
    <h1 data-split>Every duty, <em>proven.</em></h1>
    <p class="lead rv">Face, GPS and time from the worker’s own phone — on trains, at stations, on sites. Payroll comes straight from duty that is proven.</p>
    <div class="acts rv"><a class="btn btn-p btn-lg" href="/contact.html">Book a demo <span class="ar"></span></a><a class="btn btn-s btn-lg" href="/workforce.html">See the product</a></div>
    <div class="trust"><span>Works with no signal</span><span>Four languages</span><span>Your data, your server</span></div>
  </div>
  <div class="rv">
    <div class="board" data-rows='${JSON.stringify(BOARD)}'><div class="board-in">
      <div class="b-top"><span><b>●</b> Today’s runs</span><span class="b-clock"></span></div>
      <div class="b-head"><span>Train</span><span>Service</span><span>To</span><span>Status</span></div>
      ${BOARD.slice(0, 6).map(() => '<div class="b-row"><span data-c></span><span data-c></span><span data-c></span><span class="b-st" data-c></span></div>').join('')}
    </div></div>
    <p class="cap">Illustration — how the office sees a day of train runs</p>
  </div>
</div></section>

<div class="marquee" aria-hidden="true"><div class="mq">${[0, 1].map(() => STATIONS.map((x) => `<span>${x}</span><i>●</i>`).join('')).join('')}</div></div>

<section class="sec-tight"><div class="wrap">
  <div class="stats">
    <div class="stat rv"><b data-count="440" data-suf="+">440+</b><span>field workers on one live contract</span></div>
    <div class="stat rv"><b data-count="410" data-suf="+">410+</b><span>trains in the built-in timetable</span></div>
    <div class="stat rv"><b data-count="4">4</b><span>languages: English, Hindi, Bengali, Assamese</span></div>
    <div class="stat rv"><b>24×7</b><span>trains, stations and sites, round the clock</span></div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="head"><span class="eyebrow">How a duty is proven</span><h2 class="rv">Three moments. <em>No paper.</em></h2></div>
  <div class="story">
    <div class="story-txt">
      <div class="on"><span class="n">01 — THE FACE</span><h3>He blinks. The phone knows it’s him.</h3><p>Matched on the phone, even with no signal. A photo or a screen held up to the camera is caught — and lands in your office with the picture.</p><div class="frame mob">${shot('wf-caught.webp', 'A photo held up to the camera, caught', 1034, 492)}</div></div>
      <div><span class="n">02 — THE PLACE</span><h3>At the station. On the train. Inside the fence.</h3><p>GPS checks him against the train’s own route, the station, or the site fence. A supervisor’s phone can mark a whole crew.</p><div class="frame mob">${shot('wf-phones.webp', 'Supervisor phone: duties at his station', 1200, 1010)}</div></div>
      <div><span class="n">03 — THE OFFICE</span><h3>Only what needs you. The rest settles itself.</h3><p>Every train run and site on one board — crew, cost and risk. Clean duties go straight to payroll, slips and the bank file.</p><div class="frame mob">${shot('wf-office.webp', 'Office board: train runs, crew and cost', 1100, 1249)}</div></div>
    </div>
    <div class="story-pic">
      <div class="frame on">${shot('wf-caught.webp', 'A photo held up to the camera, caught and shown to the office', 1034, 492)}</div>
      <div class="frame">${shot('wf-phones.webp', 'Station supervisor phone: every run at his station', 1200, 1010)}</div>
      <div class="frame">${shot('wf-office.webp', 'Office board: every train run with supervisor, crew and cost', 1100, 1249)}</div>
    </div>
  </div>
  <p class="cap">${REAL}</p>
</div></section>

<section class="sec dark"><div class="wrap">
  <div class="head"><span class="eyebrow">Built on real duties</span><h2 class="rv">Made with a railway contractor, <em>one problem at a time.</em></h2></div>
  <div class="bento">
    <div class="card w3 rv">${ic('chart')}<h3>It tells you what stands out</h3><p>The train that cost three times its usual. The supervisor who skipped a re-check.</p><div class="img">${shot('wf-insights.webp', 'What stands out: unusual costs and repeat problems', 890, 330)}</div></div>
    <div class="card w3 rv">${ic('pin')}<h3>Every man, every site, on the map</h3><p>Site fences you approve, his full record and his trail — one click away.</p><div class="img">${shot('wf-maps.webp', 'Worker profile beside the site fence map', 1200, 572)}</div></div>
    <div class="card rv">${ic('wifi')}<h3>No signal, no loss</h3><p>Saved on the phone first, sent when the network returns.</p></div>
    <div class="card rv">${ic('train')}<h3>Paid by the train’s own days</h3><p>Late trains answered once, for the whole run.</p></div>
    <div class="card rv">${ic('rupee')}<h3>Payroll from proof</h3><p>Slips, EPF / ESI and the bank file from proven duty.</p></div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="head"><span class="eyebrow">Three products, one company</span><h2 class="rv">Start with what <em>hurts</em> most.</h2></div>
  <div class="prods">
    <a class="card prod rv" href="/workforce.html">${ic('shield')}<span class="tag">Field attendance & payroll</span><h3>Workforce</h3><p>Face and GPS duty proof for train, station, site and track crews.</p><span class="link">Explore Workforce →</span></a>
    <a class="card prod rv" href="/cash-book.html">${ic('book')}<span class="tag">Cash book</span><h3>Khata</h3><p>Money in, money out, per site — on the phone.</p><span class="link">Explore Khata →</span></a>
    <a class="card prod rv" href="/full-erp.html">${ic('doc')}<span class="tag">Contractor ERP</span><h3>ConstructPro</h3><p>RA bills, GST, TDS, purchases, stock and site P&amp;L.</p><span class="link">Explore ConstructPro →</span></a>
  </div>
</div></section>

<section class="sec-tight"><div class="wrap" style="max-width:1080px">
  <p class="feat-q rv">“${esc(CLIENTS[0].quote)}”</p>
  <div class="who rv" style="margin-top:28px"><i style="background:${CLIENTS[0].tint}">${CLIENTS[0].initials}</i><div><b>${esc(CLIENTS[0].name)}</b><span>${esc(CLIENTS[0].role)} · ${esc(CLIENTS[0].sector)}</span></div></div>
</div></section>
<section class="sec"><div class="wrap" style="max-width:900px">
  <div class="head"><span class="eyebrow">Plain answers</span><h2 class="rv">Questions, <em>answered.</em></h2></div>
  ${faq(HOME_FAQ)}
</div></section>
${cta()}`,
};

/* ═══ WORKFORCE ════════════════════════════════════════════════════════ */
const wf = {
  meta: { path: 'workforce.html', title: 'Munimo Workforce — face & GPS duty proof and payroll for field crews',
    desc: 'Attendance for train, station, site and track crews: on-phone face check with blink and photo detection, GPS at the right place, offline, four languages. Payroll, EPF/ESI and bank file from proven duty.', schema: [WF_APP, faqLd(WF_FAQ)] },
  body: `
<section class="hero center"><div class="wrap">
  <span class="eyebrow">Munimo Workforce</span>
  <h1 data-split>Attendance you can put in front of an <em>auditor.</em></h1>
  <p class="lead">For contractors whose people work on trains, at stations, on sites and on the track — where a register signed by hand proves nothing.</p>
  <div class="acts"><a class="btn btn-p btn-lg" href="/contact.html?p=Workforce">Book a demo <span class="ar"></span></a><a class="btn btn-s btn-lg" href="/pricing.html">See pricing</a></div>
  <div class="shot-hero"><div class="frame">${shot('wf-phones.webp', 'Supervisor phone and the duties running at his station', 1200, 1010, ' loading="eager"')}</div></div>
  <p class="cap">${REAL}</p>
</div></section>

<section class="sec"><div class="wrap split">
  <div class="rv"><span class="eyebrow">On the worker’s phone</span><h2>A face and a <em>place.</em></h2>
    <ul class="ticks">
      <li><b>Blink to prove it is him.</b> Matched on the phone, even with no signal.</li>
      <li><b>Photos and screens are caught</b> and land in your bell with the picture.</li>
      <li><b>GPS at the station or site.</b> A train duty ends at its real destination.</li>
      <li><b>Works with no signal</b> and sends everything later.</li>
      <li><b>English, Hindi, Bengali, Assamese</b> — big buttons, few words.</li>
    </ul></div>
  <div class="frame rv">${shot('wf-caught.webp', 'Screen or photo held up to the camera, caught', 1034, 492)}</div>
</div></section>

<section class="sec"><div class="wrap split rev">
  <div class="rv"><span class="eyebrow">For supervisors</span><h2>One phone. <em>The whole crew.</em></h2>
    <ul class="ticks">
      <li><b>Kiosk mode:</b> scan each man in, scan him out. Seconds per person.</li>
      <li><b>Train supervisors</b> start and end their crew by face, on the platform.</li>
      <li><b>Random re-checks</b> during the shift, rung as a full-screen alarm.</li>
      <li><b>Enrol on the spot:</b> name, face, daily pay — code in seconds.</li>
    </ul></div>
  <div class="frame rv">${shot('wf-maps.webp', 'Worker record and site fence map', 1200, 572)}</div>
</div></section>

<section class="sec"><div class="wrap split">
  <div class="rv"><span class="eyebrow">For the office</span><h2>Only what <em>needs you.</em></h2>
    <ul class="ticks">
      <li><b>Live board:</b> every train run and site, with crew, cost and risk.</li>
      <li><b>Needs you:</b> only duties with a real question. Clean ones settle themselves.</li>
      <li><b>Pay by the train’s own days</b> — late trains answered once, for the whole run.</li>
      <li><b>Payroll:</b> slips, EPF/ESI, the bank file and site sheets, from proven duty.</li>
      <li><b>Reports</b> on cost, flags and who causes problems — Excel and PDF.</li>
    </ul></div>
  <div class="frame rv">${shot('wf-office.webp', 'Office dashboard: train runs with supervisor, crew and cost', 1100, 1249, ' style="max-height:520px;object-fit:cover;object-position:top;width:100%"')}</div>
</div></section>

<section class="sec" style="background:var(--bg2)"><div class="wrap">
  <div class="head center rv"><h2>Built for the work you <em>actually</em> do.</h2></div>
  <div class="bento">
    <div class="card rv">${ic('train')}<h3>Bedroll & on-train cleaning</h3><p>Boarding to destination, by GPS and the train’s route. Pay by the days the train ran.</p></div>
    <div class="card rv">${ic('pin')}<h3>Stations & sanitation</h3><p>Shifts inside the station fence, random face checks, round-the-clock posts.</p></div>
    <div class="card rv">${ic('users')}<h3>Construction & workshops</h3><p>Site fences approved by you, kiosk crews, night shifts, re-checks.</p></div>
    <div class="card rv">${ic('sync')}<h3>Track patrol</h3><p>Walked on the mapped rail section, with face and trail.</p></div>
    <div class="card rv">${ic('bell')}<h3>Phones that cannot be tracked</h3><p>A list of whose Location, alarms or battery settings are off, and what to fix.</p></div>
    <div class="card rv">${ic('rupee')}<h3>Leave & salaried staff</h3><p>Approve leave, record a duty by hand, deduct days not worked — your rules.</p></div>
  </div>
</div></section>

<section class="sec"><div class="wrap" style="max-width:820px">
  <div class="head rv"><h2>Questions contractors <em>ask</em></h2></div>
  ${faq(WF_FAQ)}
</div></section>
${cta()}`,
};

/* ═══ KHATA ════════════════════════════════════════════════════════════ */
const khata = {
  meta: { path: 'cash-book.html', title: 'Munimo Khata — the site cash book on your phone',
    desc: 'Money in, money out, per site, on the phone. Daily balance, petty cash, labour payments and supplier advances — without a spreadsheet.', schema: [KH_APP] },
  body: `
<section class="hero"><div class="wrap split">
  <div><span class="eyebrow">Munimo Khata</span><h1 style="margin:14px 0 16px;font-size:clamp(48px,6.4vw,92px)" data-split>The cash book, <em>in your pocket.</em></h1>
    <p class="lead">Every rupee in and out, per site, the moment it moves.</p>
    <ul class="ticks"><li><b>Cash in / cash out</b> in two taps.</li><li><b>Per site, per person</b> — petty cash, labour, suppliers.</li><li><b>Daily balance</b> that matches the cash in hand.</li><li><b>Grows into ConstructPro</b> when you need GST and bills.</li></ul>
    <div class="acts" style="display:flex;gap:10px;margin-top:28px;flex-wrap:wrap"><a class="btn btn-p btn-lg" href="/contact.html?p=Khata">Get Khata <span class="ar"></span></a><a class="btn btn-s btn-lg" href="/pricing.html">Pricing</a></div></div>
  <div style="display:flex;gap:16px;justify-content:center">
    <div class="frame rv" style="max-width:290px">${shot('phone-home.webp', 'Khata on the phone: today’s balance, cash in and out', 645, 1350, ' loading="eager"')}</div>
    <div class="frame rv" style="max-width:290px;margin-top:48px">${shot('cashbook.webp', 'Khata cash book entries', 420, 880)}</div>
  </div>
</div></section>
${cta('Close every day <em>to the rupee.</em>')}`,
};

/* ═══ CONSTRUCTPRO ═════════════════════════════════════════════════════ */
const erp = {
  meta: { path: 'full-erp.html', title: 'Munimo ConstructPro — ERP for contractors: RA bills, GST, TDS, site P&L',
    desc: 'Running-account bills, retention, GST returns, TDS 194C, purchases, stock, subcontractors and site-wise P&L in one system built for Indian contractors.', schema: [CP_APP] },
  body: `
<section class="hero center"><div class="wrap">
  <span class="eyebrow">Munimo ConstructPro</span>
  <h1 data-split>Your whole business, <em>one ledger.</em></h1>
  <p class="lead">RA bills, GST, TDS, purchases, stock, subcontractors and the P&amp;L of every site — and Workforce payroll flows straight in.</p>
  <div class="acts"><a class="btn btn-p btn-lg" href="/contact.html?p=ConstructPro">Book a demo <span class="ar"></span></a><a class="btn btn-s btn-lg" href="/pricing.html#erp">See pricing</a></div>
  <div class="shot-hero"><div class="frame">${shot('sites.webp', 'ConstructPro: sites with budget, spend and margin', 1500, 900, ' loading="eager"')}</div></div>
</div></section>
<section class="sec"><div class="wrap">
  <div class="bento">
    <div class="card w3 rv">${ic('doc')}<h3>Invoices & RA bills</h3><p>Running-account bills, retention money, receivables by client.</p><div class="img">${shot('invoices.webp', 'Invoices', 1500, 900)}</div></div>
    <div class="card w3 rv">${ic('rupee')}<h3>GST, ready to file</h3><p>GSTR-1 and 3B in GSTN JSON and Excel. TDS 194C worked out.</p><div class="img">${shot('gst.webp', 'GST returns', 1500, 900)}</div></div>
    <div class="card w3 rv">${ic('users')}<h3>Labour & muster rolls</h3><p>Daily labour, statutory muster rolls, advances.</p><div class="img">${shot('muster.webp', 'Muster roll', 1500, 900)}</div></div>
    <div class="card w3 rv">${ic('chart')}<h3>Reports & cash flow</h3><p>Site P&amp;L, cash flow and what changed this month.</p><div class="img">${shot('reports.webp', 'Reports', 1500, 900)}</div></div>
  </div>
  <p class="cap center">Real screens from the product, with sample data.</p>
</div></section>
${cta('Bill on time. <em>File on time.</em>')}`,
};

/* ═══ PRICING ══════════════════════════════════════════════════════════ */
const planMode = (s) => JSON.stringify({
  m: [s.monthFloor, '/month', `${inr(s.monthFloor * 1.18)} with GST · covers ${s.monthIncl} workers`],
  y: [s.yearFloor, '/year', `${inr(s.yearFloor * 1.18)} with GST · covers ${s.yearIncl} workers`],
  l: [s.licence, ' once', `${inr(s.licence * 1.18)} with GST · AMC from year 2: ${inr(s.amc)}`],
});
const cpMode = (p) => JSON.stringify({
  m: [p.monthly, '/month', `${inr(p.monthly * 1.18)} with GST`], y: [p.yearly, '/year', `${inr(p.yearly * 1.18)} with GST`],
  l: [p.licence, ' once', `${inr(p.licence * 1.18)} with GST · AMC from year 2: ${inr(p.amc)}`],
});
const seg = (g) => `<div class="center"><div class="seg" data-seg="${g}" role="group" aria-label="How you pay"><button data-mode="m" aria-pressed="true">Monthly</button><button data-mode="y" aria-pressed="false">Yearly · save ~18%</button><button data-mode="l" aria-pressed="false">Buy once</button></div></div>`;
const pricing = {
  meta: { path: 'pricing.html', title: 'Munimo pricing — Workforce from ₹6,500 a month',
    desc: 'Clear prices for Munimo Workforce and ConstructPro: monthly, yearly or a one-time licence. Every figure shown with and without GST.', schema: [WF_APP, CP_APP, faqLd(TERMS)] },
  body: `
<section class="hero center" style="padding-bottom:0"><div class="wrap">
  <span class="eyebrow">Pricing</span><h1 data-split>One price. <em>With GST.</em></h1>
  <p class="lead">Pay monthly, yearly, or buy the licence once and own it. No per-feature extras.</p>
</div></section>
<section class="sec-tight"><div class="wrap">
  <h2 class="center" style="font-size:26px;margin-bottom:18px">Munimo Workforce</h2>
  ${seg('wf')}
  <div class="plans" data-g="wf">${SLABS.map((s) => `<div class="card plan${s.popular ? ' pop' : ''}" data-p='${planMode(s)}'>${s.popular ? '<span class="badge">Most chosen</span>' : ''}<h3>${s.name}</h3><span class="band">${s.band}</span>
    <div class="price"><span class="amt">${inr(s.monthFloor)}</span><small class="per">/month</small></div><span class="tot">${inr(s.monthFloor * 1.18)} with GST · covers ${s.monthIncl} workers</span>
    <ul><li>Every feature included</li><li>Setup ${inr(s.setup)} once</li><li>Then ${inr(s.monthRate)} a worker a month</li><li>Phone + office + payroll</li></ul>
    <a class="btn ${s.popular ? 'btn-p' : 'btn-s'}" href="/contact.html?p=Workforce">Start with ${s.name}</a></div>`).join('')}</div>
</div></section>
<section class="sec-tight"><div class="wrap">
  <div class="card calc rv" id="calc" data-slabs='${JSON.stringify(SLABS.map((s) => ({ name: s.name, max: s.max === Infinity ? 1e9 : s.max, monthFloor: s.monthFloor, monthRate: s.monthRate, yearFloor: s.yearFloor, yearRate: s.yearRate, setup: s.setup })))}'>
    <div><h3 style="font-size:22px">What will it cost me?</h3><p class="muted" style="margin:6px 0 22px">Move the slider to your headcount.</p>
      <label for="c-r" style="font-weight:600"><span id="c-n" class="num">150</span> workers · <span id="c-s"></span></label>
      <input id="c-r" type="range" min="20" max="1200" step="10" value="150" style="margin-top:12px"></div>
    <div class="out">
      <div class="row"><span>Monthly</span><b><span id="c-m"></span> <span class="muted">· <span id="c-mg"></span> with GST</span></b></div>
      <div class="row"><span>Yearly</span><b><span id="c-y"></span> <span class="muted">· <span id="c-yg"></span> with GST</span></b></div>
      <div class="row"><span>Per worker, yearly plan</span><b id="c-pw"></b></div>
      <div class="row"><span>One-time setup</span><b id="c-set"></b></div>
      <div class="row big"><span>Yearly saves</span><b id="c-sv" style="color:var(--brand)"></b></div>
    </div>
  </div>
</div></section>
<section class="sec-tight" id="erp"><div class="wrap">
  <h2 class="center" style="font-size:26px;margin-bottom:18px">Munimo ConstructPro</h2>
  ${seg('cp')}
  <div class="plans plans-3" data-g="cp">${CONSTRUCTPRO.map((p, i) => `<div class="card plan${i === 1 ? ' pop' : ''}" data-p='${cpMode(p)}'>${i === 1 ? '<span class="badge">Most chosen</span>' : ''}<h3>${p.name}</h3><span class="band">${p.band}</span>
    <div class="price"><span class="amt">${inr(p.monthly)}</span><small class="per">/month</small></div><span class="tot">${inr(p.monthly * 1.18)} with GST</span>
    <ul><li>Setup ${inr(p.setup)} once</li><li>RA bills, GST, TDS</li><li>Purchases, stock, site P&amp;L</li></ul>
    <a class="btn ${i === 1 ? 'btn-p' : 'btn-s'}" href="/contact.html?p=ConstructPro">Choose ${esc(p.name)}</a></div>`).join('')}</div>
  <p class="center muted" style="margin-top:16px;font-size:14px">Take Workforce and ConstructPro together: 25% off ConstructPro.</p>
</div></section>
<section class="sec-tight"><div class="wrap" style="max-width:860px">
  <h2 style="font-size:24px;margin-bottom:14px">Add-ons</h2>
  <table class="tbl"><thead><tr><th>Add-on</th><th>Price</th><th>Billed</th></tr></thead><tbody>${ADDONS.filter(([a]) => !/WhatsApp|SMS/i.test(a)).map(([a, p, b]) => `<tr><td>${esc(a)}</td><td data-label="Price">${esc(p)}</td><td data-label="Billed">${esc(b)}</td></tr>`).join('')}</tbody></table>
  <div style="margin-top:40px">${faq(TERMS.map(([q, a]) => [q, esc(a)]))}</div>
</div></section>
${cta('Not sure which <em>plan?</em>', 'Tell us your headcount and duties. We quote the exact figure, with GST, the same day.')}`,
};

/* ═══ CUSTOM SOFTWARE ══════════════════════════════════════════════════ */
const custom = {
  meta: { path: 'custom-software.html', title: 'Custom software by Awdhex Technologies',
    desc: 'Software built around how your business works — clinics, schools, HR firms, retailers and contractors. Changes in days, with AMC included.', schema: [{ '@type': 'Service', name: 'Custom software development', provider: ORG, areaServed: 'IN', serviceType: 'Custom business software' }] },
  body: `
<section class="hero center"><div class="wrap">
  <span class="eyebrow">Custom software · Awdhex Technologies</span>
  <h1 data-split>Built around how you <em>actually</em> work.</h1>
  <p class="lead">The team behind Munimo also builds software to order — for clinics, schools, HR firms and retailers. Your process, not a template.</p>
  <div class="acts"><a class="btn btn-p btn-lg" href="/contact.html?p=Custom%20software">Tell us what you need <span class="ar"></span></a></div>
</div></section>
<section class="sec-tight"><div class="wrap"><div class="steps">
  <div class="card rv"><h3>A call, not a form</h3><p>We sit with the people who will use it and write down how the day really goes.</p></div>
  <div class="card rv"><h3>Working screens in weeks</h3><p>You use it early. Changes land in days, not after a change request.</p></div>
  <div class="card rv"><h3>Yours to keep</h3><p>Your data, your server if you want it, and AMC that actually fixes things.</p></div>
</div></div></section>
<section class="sec-tight"><div class="wrap"><div class="scroller">${CLIENTS.filter((c) => c.sector !== 'Railway contracts').map(quoteCard).join('')}</div></div></section>
${cta('Nobody’s software <em>fits?</em>', 'Tell us in a 20-minute call. We will say honestly whether we can build it.')}`,
};

/* ═══ CUSTOMERS ════════════════════════════════════════════════════════ */
const clients = {
  meta: { path: 'clients.html', title: 'Munimo customers — what they say',
    desc: 'Railway contractors, clinics, schools, HR firms and retailers on software from Awdhex Technologies.', schema: CLIENTS.map((c) => ({ '@type': 'Review', itemReviewed: ORG, reviewRating: { '@type': 'Rating', ratingValue: c.rating || 5, bestRating: 5 }, author: { '@type': 'Person', name: c.name }, reviewBody: c.quote })) },
  body: `
<section class="hero center" style="padding-bottom:0"><div class="wrap"><span class="eyebrow">Customers</span><h1 data-split>Real customers. <em>Their words.</em></h1><p class="lead">Named with their permission.</p></div></section>
<section class="sec-tight"><div class="wrap">
  <div class="card rv" style="padding:clamp(28px,5vw,56px);margin-bottom:16px"><p class="feat-q">“${esc(CLIENTS[0].quote)}”</p>
    <div class="who" style="margin-top:22px"><i style="background:${CLIENTS[0].tint}">${CLIENTS[0].initials}</i><div><b>${esc(CLIENTS[0].name)}</b><span>${esc(CLIENTS[0].role)} · ${esc(CLIENTS[0].sector)}</span></div></div>
    <p class="muted" style="margin-top:18px;font-size:15px">${esc(CLIENTS[0].built)}</p></div>
  <div class="bento">${CLIENTS.slice(1).map((c) => quoteCard(c).replace('class="card quote"', 'class="card quote w3 rv"')).join('')}</div>
</div></section>
${cta()}`,
};

/* ═══ CONTACT ══════════════════════════════════════════════════════════ */
const contact = {
  meta: { path: 'contact.html', title: 'Book a demo — Munimo', desc: 'Book a 20-minute demo of Munimo Workforce, Khata or ConstructPro. We call back within one working day.', schema: [{ '@type': 'ContactPage', name: 'Book a demo', about: ORG }] },
  body: `
<section class="hero" style="padding-bottom:clamp(48px,8vw,96px)"><div class="wrap split" style="align-items:start">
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

export const PAGES = [home, wf, khata, erp, pricing, custom, clients, contact];
export const REDIRECTS = { 'ownership.html': 'pricing.html', 'software.html': '', 'engines.html': 'custom-software.html', 'legacy-vs-custom.html': 'custom-software.html', 'clinic-erp.html': 'custom-software.html', 'school-erp.html': 'custom-software.html', 'mobile-app.html': 'workforce.html' };
