/* The pieces that are more than words: the lit railway, the office pictures, "ask Munimo AI" and the job Munimo Hand did.
   Every figure in them was read off the real product running a made-up company; nothing is drawn by hand. */
import { esc } from './site.mjs';

/* A real office screen: the laptop's picture, and the phone's own picture on a phone. */
export const screen = (f, alt, { w = 1600, h = 1000, phone = true, eager = false } = {}) => `<figure class="shot${phone ? '' : ' crop'}"><picture>${phone ? `<source media="(max-width: 48rem)" srcset="/assets/p/${f}-n.webp" width="640" height="1247">` : ''}<img src="/assets/p/${f}.webp" alt="${esc(alt)}" width="${w}" height="${h}" decoding="async"${eager ? '' : ' loading="lazy"'}></picture></figure>`;
export const phoneShot = (f, alt) => `<div class="phone"><img src="/assets/p/${f}.webp" alt="${esc(alt)}" width="640" height="1247" loading="lazy" decoding="async"></div>`;
export const phoneVideo = () => `<div class="phone loop" data-loop><video src="/assets/video/demo-phone.mp4" poster="/assets/video/demo-phone.jpg" muted loop playsinline preload="none" width="360" height="760" aria-label="Recording of the Munimo Workforce app on a worker’s phone: a train duty started by face"></video><div class="bar" style="top:auto;bottom:22px;right:22px"><button class="btn btn-s" type="button" data-loop-toggle>Pause</button></div></div>`;
export const SAMPLE = 'The real product on a made-up company. No real worker, site or amount is shown.';

/* ── the railway on the home page (assets/stage.js draws it; without it the words and the figures stay) ── */
export const stage = (words) => `<section class="stage dark" data-stage><canvas aria-hidden="true"></canvas>
  <div class="wrap stage-t"><div data-keep style="width:fit-content">${words}</div></div>
  <div data-table aria-hidden="true"></div>
  <div class="strip" data-keep><div class="wrap">
    <div class="now"><b class="num" data-o="t">14:30</b><span data-o="d">Today</span></div>
    <div class="drag"><label for="clock">Drag through the last 24 hours</label><div><input class="range" id="clock" type="range" min="0" max="1440" step="1" value="1440" style="--p:100%"><button class="btn btn-s" type="button" data-play>Play the day</button></div></div>
    <dl class="figs"><div><dt>trains out</dt><dd class="num" data-o="tr">24</dd></div><div><dt>people on duty</dt><dd class="num" data-o="pe">291</dd></div><div><dt>wages that day</dt><dd class="num" data-o="wa">₹1,79,820</dd></div></dl>
    <p class="cap">Real trains on their real timetable, drawn as the office Dashboard draws them. The company, its people and the wages are made up.</p>
  </div></div>
</section>`;

/* ── the office, four pictures ── */
const TOUR = [
  ['wf-dashboard', 'Dashboard', 'The Workforce Dashboard: 171 people on duty, 12 trains out, 7 sites working, and where the money goes', 'The one screen the owner opens: who is on duty, where, what today costs, and what needs an answer.'],
  ['wf-duties', 'Duties', 'The Duties page: train runs with crew, cost and where each train was last seen', 'Every train run is one line, with its crew, its cost and where it was last seen.'],
  ['wf-sites', 'Sites', 'The Sites page: seven sites with people present, absent and their supervisor', 'Every site is one line: who came, who did not, and which supervisor to call.'],
  ['wf-payroll', 'Payroll', 'The Payroll page: 11,28,000 rupees is still to pay, in four steps', 'The month in one figure, then four steps: fix, check, pay, slips.'],
];
export const tour = `<div class="tour">${phoneVideo()}
  <div><div class="tabs" role="tablist" aria-label="The office">${TOUR.map(([f, n], i) => `<button type="button" role="tab" id="t-${f}" aria-controls="v-${f}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${n}</button>`).join('')}</div>
  ${TOUR.map(([f, , alt, say], i) => `<div role="tabpanel" id="v-${f}" aria-labelledby="t-${f}"${i ? ' hidden' : ''}>${screen(f, alt)}<p class="cap">${say}</p></div>`).join('')}</div>
