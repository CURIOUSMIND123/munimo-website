/* The small pages behind our posts on LinkedIn and X (25 Dec 2026): munimo.online/s/<name>. A post carries this link, the network draws the
   page's own picture under the words, and the owner has nothing to attach. Who opens it sees the film or the picture, one sentence and the demo form.
   Every page stands in English (/s/photo) and in Hindi (/s/photo-hi), each with the film in its own language and a link to the other one.
   Not in the sitemap and not for Google (noindex): they repeat what the real pages say. Run: node build/share.mjs */
import fs from 'node:fs'; import { page, leadForm, esc, SITE } from './site.mjs';
const S = [
  ['photo', 'A photo on a phone. Present?', 'We held a photo in front of our own attendance app. Munimo spotted it, and the picture went to the office. The face in the film is a drawing.', 'photo-en.mp4'],
  ['gps', 'At home. Present at the site.', 'It takes a fake GPS app. On Munimo the duty does not start while one is on, and the office sees who tried.', 'gps-en.mp4'],
  ['finger', 'Two people. Five salaries. Eight years.', 'Fake fingerprints, Hyderabad (Telangana Today, 21 April 2021). Munimo asks for the face, and the face has to blink.', 'finger-en.mp4'],
  ['tricks', 'Five tricks. How many beat your app?', 'Give them to your sharpest worker for one day. Then try them on ours.', 'tricks-en.mp4'],
  ['one-app', 'One platform, from attendance to salary slip.', 'Face attendance, one screen for the office, days, wages, EPF, ESI and the slip. Names in the film are invented.', 'oneapp-en.mp4'],
  ['client-office', 'Your people sit in the client’s office. Who came today?', 'Face attendance only at the client’s place, one screen for all clients, the register for your bill and the salary slip. Real screens, invented names.', 'offices-en.mp4'],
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
// Hindi as people type it: Roman letters, English words where everybody says the English word.
const HI = {
  photo: ['Phone pe photo. Present?', 'Humne apne attendance app ke saamne ek photo rakhi. Munimo ne pakad liya, aur photo office ko chali gayi. Film mein chehra ek drawing hai.'],
  gps: ['Ghar pe hai. App mein site pe present.', 'Fake GPS app se hota hai. Munimo mein wo chalu ho to duty start hi nahi hoti, aur office ko dikhta hai kisne try kiya.'],
  finger: ['Do log. Paanch salary. Aath saal.', 'Nakli fingerprint, Hyderabad (Telangana Today, 21 April 2021). Munimo chehra maangta hai, aur aankh jhapkani padti hai.'],
  tricks: ['Paanch tareeke. Aapke app pe kitne chalte hain?', 'Apne sabse chaalu worker ko ek din ke liye do. Phir yahi hamare app pe try karo.'],
  'one-app': ['Ek hi platform, attendance se salary slip tak.', 'Chehre se attendance, office ki ek screen, din, wages, EPF, ESI aur salary slip. Film mein naam asli nahi hain.'],
  'client-office': ['Aapke log client ke office mein baithte hain. Aaj kaun aaya?', 'Chehre se attendance, sirf client ke office mein. Sab clients ek screen pe, bill ka register aur salary slip bhi. Screen asli hai, naam asli nahi.'],
  far: ['Site pe gaya hi nahi?', 'Munimo batata hai phone kitna door hai, aur kuch record nahi karta.'],
  off: ['9 baje present. 10 baje ghar.', 'Start ke baad Location off ki, to phone warning deta hai, aur office ko dikhta hai kitni der off thi.'],
  dots: ['88 present dikhe. Sach mein sirf 17.', 'Ahmedabad station pe surprise check, 12 September 2023. CAG Report 15 of 2025, page 23.'],
  agency: ['Cleaning aur linen, ek hi agency.', 'Enhanced on-board housekeeping ka plan 186 trains ka hai. December 2026 mein 26 trains mein chal raha tha (Lok Sabha mein diya jawab).'],
  steps: ['2026 ka linen tender kya maangta hai.', 'GPS aur chehra: shuru mein, raaste mein ek baar, aur end mein. Central Railway, Solapur Division, clause VII, page 24.'],
  'office-screen': ['Subah 9 baje. Kaun aaya, kaun nahi?', 'Ek hi screen: har site pe abhi kaun duty pe hai, aaj ki wages, aur kahan aapka jawab chahiye. Screen asli hai, naam asli nahi.'],
  'no-signal': ['Site pe signal nahi hai?', 'Chehra aur GPS phone mein save rehta hai, aur signal aate hi office chala jata hai.'],
  'epf-limit': ['EPF ki limit ab ₹25,000 hai.', '16 September 2026 tak ₹15,000 thi. December ki ek slip kholo aur EPF ki line padho. Apne case ke liye PF consultant se poochh lo.'],
  'salary-slip': ['Slip pe poora hisaab dikhta hai.', 'Mahine ke din, kitne din aaya, kis din nahi aaya, rate, kya kata. Slip asli hai, naam asli nahi.'],
  'still-to-pay': ['Is mahine kitna dena baaki hai?', 'Payroll kholte hi wahi ek amount saamne hota hai. Phir teen step: theek karo, check karo, pay karo.'],
  'one-phone': ['Smartphone nahi hai? Ek hi kaafi hai.', 'Supervisor ke phone se poori team ki attendance chehre se lag jati hai.'],
  'office-staff': ['Office staff bhi. Wahi app.', 'Unka din bhi chehre se shuru hota hai, office ke andar. Daily wages aur monthly salary ek hi payroll mein.'],
};
const all = S.flatMap(([n, h, p, m]) => { if (!HI[n]) throw new Error('no Hindi for ' + n); return [[n, 0, h, p, m], [n, 1, ...HI[n], m.replace('-en.mp4', '-hi.mp4')]]; });
for (const [n, hi, h, p, m] of all) {
  const file = hi ? n + '-hi' : n, film = /\.mp4$/.test(m), see = film ? `<video src="/assets/social/${m}" poster="/assets/social/s/${n}.jpg" controls playsinline preload="metadata" style="display:block;width:100%;max-height:78vh;background:#1a1714;border-radius:var(--radius-card)"></video>` : `<img src="/assets/social/${m}" alt="${esc(h)}" width="1080" height="1350" style="display:block;width:100%;height:auto;border-radius:var(--radius-card)">`;
  const other = `<p style="margin:0 0 16px"><a class="btn btn-s" href="/s/${hi ? n : n + '-hi'}">${hi ? (film ? 'Watch it in English' : 'Read it in English') : film ? 'Hindi mein dekho' : 'Hindi mein padho'}</a></p>`;
  let html = page({ path: `s/${file}.html`, title: h.replace(/\.$/, '') + ' | Munimo', desc: p }, `<section class="sec"><div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:clamp(28px,5vw,72px);align-items:start"><div style="max-width:460px;width:100%">${other}${see}</div><div><h1 style="margin-bottom:18px">${esc(h)}</h1><p class="lead" style="margin-bottom:26px">${esc(p)}</p><div class="acts" style="margin-bottom:40px"><a class="btn btn-s btn-lg" href="/workforce.html">${hi ? 'Poora app dekho' : 'See the whole app'}</a></div>${leadForm({ product: 'Workforce', title: hi ? 'Apne logon ke saath try karo' : 'Try it with your own people' })}</div></div></section>`);
  html = html.split(SITE.domain + '/assets/og-cover.png').join(`${SITE.domain}/assets/social/s/${n}.jpg`).replace('og:image:width" content="1200"', 'og:image:width" content="1600"').replace('og:image:height" content="630"', 'og:image:height" content="900"').replace(/og:image:alt" content="[^"]*"/, `og:image:alt" content="${esc(h)}"`).replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,follow">');
  if (hi) html = html.replace('<html lang="en-IN">', '<html lang="hi-Latn">').replace('hreflang="en-IN"', 'hreflang="hi-Latn"');
  if (!html.includes('noindex') || !html.includes(`/s/${n}.jpg`) || (hi && !html.includes('hi-Latn'))) throw new Error(file);
  fs.writeFileSync(new URL(`../s/${file}.html`, import.meta.url), html);
}
console.log(all.length + ' share pages');
