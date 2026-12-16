/* Generates the static site. Run: node build/build.mjs
   Output is plain HTML committed to the repo — GitHub Pages serves it directly. */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { page, redirect, SITE } from './site.mjs';
import { PAGES, REDIRECTS } from './pages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const built = [];
for (const { meta, body } of PAGES) {
  const html = page(meta, body);
  fs.writeFileSync(path.join(ROOT, meta.path), html);
  built.push([meta.path, html.length]);
}
for (const [from, to] of Object.entries(REDIRECTS)) fs.writeFileSync(path.join(ROOT, from), redirect(to));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${built.map(([p]) => `  <url><loc>${SITE.domain}/${p === 'index.html' ? '' : p}</loc><lastmod>${today}</lastmod><priority>${p === 'index.html' ? '1.0' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /web-app/\nDisallow: /lite-app/\nDisallow: /demos/\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);
console.log('Built ' + built.length + ' pages, ' + Object.keys(REDIRECTS).length + ' redirects');
for (const [p, n] of built) console.log('  ' + p.padEnd(24) + (n / 1024).toFixed(1) + ' KB');
