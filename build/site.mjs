/* The new site's chrome: head, header, footer, the phone action bar and the
   enquiry form. Plain static HTML out; nothing here runs in the browser. */
import fs from 'node:fs'; import crypto from 'node:crypto'; import { KINDS, TENDERS } from './tenders-data.mjs';
export const SITE = {
  name: 'Munimo', legal: 'Awdhex Technologies', domain: 'https://munimo.online',
  wa: '919599942248', tel: '+919599942248', telPretty: '+91 95999 42248', email: 'hello@munimo.online',
  udyam: 'UDYAM-BR-06-0068598', addr: 'Jaypee Aman, Sector 151, Noida, Uttar Pradesh 201310',
};
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* The five products: page, name, colour class, the question the owner of the business asks, and one line. */
export const PRODUCTS = [
  ['workforce.html', 'Workforce', 'p-wf', 'Who is really on duty?', 'Face and GPS attendance, the office screen and payroll.'],
  ['munimo-ai.html', 'Munimo AI', 'p-ai', 'Can I just ask?', 'Ask your own records in Hindi or English.'],
  ['cash-book.html', 'Khata', 'p-kh', 'Where did the cash go?', 'The cash book. Type one line and the entry is ready.'],
  ['full-erp.html', 'ConstructPro', 'p-cp', 'Which site makes money?', 'RA bills, GST, TDS and the profit of each site.'],
  ['munimo-hand.html', 'Munimo Hand', 'p-hand', 'Who will do the phone work?', 'Does a job on your phone after one Start. Early access.'],
];
const NAV = [['pricing.html', 'Pricing'], ['clients.html', 'Customers'], ['labs.html', 'Labs']];
/* Who it is for: name, its guide, one line, picture. The home page tells each in full. */
export const WHO = [
  ['Railway contractors', 'railway-obhs-attendance.html', 'OBHS, bedroll, coach and station cleaning.', 'station'],
  ['Housekeeping and facility', 'housekeeping-staff-attendance.html', 'Your people in other people’s buildings.', 'mop'],
  ['Security agencies', 'security-guard-attendance.html', 'Every post, every shift, day and night.', 'guards'],
  ['Construction contractors', 'construction-site-attendance.html', 'Muster roll, site cash, bills and GST.', 'site'],
  ['Workshops and plants', 'contract-labour-payroll.html', 'Shifts, contract labour and one payroll.', 'workshop'],
];
/* code, own name, English name, the word for attendance. Each has its page at /code/ (build/languages.mjs). */
export const LANGS = [
  ['hi', 'हिन्दी', 'Hindi', 'हाज़िरी'], ['bn', 'বাংলা', 'Bengali', 'হাজিরা'], ['as', 'অসমীয়া', 'Assamese', 'হাজিৰা'], ['or', 'ଓଡ଼ିଆ', 'Odia', 'ହାଜିରା'],
  ['ta', 'தமிழ்', 'Tamil', 'வருகைப்பதிவு'], ['te', 'తెలుగు', 'Telugu', 'హాజరు'], ['kn', 'ಕನ್ನಡ', 'Kannada', 'ಹಾಜರಾತಿ'], ['ml', 'മലയാളം', 'Malayalam', 'ഹാജർ'],
  ['mr', 'मराठी', 'Marathi', 'हजेरी'], ['gu', 'ગુજરાતી', 'Gujarati', 'હાજરી'], ['pa', 'ਪੰਜਾਬੀ', 'Punjabi', 'ਹਾਜ਼ਰੀ'],
];
export const urlOf = (path) => SITE.domain + '/' + (path === 'hello.html' ? 'hello' : path.replace(/(^|\/)index\.html$/, '$1'));

