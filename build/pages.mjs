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
const VIDEO = { '@type': 'VideoObject', name: 'Munimo Workforce — the real product in 3 minutes', description: 'A worker’s phone and the office dashboard side by side: train duty with face and GPS, a photo held up to the camera caught, no signal, and payroll.', thumbnailUrl: SITE.domain + '/assets/video/demo-wide.jpg', contentUrl: SITE.domain + '/assets/video/demo-wide.mp4', uploadDate: '2026-12-14', duration: 'PT3M26S', publisher: ORG };
const FACE = '<svg viewBox="0 0 100 110" aria-hidden="true"><circle cx="50" cy="38" r="22" fill="#2a3a3f"/><path d="M12 110c2-26 18-40 38-40s36 14 38 40z" fill="#2a3a3f"/><circle cx="42" cy="36" r="2.4" fill="#9fb3ab"/><circle cx="58" cy="36" r="2.4" fill="#9fb3ab"/><path d="M43 47q7 5 14 0" stroke="#9fb3ab" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
export const phoneVideo = (eager) => `<div class="phone" id="ph"><video src="/assets/video/demo-phone.mp4" poster="/assets/video/demo-phone.jpg" autoplay muted loop playsinline preload="${eager ? 'auto' : 'metadata'}" aria-label="Recording of the Munimo Workforce app on a worker’s phone"></video><div class="scan" aria-hidden="true"></div></div>`;
const chips = `
    <div class="chip c1"><i>✓</i><div>Face matched<small>he blinked — not a photo</small></div></div>
    <div class="chip c2"><i>⌖</i><div>At New Delhi platform<small>his train’s real destination</small></div></div>
    <div class="chip c3"><i>⇅</i><div>No signal? Saved<small>sent when network returns</small></div></div>
    <div class="chip c4"><i>₹</i><div>Added to payroll<small>proven duty only</small></div></div>`;
const CMP = [
  ['Proof he was there', ['n', 'A signature'], ['m', 'A photo anyone can send'], 'His face + GPS, matched'],
  ['A friend marks for him', ['n', 'Easy'], ['n', 'Easy'], 'Face does not match — refused'],
  ['No network on the train', ['m', 'Paper works'], ['n', 'Nothing arrives'], 'Saved on the phone, sent later'],
  ['Train runs 10 hours late', ['n', 'Argue later'], ['n', 'Argue later'], 'Paid by the train’s own days'],
  ['Month-end payroll', ['n', 'Days of typing'], ['m', 'Days of checking'], 'Slips + bank file in one click'],
  ['Auditor asks for proof', ['n', 'Hope'], ['m', 'Scroll WhatsApp'], 'Every duty: time, place, face'],
];
const mark = { y: '✓', n: '✕', m: '~' };
export const compare = `<div class="cmp rv" role="table" aria-label="Paper register, Excel and WhatsApp, and Munimo compared">
  <div class="cmp-r cmp-h" role="row"><span role="columnheader"></span><span role="columnheader">Paper register</span><span role="columnheader">Excel + WhatsApp</span><span role="columnheader">Munimo</span></div>
  ${CMP.map(([k, a, b, c]) => `<div class="cmp-r" role="row"><span role="rowheader">${k}</span><span role="cell"><i class="${a[0]}">${mark[a[0]]}</i>${a[1]}</span><span role="cell"><i class="${b[0]}">${mark[b[0]]}</i>${b[1]}</span><span role="cell"><i class="y">✓</i>${c}</span></div>`).join('')}
</div>`;
export const watch = `<div class="vid rv" data-src="/assets/video/demo-wide.mp4" role="button" tabindex="0" aria-label="Play the 3-minute product recording">
    <img src="/assets/video/demo-wide.jpg" alt="Munimo live demo: a worker’s phone beside the office dashboard" width="1280" height="720" loading="lazy">
    <div class="play"><span></span></div><div class="vt">▶ 3:26 · the real product · no slides</div>
  </div>`;
