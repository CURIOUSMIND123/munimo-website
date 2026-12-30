/* The pieces that are more than words: the lit railway, the office pictures, "ask Munimo AI" and the job Munimo Hand did.
   Every figure in them was read off the real product running a made-up company; nothing is drawn by hand. */
import { esc, PRODUCTS, WHO, LANGS } from './site.mjs';
import { TENDERS, KINDS, READ, money } from './tenders-data.mjs';

/* A real office screen: the laptop's picture, and the phone's own picture on a phone. */
export const screen = (f, alt, { w = 1600, h = 1000, phone = true, eager = false } = {}) => `<figure class="shot${phone ? '' : ' crop'}"><picture>${phone ? `<source media="(max-width: 48rem)" srcset="/assets/p/${f}-n.webp" width="640" height="1247">` : ''}<img src="/assets/p/${f}.webp" alt="${esc(alt)}" width="${w}" height="${h}" decoding="async"${eager ? '' : ' loading="lazy"'}></picture></figure>`;
export const phoneShot = (f, alt) => `<div class="phone"><img src="/assets/p/${f}.webp" alt="${esc(alt)}" width="640" height="1247" loading="lazy" decoding="async"></div>`;
export const phoneVideo = () => `<div class="phone loop" data-loop><video src="/assets/video/demo-phone.mp4" poster="/assets/video/demo-phone.jpg" muted loop playsinline preload="none" width="360" height="760" aria-label="Recording of the Munimo Workforce app on a worker’s phone: a train duty started by face"></video><div class="bar" style="top:auto;right:auto;left:calc(100% + clamp(20px,3.4vw,52px));bottom:6px"><button class="btn btn-s" type="button" data-loop-toggle>Pause</button></div></div>`;
export const SAMPLE = 'The real product on a made-up company. No real worker, site or amount is shown.';

/* ── the first screen: a real train at night behind, the real app in front. The films start after the page has loaded, never under
   reduced motion or data saver, and one button stops both. The words beside the phone follow the recording. ── */
const CUES = [[0, 'The supervisor opens the crew kiosk'], [2.6, 'A worker looks into the phone'], [8, 'Known by face. The duty starts', 'ok'], [11, 'Now somebody holds up a photo'], [15.2, 'Refused. Nothing is recorded', 'no']];
export const opener = (words) => `<section class="op dark" data-loop>
  <picture><source media="(max-width: 48rem)" srcset="/assets/bg/train-n.webp"><img class="op-bg" src="/assets/bg/train.webp" alt="" width="1600" height="900" fetchpriority="high"></picture>
  <video class="op-bg" data-src="/assets/bg/train.mp4" data-src-n="/assets/bg/train-n.mp4" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>
  <div class="wrap op-in"><div class="op-t">${words}</div>
    <div class="op-p"><div class="real"><video data-src="/assets/video/app.mp4" poster="/assets/video/app.webp" width="480" height="1018" muted loop playsinline preload="none" aria-label="Recording of the Munimo app: a supervisor starts a worker’s train duty by face, then a photo held up to the camera is refused"></video></div>
      <p class="cue" data-cue='${JSON.stringify(CUES)}'>${CUES[2][1]}</p></div></div>
  <div class="op-f"><div class="wrap"><ul><li><b>440+</b> people on one live railway contract</li><li><b>410+</b> trains with their timetable inside</li><li><b>No signal?</b> The duty is kept and sent later</li><li><b>4 languages</b> in the app</li></ul><button class="btn btn-s" type="button" data-loop-toggle>Pause</button></div></div>
</section>`;