export const ICON = {
  face: '<path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  wifi: '<path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01"/><path d="M3 3l18 18"/>',
  train: '<rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14M9 20l-2 2M15 20l2 2M9 13h.01M15 13h.01"/>',
  rupee: '<path d="M6 4h12M6 9h12M14 20 7 13h2a5 5 0 0 0 0-9"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21h4"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/>',
  lang: '<path d="M4 5h9M8.5 3v2M6 5c0 5 4 8 6 9M11 5c-1 5-4 8-7 9"/><path d="M13 21l4-9 4 9M14.5 18h5"/>',
  sync: '<path d="M20 11A8 8 0 0 0 6.3 6.3L4 8.6M4 4v4.6h4.6M4 13a8 8 0 0 0 13.7 4.7L20 15.4M20 20v-4.6h-4.6"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5z"/><path d="M4 20V4.5M9 7h7M9 11h5"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
};
export const ic = (k) => `<span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg></span>`;

const ORG_ID = SITE.domain + '/#org';
/* A page says it changed only on the day its own words changed (build/dates.json), never because the site was built again. */
export const DATE = '@@DATE@@', DATES = JSON.parse(fs.readFileSync(new URL('./dates.json', import.meta.url), 'utf8'));
function dated(meta, body, html) {
  const h = crypto.createHash('sha256').update(meta.title + meta.desc + body).digest('hex').slice(0, 12);
  if ((DATES[meta.path] || {}).h !== h) { DATES[meta.path] = { h, d: new Date().toISOString().slice(0, 10) }; fs.writeFileSync(new URL('./dates.json', import.meta.url), JSON.stringify(DATES, null, 1) + '\n'); }
  return html.split(DATE).join(DATES[meta.path].d);
}
/* One graph per page: who we are, the site, this page and where it sits, plus
   whatever the page adds (products with prices, FAQ, reviews). Search engines
   and AI assistants read this, so it only ever states what is on the page. */
export function graph({ title, desc, path, schema, crumbs: up = [], lang = 'en-IN' }) {
  const url = urlOf(path);
  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.domain + '/' }];
  for (const [p, n] of [...up, ...(path === 'index.html' ? [] : [[path, title.split(' — ')[0]]])]) crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: n, item: urlOf(p) });
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': ORG_ID, name: SITE.legal, alternateName: 'Munimo', url: SITE.domain + '/', logo: SITE.domain + '/assets/social/munimo-logo.jpg',
      email: SITE.email, telephone: SITE.tel, foundingLocation: 'Noida, India', areaServed: 'IN',
      address: { '@type': 'PostalAddress', streetAddress: 'Jaypee Aman, Sector 151', addressLocality: 'Noida', addressRegion: 'Uttar Pradesh', postalCode: '201310', addressCountry: 'IN' },
      contactPoint: [{ '@type': 'ContactPoint', telephone: SITE.tel, contactType: 'sales', areaServed: 'IN', availableLanguage: ['en', 'hi'] }],
      identifier: { '@type': 'PropertyValue', propertyID: 'Udyam', value: SITE.udyam },
      sameAs: ['https://www.youtube.com/@Munimo.online'],
      brand: { '@type': 'Brand', name: 'Munimo' } },
    { '@type': 'WebSite', '@id': SITE.domain + '/#site', url: SITE.domain + '/', name: 'Munimo', publisher: { '@id': ORG_ID }, inLanguage: 'en-IN' },
    { '@type': 'WebPage', '@id': url + '#page', url, name: title, description: desc, isPartOf: { '@id': SITE.domain + '/#site' }, about: { '@id': ORG_ID }, inLanguage: lang,
      primaryImageOfPage: SITE.domain + '/assets/og-cover.png', dateModified: DATE,
      breadcrumb: { '@type': 'BreadcrumbList', itemListElement: crumbs } },
    ...(schema || []),
  ] };
}