const PZ = JSON.stringify(SLABS.map((s) => ({ name: s.name, max: s.max === Infinity ? 1e9 : s.max, mf: s.monthFloor, mr: s.monthRate, yf: s.yearFloor, yr: s.yearRate, setup: s.setup, lic: s.licence, amc: s.amc })));
export const pricer = (id) => `<div class="pz rv" data-pz='${PZ}' id="${id}">
  <div class="pz-in">
    <span class="pz-q">How many workers?</span>
    <div class="pz-n"><span data-o="w">150</span><small>workers</small></div>
    <input class="range" type="range" min="10" max="1500" step="10" value="150" aria-label="Number of workers">
    <div class="marks">${[50, 100, 250, 500, 1000].map((n) => `<button type="button" data-w="${n}">${n}</button>`).join('')}</div>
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
    <a class="btn btn-p btn-lg" href="/contact.html?p=Workforce">Get this exact quote <span class="ar"></span></a>
  </div>
</div>`;

const home = {
  meta: { path: 'index.html', title: 'Munimo — Face & GPS attendance for railway contractors',
    desc: 'Proof of every duty: face, GPS and time from the worker’s phone, payroll from proven duty. Live on Indian Railways contracts. Works offline, in four languages.', schema: [WF_APP, KH_APP, CP_APP, faqLd(HOME_FAQ), VIDEO] },
  body: `
<section class="hero"><canvas id="net" aria-hidden="true"></canvas><div class="wrap hx">
  <div>
    <span class="pill"><span class="dot"></span><b>Live</b> on Indian Railways contracts</span>
    <h1 data-split>Every duty. <em>Proven.</em></h1>
    <p class="lead rv">Your people mark duty with their face and GPS — on trains, at stations, on sites. You pay only for duty that is proven.</p>
    <div class="acts rv"><a class="btn btn-p btn-lg" href="/contact.html">Book a demo <span class="ar"></span></a><a class="btn btn-s btn-lg" href="#watch">▶ Watch it work</a></div>
    <div class="trust rv"><span>Works with no signal</span><span>Hindi · Bengali · Assamese</span><span>Your data</span></div>
  </div>
  <div class="stage" id="stage"><div class="orbit" aria-hidden="true"></div>${phoneVideo(true)}${chips}</div>
</div></section>

<div class="marquee" aria-hidden="true"><div class="mq">${[0, 1].map(() => STATIONS.map((x) => `<span>${x}</span><i>◆</i>`).join('')).join('')}</div></div>

<section class="sec-tight"><div class="wrap">
  <div class="stats">
    <div class="stat rv"><b data-count="440" data-suf="+">440+</b><span>field workers on one live contract</span></div>
    <div class="stat rv"><b data-count="410" data-suf="+">410+</b><span>trains in the built-in timetable</span></div>
    <div class="stat rv"><b data-count="4">4</b><span>languages on the worker’s phone</span></div>
    <div class="stat rv"><b>0</b><span>paper registers</span></div>
  </div>
</div></section>

<section class="sec" id="watch"><div class="wrap">
  <div class="head center"><span class="eyebrow">See it, don’t read it</span><h2 class="rv">Three minutes. <em>The real thing.</em></h2><p class="rv">The worker’s phone on the left, your office on the right — recorded on our live demo.</p></div>
  ${watch}
</div></section>

<section class="sec"><div class="wrap cheat">
  <div>
    <span class="eyebrow">Your turn</span><h2 class="rv" style="margin-top:16px">Go on. <em>Try to cheat it.</em></h2>
    <p class="lead rv">The three tricks contractors lose money to. Tap one.</p>
    <div class="tries" style="margin-top:28px">
      <button class="try" data-t="friend"><span class="e">👥</span><span><b>A friend marks for him</b><span class="k">Ramesh is at home. Suresh shows his face.</span></span></button>
      <button class="try" data-t="photo"><span class="e">📱</span><span><b>Hold up his photo</b><span class="k">His picture, on another phone.</span></span></button>
      <button class="try" data-t="home"><span class="e">🏠</span><span><b>Mark from home</b><span class="k">74 km away from the site.</span></span></button>
    </div>
    <p class="score" aria-live="polite">Got through: <b id="got">0</b> of 3</p>
  </div>
  <div class="screen rv" id="screen">
    <div class="idle"><b>Pick a trick.</b>Watch what the phone does.</div>
    <div class="sim" data-s="friend"><div class="cam"><span class="lbl">MATCHING · RAMESH KUMAR</span>${FACE}<div class="box"></div></div>
      <div class="verdict"><b>✕ Not Ramesh. Nothing recorded.</b><span>The face does not match the face on file. No duty, no pay.</span></div></div>
    <div class="sim" data-s="photo"><div class="held">${FACE}<div class="glare"></div></div>
      <div class="verdict"><b>✕ Screen caught.</b><span>The picture goes to your office bell, with the name he tried.</span></div></div>
    <div class="sim" data-s="home"><div class="mapsim"><svg viewBox="0 0 300 300" aria-hidden="true">
        <defs><pattern id="g" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="rgb(232 255 245 / .07)"/></pattern></defs>
        <rect width="300" height="300" fill="url(#g)"/><path d="M0 210 C80 190 140 230 300 170" stroke="rgb(232 255 245 / .14)" stroke-width="8" fill="none"/>
        <circle cx="90" cy="200" r="40" fill="rgb(45 212 163 / .1)" stroke="#2dd4a3" stroke-dasharray="5 5"/><text x="90" y="256" fill="#7f918a" font-size="11" text-anchor="middle" font-family="monospace">SITE FENCE</text>
        <line class="far" x1="90" y1="200" x2="240" y2="70" stroke="#ff5d52" stroke-dasharray="4 5" stroke-width="2"/>
        <g class="pin"><circle cx="240" cy="70" r="9" fill="#ff5d52"/><circle cx="240" cy="70" r="18" fill="none" stroke="#ff5d52" opacity=".5"/></g>
        <text x="182" y="128" fill="#ff5d52" font-size="13" font-family="monospace" font-weight="700">74 km</text></svg></div>
      <div class="verdict"><b>✕ 74 km from the site.</b><span>A day starts only inside the fence your office approved.</span></div></div>
  </div>
</div></section>

<section class="journey" id="journey"><div class="pin"><div class="wrap">
  <div class="head" style="margin-bottom:28px"><span class="eyebrow">Keep scrolling</span><h2>One duty. <em>Start to payroll.</em></h2></div>
  <div class="jgrid">
    <div>
      <svg class="route" viewBox="20 50 770 310" aria-label="Train route from Dibrugarh to New Delhi">
        <path id="rt" class="base" d="M745 90 C690 110 650 150 600 160 S500 170 470 190 S330 250 250 270 S110 300 60 320"/>
        <path class="lit" id="rtl" d="M745 90 C690 110 650 150 600 160 S500 170 470 190 S330 250 250 270 S110 300 60 320"/>
        <path class="nosig" id="nosig" d="M440 205 C380 240 330 250 300 258"/>
        <g class="stn" data-t="0" data-name="DIBRUGARH" data-dy="-22"></g><g class="stn" data-t=".26" data-name="GUWAHATI" data-dy="-22"></g>
        <g class="stn" data-t=".45" data-name="NEW JALPAIGURI" data-dy="34"></g><g class="stn" data-t="1" data-name="NEW DELHI" data-dy="34"></g>
        <circle class="train" id="trn" r="9" cx="745" cy="90"/>
      </svg>
      <div class="jhud"><div>Time<b id="jt">Day 1 · 18:10</b></div><div>Distance<b id="jk">0 km</b></div><div class="pay">Payroll<b id="jp">₹0</b></div></div>
    </div>
    <div class="jsteps">
      <div class="js" data-at="0"><small>18:10 · DIBRUGARH</small><b>Face + GPS at the platform</b><span>He boards 20505. The duty starts.</span></div>
      <div class="js" data-at=".35"><small>NIGHT · NO SIGNAL</small><b>Six hours with no network</b><span>Everything is saved on his phone.</span></div>
      <div class="js" data-at=".7"><small>MORNING · BACK ONLINE</small><b>It all reaches your office</b><span>In order. Nothing lost.</span></div>
      <div class="js" data-at=".96"><small>13:38 · NEW DELHI</small><b>Ends at the real destination</b><span>Face + GPS again. Duty proven, payroll done.</span></div>
    </div>
  </div>
  <p class="cap">Illustration of a real train duty. Wage shown at ₹600 a day.</p>
</div></div></section>

<section class="sec"><div class="wrap">
  <div class="head"><span class="eyebrow">Side by side</span><h2 class="rv">What changes <em>on day one.</em></h2></div>
  ${compare}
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

<section class="sec"><div class="wrap">
  <div class="head"><span class="eyebrow">Price</span><h2 class="rv">Your price, <em>in one move.</em></h2></div>
  ${pricer('home-pz')}
</div></section>

<section class="sec"><div class="wrap" style="max-width:900px">
  <div class="head"><span class="eyebrow">Plain answers</span><h2 class="rv">Questions, <em>answered.</em></h2></div>
  ${faq(HOME_FAQ)}
</div></section>
${cta()}`,
};

