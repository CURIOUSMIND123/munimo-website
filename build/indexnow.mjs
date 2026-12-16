/* Tell Bing, Yandex, Seznam and Naver (IndexNow) that every page changed.
   Run after the site is published: node build/indexnow.mjs */
import fs from 'fs';
const KEY = 'd8ccdb75224e159e2b99415418a2791b', HOST = 'munimo.online';
const urls = [...fs.readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: 'https://' + HOST + '/' + KEY + '.txt', urlList: urls }) });
console.log('IndexNow', r.status, urls.length + ' pages');