/* ── who is it for: press what you do and the picture, the trouble and the answer change ── */
const WHO_SAY = [
  ['Your people leave on a train. The proof has to come back.', [['What it costs today', 'Under the railway’s 2016 on-board cleaning rules, one absent attendant can cost the payment for three coaches. A signed sheet does not win that argument.'], ['What changes', 'The supervisor marks the whole crew by face on the platform. The phone checks the boarding station and the destination, with no signal in between.'], ['What you hand over', 'A register with train, date, time in, time out and place, for every person. Wages by the days the train ran.']], ['Workforce', 'Khata', 'ConstructPro'], [['tenders.html', 'See open railway tenders']]],
  ['Your people work in other people’s buildings.', [['What it costs today', 'The client counts nine, your sheet says eleven, and the bill is cut. You hear of it at the end of the month.'], ['What changes', 'Attendance opens only inside the client’s own fence. All your clients stand on one screen, with who came and who did not.'], ['What you hand over', 'A register per client for the bill, and salary slips with EPF and ESI from the same days.']], ['Workforce', 'Munimo AI', 'Khata']],
  ['An empty post is found by the client. Find it first.', [['What it costs today', 'A post left at 2 am, a friend who signs for a friend, two duties in one night.'], ['What changes', 'A face with a blink at the post itself, random checks during the day, and a phone that rings when Location is switched off on duty.'], ['What you hand over', 'Every post, shift by shift, with the time and the place, for the client’s bill and for the wages.']], ['Workforce', 'Munimo AI']],
  ['Fifty names on the muster roll. How many were there?', [['What it costs today', 'Wages for people who never came, diesel nobody can explain, and a site whose loss shows up after handover.'], ['What changes', 'One phone marks the gang by face, inside a fence you draw on the map. Site cash is one typed line. Each bill and purchase lands on its site.'], ['What you hand over', 'Labour cost by site, RA bills, GST and TDS, and the profit of each site while you can still act.']], ['Workforce', 'Khata', 'ConstructPro']],
  ['Day shift, night shift, contract labour. One gate.', [['What it costs today', 'A fingerprint machine that does not know worn fingers, and three registers that never agree.'], ['What changes', 'A face at the gate, late coming and overtime counted against the shift, daily wages and monthly salaries in one payroll.'], ['What you hand over', 'Wage and attendance registers, EPF and ESI files, bonus and leave from one place.']], ['Workforce', 'Munimo AI', 'Khata']],
];
export const whoFor = `<section class="who-s dark" id="who"><div class="wrap">
  <div class="head"><h2>Who is it for?</h2><p class="lead">Anyone whose people work where the office cannot see them. Press what you do.</p></div>
  <div class="tabs" role="tablist" aria-label="What you do">${WHO.map(([n], i) => `<button type="button" role="tab" id="w-t${i}" aria-controls="w-p${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${n}</button>`).join('')}</div>
  ${WHO.map(([n, h, , im], i) => { const [say, cols, prods, more = []] = WHO_SAY[i]; return `<div role="tabpanel" id="w-p${i}" aria-labelledby="w-t${i}"${i ? ' hidden' : ''}><picture><source media="(max-width: 48rem)" srcset="/assets/bg/${im}-n.webp"><img class="who-bg" src="/assets/bg/${im}.webp" alt="" loading="lazy" decoding="async"></picture>
    <h3>${say}</h3><ul class="facts">${cols.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>
    <div class="who-f"><p>You would take ${prods.map((x) => { const p = PRODUCTS.find((y) => y[1] === x); return `<a class="tag ${p[2]}" href="/${p[0]}">${x}</a>`; }).join('')}</p><div class="acts"><a class="btn btn-p" href="/${h}">How it works for ${['railways', 'housekeeping', 'security', 'construction', 'contract labour'][i]}</a>${more.map(([a, b]) => `<a class="btn btn-s" href="/${a}">${b}</a>`).join('')}</div></div></div>`; }).join('')}
</div></section>`;

/* ── the tenders closing soonest. The browser takes away the closed ones and says how many days are left. ── */
export const day = (d) => new Date(d + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const slug = (no) => no.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const pageOf = (t) => `tender/${slug(t.no)}.html`;
export const tenderBand = () => { const l = TENDERS.filter((t) => t.v).sort((a, b) => a.close < b.close ? -1 : a.close > b.close ? 1 : b.v - a.v);
  return `<section class="tb dark" id="tenders"><img class="tb-bg" src="/assets/bg/tracks.webp" alt="" loading="lazy" decoding="async"><div class="wrap">
  <div class="top"><h2>Railway tenders, explained.</h2><div><p class="lead">On-board cleaning, bedroll and linen, coaches, stations, running rooms. We read ${TENDERS.length} of them: what the work is, the last date, the deposit, and what one absent person costs you.</p>
    <div class="go"><a class="btn btn-p" href="/tenders.html">See all ${TENDERS.length}</a><a class="btn btn-s" href="/how-to-apply-railway-tender.html">How to read and apply</a></div></div></div>
  <ul class="tl" data-tl="5">${l.map((t, i) => `<li data-close="${t.close}"${i < 5 ? '' : ' hidden'}><a href="/${pageOf(t)}"><b>${KINDS[t.k][1]}</b><span>${t.place}, ${t.state}</span><span>${t.by}</span><strong class="num">${money(t.v)}</strong><em>Closes ${day(t.close)}</em></a></li>`).join('')}</ul>
  <p class="cap">Read on ${day(READ)}. The railway’s own paper is always the one that counts.</p>