/* ═══ WORKFORCE ════════════════════════════════════════════════════════ */
const wf = {
  meta: { path: 'workforce.html', title: 'Munimo Workforce — face & GPS attendance and payroll',
    desc: 'Attendance for train, station, site and track crews: face check, GPS at the right place, works offline. Payroll, EPF/ESI and bank file from proven duty.', schema: [WF_APP, faqLd(WF_FAQ)] },
  body: `
<section class="hero"><canvas id="net" aria-hidden="true"></canvas><div class="wrap hx">
  <div><span class="eyebrow">Munimo Workforce</span>
  <h1 data-split style="font-size:clamp(44px,6.4vw,96px)">Attendance you can show an <em>auditor.</em></h1>
  <p class="lead">For people on trains, at stations, on sites and on the track — where a signed register proves nothing.</p>
  <div class="acts"><a class="btn btn-p btn-lg" href="/contact.html?p=Workforce">Book a demo <span class="ar"></span></a><a class="btn btn-s btn-lg" href="#watch">▶ Watch it work</a></div></div>
  <div class="stage" id="stage"><div class="orbit" aria-hidden="true"></div>${phoneVideo(true)}${chips}</div>
</div></section>
<section class="sec-tight" id="watch"><div class="wrap">${watch}<p class="cap center">${REAL}</p></div></section>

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

<section class="sec"><div class="wrap">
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

<section class="sec"><div class="wrap">
  <div class="head"><span class="eyebrow">Side by side</span><h2 class="rv">What changes <em>on day one.</em></h2></div>
  ${compare}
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
  <div style="display:flex;gap:16px;justify-content:center;align-items:flex-start">
    <div class="frame rv" style="max-width:290px">${shot('phone-home.webp', 'Khata on the phone: today’s balance, cash in and out', 645, 1350, ' loading="eager"')}</div>
    <div class="frame rv" style="max-width:290px;margin-top:48px">${shot('cashbook.webp', 'Khata cash book entries', 420, 880)}</div>
  </div>
</div></section>
${cta('Close every day <em>to the rupee.</em>')}`,
};

