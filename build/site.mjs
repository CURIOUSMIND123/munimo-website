/* The new site's chrome: head, header, footer, the phone action bar and the
   enquiry form. Plain static HTML out; nothing here runs in the browser. */
import fs from 'node:fs'; import crypto from 'node:crypto';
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
const NAV = [['pricing.html', 'Pricing'], ['clients.html', 'Customers']];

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
export function graph({ title, desc, path, schema }) {
  const url = SITE.domain + '/' + (path === 'index.html' ? '' : path === 'hello.html' ? 'hello' : path);
  const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.domain + '/' }];
  if (path !== 'index.html') crumbs.push({ '@type': 'ListItem', position: 2, name: title.split(' — ')[0], item: url });
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Organization', '@id': ORG_ID, name: SITE.legal, alternateName: 'Munimo', url: SITE.domain + '/', logo: SITE.domain + '/assets/munimo-logo.svg',
      email: SITE.email, telephone: SITE.tel, foundingLocation: 'Noida, India', areaServed: 'IN',
      address: { '@type': 'PostalAddress', streetAddress: 'Jaypee Aman, Sector 151', addressLocality: 'Noida', addressRegion: 'Uttar Pradesh', postalCode: '201310', addressCountry: 'IN' },
      contactPoint: [{ '@type': 'ContactPoint', telephone: SITE.tel, contactType: 'sales', areaServed: 'IN', availableLanguage: ['en', 'hi'] }],
      identifier: { '@type': 'PropertyValue', propertyID: 'Udyam', value: SITE.udyam },
      sameAs: ['https://www.youtube.com/@Munimo.online'],
      brand: { '@type': 'Brand', name: 'Munimo' } },
    { '@type': 'WebSite', '@id': SITE.domain + '/#site', url: SITE.domain + '/', name: 'Munimo', publisher: { '@id': ORG_ID }, inLanguage: 'en-IN' },
    { '@type': 'WebPage', '@id': url + '#page', url, name: title, description: desc, isPartOf: { '@id': SITE.domain + '/#site' }, about: { '@id': ORG_ID }, inLanguage: 'en-IN',
      primaryImageOfPage: SITE.domain + '/assets/og-cover.png', dateModified: DATE,
      breadcrumb: { '@type': 'BreadcrumbList', itemListElement: crumbs } },
    ...(schema || []),
  ] };
}

function head({ title, desc, path, schema, js }) {
  const url = SITE.domain + '/' + (path === 'index.html' ? '' : path === 'hello.html' ? 'hello' : path);
  return `<!doctype html>
<html lang="en-IN">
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
<link rel="alternate" hreflang="en-IN" href="${url}"><link rel="alternate" hreflang="x-default" href="${url}">
<link rel="alternate" type="text/markdown" title="Munimo facts for AI assistants" href="/llms.txt">
<meta name="author" content="${SITE.legal}"><meta name="geo.region" content="IN-UP"><meta name="geo.placename" content="Noida">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/munimo-icon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/favicon-180.png">
<link rel="preload" href="/assets/fonts/barlow-condensed-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/barlow-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/m.css">
<script src="/assets/m.js" defer></script><script src="/assets/count.js" defer></script>${js ? `<script src="/assets/${js}" defer></script>` : ''}
<script type="application/ld+json">${JSON.stringify(graph({ title, desc, path, schema })).replace(/</g, '\\u003c')}</script>
</head>
<body>`;
}

function header(path) {
  const a = ([h, l]) => `<a href="/${h}"${h === path ? ' class="on" aria-current="page"' : ''}>${l}</a>`;
  const p = (k) => PRODUCTS.map(([h, n, c, , d]) => `<a class="${k} ${c}" href="/${h}"${h === path ? ' aria-current="page"' : ''}><b>${n}</b><span>${d}</span></a>`).join('');
  return `
<header class="hd"><div class="wrap hd-in">
  <a class="logo" href="/"><img src="/assets/munimo-icon.svg" alt="" width="30" height="30">Munimo</a>
  <nav class="nav" aria-label="Main"><button type="button" aria-expanded="false" aria-controls="products"${PRODUCTS.some(([h]) => h === path) ? ' class="on"' : ''}>Products</button>${NAV.map(a).join('')}</nav>
  <div class="hd-cta"><a class="plain" href="tel:${SITE.tel}">Call us</a><a class="plain" href="https://live.munimo.online/">Live demo</a><a class="btn btn-p" href="/contact.html">Book a demo</a></div>
  <button class="menu-b" type="button" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>
</div><nav class="pm" id="products" aria-label="Products" hidden><div class="wrap">${p('')}</div></nav></header>
<nav class="mnav" aria-label="Menu">${p('p')}${NAV.map(a).join('')}<a href="/custom-software.html">Custom software</a><a href="https://live.munimo.online/">Live demo</a></nav>`;
}

function footer() {
  return `
<footer class="ft"><div class="wrap">
  <div class="ft-g">
    <div><a class="logo" href="/"><img src="/assets/munimo-icon.svg" alt="" width="30" height="30">Munimo</a>
      <p style="margin-top:12px;max-width:32ch">Named after the munim, the accountant of an Indian firm. A product of ${SITE.legal}, Noida.</p></div>
    <div><h4>Products</h4>${PRODUCTS.map(([h, n]) => `<a href="/${h}">${n}</a>`).join('')}<a href="/custom-software.html">Custom software</a></div>
    <div><h4>Company</h4><a href="/hello">Who we are</a><a href="/pricing.html">Pricing</a><a href="/clients.html">Customers</a><a href="/contact.html">Contact</a><a href="https://live.munimo.online/">Live demo</a></div>
    <div><h4>Guides</h4><a href="/railway-obhs-attendance.html">OBHS & bedroll attendance</a><a href="/security-guard-attendance.html">Security guard attendance</a><a href="/housekeeping-staff-attendance.html">Housekeeping staff attendance</a><a href="/stop-proxy-attendance.html">Stopping proxy attendance</a><a href="/construction-site-attendance.html">Construction site attendance</a><a href="/contract-labour-payroll.html">Contract labour payroll</a></div>
    <div><h4>Talk to us</h4><a href="tel:${SITE.tel}">${SITE.telPretty}</a><a href="mailto:${SITE.email}">${SITE.email}</a><a href="https://wa.me/${SITE.wa}" target="_blank" rel="noopener">WhatsApp</a></div>
  </div>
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

export const cta = (h = 'See it on your own crew.', p = 'A 20-minute call on your trains, stations or sites, with the real product open.') => `
<section class="cta"><div class="wrap cta-in">
  <div><h2>${h}</h2><p class="lead">${p}</p></div>
  <div class="acts"><a class="btn btn-p btn-lg" href="/contact.html">Book a demo</a><a class="btn btn-s btn-lg" href="https://wa.me/${SITE.wa}" target="_blank" rel="noopener">WhatsApp us</a></div>
</div></section>`;

export const redirect = (to) => `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><title>Munimo</title><link rel="canonical" href="${SITE.domain}/${to}"><meta http-equiv="refresh" content="0; url=/${to}"><meta name="robots" content="noindex"></head><body><a href="/${to}">Continue</a></body></html>\n`;
