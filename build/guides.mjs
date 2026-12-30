/* Guides: one page, one question a contractor actually searches for.
   Each opens with a direct answer (what Google and AI assistants quote), then
   the practical how-to, what to check, and an FAQ. Everything said here is true
   of the work and of Munimo today — no invented numbers. */
import { SITE, DATE, esc, cta, heroPic } from './site.mjs';
import { SLABS } from './pricing-data.mjs';

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const ORG = { '@id': SITE.domain + '/#org' };

const PIC = { 'security-guard-attendance.html': 'guards', 'housekeeping-staff-attendance.html': 'mop', 'railway-obhs-attendance.html': 'coach', 'railway-tender-gps-face-attendance.html': 'station', 'stop-proxy-attendance.html': 'workshop', 'construction-site-attendance.html': 'site', 'contract-labour-payroll.html': 'workshop' };
function guide({ path, title, desc, q, answer, sections, faqs, related, since = '2026-12-16' }) {
  const url = SITE.domain + '/' + path;
  const schema = [
    { '@type': 'Article', '@id': url + '#article', headline: q, description: desc, author: ORG, publisher: ORG, mainEntityOfPage: url,
      datePublished: since, dateModified: DATE, inLanguage: 'en-IN', image: SITE.domain + '/assets/og-cover.png' },
    { '@type': 'FAQPage', mainEntity: [[q, answer.replace(/<[^>]+>/g, '')], ...faqs].map(([n, a]) => ({ '@type': 'Question', name: n, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) },
  ];
  const body = `
<section class="hero dark pic">${heroPic(PIC[path])}<div class="wrap" style="max-width:1100px">
  <span class="eyebrow">Guide</span>
  <h1 data-split style="font-size:clamp(40px,6vw,78px)">${q}</h1>
  <div class="answer rv"><span class="eyebrow" style="margin-bottom:12px">The short answer</span><p>${answer}</p></div>
</div></section>
<section class="sec-tight"><div class="wrap guide" style="max-width:900px">
  ${sections.map(([h, html]) => `<h2 class="rv">${h}</h2>\n<div class="rv">${html}</div>`).join('\n')}
  <h2 class="rv">Questions people also ask</h2>
  <div class="rv">${faqs.map(([a, b]) => `<details><summary>${esc(a)}</summary><p>${b}</p></details>`).join('')}</div>
  <p class="muted" style="margin-top:40px;font-size:15px">Related: ${related.map(([h, t]) => `<a class="link" href="/${h}">${t}</a>`).join(', ')}</p>
</div></section>
${cta('See it on your <em>own</em> crew.', 'A 20-minute call. We open the real product on your kind of duty and give an exact quote, with GST, the same day.')}`;
  return { meta: { path, title, desc, schema }, body };
}

const ALL = [
  ['railway-obhs-attendance.html', 'Attendance for OBHS & bedroll staff'],
  ['railway-tender-gps-face-attendance.html', 'What a railway tender asks for attendance'],
  ['security-guard-attendance.html', 'Security guard attendance at many sites'],
  ['housekeeping-staff-attendance.html', 'Housekeeping staff attendance for the client’s bill'],
  ['stop-proxy-attendance.html', 'Stopping proxy attendance'],
  ['construction-site-attendance.html', 'Construction site attendance'],
  ['contract-labour-payroll.html', 'Payroll for contract labour'],
];
const rel = (p) => ALL.filter(([h]) => h !== p);

export const GUIDES = [
  guide({
    path: 'security-guard-attendance.html', since: '2026-12-28',
    title: 'Security guard attendance app for many client sites — Munimo',
    desc: 'How a security agency knows who stands at each gate now: attendance by face inside the site’s fence, a second check during the shift, a register for the client and wages.',
    q: 'How do security agencies track guard attendance at many client sites?',
    answer: 'Let every guard start and end the shift <b>by face on a phone, inside the client site’s GPS fence</b>, and ask for the face again once during the shift. The office then sees on one screen who is on duty now at which site, and the same record makes the client’s register and the guard’s wages. A gate register or a WhatsApp photo cannot do this: either can be filled in later or sent from somewhere else.',
    sections: [
      ['Where a guard register fails', `<ul class="ticks">
        <li><b>The empty gate.</b> The office learns from the client that nobody came.</li>
        <li><b>The friend who signs.</b> One name, another person, or the same person at two posts.</li>
        <li><b>Present at eight, gone at ten.</b> A start is recorded, the shift is not.</li>
        <li><b>The bill.</b> The client doubts one night, and the only proof is a signature.</li></ul>`],
      ['What the attendance must hold', `<table class="tbl"><thead><tr><th>Question of the client</th><th>What answers it</th></tr></thead><tbody>
        <tr><td>Was it the right guard?</td><td data-label="Answer">The face with a blink, compared on the phone</td></tr>
        <tr><td>At our gate?</td><td data-label="Answer">GPS inside the fence drawn for that site; from elsewhere nothing is recorded</td></tr>
        <tr><td>The whole shift?</td><td data-label="Answer">A second face check at a time the guard does not know</td></tr>
        <tr><td>With a fake GPS app?</td><td data-label="Answer">The duty does not start while one is on, and the office sees who tried</td></tr>
        <tr><td>No signal in the basement?</td><td data-label="Answer">Saved on the phone with the real time, sent when the signal is back</td></tr></tbody></table>`],
      ['Night shifts and relievers', `<p>A night shift belongs to the day it started, so the register must not cut it at midnight. A reliever is marked by their own face at that site, so the bill shows who really stood there. A guard without a smartphone is marked on the supervisor’s phone.</p>`],
      ['How Munimo Workforce does it', `<p>Munimo is a platform that can be customised for any kind of duty. For a security agency it is an app for the guards and one screen for the office: who is on duty now at every site, the month’s register for each client in PDF and Excel, then wages, EPF, ESI, salary slips and the bank file from the same record. The phone app speaks English, Hindi, Bengali and Assamese. The price is ₹${SLABS[3].monthRate} to ₹${SLABS[0].monthRate} a worker a month, at least ${inr(SLABS[0].monthFloor)} a month, plus 18% GST and a one-time setup. <a class="link" href="/pricing.html">See your price</a> or <a class="link" href="/hello">hear who we are</a>.</p>`],
    ],
    faqs: [
      ['Does every guard need a smartphone?', 'No. One phone at the site can mark all guards by face.'],
      ['Can a guard mark attendance from home?', 'Not at a site with a fence. The phone says how far away it is and records nothing, and a duty does not start while a fake GPS app is on.'],
      ['Can we give the client a monthly register?', 'Yes. A line for each guard and a box for each day, one register per site and month, in PDF and Excel.'],
      ['Does it also make the wages?', 'Yes. Days, EPF and ESI, deductions, salary slips and the bank file come from the same attendance.'],
    ],
    related: rel('security-guard-attendance.html'),
  }),
  guide({
    path: 'housekeeping-staff-attendance.html', since: '2026-12-28',
    title: 'Housekeeping & facility staff attendance app — Munimo',
    desc: 'How housekeeping and facility companies prove staff attendance to the client: face at the site, a second check in the shift, one register per client, then wages.',
    q: 'How do housekeeping and facility companies prove staff attendance to a client?',
    answer: 'Give the client a register that stands on <b>a face given at the client’s own place</b>: each worker is marked by face inside the site’s fence at the start and at the end, asked for the face once more during the shift, and listed by day and by site. When the client counts the people on the floor, the list and the floor show the same number.',
    sections: [
      ['What happens when nobody compares', `<p>In a surprise check at Ahmedabad station on 12 September 2023 the attendance software showed all 88 cleaning staff of the evening shift as in. Only 17 had really given their attendance. It stands on page 23 of <a class="link" href="https://cag.gov.in/en/page-audit-report-15-of-25" rel="noopener">CAG Report No. 15 of 2025</a>. In Hyderabad two sanitation supervisors were held in 2024 for copying the fingerprints of absent workers; the city’s loss was put at about ₹86.4 lakh in two years (<a class="link" href="https://telanganatoday.com/synthetic-fingerprint-fraud-costs-ghmc-rs-86-4-lakh" rel="noopener">Telangana Today, 1 March 2024</a>).</p><p>A machine at the door is no proof by itself. The question is whether it knows the person, the place and the hour.</p>`],
      ['The register a client accepts', `<ul class="ticks">
        <li><b>One register for each client and site,</b> not one list for the whole company.</li>
        <li><b>A line for each person, a box for each day,</b> with half days and night shifts as they were.</li>
        <li><b>How each day was proven:</b> by face at the site, by the supervisor’s phone, or entered by the office.</li>
        <li><b>The same figures as the wages.</b> When the bill, the register and the salary slip come from one record, they cannot disagree.</li></ul>`],
      ['One phone for the whole crew', `<p>Most cleaners need no smartphone. The supervisor’s phone stands at the entrance and marks each person by face in a few seconds. During the shift the phone rings once and the crew is checked again. Where the signal is weak, everything is saved on the phone and sent later.</p>`],
      ['How Munimo Workforce does it', `<p>Face with a blink, a fence for each site, a second check, one live screen for all clients, a register per site in PDF and Excel, then wages, EPF, ESI, salary slips and the bank file. It also does railway coach and on-board cleaning, where the place is a moving train: <a class="link" href="/railway-obhs-attendance.html">OBHS attendance</a>. The price is ₹${SLABS[3].monthRate} to ₹${SLABS[0].monthRate} a worker a month, at least ${inr(SLABS[0].monthFloor)} a month, plus 18% GST and a one-time setup. <a class="link" href="/pricing.html">See your price</a> or <a class="link" href="/hello">hear who we are</a>.</p>`],
    ],
    faqs: [
      ['How is a surprise check by the client answered?', 'Open the live screen: it shows who is on duty now at that site, with the time each person came.'],
      ['Can the same person be on the list twice?', 'The same face under a second name is noticed when the person is enrolled, and the office is shown both photos.'],
      ['Do cleaners need their own phones?', 'No. One supervisor’s phone can mark the whole crew by face.'],
      ['What does it cost for 200 people?', 'The pricing page shows the exact price for every size, with GST, by the month, by the year or as a licence bought once.'],
    ],
    related: rel('housekeeping-staff-attendance.html'),
  }),
  guide({
    path: 'railway-obhs-attendance.html',
    title: 'OBHS attendance app: prove bedroll & on-board staff — Munimo',
    desc: 'How OBHS, bedroll and on-train cleaning contractors prove each attendant’s duty from boarding to destination with face, GPS and the timetable.',
    q: 'How do railway OBHS and bedroll contractors prove their staff’s attendance?',
    answer: 'Record each attendant’s duty on a phone at the two moments that matter: <b>boarding</b> (his face plus GPS at the boarding station) and <b>arrival</b> (his face plus GPS at the destination). Check both positions against the train’s own route and timetable, store everything offline because there is no signal on a moving train, and pay by the calendar days the train actually ran. A hand-signed register proves none of this; a phone record does.',
    sections: [
      ['Why a paper register fails on trains', `<p>On a long-distance run the supervisor cannot see every coach, the train runs late, and the register is filled in afterwards. When the Railway questions a bill, there is nothing to show where a man actually was. The problems that follow are always the same: men marked present who were not on board, duties that “never ended”, and the same man written on two trains.</p>`],
      ['What a provable train duty needs', `<ul class="ticks">
        <li><b>The face, with a blink,</b> at the start and at the end — so a photo or another man cannot stand in.</li>
        <li><b>GPS at the boarding station and at the destination,</b> matched against the stops of that train number, not a free-text station name.</li>
        <li><b>The train’s timetable,</b> so a late train is recognised as late, not as a missing duty.</li>
        <li><b>Offline recording,</b> because the network drops for hours between stations.</li>
        <li><b>A supervisor’s phone that can scan the whole crew</b> on the platform, for men without a smartphone.</li></ul>`],
      ['How to pay a train duty fairly', `<p>Pay by the <b>calendar days the train ran</b>, counted from the train’s own departure date — not from the hour a man logged in the evening before a night train. When a train runs past its timetable, answer the extra day once for the whole run, so every man on that rake is treated the same.</p>`],
      ['How Munimo Workforce does it', `<p>Munimo Workforce is used on Indian Railways contracts today for bedroll, on-train cleaning, station and track staff. It holds a timetable of 410+ trains, checks start and end against the train’s route by GPS, works with no signal, and lets a train supervisor start and end his crew by face. The office sees every run on one board and pays from proven duty. Plans start at ${inr(SLABS[0].monthFloor)} a month plus GST — <a class="link" href="/pricing.html">see pricing</a>.</p>`],
    ],
    faqs: [
      ['What if the attendant’s phone has no signal on the train?', 'The duty is recorded on the phone first and sent when the network returns, hours or days later. Nothing is lost.'],
      ['Does every attendant need a smartphone?', 'No. A train supervisor can start and end each crew member’s duty by scanning his face on the supervisor’s phone.'],
      ['What if the train is many hours late?', 'Arrival is read from GPS against the destination, so a late train is still a complete duty. Days past the timetable are decided once, for the whole run.'],
      ['Can the records be shown to the Railway?', 'Yes. Every duty has its start and end time, the stations, and how it was proven; registers and reports export to Excel and PDF.'],
    ],
    related: rel('railway-obhs-attendance.html'),
  }),

  guide({
    path: 'railway-tender-gps-face-attendance.html',
    title: 'GPS & face attendance in a railway linen tender — Munimo',
    desc: 'What a 2026 Central Railway linen tender asks a contractor for attendance: GPS with face recognition, where, by when and what a missing attendant costs.',
    q: 'What does a railway tender ask for GPS and face attendance?',
    answer: 'A 2026 linen tender of Central Railway, Solapur Division, makes attendance by <b>GPS with face recognition compulsory</b>. Each coach attendant marks it at the start, at one place on the way and at the end. The system must run within 15 days of starting work, and the record is handed in after every trip, in print and as a file. Your own tender may ask for something else: read its attendance clause before you quote a price.',
    sections: [
      ['Where it is written', `<p>Tender 3720473/2026, page 24, clause VII. The words are: “GPS based Bio-metric system equipment (with face recognition) / Geo Tag (with face recognition) / any other electronic source (with face recognition) will be arranged by contractor”. The contractor arranges it and pays for it. <a class="link" rel="noopener" href="https://www.tenderfiles.com/tenderdocuments/72026/28/0e3e05cc-ddac-428c-8860-6507666a2877?FileName=1784699932.pdf">Read the tender</a>.</p>`],
      ['What a missing attendant costs in that tender', `<ul class="ticks">
        <li><b>₹1,000 for each missing attendant, each day,</b> and the coaches that attendant should have served are not paid (page 25, clause XI).</li>
        <li><b>₹500</b> when there is no ID card or uniform.</li>
        <li><b>₹250</b> for each passenger complaint.</li></ul>`],
      ['Why more tenders may ask for it', `<p>The CAG looked at cleanliness in trains and asked the Railways to have biometric attendance over the mobile network in <b>all cleaning contracts</b>, and to let railway officials check the contractor’s system at regular intervals (Report No. 15 of 2025, page 46, recommendation ii). That is advice to the Railways, not yet a rule for every contract. <a class="link" rel="noopener" href="https://cag.gov.in/en/page-audit-report-15-of-25">Read the CAG report</a>.</p>`],
      ['Five things to settle before you quote', `<ul class="ticks">
        <li><b>How many times a trip?</b> Start and end, or also once on the way.</li>
        <li><b>What about no signal?</b> The record must be kept on the phone and sent later.</li>
        <li><b>Who holds the phone?</b> Each attendant, or one supervisor for the whole crew.</li>
        <li><b>What do you hand in?</b> Ask the depot for the form it wants in print, and the kind of file.</li>
        <li><b>By which day must it run?</b> In this tender, within 15 days of starting work.</li></ul>`],
      ['How Munimo Workforce fits', `<p>Munimo takes the face with a blink and the GPS place at the start and at the end of a train duty, keeps it with no signal, and lets one supervisor’s phone mark the whole crew. Registers come out in Excel and PDF. <b>One thing to know:</b> bedroll duty is asked at the start and at the end. If your tender asks for a third attendance on the way, tell us before you bid and we agree it with you first.</p>`],
    ],
    faqs: [
      ['Is GPS and face attendance compulsory in every railway tender?', 'No. We read it in this 2026 tender of Solapur Division. Other divisions write their own clause, so read yours.'],
      ['Does every attendant need a smartphone?', 'Not with Munimo. A train supervisor can mark each crew member by face on one phone.'],
      ['What if there is no network in the train?', 'Munimo keeps the duty on the phone and sends it when the signal is back.'],
      ['What did the CAG find about attendance?', 'In one surprise check at Ahmedabad on 12 September 2023, 17 of 88 cleaning staff had really given their biometric attendance (page 23 of the report).'],
    ],
    related: rel('railway-tender-gps-face-attendance.html'),
  }),

  guide({
    path: 'stop-proxy-attendance.html',
    title: 'How to stop proxy attendance of contract workers — Munimo',
    desc: 'Ways to stop proxy attendance for field and site workers in India: face check with liveness, GPS fences, random re-checks — and what each stops.',
    q: 'How do you stop proxy attendance for field and site workers?',
    answer: 'Combine three checks no one person can fake for another: a <b>face check with a blink</b> (liveness) so a photo will not pass, <b>GPS inside the site or station fence</b> so the mark is made where the work is, and <b>random re-checks during the shift</b> so a man who marked in and left is caught. Add detection of screens and photos held up to the camera, and send every caught attempt to the office with the picture.',
    sections: [
      ['The common ways attendance is faked', `<ul class="ticks">
        <li><b>A friend marks for an absent man</b> — on a register or with his code.</li>
        <li><b>A photo or a video</b> of the man is held up to a face scanner.</li>
        <li><b>Marking in at the gate, then leaving</b> for the day.</li>
        <li><b>Fake GPS apps</b> that report a location the phone is not at.</li>
        <li><b>One code shared on two phones.</b></li></ul>`],
      ['What each check stops', `<table class="tbl"><thead><tr><th>Check</th><th>Stops</th><th>Does not stop</th></tr></thead><tbody>
        <tr><td>Face with blink</td><td data-label="Stops">A friend, a printed photo</td><td data-label="Does not stop">Leaving after marking in</td></tr>
        <tr><td>Screen / photo detection</td><td data-label="Stops">A photo or video on a phone</td><td data-label="Does not stop">Location fraud</td></tr>
        <tr><td>GPS fence</td><td data-label="Stops">Marking from home</td><td data-label="Does not stop">A friend standing at the gate</td></tr>
        <tr><td>Random re-check</td><td data-label="Stops">Marking in and leaving</td><td data-label="Does not stop">Nothing alone — it needs the face</td></tr>
        <tr><td>Device binding, mock-GPS check</td><td data-label="Stops">Shared codes, fake GPS apps</td><td data-label="Does not stop">—</td></tr></tbody></table>
        <p style="margin-top:16px">No single check is enough. Together they leave no cheap way round.</p>`],
      ['Keep it fair to honest workers', `<p>A check that wrongly refuses an honest man costs a day’s wage and his trust. Do the matching on the phone so it works with no signal, let one missed re-check pass, and send only the real questions to a person rather than blocking work.</p>`],
      ['How Munimo Workforce does it', `<p>Face with blink on the phone, detection of screens and photos with the caught picture sent to the office, GPS fences the office approves, random re-checks rung as a full-screen alarm, mock-location detection and device binding. Used on railway and construction contracts today. <a class="link" href="/workforce.html">See Workforce</a>.</p>`],
    ],
    faqs: [
      ['Is a fingerprint machine better than a face check?', 'A fixed machine proves a man was at the machine, at one moment. Field crews on trains, tracks and scattered sites need a check that travels with the work and can re-check during the shift.'],
      ['Can a video of the worker fool a face check?', 'A blink alone can be passed by a good video. That is why screen-and-photo detection is added, and caught attempts are shown to the office with the picture.'],
      ['Will workers without smartphones be left out?', 'No. A supervisor’s phone can scan each worker’s face in kiosk mode.'],
    ],
    related: rel('stop-proxy-attendance.html'),
  }),

  guide({
    path: 'construction-site-attendance.html',
    title: 'Construction site attendance app for labour — Munimo',
    desc: 'Attendance for construction labour across sites: face and GPS, one supervisor phone as a kiosk, site fences, night shifts — and how it flows into wages.',
    q: 'What is the best way to take attendance of construction site labour?',
    answer: 'Use one supervisor phone as a <b>face-scan kiosk</b> at the site gate — each man is marked in and out by his face, with the phone’s GPS inside the <b>site fence</b>. Run one or two <b>random re-checks</b> during the shift, handle night shifts as their own day, and let the day’s attendance flow straight into wages. Labour does not need smartphones, and no register is filled in afterwards.',
    sections: [
      ['What a site needs that an office does not', `<ul class="ticks">
        <li><b>Many workers, few phones</b> — one phone must mark a whole crew.</li>
        <li><b>Several sites</b>, each with its own fence approved by the office.</li>
        <li><b>Round-the-clock work</b> — a night shift after a day shift on the same date.</li>
        <li><b>Poor network</b> at remote sites — marks must be saved offline.</li>
        <li><b>Daily wages</b> — a day present must become a day paid without retyping.</li></ul>`],
      ['A simple daily routine', `<ol style="padding-left:22px;display:grid;gap:10px;color:var(--ink2)">
        <li>The supervisor starts his own day by face inside the site fence.</li>
        <li>Workers are scanned in at the kiosk as they arrive.</li>
        <li>During the shift the phone rings for a re-check; the supervisor scans his crew again.</li>
        <li>Workers are scanned out at the end. Anyone forgotten is listed for the office, not guessed.</li>
        <li>The office sees present, absent and finished per site, and pays.</li></ol>`],
      ['How Munimo Workforce does it', `<p>Kiosk mode, site fences, re-checks, night shifts, attendance and duty supervisors, a print-ready site register, and payroll with EPF/ESI and the bank file. <a class="link" href="/workforce.html">See Workforce</a> or <a class="link" href="/pricing.html">pricing</a>.</p>`],
    ],
    faqs: [
      ['Do labourers need their own phones?', 'No. The supervisor’s phone marks them by face. Workers who have phones can mark themselves.'],
      ['What about sites with no network?', 'Marks are saved on the phone and sent when the network returns.'],
      ['Can it print a monthly site register?', 'Yes — a day-by-day register per site and month, in PDF and Excel.'],
    ],
    related: rel('construction-site-attendance.html'),
  }),

  guide({
    path: 'contract-labour-payroll.html',
    title: 'Contract labour payroll from attendance — Munimo',
    desc: 'Turn field attendance into payroll for contract labour in India: paid days, half days, EPF and ESI, deductions, salary slips and the bank file.',
    q: 'How do contractors run payroll for contract labour from attendance?',
    answer: 'Pay only from <b>approved, proven duty</b>: count paid days per man (full, half and short days by your own rules), price them at his rate — per day, per month or per hour — take off <b>EPF, ESI</b> and recorded deductions, then produce a <b>salary slip</b> for each man and a <b>bank payout file</b> for the transfer. A day absent costs a daily-wage man his wage once; it must never also be deducted.',
    sections: [
      ['The steps, in order', `<ol style="padding-left:22px;display:grid;gap:10px;color:var(--ink2)">
        <li><b>Settle the duties</b> — clean ones approve themselves; only the questionable ones need a person.</li>
        <li><b>Count paid days</b> per man for the month.</li>
        <li><b>Price</b> by his basis: daily wage, monthly salary (less unapproved leave), or hourly.</li>
        <li><b>Statutory</b>: EPF on wages up to the ceiling and ESI under its limit, only for men enrolled.</li>
        <li><b>Deductions</b> the office recorded — advances, uniform, and so on.</li>
        <li><b>Slips and the bank file</b>; mark paid; keep the run.</li></ol>`],
      ['Mistakes that cost money', `<ul class="ticks">
        <li><b>Paying duties nobody checked</b> — pay approved duty only.</li>
        <li><b>Deducting an absence from a daily-wage man</b> — he already earned nothing that day.</li>
        <li><b>Running two pay runs over the same dates</b> — the same work paid twice.</li>
        <li><b>A slip that does not match the screen</b> — one calculation must feed both.</li></ul>`],
      ['How Munimo does it', `<p>Munimo Workforce pays from proven duty: payroll runs by month and site, EPF/ESI, deduction types the office defines, bulk salary slips with a day register, a site sheet, and the bank file. <a class="link" href="/pricing.html">See pricing</a>.</p>`],
    ],
    faqs: [
      ['Can one system handle daily-wage and salaried staff?', 'Yes — each man is paid on his own basis: per day, per month or per hour.'],
      ['Is EPF and ESI worked out automatically?', 'Yes, for workers the office has enrolled, with the ceilings set in Settings.'],
      ['Does it make the bank transfer file?', 'Yes, a bank payout file in Excel with account numbers kept as text so they are not corrupted.'],
    ],
    related: rel('contract-labour-payroll.html'),
  }),
];
export const GUIDE_LINKS = ALL;
