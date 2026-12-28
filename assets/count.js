/* Counts visits to munimo.online for ourselves: which page, where the visitor came from, and presses on WhatsApp, call,
   email, film and voice note. No cookie, no name, nothing kept on the visitor: our server keeps a daily number only. */
(function () {
  'use strict';
  if (navigator.webdriver || navigator.doNotTrack === '1' || !/(^|\.)munimo\.online$/.test(location.hostname)) return;
  var from = (/[?&]from=(g\d{1,9})(?:&|$)/.exec(location.search) || [])[1] || '', ref = '';
  try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
  try { if (from) sessionStorage.setItem('mu_from', from); } catch (e) {}
  function said() { try { return sessionStorage.getItem('mu_from') || ''; } catch (e) { return from; } }
  function send(what, f) {
    var body = JSON.stringify({ p: location.pathname, r: ref, f: f, a: what });
    try { if (!navigator.sendBeacon('https://control.munimo.online/site-hit', body)) throw 0; } catch (e) { try { fetch('https://control.munimo.online/site-hit', { method: 'POST', body: body, keepalive: true, mode: 'no-cors' }); } catch (x) {} }
  }
  send('view', from);
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'), h = a ? a.getAttribute('href') : '';
    var what = /wa\.me|whatsapp/i.test(h) ? 'whatsapp' : /^tel:/.test(h) ? 'call' : /^mailto:/.test(h) ? 'email' : '';
    if (what) send(what, said());
  }, true);
  var heard = {}; document.addEventListener('play', function (e) { var v = e.target, k = v && v.tagName === 'AUDIO' ? 'voice' : 'film'; if (v && v.controls && !heard[k]) { heard[k] = 1; send(k, said()); } }, true);
})();
