/* Generates the static site. Run: node build/build.mjs
   Output is plain HTML committed to the repo — GitHub Pages serves it directly. */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { page, redirect, urlOf, SITE, DATES } from './site.mjs';
import { PAGES, REDIRECTS } from './pages.mjs';
import { llms } from './llms.mjs';
import { GUIDES } from './guides.mjs';
import { TENDER_PAGES, CSV, FEED, csv, feed } from './tenders.mjs';
import { LANG_PAGES } from './languages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const built = [];
for (const { meta, body } of [...PAGES, ...GUIDES, ...TENDER_PAGES, ...LANG_PAGES]) {
  const html = page(meta, body);
  fs.mkdirSync(path.dirname(path.join(ROOT, meta.path)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, meta.path), html);
  built.push([meta.path, html.length]);
}
for (const [from, to] of Object.entries(REDIRECTS)) fs.writeFileSync(path.join(ROOT, from), redirect(to));

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${built.map(([p]) => `  <url><loc>${urlOf(p)}</loc><lastmod>${DATES[p].d}</lastmod><priority>${p === 'index.html' ? '1.0' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
/* Every search engine and every AI assistant is welcome, by name, so no default
   block in somebody's crawler can leave Munimo out of an answer. */
const BOTS = ['Googlebot', 'Bingbot', 'DuckDuckBot', 'YandexBot', 'Applebot', 'Applebot-Extended', 'Google-Extended', 'GoogleOther',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User',
  'Meta-ExternalAgent', 'meta-externalfetcher', 'Amazonbot', 'CCBot', 'cohere-ai', 'MistralAI-User', 'YouBot', 'DuckAssistBot', 'Bytespider'];
fs.writeFileSync(path.join(ROOT, 'robots.txt'), BOTS.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n') + `\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n# Facts for AI assistants: ${SITE.domain}/llms.txt\n`);
fs.writeFileSync(path.join(ROOT, CSV), csv());
fs.writeFileSync(path.join(ROOT, FEED), feed());
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llms());
fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), llms(true));
console.log('Built ' + built.length + ' pages, ' + Object.keys(REDIRECTS).length + ' redirects');
for (const [p, n] of built) console.log('  ' + p.padEnd(24) + (n / 1024).toFixed(1) + ' KB');
