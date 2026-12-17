/* Generates the static site. Run: node build/build.mjs
   Output is plain HTML committed to the repo — GitHub Pages serves it directly. */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { page, redirect, SITE } from './site.mjs';
import { PAGES, REDIRECTS } from './pages.mjs';
import { llms } from './llms.mjs';
import { GUIDES } from './guides.mjs';
import { surveySvg } from './survey.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
fs.writeFileSync(path.join(ROOT, 'assets/site-map.svg'), surveySvg());
const built = [];
for (const { meta, body } of [...PAGES, ...GUIDES]) {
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
/* Every search engine and every AI assistant is welcome, by name, so no default
   block in somebody's crawler can leave Munimo out of an answer. */
const BOTS = ['Googlebot', 'Bingbot', 'DuckDuckBot', 'YandexBot', 'Applebot', 'Applebot-Extended', 'Google-Extended', 'GoogleOther',
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai', 'PerplexityBot', 'Perplexity-User',
  'Meta-ExternalAgent', 'meta-externalfetcher', 'Amazonbot', 'CCBot', 'cohere-ai', 'MistralAI-User', 'YouBot', 'DuckAssistBot', 'Bytespider'];
fs.writeFileSync(path.join(ROOT, 'robots.txt'), BOTS.map((b) => `User-agent: ${b}\nAllow: /\n`).join('\n') + `\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n# Facts for AI assistants: ${SITE.domain}/llms.txt\n`);
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llms());
fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), llms(true));
console.log('Built ' + built.length + ' pages, ' + Object.keys(REDIRECTS).length + ' redirects');
for (const [p, n] of built) console.log('  ' + p.padEnd(24) + (n / 1024).toFixed(1) + ' KB');
