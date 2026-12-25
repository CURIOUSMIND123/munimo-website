/* The small pages behind our posts on LinkedIn and X (25 Dec 2026): munimo.online/s/<name>. A post carries this link, the network draws the
   page's own picture under the words, and the owner has nothing to attach. Who opens it sees the film or the picture, one sentence and the demo form.
   Not in the sitemap and not for Google (noindex): they repeat what the real pages say. Run: node build/share.mjs */
import fs from 'node:fs'; import { page, leadForm, esc, SITE } from './site.mjs';
const S = [
  ['photo', 'A photo on a phone. Present?', 'We held a photo in front of our own attendance app. Munimo spotted it, and the picture went to the office. The face in the film is a drawing.', 'photo-hi.mp4'],
  ['gps', 'At home. Present at the site.', 'It takes a fake GPS app. On Munimo the duty does not start while one is on, and the office sees who tried.', 'gps-hi.mp4'],
  ['finger', 'Two people. Five salaries. Eight years.', 'Fake fingerprints, Hyderabad (Telangana Today, 21 April 2021). Munimo asks for the face, and the face has to blink.', 'finger-hi.mp4'],
  ['tricks', 'Five tricks. How many beat your app?', 'Give them to your sharpest worker for one day. Then try them on ours.', 'tricks-hi.mp4'],
  ['one-app', 'One app, from attendance to salary slip.', 'Face attendance, one screen for the office, days, wages, EPF, ESI and the slip. Names in the film are invented.', 'oneapp-hi.mp4'],
  ['far', 'Never went to the site?', 'Munimo says how far away the phone is, and records nothing.', 'far.png'],
  ['off', 'Present at 9 am. Gone at 10 am.', 'Location switched off after the start: the phone warns, and the office sees for how long.', 'off.png'],
  ['dots', '88 shown as present. 17 really were.', 'A surprise check at Ahmedabad station, 12 September 2023. CAG Report 15 of 2025, page 23.', 'dots.png'],
  ['agency', 'One agency for cleaning and linen.', 'Enhanced on-board housekeeping is planned for 186 trains. 26 trains had it in December 2026 (reply to the Lok Sabha).', 'agency.png'],
  ['steps', 'What a 2026 linen tender asks.', 'GPS with the face at the start, once on the way and at the end. Central Railway, Solapur Division, clause VII, page 24.', 'steps.png'],
  ['office-screen', '9 am. Who came, who did not?', 'One screen: who is on duty now at every site, the wages of today, and what needs an answer. A real screen, invented names.', 'office-screen.png'],
  ['no-signal', 'No signal at the site?', 'The face and the GPS are saved on the phone and go to the office when the signal is back.', 'no-signal.png'],
  ['epf-limit', 'The EPF limit is ₹25,000 now.', 'It was ₹15,000 until 16 September 2026. Open one December slip and read the EPF line. General information, please ask your PF consultant.', 'epf-limit.png'],
  ['salary-slip', 'The slip shows how it was counted.', 'Days in the month, days present, the dates absent, the rate, what was cut. Invented name, real slip.', 'salary-slip.png'],
  ['still-to-pay', 'What do you still owe this month?', 'The payroll page opens with that one figure. Then three steps: fix, check, pay.', 'still-to-pay.png'],
  ['one-phone', 'No smartphone? One is enough.', 'The supervisor’s phone can mark the whole crew by face.', 'one-phone.png'],
  ['office-staff', 'Office staff too. Same app.', 'Their day starts with the face, inside the office’s own fence. Daily wages and monthly salaries stand in one payroll.', 'office-staff.png'],
];
for (const [n, h, p, m] of S) {
  const film = /\.mp4$/.test(m), see = film ? `<video src="/assets/social/${m}" poster="/assets/social/s/${n}.jpg" controls playsinline preload="metadata" style="display:block;width:100%;max-height:78vh;background:#1a1714;border-radius:var(--radius-card)"></video>` : `<img src="/assets/social/${m}" alt="${esc(h)}" width="1080" height="1350" style="display:block;width:100%;height:auto;border-radius:var(--radius-card)">`;
  let html = page({ path: `s/${n}.html`, title: h.replace(/\.$/, '') + ' | Munimo', desc: p }, `<section class="sec"><div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:clamp(28px,5vw,72px);align-items:start"><div style="max-width:460px;width:100%">${see}</div><div><h1 style="margin-bottom:18px">${esc(h)}</h1><p class="lead" style="margin-bottom:26px">${esc(p)}</p><div class="acts" style="margin-bottom:40px"><a class="btn btn-s btn-lg" href="/workforce.html">See the whole app</a></div>${leadForm({ product: 'Workforce', title: 'Try it with your own people' })}</div></div></section>`);
  html = html.split(SITE.domain + '/assets/og-cover.png').join(`${SITE.domain}/assets/social/s/${n}.jpg`).replace('og:image:width" content="1200"', 'og:image:width" content="1600"').replace('og:image:height" content="630"', 'og:image:height" content="900"').replace(/og:image:alt" content="[^"]*"/, `og:image:alt" content="${esc(h)}"`).replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,follow">');
  if (!html.includes('noindex') || !html.includes(`/s/${n}.jpg`)) throw new Error(n);
  fs.writeFileSync(new URL(`../s/${n}.html`, import.meta.url), html);
}
console.log(S.length + ' share pages');