</div></section>`; };

/* ── eleven languages, one word ── */
export const langWall = `<section class="lw dark" id="languages"><div class="wrap"><div class="head"><h2>Attendance, in your own words.</h2><p class="lead">Read about Munimo in the language you think in. The app itself speaks English, Hindi, Bengali and Assamese today.</p></div>
  <div class="lw-g">${LANGS.map(([c, n, e, w]) => `<a href="/${c}/" hreflang="${c}"><b lang="${c}">${w}</b><span><span lang="${c}">${n}</span> ${e}</span></a>`).join('')}</div></div></section>`;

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

/* ── the office, four pages ── */
const TOUR = [
  ['wf-dashboard', 'Dashboard', 'The Workforce Dashboard: 171 of 321 people on duty, 12 trains out, 7 sites working, and where the money goes', 'Who is on duty, where, what today costs, and what needs an answer. Clean duties settle themselves.'],
  ['wf-duties', 'Duties', 'The Duties page: train runs with supervisor, crew, cost and where each train was last seen', 'Every train run is one line: its crew, its cost, where it was last seen and whether it is late.'],
  ['wf-sites', 'Sites', 'The Sites page: seven sites with people present, absent and their supervisor', 'Every site is one line: who came, who did not, and which supervisor to call.'],
  ['wf-payroll', 'Payroll', 'The Payroll page: 19,36,360 rupees still to pay, 10,67,400 already paid, and what to clear first', 'What you still owe this month, in one figure. Then four steps: fix, check, pay, slips.'],
];
export const tour = `<div><div class="tabs" role="tablist" aria-label="The office">${TOUR.map(([f, n], i) => `<button type="button" role="tab" id="t-${f}" aria-controls="v-${f}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${n}</button>`).join('')}</div>
  ${TOUR.map(([f, , alt, say], i) => `<div role="tabpanel" id="v-${f}" aria-labelledby="t-${f}"${i ? ' hidden' : ''}>${screen(f, alt)}<p class="cap">${say}</p></div>`).join('')}</div>`;

/* ── a face becomes a salary slip: on a laptop the picture stays and the words move past it; on a phone, words then picture ── */
const pic = (f, alt, narrow) => `<figure class="shot"><picture>${narrow ? `<source media="(max-width: 62rem)" srcset="/assets/p/${f}-n.webp" width="640" height="${narrow}">` : ''}<img src="/assets/p/${f}.webp" alt="${esc(alt)}" width="1500" height="1155" loading="lazy" decoding="async"></picture></figure>`;
const STORY = [
  ['A face, at the right place.', 'The worker looks into the phone and blinks. The check is done on the phone itself, so it works with no signal, and only inside the site’s fence, at the station or on the train’s own route. One supervisor’s phone can do the whole crew.',
    `<div class="gate">${phoneVideo()}<ul class="ticks"><li>The eyes blink</li><li>It is this worker’s face</li><li>The phone is at the right place</li><li>Location is on, and real</li></ul></div>`],
  ['The office sees it at once.', 'Who is on duty, which trains are out, what today costs, and the two things that need an answer. This is the first page the owner opens.',
    pic('st-dash', 'The Dashboard: 171 people on duty, wages today, 12 trains on the map, two things that need an answer, and wages site by site', 706)],
  ['The month adds itself up.', 'Every proven day turns into wages. One figure says what you still owe, and whatever is not clear waits on one short list.',
    pic('st-pay', 'Payroll: 19,36,360 rupees still to pay for December, 10,67,400 already paid, three things to clear first', 591)],
  ['The slip is ready.', 'Every day stands on it: the train, the time in, the time out, the amount. EPF, ESI and the bank file come out of the same days.',
    pic('st-slip', 'A salary slip: 15 days at 620 rupees, 9,300 to pay, and a register with each day, train, time in and time out')],
];
export const story = `<div class="story" data-story>${STORY.map(([h, p, v], i) => `<div class="st${i ? '' : ' on'}"><div class="st-t"><h3>${h}</h3><p>${p}</p></div><div class="st-p">${v}</div></div>`).join('')}</div>`;

/* ── the cash book: one line becomes an entry (what the real entry line filled in for these three lines) ── */
const inr = (n) => '₹' + n.toLocaleString('en-IN');
const LINES = [
  { q: 'pintu vehicle 500 ka diesel from sbi', out: 1, amt: 500, head: 'Diesel', name: 'Pintu', acc: 'SBI Current' },
  { q: 'salim ko 5000 advance', out: 1, amt: 5000, head: 'Advance', name: 'Salim', acc: 'Cash in hand' },
  { q: '25000 received from sunil in sbi', out: 0, amt: 25000, head: 'Receipts', name: 'Sunil', acc: 'SBI Current' },
];
const ACCS = [['SBI Current', 1550550], ['Cash in hand', 212350], ['HDFC', 143350]];
const BOOKED = [['30 Dec', 'Office rent', 'Mohan Estates', -22000, 1906250], ['30 Dec', 'Cement', 'Barak Traders', -19800, 1928250], ['30 Dec', 'Cement', 'Shree Cement Store', -59900, 1948050], ['29 Dec', 'Labour', 'Rahim Laskar', -23200, 2007950]];
const bookRow = ([d, h, n, a, b]) => `<li><time>${d}</time><span><b>${h}</b>${n}</span><b class="amt${a < 0 ? '' : ' in'}">${a < 0 ? '−' : '+'}${inr(Math.abs(a))}</b><span class="bal">${inr(b)}</span></li>`;
export const book = `<div class="book" data-book='${JSON.stringify(LINES).replace(/'/g, '&#39;')}'>
  <div class="bk-w">
    <div class="bk-try" role="group" aria-label="Pick a line" hidden>${LINES.map((l, i) => `<button type="button" aria-pressed="${!i}">${l.q}</button>`).join('')}</div>
    <div class="bk-card"><p class="bk-line">${LINES[0].q}</p>
      <dl><div><dt data-o="dir">Money out</dt><dd class="big" data-o="amt">₹500</dd></div><div><dt>Head</dt><dd data-o="head">Diesel</dd></div><div><dt>Name</dt><dd data-o="name">Pintu</dd></div><div><dt>Account</dt><dd data-o="acc">SBI Current</dd></div></dl>
      <button class="btn btn-p" type="button" data-save hidden>Save the entry</button></div>
  </div>
  <div class="bk-b"><div class="bk-t"><span>In hand, all accounts</span><output class="num" data-total="1906250">₹19,06,250</output></div>
    <ul class="bk-a">${ACCS.map(([n, v]) => `<li><span>${n}</span><b class="num" data-acc="${n}" data-v="${v}">${inr(v)}</b></li>`).join('')}</ul>
    <ol class="bk-r">${BOOKED.map(bookRow).join('')}</ol></div>
