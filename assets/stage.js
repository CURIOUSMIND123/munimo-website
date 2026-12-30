/* The lit railway on the home page. The drawing is the office Dashboard's own (Workforce,
   manpower-stage.js) cut down for a web page: the lines are drawn once and kept, only the
   trains and the people move. Trains, stops and hours are the real timetable; the company
   and its people are made up (assets/stage.json, made by build/stage.mjs).
   Nothing here is needed to read the page. Reduced motion: one still picture, and the slider works. */
(function () {
  'use strict';
  var hero = document.querySelector('[data-stage]'); if (!hero || !window.fetch) return;
  var el = hero.querySelector('canvas'), x = el && el.getContext('2d'); if (!x) return;
  var $ = function (s) { return hero.querySelector(s); };
  var range = $('input[type=range]'), play = $('[data-play]'), out = { t: $('[data-o=t]'), d: $('[data-o=d]'), tr: $('[data-o=tr]'), pe: $('[data-o=pe]'), wa: $('[data-o=wa]') };
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cheap = Math.min(navigator.hardwareConcurrency || 8, (navigator.deviceMemory || 8) * 2) <= 4;
  var LAMP = '225,238,250', NET = '84,156,240', SITE = '80,186,253', GO = '60,222,147';
  var K = Math.cos(24.5 * Math.PI / 180), IST = 19800000, DAY = 86400000, MIN = 60000, TAU = Math.PI * 2, F = 900;
  var D = null, W = 0, H = 0, dpr = 1, cam, OX, OY, cr, sr, ct, sn, NOW = Date.now(), T = NOW, seen = true, raf = 0, last = 0, run = null, base = document.createElement('canvas'), born = 0, labs = {}, rise = {};
  function wx(g) { return (g - 88) * K; } function wy(l) { return l - 24.5; }
  function ink(c, a) { return 'rgba(' + c + ',' + a.toFixed(3) + ')'; }
  function midnight(t) { return Math.floor((t + IST) / DAY) * DAY - IST; }

  /* the light over Assam at an hour of the day */
  var SKY = [[0, [4, 14, 28], [10, 40, 82]], [4.6, [5, 15, 31], [44, 44, 92]], [5.8, [8, 21, 40], [176, 84, 66]], [7.5, [7, 26, 48], [60, 122, 158]], [12, [6, 28, 52], [26, 112, 168]],
    [15.4, [7, 26, 48], [58, 116, 152]], [16.8, [8, 20, 40], [190, 86, 52]], [18.2, [5, 15, 31], [76, 46, 104]], [20, [4, 14, 28], [12, 44, 90]], [24, [4, 14, 28], [10, 40, 82]]];
  function sky(t) {
    var h = (t - midnight(t)) / 3600000, i = 0; while (i < SKY.length - 2 && SKY[i + 1][0] <= h) i++;
    var a = SKY[i], b = SKY[i + 1], k = (h - a[0]) / (b[0] - a[0]);
    return [1, 2].map(function (n) { return a[n].map(function (v, j) { return Math.round(v + (b[n][j] - v) * k); }).join(','); });
  }

  /* the table, seen at an angle */
  function put(X, Y, Z, o) {
    var dx = X - cam.x, dy = Y - cam.y, a = dx * cr - dy * sr, b = dx * sr + dy * cr, w = Math.max(1.2, cam.d + b * sn - Z * ct), s = F / w;
    o[0] = W * OX + a * s; o[1] = H * OY - (b * ct + Z * sn) * s; o[2] = s; return o;
  }
  function size() {
    W = el.clientWidth; H = el.clientHeight; dpr = Math.min(cheap ? 1.5 : 2, window.devicePixelRatio || 1); el.width = base.width = Math.round(W * dpr); el.height = base.height = Math.round(H * dpr);
    var far = $('[data-table]').getBoundingClientRect(), top = far.top - el.getBoundingClientRect().top, h = far.height;   // the map lies in the space the words leave
    if (W < 760) { cam = { x: wx(90.6), y: wy(25.1), d: 620 * 13 / W, t: .9, r: -.06 }; F = 620; OX = .5; }
    else { cam = { x: wx(88.6), y: wy(25.1), d: 900 / Math.min(W / 16.4, H / 9.2), t: .95, r: -.05 }; F = 900; OX = .64; }
    OY = W < 760 ? (top + h * .6) / H : (top + h * .5) / H; cr = Math.cos(cam.r); sr = Math.sin(cam.r); ct = Math.cos(cam.t); sn = Math.sin(cam.t); labs = {}; lines();
  }
  function lines() {   // the network, once
    var z = base.getContext('2d'), P = D.net.pts.map(function (p) { return put(wx(p[1]), wy(p[0]), 0, [0, 0, 0]).slice(); }), mid = F / cam.d, bk = [[], [], [], [], []];
    z.setTransform(dpr, 0, 0, dpr, 0, 0); z.clearRect(0, 0, W, H);
    D.net.lines.forEach(function (l) { var a = P[l[0]], b = P[l[1]]; if (Math.max(a[0], b[0]) < -60 || Math.min(a[0], b[0]) > W + 60 || Math.min(a[1], b[1]) > H + 60) return; bk[Math.max(0, Math.min(4, Math.round(a[2] / mid * 2.4)))].push(a, b); });
    bk.forEach(function (l, i) { if (!l.length) return; z.beginPath(); for (var j = 0; j < l.length; j += 2) { z.moveTo(l[j][0], l[j][1]); z.lineTo(l[j + 1][0], l[j + 1][1]); } z.strokeStyle = ink(NET, .16 + i * .11); z.lineWidth = i > 2 ? 1.4 : 1; z.stroke(); });
  }

  /* who is where at a moment */
  function goes(r, s) { return !r.days || r.days.indexOf(new Date(s + IST).getUTCDay()) >= 0; }   // the days of the week it leaves its first station
  function out_(t) {
    var l = [], m = midnight(t);
    D.runs.forEach(function (r) { for (var k = 0, n = Math.ceil(r.h / 24); k <= n; k++) { var s = m + r.dep * MIN - k * DAY; if (s <= t && t <= s + r.h * 3600000 && goes(r, s)) l.push({ r: r, s: s, f: (t - s) / (r.h * 3600000), k: r.no + '/' + s }); } });
    return l;
  }
  function here(s, t) { var h = (t - midnight(t)) / 3600000, up = Math.max(0, Math.min(1, (h - 7.4) / 1.2)), down = Math.max(0, Math.min(1, (h - 16.8) / 1.2)); return Math.round(s[4] + s[3] * (up - down)); }
  function earned(t) {   // a day of every person who has been on duty since midnight
    var m = midnight(t), n = 0, h = (t - m) / 3600000, seenNo = {};
    D.runs.forEach(function (r) { for (var k = 0; k <= Math.ceil(r.h / 24); k++) { var s = m + r.dep * MIN - k * DAY; if (s <= t && s + r.h * 3600000 >= m && goes(r, s)) n += r.crew; } });
    D.sites.forEach(function (s) { n += s[4] + s[3] * Math.max(0, Math.min(1, (h - 7.4) / 1.2)); }); return Math.round(n) * 540;
  }

  var A = [0, 0, 0], B = [0, 0, 0], Q = [0, 0], sprites = {};
  function glow(c) {
    if (sprites[c]) return sprites[c]; var q = document.createElement('canvas'); q.width = q.height = 96; var z = q.getContext('2d'), g = z.createRadialGradient(48, 48, 0, 48, 48, 48);
    g.addColorStop(0, ink(c, .85)); g.addColorStop(.18, ink(c, .36)); g.addColorStop(.5, ink(c, .08)); g.addColorStop(1, ink(c, 0)); z.fillStyle = g; z.fillRect(0, 0, 96, 96); return sprites[c] = q;
  }
  function along(w, f, o) { var i = 1; while (i < w.length - 1 && w[i][2] < f) i++; var a = w[i - 1], b = w[i], k = b[2] > a[2] ? Math.max(0, Math.min(1, (f - a[2]) / (b[2] - a[2]))) : 0; o[0] = a[0] + (b[0] - a[0]) * k; o[1] = a[1] + (b[1] - a[1]) * k; return o; }
  function trace(w, f0, f1, col, al, wd) {
    if (f1 <= f0) return; x.beginPath(); along(w, f0, Q); put(Q[0], Q[1], 0, A); x.moveTo(A[0], A[1]);
    for (var i = 0; i < w.length; i++) if (w[i][2] > f0 && w[i][2] < f1) { put(w[i][0], w[i][1], 0, A); x.lineTo(A[0], A[1]); }
    along(w, f1, Q); put(Q[0], Q[1], 0, A); x.lineTo(A[0], A[1]); x.lineWidth = wd; x.strokeStyle = ink(col, al); x.stroke();
  }
  function draw(t) {
    var s = sky(T), k = calm ? 1 : Math.min(1, (t - born) / 1600), ease = 1 - Math.pow(1 - k, 4), tags = [], dots = [];
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.globalAlpha = 1; x.fillStyle = 'rgb(' + s[0] + ')'; x.fillRect(0, 0, W, H);
    var g = x.createRadialGradient(W * .72, -H * .25, 0, W * .72, -H * .25, H * 1.2); g.addColorStop(0, 'rgb(' + s[1] + ')'); g.addColorStop(1, 'rgba(' + s[1] + ',0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.globalAlpha = ease; x.drawImage(base, 0, 0, W, H); x.globalAlpha = 1; x.lineCap = x.lineJoin = 'round';
    D.net.places.forEach(function (p) { put(wx(p[2]), wy(p[1]), 0, A); if (A[0] < 0 || A[0] > W) return; x.fillStyle = ink(LAMP, .5 * ease); x.fillRect(A[0] - 1.5, A[1] - 1.5, 3, 3); tags.push({ k: 'c' + p[0], x: A[0], y: A[1], t: p[0], c: LAMP, a: .55, f: 500, z: 14, pr: 0, gap: 8 }); });
    out_(T).forEach(function (o) {
      var w = o.r.w, f = o.f * ease; trace(w, Math.max(0, f - .5), f, GO, .3, 1.3); trace(w, Math.max(0, f - .16), f, GO, .85, 2.2);
      if (!run && !calm) { x.setLineDash([3, 26]); x.lineDashOffset = -(t / 1000 * 34) % 29; trace(w, Math.max(0, f - .4), f, '255,255,255', .55, 1.7); x.setLineDash([]); }
      along(w, f, Q); put(Q[0], Q[1], 0, A); var z = Math.max(.7, Math.min(1.4, A[2] / (F / cam.d)));
      x.globalCompositeOperation = 'lighter'; x.drawImage(glow(GO), A[0] - 26 * z, A[1] - 26 * z, 52 * z, 52 * z); x.globalCompositeOperation = 'source-over';
      x.beginPath(); x.arc(A[0], A[1], 3.2 * z, 0, TAU); x.fillStyle = '#fff'; x.fill();
      if (A[0] > -10 && A[0] < W + 10) { dots.push([A[0], A[1]]); tags.push({ k: o.k, x: A[0], y: A[1], t: o.r.no, c: GO, a: 1, f: 600, z: W < 760 ? 15 : 17, pr: 4 + o.r.crew / 10, gap: 11 }); }
    });
    D.sites.forEach(function (q, i) {
      var n = here(q, T), want = .1 + 1.7 * Math.sqrt(n / 38); rise[i] = rise[i] == null ? want : rise[i] + (want - rise[i]) * (calm ? 1 : .12); var h = rise[i] * ease;
      put(wx(q[2]), wy(q[1]), 0, A); put(wx(q[2]), wy(q[1]), h, B); if (A[0] < -20 || A[0] > W + 20) return; var wd = Math.max(1.6, .085 * A[2]);
      x.beginPath(); x.ellipse(A[0], A[1], wd * 2.1, wd * 2.1 * Math.max(.25, ct), 0, 0, TAU); x.strokeStyle = ink(SITE, .55); x.lineWidth = 1.2; x.stroke();
      var u = x.createLinearGradient(0, B[1], 0, A[1]); u.addColorStop(0, ink('190,230,255', .95)); u.addColorStop(.3, ink(SITE, .8)); u.addColorStop(1, ink(SITE, .08)); x.fillStyle = u; x.fillRect(A[0] - wd / 2, B[1], wd, A[1] - B[1]);
      x.globalCompositeOperation = 'lighter'; x.globalAlpha = .55; x.drawImage(glow(SITE), A[0] - 23, B[1] - 23, 46, 46); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
      if (!calm) for (var z = 0, nz = Math.min(5, Math.ceil(n / 8)); z < nz; z++) { var up = (t / 1000 * .16 + z / nz + i * .13) % 1; x.fillStyle = ink('255,255,255', (1 - up) * .85); x.beginPath(); x.arc(A[0], A[1] + (B[1] - A[1]) * up, 1.5, 0, TAU); x.fill(); }
      tags.push({ k: 's' + i, x: A[0], y: B[1], t: q[0] + '  ' + n, c: LAMP, a: .95, f: 500, z: W < 760 ? 14 : 16, pr: 8, gap: 9, up: 1 });
    });
    names(tags, dots, ease);
  }
  /* names that never sit on one another; one with no room waits */
  var SIDES = [[1, 0], [-1, 0], [.25, -1], [-.25, 1], [1, -1], [-1, -1], [1, 1], [-1, 1]];
  function names(list, dots, ease) {
    var c = el.getBoundingClientRect(), boxes = [].map.call(hero.querySelectorAll('[data-keep]'), function (q) { var b = q.getBoundingClientRect(); return [b.left - c.left - 6, b.top - c.top - 4, b.right - c.left + 6, b.bottom - c.top + 4]; });
    list.sort(function (a, b) { return b.pr - a.pr; }).forEach(function (q) {
      x.font = q.f + ' ' + q.z + "px 'Barlow Condensed',system-ui,sans-serif"; var w = x.measureText(q.t).width + 2, h = q.z + 1, was = labs[q.k] || (labs[q.k] = { a: 0, i: q.up ? 2 : 0 }), got = null;
      [was.i].concat([0, 1, 2, 3, 4, 5, 6, 7]).some(function (n) {
        var sd = SIDES[n], bx = sd[0] >= 1 ? q.x + q.gap : sd[0] <= -1 ? q.x - q.gap - w : q.x - w / 2 + sd[0] * w * .4, by = q.y - h / 2 + sd[1] * (h / 2 + q.gap);
        if (bx < 4 || bx + w > W - 4 || by < 2 || by + h > H - 2) return false;
        if (boxes.some(function (o) { return bx < o[2] + 4 && bx + w > o[0] - 4 && by < o[3] + 1 && by + h > o[1] - 1; }) || dots.some(function (o) { return (o[0] !== q.x || o[1] !== q.y) && o[0] > bx - 5 && o[0] < bx + w + 5 && o[1] > by - 5 && o[1] < by + h + 5; })) return false;
        got = [bx, by, bx + w, by + h]; was.i = n; return true;
      });
      was.a += ((got ? 1 : 0) - was.a) * (calm ? 1 : .22); if (got) { boxes.push(got); was.b = got; } if (!was.b || was.a < .03) return;
      var al = q.a * was.a * ease; x.textBaseline = 'middle'; x.lineWidth = 3.5; x.strokeStyle = 'rgba(4,14,28,' + (.7 * al).toFixed(3) + ')'; x.strokeText(q.t, was.b[0] + 1, was.b[1] + h / 2 + 1); x.fillStyle = ink(q.c, al); x.fillText(q.t, was.b[0] + 1, was.b[1] + h / 2 + 1);
    });
  }

  /* the figures under it */
  var two = function (n) { return (n < 10 ? '0' : '') + n; }, DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], said = '';
  function tell() {
    var i = new Date(T + IST), l = out_(T), n = l.reduce(function (a, o) { return a + o.r.crew; }, 0) + D.sites.reduce(function (a, s) { return a + here(s, T); }, 0), tm = two(i.getUTCHours()) + ':' + two(i.getUTCMinutes()), day = DN[i.getUTCDay()] + ' ' + i.getUTCDate() + ' ' + MN[i.getUTCMonth()];
    if (said === tm + day) return; said = tm + day; out.t.textContent = tm; out.d.textContent = day; out.tr.textContent = l.length; out.pe.textContent = n; out.wa.textContent = '₹' + earned(T).toLocaleString('en-IN');
    range.setAttribute('aria-valuetext', day + ', ' + tm);
  }
  function frame(t) {
    raf = requestAnimationFrame(frame); if (!seen || document.hidden) return;
    if (!run && t - born > 2500 && t - last < (cheap ? 160 : 40)) return; if (cheap && t - last < 32) return;
    last = t; if (el.clientWidth !== W || el.clientHeight !== H) size();
    if (run) { var k = Math.min(1, (t - run.at) / run.ms); T = run.from + (NOW - run.from) * k; range.value = 1440 - (NOW - T) / MIN; if (k >= 1) stop(); fill(); } else if (+range.value >= +range.max) T = Date.now();
    draw(t); tell();
  }
  function fill() { range.style.setProperty('--p', (range.value / range.max * 100) + '%'); }
  function stop() { run = null; play.textContent = 'Play the day'; }
  function go() { NOW = Date.now(); run = { at: performance.now(), from: NOW - DAY, ms: 13000 }; play.textContent = 'Stop'; }
  range.addEventListener('input', function () { stop(); NOW = Date.now(); T = NOW - (range.max - range.value) * MIN; fill(); if (calm) { draw(0); tell(); } });
  play.addEventListener('click', function () { if (run) { stop(); } else if (!calm) go(); });

  function begin(d) {
    D = d; D.runs.forEach(function (r) { r.w = r.route.map(function (p) { return [wx(p[1]), wy(p[0]), p[2]]; }); });
    size(); born = performance.now(); hero.classList.add('lit'); tell(); fill();
    if (calm) { play.hidden = true; draw(0); addEventListener('resize', function () { size(); draw(0); }); return; }
    if (window.IntersectionObserver) new IntersectionObserver(function (l) { seen = l[l.length - 1].isIntersecting; }).observe(el);
    go(); raf = requestAnimationFrame(frame);
  }
  var get = function () { fetch('/assets/stage.json').then(function (r) { return r.json(); }).then(function (d) { (document.fonts && document.fonts.load ? document.fonts.load("600 16px 'Barlow Condensed'") : Promise.resolve()).then(function () { begin(d); }, function () { begin(d); }); }, function () {}); };
  if (document.readyState === 'complete') get(); else addEventListener('load', get);
})();