/* ═══ CONSTRUCTPRO ═════════════════════════════════════════════════════ */
const erp = {
  meta: { path: 'full-erp.html', title: 'Munimo ConstructPro — contractor ERP: RA bills, GST, TDS',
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
const pricing = {
  meta: { path: 'pricing.html', title: 'Munimo pricing — Workforce from ₹6,500 a month',
    desc: 'Move one slider to your number of workers and see your Munimo price, with GST. Pay monthly, yearly or buy the licence once.', schema: [WF_APP, CP_APP, faqLd(TERMS)] },
  body: `
<section class="hero center" style="padding-bottom:30px"><div class="wrap">
  <span class="eyebrow">Pricing</span><h1 data-split>Your price. <em>No maths.</em></h1>
  <p class="lead">Move the slider to your number of workers. That’s it.</p>
</div></section>
<section class="sec-tight"><div class="wrap">
  ${pricer('pz')}
  <p class="cap center">Munimo Workforce. Prices exclude 18% GST; the line under each price includes it.</p>
</div></section>
<section class="sec-tight" id="erp"><div class="wrap">
  <div class="head center"><span class="eyebrow">Munimo ConstructPro</span><h2 class="rv" style="font-size:clamp(32px,4vw,52px)">Bills, GST and site P&amp;L. <em>Three sizes.</em></h2></div>
  <div class="plans">${CONSTRUCTPRO.map((p, i) => `<div class="card plan rv${i === 1 ? ' pop' : ''}">${i === 1 ? '<span class="badge">Most chosen</span>' : ''}<h3>${esc(p.name)}</h3><span class="band">${esc(p.band)}</span>
    <span class="amt">${inr(p.monthly)}<small>/month</small></span><span class="tot">${inr(p.monthly * 1.18)} with GST</span>
    <ul><li>Or buy once: ${inr(p.licence)}</li><li>Setup ${inr(p.setup)}, one time</li><li>RA bills, GST, TDS, site P&amp;L</li></ul>
    <a class="btn ${i === 1 ? 'btn-p' : 'btn-s'}" href="/contact.html?p=ConstructPro">Choose this</a></div>`).join('')}</div>
  <p class="center muted" style="margin-top:18px;font-size:15px">Take Workforce and ConstructPro together: <b style="color:var(--go)">25% off ConstructPro</b>.</p>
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
