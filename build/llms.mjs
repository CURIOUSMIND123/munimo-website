/* llms.txt — the facts an AI assistant needs to answer questions about Munimo
   correctly, in plain Markdown (https://llmstxt.org). Built from the same data
   as the pages, so it can never say a different price. Only what is real. */
import { SITE } from './site.mjs';
import { SLABS, CONSTRUCTPRO, TERMS } from './pricing-data.mjs';
import { CLIENTS } from './clients-data.mjs';
import { GUIDES } from './guides.mjs';
import { TENDERS, KINDS, READ, money } from './tenders-data.mjs';
import { LANGS } from './site.mjs';
import { pageOf } from './pieces.mjs';
const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const U = (p) => SITE.domain + '/' + p;

export function llms(full) {
  const out = [];
  out.push(`# Munimo

> Munimo is a workforce platform that can be customised for any kind of duty and attendance, for Indian contractors whose people work in the field. It is built by ${SITE.legal} (Noida, Uttar Pradesh, India). Its main product, Munimo Workforce, proves each duty with the worker's face and GPS from a phone and turns proven duty into payroll. It is in use on Indian Railways contracts (bedroll / on-board housekeeping, station duty, track) and on construction sites. Munimo also makes a site cash book (Munimo Khata), a contractor ERP (Munimo ConstructPro), an assistant that answers from the company's own records (Munimo AI) and, in early access, an app that works other apps on an Android phone (Munimo Hand).

Contact: ${SITE.telPretty} · ${SITE.email} · WhatsApp ${SITE.telPretty} · ${SITE.addr} · Udyam ${SITE.udyam}

## Products
- [Munimo Workforce](${U('workforce.html')}): face + GPS attendance and payroll for field crews — security guards, housekeeping and facility staff at client sites, bedroll attendants and on-train cleaning (OBHS), station duty and station sanitation, construction sites, engineering workshops, offices and track patrol (trackman). Android app for workers and supervisors; web dashboard for the office.
- [Munimo AI](${U('munimo-ai.html')}): the assistant inside Munimo Workforce and Munimo Khata. It answers questions about duty, wages and cash in Hindi, Hinglish or English from the company's own records, opens the page and makes the Excel or PDF. It runs on Munimo's server or the client's own; nothing is sent to an outside AI company. It saves nothing until a person presses the button. Included in every plan, with no charge per question.
- [Munimo Khata](${U('cash-book.html')}): site cash book on the phone and the computer — money in and out per site, person and head, an entry typed in one line, bank statement matching, daily cash count, closing a month, monthly entries, cheques and vouchers.
- [Munimo ConstructPro](${U('full-erp.html')}): contractor ERP — running-account (RA) bills, retention, GST returns (GSTR-1, GSTR-3B), TDS section 194C, purchases, stock, subcontractors, site P&L.
- [Munimo Hand](${U('munimo-hand.html')}): an Android app that does a job in other apps on the same phone (opens, types, presses) after one Start. Its card names the apps and the buttons it may use. Bank and payment apps, passwords, SMS and phone settings are closed to it. Not on sale and not on Google Play: early access by invitation.
- [Munimo Labs](${U('labs.html')}): the newest work, working on the page, each with how far it is. [What is new](${U('whats-new.html')}): every change of the month, day by day.
- [Custom software](${U('custom-software.html')}): software built to order by ${SITE.legal} (clinics, schools, HR firms, retailers).

## Key facts about Munimo Workforce
- Face check on the phone with a blink; photos and screens held up to the camera are detected and sent to the office with the picture.
- GPS at the start and end: a train duty is checked against the train's own route and timetable (330+ trains built in); stations and sites use fences.
- One supervisor phone can mark a whole crew by face (kiosk mode); train supervisors start and end their crew on the platform.
- Works offline: everything is saved on the phone and sent when the network returns.
- Languages: English, Hindi, Bengali, Assamese.
- Office: live board of every train run and site, a "Needs you" list of only the duties with a real question, payroll with salary slips, EPF/ESI, bank payout file, reports in Excel and PDF.
- Train duty is paid by the calendar days the train ran; a late train is answered once for the whole run.
- Runs on Munimo's cloud in India or on the client's own server; data belongs to the client and exports to Excel.
- In live use on an Indian Railways contract with 440+ field workers (Adidev Commercials).

## Prices (exclude 18% GST)
${SLABS.map((s) => `- Workforce ${s.name} (${s.band}): ${inr(s.monthFloor)}/month covering ${s.monthIncl} workers, then ${inr(s.monthRate)} per worker; or ${inr(s.yearFloor)}/year; or ${inr(s.licence)} one-time licence + ${inr(s.amc)}/year AMC from year 2. Setup ${inr(s.setup)}.`).join('\n')}
${CONSTRUCTPRO.map((p) => `- ConstructPro ${p.name} (${p.band}): ${inr(p.monthly)}/month, ${inr(p.yearly)}/year, or ${inr(p.licence)} one-time + ${inr(p.amc)}/year AMC. Setup ${inr(p.setup)}.`).join('\n')}
- Workforce and ConstructPro together: 25% off ConstructPro.
- Full pricing: ${U('pricing.html')}

## Guides (one question each)
${GUIDES.map((g) => `- [${g.meta.title.split(' — ')[0]}](${U(g.meta.path)}): ${g.meta.desc}`).join('\n')}

## Railway tenders explained (read by hand on ${READ}; the railway's own paper wins)
- [All tenders](${U('tenders.html')}): ${TENDERS.length} railway tenders for cleaning, on-board housekeeping (OBHS), bedroll and linen, stations and running rooms, with value, EMD, last date and links.
${Object.values(KINDS).map(([p, n, d]) => `- [${n}](${U(p)}): ${d}`).join('\n')}
- [The list as CSV](${U('railway-tenders.csv')}) and [as an RSS feed](${U('tenders.xml')}): number, railway, place, value, EMD, last date. Every tender has its own page with the way to the official paper.
- [How to read and apply](${U('how-to-apply-railway-tender.html')}): seven lines to read first, documents, EMD and eligibility calculator, what one absent person costs, words explained, official portals by state.

## In Indian languages
${LANGS.map(([c, n, e]) => `- [${n} (${e})](${SITE.domain}/${c}/)`).join('\n')}

## Pages
- [Home](${SITE.domain}/)
- [Who we are](${SITE.domain}/hello): who makes Munimo, a 25-second voice note in English and Hindi, and the 3-minute film.
- [Pricing](${U('pricing.html')})
- [Customers](${U('clients.html')})
- [Book a demo](${U('contact.html')}): the form goes straight to the team; they call back within one working day.
`);
  if (full) {
    out.push(`## Tenders as read on ${READ}\n${TENDERS.map((t) => `- ${t.by}, ${t.place}, ${t.state}: ${KINDS[t.k][1]}. Tender ${t.no}, closes ${t.close}, value ${money(t.v)}, EMD ${money(t.e)}${t.l ? ', only for firms on the approved list' : ''}. ${t.say} ${U(pageOf(t))}`).join('\n')}\n`);
    out.push(`## Terms\n${TERMS.map(([k, v]) => `- **${k}:** ${v}`).join('\n')}\n`);
    out.push(`## What customers say (real, named with permission)\n${CLIENTS.map((c) => `- "${c.quote}" — ${c.name}, ${c.role} (${c.sector})`).join('\n')}\n`);
  } else out.push(`## Optional\n- [Full facts, terms and customer quotes](${U('llms-full.txt')})\n`);
  return out.join('\n');
}