</div>`;

/* ── ConstructPro: five sites, billed against spent (read off its own report, "Profit by site") ── */
const SITES = [
  ['State Highway Widening Pkg-3', 3200000, 2042000, 918000, 420000], ['Pipeline Crossing Civil Works', 3800000, 1664000, 892000, 900000],
  ['Foot Over Bridge, Central Station', 4100000, 1420000, 936000, 1200000], ['Riverfront Development Phase-2', 4500000, 1540000, 810000, 1500000], ['Staff Colony Quarters Block-A', 5200000, 2186000, 1124000, 950000],
].map(([n, b, e, l, s]) => ({ n, b, e, l, s, left: b - e - l - s }));
const signed = (n) => (n < 0 ? '−' : '+') + inr(Math.abs(n));
const pc = (v, b) => (v / b * 100).toFixed(1);
export const profit = `<div class="pl" data-pl>
  <div class="pl-s" role="group" aria-label="Five sites">${SITES.map((s, i) => `<button type="button" aria-pressed="${!i}"${s.left < 0 ? ' class="loss"' : ''}><span>${s.n}</span><b class="num">${signed(s.left)}</b><i style="--w:${Math.round(Math.abs(s.left) / 940000 * 100)}%"></i></button>`).join('')}</div>
  <div class="pl-d" aria-live="polite">${SITES.map((s, i) => `<div${i ? ' hidden' : ''}><h3>${s.n}</h3><p class="fig num${s.left < 0 ? ' loss' : ''}">${signed(s.left)}</p><p class="sub">${s.left < 0 ? 'Lost' : 'Left over'}: ${pc(Math.abs(s.left), s.b)}% of what was billed</p>
    <div class="vs"><span>Billed</span><b class="num">${inr(s.b)}</b><i style="--w:${pc(s.b, Math.max(s.b, s.b - s.left))}%"></i><span>Spent</span><b class="num">${inr(s.b - s.left)}</b><i class="cost" style="--w:${pc(s.b - s.left, Math.max(s.b, s.b - s.left))}%"><u style="flex:${s.e}"></u><u style="flex:${s.l}"></u><u style="flex:${s.s}"></u></i></div>
    <dl class="pairs"><dt>Material and expenses</dt><dd class="num">${inr(s.e)}</dd><dt>Labour</dt><dd class="num">${inr(s.l)}</dd><dt>Subcontractors</dt><dd class="num">${inr(s.s)}</dd></dl></div>`).join('')}</div>