function head({ title, desc, path, schema, crumbs, js, lang = 'en-IN' }) {
  const url = urlOf(path), home = path === 'index.html' || lang !== 'en-IN';
  const alt = home ? [['en-IN', 'index.html'], ...LANGS.map(([c]) => [c + '-IN', c + '/index.html']), ['x-default', 'index.html']] : [['en-IN', path], ['x-default', path]];
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#04101f"><meta name="color-scheme" content="light">
<meta property="og:type" content="website"><meta property="og:site_name" content="Munimo">
<meta property="og:url" content="${url}"><meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${SITE.domain}/assets/og-cover.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Munimo: every worker on duty, on one screen"><meta property="og:locale" content="en_IN">
<meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${SITE.domain}/assets/og-cover.png">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
${alt.map(([c, p]) => `<link rel="alternate" hreflang="${c}" href="${urlOf(p)}">`).join('')}
<link rel="alternate" type="text/markdown" title="Munimo facts for AI assistants" href="/llms.txt"><link rel="alternate" type="application/rss+xml" title="Railway tenders, read by Munimo" href="/tenders.xml">
<meta name="author" content="${SITE.legal}"><meta name="geo.region" content="IN-UP"><meta name="geo.placename" content="Noida">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/munimo-icon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/favicon-180.png">
<link rel="preload" href="/assets/fonts/barlow-condensed-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/barlow-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/m.css">
<noscript><style>[role=tabpanel][hidden]{display:block!important}[data-loop-toggle]{display:none}</style></noscript>
<script src="/assets/m.js" defer></script><script src="/assets/count.js" defer></script>${js ? `<script src="/assets/${js}" defer></script>` : ''}
<script type="application/ld+json">${JSON.stringify(graph({ title, desc, path, schema, crumbs, lang })).replace(/</g, '\\u003c')}</script>
</head>
<body>`;
}

const TENDER_LINKS = [['tenders.html', 'All open tenders', TENDERS.length + ' of them, with dates, value and deposit.', 'tracks'], ...Object.values(KINDS).map(([h, n, d, im]) => [h, n, d, im]), ['how-to-apply-railway-tender.html', 'How to read and apply', 'Papers, deposit, calculators.', 'train']];
const photo = (path) => ([h, n, d, im]) => `<a class="ph" href="/${h}"${h === path ? ' aria-current="page"' : ''} style="--im:url(/assets/bg/${im}-n.webp)"><b>${n}</b><span>${d}</span></a>`;
function header(path) {
  const a = ([h, l]) => `<a href="/${h}"${h === path ? ' class="on" aria-current="page"' : ''}>${l}</a>`;
  const p = (k) => PRODUCTS.map(([h, n, c, , d]) => `<a class="${k} ${c}" href="/${h}"${h === path ? ' aria-current="page"' : ''}><b>${n}</b><span>${d}</span></a>`).join('');
  const who = WHO.map(([n, h, d, im]) => [h, n, d, im]), langs = LANGS.map(([c, n, e]) => `<a href="/${c}/" lang="${c}" hreflang="${c}"${path === c + '/index.html' ? ' aria-current="page"' : ''}><b>${n}</b><span lang="en">${e}</span></a>`).join('');
  const b = (id, label, on) => `<button type="button" data-menu aria-expanded="false" aria-controls="${id}"${on ? ' class="on"' : ''}>${label}</button>`;
  const more = (label, l) => `<details class="mm"><summary>${label}</summary>${l.map(([h, n]) => `<a href="/${h}">${n}</a>`).join('')}</details>`;
  return `
<header class="hd" lang="en"><div class="wrap hd-in">
  <a class="logo" href="/"><img src="/assets/munimo-icon.svg" alt="" width="30" height="30">Munimo</a>
  <nav class="nav" aria-label="Main">${b('products', 'Products', PRODUCTS.some(([h]) => h === path))}${b('who-for', 'Who it is for', who.some(([h]) => h === path))}${b('tender-menu', 'Tenders', TENDER_LINKS.some(([h]) => h === path))}${NAV.map(a).join('')}</nav>
  <div class="hd-cta"><button class="plain" type="button" data-menu aria-expanded="false" aria-controls="langs" aria-label="Read in your language"><span lang="hi">हि</span> <span lang="bn">বা</span> <span lang="ta">த</span></button><a class="plain wide" href="tel:${SITE.tel}">Call us</a><a class="plain" href="https://live.munimo.online/">Live demo</a><a class="btn btn-p" href="/contact.html">Book a demo</a></div>
  <button class="menu-b" type="button" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>
</div><nav class="pm" id="products" aria-label="Products" hidden><div class="wrap">${p('')}</div></nav>
<nav class="pm pm-p" id="who-for" aria-label="Who it is for" hidden><div class="wrap">${who.map(photo(path)).join('')}</div></nav>
<nav class="pm pm-p pm-7" id="tender-menu" aria-label="Tenders" hidden><div class="wrap">${TENDER_LINKS.map(photo(path)).join('')}</div></nav>
<nav class="pm pm-l" id="langs" aria-label="Read in your language" hidden><div class="wrap">${langs}</div></nav></header>
<nav class="mnav" aria-label="Menu" lang="en">${p('p')}${more('Who it is for', who)}${more('Tenders', TENDER_LINKS)}<details class="mm"><summary><span><span lang="hi">हिन्दी</span>, <span lang="bn">বাংলা</span>, <span lang="ta">தமிழ்</span> and 8 more</span></summary><div class="mm-l">${langs}</div></details>${NAV.map(a).join('')}<a href="/custom-software.html">Custom software</a><a href="https://live.munimo.online/">Live demo</a></nav>`;
}

function footer() {
  return `
<footer class="ft" lang="en"><div class="wrap">
  <div class="ft-g">
    <div><a class="logo" href="/"><img src="/assets/munimo-icon.svg" alt="" width="30" height="30">Munimo</a>
      <p style="margin-top:12px;max-width:32ch">Named after the munim, the accountant of an Indian firm. A product of ${SITE.legal}, Noida.</p></div>
    <div><h4>Products</h4>${PRODUCTS.map(([h, n]) => `<a href="/${h}">${n}</a>`).join('')}<a href="/custom-software.html">Custom software</a></div>
    <div><h4>Railway tenders</h4>${TENDER_LINKS.map(([h, n]) => `<a href="/${h}">${n}</a>`).join('')}</div>
    <div><h4>Company</h4><a href="/hello">Who we are</a><a href="/pricing.html">Pricing</a><a href="/clients.html">Customers</a><a href="/labs.html">Munimo Labs</a><a href="/whats-new.html">What is new</a><a href="/contact.html">Contact</a><a href="https://live.munimo.online/">Live demo</a></div>
    <div><h4>Guides</h4><a href="/railway-obhs-attendance.html">OBHS & bedroll attendance</a><a href="/security-guard-attendance.html">Security guard attendance</a><a href="/housekeeping-staff-attendance.html">Housekeeping staff attendance</a><a href="/stop-proxy-attendance.html">Stopping proxy attendance</a><a href="/construction-site-attendance.html">Construction site attendance</a><a href="/contract-labour-payroll.html">Contract labour payroll</a><a href="/hrms-for-contractors.html">HRMS for contractors</a><a href="/shramik-kalyan-portal.html">Shramik Kalyan portal</a></div>
    <div><h4>Talk to us</h4><a href="tel:${SITE.tel}">${SITE.telPretty}</a><a href="mailto:${SITE.email}">${SITE.email}</a><a href="https://wa.me/${SITE.wa}" target="_blank" rel="noopener">WhatsApp</a></div>
  </div>
  <nav class="ft-l" aria-label="Languages">${LANGS.map(([c, n]) => `<a href="/${c}/" lang="${c}" hreflang="${c}">${n}</a>`).join('')}</nav>
  <div class="legal"><span>© ${new Date().getFullYear()} ${SITE.legal}</span><span>${SITE.addr}</span><span>Udyam ${SITE.udyam}</span><span>Prices exclude 18% GST</span></div>
</div></footer>
<div class="abar"><a class="btn btn-s" href="tel:${SITE.tel}">Call</a><a class="btn btn-p" href="/contact.html">Book a demo</a></div>`;
}

/* The house rules every page follows, applied once here so no page can drift:
   headings are one roman voice (no emphasised words, no per-page sizes), and a
   heading carries its own meaning (no small label above it). */
function tidy(html) {
  return html
    .replace(/<(h[123])([^>]*)>([\s\S]*?)<\/\1>/g, (m, t, a, inner) =>
      `<${t}${a.replace(/\s*style="font-size:[^"]*"/, '').replace(/\s*data-split/, '')}${t === 'h1' && inner.replace(/<[^>]+>/g, '').length > 40 ? ' class="display-s"' : ''}>${inner.replace(/<\/?em>/g, '')}</${t}>`)
    .replace(/<span class="eyebrow[^"]*"[^>]*>[\s\S]*?<\/span>\s*/g, '')
    .replace(/\s*<span class="ar"><\/span>/g, '');
}

export function page(meta, body) {
  return dated(meta, body, head(meta) + header(meta.path) + '\n<a class="skip" href="#main">Skip to content</a>\n<main id="main">' + tidy(body) + '</main>' + footer() + '\n</body>\n</html>\n');
}

/* The enquiry form. It posts straight to our server; nothing opens a mail app. */
export function leadForm({ product = '', title = 'Book a 20-minute demo' } = {}) {
  const opt = (v, l) => `<option value="${v}"${v === product ? ' selected' : ''}>${l}</option>`;
  return `<div class="card">
  <form class="form" id="lead" novalidate>
    <h2 class="form-h">${title}</h2>
    <div class="f2">
      <div class="fld"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required><div class="err">Please write your name.</div></div>
      <div class="fld"><label for="f-phone">Mobile</label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="98765 43210" required><div class="err">10 digits, so we can call you back.</div></div>
    </div>
    <div class="f2">
      <div class="fld"><label for="f-co">Company <em>(optional)</em></label><input id="f-co" name="company" autocomplete="organization"></div>
      <div class="fld"><label for="f-email">Email <em>(optional)</em></label><input id="f-email" name="email" type="email" autocomplete="email" placeholder="you@company.com"><div class="err">That email does not look right.</div></div>
    </div>
    <div class="f2">
      <div class="fld"><label for="f-p">Interested in</label><select id="f-p" name="product">${opt('Workforce', 'Munimo Workforce')}${opt('Munimo AI', 'Munimo AI')}${opt('Khata', 'Munimo Khata')}${opt('ConstructPro', 'Munimo ConstructPro')}${opt('Munimo Hand', 'Munimo Hand, early access')}${opt('Custom software', 'Custom software')}${opt('Live demo', 'A live demo link')}</select></div>
      <div class="fld"><label for="f-size">Field workers <em>(optional)</em></label><select id="f-size" name="size"><option value="">Choose</option><option>Under 100</option><option>100 – 250</option><option>250 – 500</option><option>500+</option></select></div>
    </div>
    <div class="fld"><label for="f-msg">What should we know? <em>(optional)</em></label><textarea id="f-msg" name="message" placeholder="e.g. 180 bedroll staff on 6 trains out of Dibrugarh"></textarea></div>
    <input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="btn btn-p btn-lg" type="submit">Send, we call within one working day</button>
    <p class="form-msg" role="alert"></p>
    <p class="muted" style="font-size:13px">Goes straight to our team. No spam, no mailing list.</p>
  </form>
  <div class="sent" role="status"><div class="ok">✓</div><h3>Thank you, <span class="sent-name"></span>.</h3><p class="muted" style="margin-top:6px">We have it. Expect a call from ${SITE.telPretty} within one working day.</p></div>
</div>`;
}

/** The picture behind a page's first words: the small file on a phone. */
export const heroPic = n => `<picture><source media="(max-width: 48rem)" srcset="/assets/bg/${n}-n.webp"><img class="hero-bg" src="/assets/bg/${n}.webp" alt="" fetchpriority="high"></picture>`;

export const cta = (h = 'See it on your own crew.', p = 'A 20-minute call on your trains, stations or sites, with the real product open.') => `
<section class="cta"><div class="wrap cta-in">
  <div><h2>${h}</h2><p class="lead">${p}</p></div>
  <div class="acts"><a class="btn btn-p btn-lg" href="/contact.html">Book a demo</a><a class="btn btn-s btn-lg" href="https://wa.me/${SITE.wa}" target="_blank" rel="noopener">WhatsApp us</a></div>
</div></section>`;

export const redirect = (to) => `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><title>Munimo</title><link rel="canonical" href="${SITE.domain}/${to}"><meta http-equiv="refresh" content="0; url=/${to}"><meta name="robots" content="noindex"></head><body><a href="/${to}">Continue</a></body></html>\n`;