</div>`;

/* ── ask Munimo AI: six questions and the answers it gave, word for word ── */
const rows = (l) => { const top = Math.max(...l.map((r) => r[2])); return `<ul class="rows">${l.map(([n, v, k]) => `<li><span>${n}</span><b>${v}</b><i style="--w:${Math.round(k / top * 100)}%"></i></li>`).join('')}</ul>`; };
const press = (l) => `<div class="fake" aria-hidden="true">${l.map((b, i) => `<span${i ? '' : ' class="one"'}>${b}</span>`).join('')}</div>`;
const ANSWERS = [
  ['cement pe is mahine kitna gaya', `<h3>Cement</h3><span class="fig num">₹4,88,350</span><p class="sub">kharch hua, 1 Dec to 30 Dec 2026, 11 entry</p>${rows([['Shree Cement Store', '₹3,00,000', 300000], ['Barak Traders', '₹1,88,350', 188350]])}${press(['Open in cash book', 'Pehle se compare', 'Site-wise'])}`],
  ['who is on duty now', `<h3>On duty now</h3><span class="fig num">171</span><p class="sub">of 321 workers</p>${rows([['Site', '70', 70], ['Train duty', '65', 65], ['Station duty', '36', 36]])}${press(['Open the list', 'Live map'])}`],
  ['diesel kis site pe zyada gaya', `<h3>Barak Valley Highway</h3><span class="fig num">₹37,250</span><p class="sub">sabse zyada, 48% of ₹77,100</p>${rows([['Barak Valley Highway', '₹37,250', 37250], ['Guwahati coach depot', '₹23,350', 23350], ['Riverside Bridge Works', '₹16,500', 16500]])}${press(['Open in cash book', 'Pehle se compare'])}`],
  ['pintu ko 2 hazar diesel ka cash diya', `<h3>Paisa gaya</h3><span class="fig num">₹2,000</span><dl class="pairs"><dt>Head</dt><dd>Diesel</dd><dt>Naam</dt><dd>Pintu Roy</dd><dt>Account</dt><dd>Cash in hand</dd><dt>Tareekh</dt><dd>30 Dec 2026</dd></dl>${press(['Entry save karo', 'Pehle badlo'])}`],
  ['aaj kaun nahi aaya', `<h3>Aaj nahi aaye</h3><span class="fig num">17</span><p class="sub">106 aaye. Train wale isme nahi hain.</p>${rows([['Barak Valley Highway', '5', 5], ['New Jalpaiguri platform team', '4', 4], ['Dibrugarh station duty', '2', 2], ['Guwahati coach depot', '2', 2], ['Riverside Bridge Works', '2', 2], ['Howrah yard', '1', 1], ['Lumding workshop', '1', 1]])}`],
  ['bank me kitna hai', `<h3>Abhi haath mein</h3><span class="fig num">₹19,06,250</span>${rows([['SBI Current', '₹15,50,550', 1550550], ['Cash in hand', '₹2,12,350', 212350], ['HDFC', '₹1,43,350', 143350]])}`],
];
export const ask = `<div class="ask">
  <div class="qs" role="group" aria-label="Press a question">${ANSWERS.map(([q], i) => `<button type="button" aria-pressed="${!i}">${q}</button>`).join('')}</div>
  <div class="ans" aria-live="polite"><div class="ans-h"><b>Munimo AI</b><span>Sample company</span></div><p class="said">${ANSWERS[0][0]}</p>${ANSWERS.map(([, a], i) => `<div class="a"${i ? ' hidden' : ''}>${a}</div>`).join('')}</div>
</div>`;

/* ── Munimo Hand: job 8, 30 Dec 2026, as its own story told it ── */
const JOB = [['00:25', 'You pressed Start'], ['', 'Opened our cloud page and waited: you sign in yourself'], ['', 'Checked the account, wrote down what is free'], ['', 'Opened youtube.com/upload'], ['', 'Picked film 1 of 4'], ['', 'Answered “made for kids?”: no'], ['', 'Wrote the title and the description'], ['', 'The same for films 2, 3 and 4'], ['', 'Waited for YouTube’s own checks'], ['', 'Published one, scheduled three'], ['00:42', 'Closed itself']];
export const job = `<div class="job done"><div class="job-s">
  <div class="job-h"><div><h3>Munimo Hand</h3><small>On our own phone, 30 Dec 2026</small></div><span class="stopb" aria-hidden="true">STOP</span></div>
  <p class="youask">Check our cloud account. Then put the four films on YouTube, one a day.</p>
  <ol class="steps">${JOB.map(([t, s]) => `<li class="on"><time>${t}</time><span>${s}</span></li>`).join('')}</ol>
  <div><div class="sheet askc"><em>It asks once</em><h3>Check our cloud account, then put four films on YouTube</h3><p>It may use only Chrome, on these two sites. It may press Schedule and Publish. Nothing else, and it will not ask again.</p><button class="btn" type="button" data-start>Start</button></div>
  <div class="sheet fin" role="status"><em>Finished in 17 minutes</em><p>The account is checked. Four films are on YouTube: one public, three scheduled.</p><button class="btn" type="button" data-start hidden>Play it again</button></div></div>
</div></div>`;