</div>`;

/* ── five small signs, one a product: a train on its line, an answer, an entry, five sites, a Start ── */
const LINE = 'M4 46C38 46 42 12 80 18s38 30 76 6';
export const SIGNS = [
  `<path d="${LINE}" stroke="currentColor" stroke-width="2" opacity=".4"/><path class="run" d="${LINE}" stroke="var(--m)" stroke-width="9" stroke-linecap="round" stroke-dasharray="0 46"/>`,
  '<rect x="46" y="2" width="112" height="23" rx="11.5" fill="currentColor" opacity=".18"/><text x="102" y="18" text-anchor="middle">cement kitna?</text><text class="big" x="2" y="55">₹4,88,350</text>',
  '<text x="2" y="17">500 ka diesel</text><path d="M2 26h156" stroke="currentColor" stroke-width="1.5" opacity=".4"/><text class="big" x="2" y="55">−₹500</text>',
  '<path d="M2 42h156" stroke="currentColor" stroke-width="1.5" opacity=".4"/><path d="M12 40V4M44 40V12M76 40V15M108 40V23" stroke="var(--m)" stroke-width="16"/><path d="M140 44v12" stroke="#ff6b6e" stroke-width="16"/>',
  '<rect class="ring" x="6" y="5" width="96" height="46" rx="23" stroke="var(--m)" stroke-width="2"/><rect x="12" y="11" width="84" height="34" rx="17" fill="var(--m)"/><text class="ink" x="54" y="34" text-anchor="middle">Start</text>',
].map((d) => `<svg class="sign" viewBox="0 0 160 60" fill="none" aria-hidden="true">${d}</svg>`);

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
  <div class="job-h"><div><h3>Munimo Hand</h3><small>On our own phone, 30 Dec 2026</small></div><button class="stopb" type="button" data-stop hidden>STOP</button></div>
  <p class="youask">Check our cloud account. Then put the four films on YouTube, one a day.</p>
  <div class="sheet askc"><em>It asks once</em><h3>Check our cloud account, then put four films on YouTube</h3><p>It may use only Chrome, on these two sites. It may press Schedule and Publish. Nothing else, and it will not ask again.</p><button class="btn" type="button" data-start>Start</button></div>
  <ol class="steps">${JOB.map(([t, s]) => `<li class="on"><time>${t}</time><span>${s}</span></li>`).join('')}</ol>
  <div class="sheet fin" role="status"><em data-o="h">Finished in 17 minutes</em><p data-o="p">The account is checked. Four films are on YouTube: one public, three scheduled.</p><button class="btn" type="button" data-start hidden>Play it again</button></div>
  <p class="job-b" aria-hidden="true">Say the next job, or say stop</p>
</div></div>`;
