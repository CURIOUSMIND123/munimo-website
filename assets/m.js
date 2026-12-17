/* munimo.online — everything that moves. Dependency-free. The page reads the
   same without it; prefers-reduced-motion keeps every animation still. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(pointer: fine)').matches;
  var inr = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };

  /* ── header, menu, phone action bar ── */
  var hd = $('.hd'), abar = $('.abar'), lastY = 0;
  addEventListener('scroll', function () {
    var y = scrollY;
    if (hd) { hd.classList.toggle('sc', y > 10); hd.classList.toggle('up', y > 400 && y > lastY && !document.querySelector('.mnav.open')); }
    if (abar) abar.classList.toggle('on', y > 500);
    lastY = y;
  }, { passive: true });
  var mb = $('.menu-b'), mn = $('.mnav');
  if (mb && mn) mb.addEventListener('click', function () { var o = mn.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });

  /* ── videos that play themselves: only on screen, never under reduced motion, always with Pause ── */
  $$('[data-loop]').forEach(function (el) {
    var v = $('video', el), btn = $('[data-loop-toggle]', el), snd = $('[data-sound]', el);
    if (!v) return;
    var st = { seen: false, held: still };
    var sync = function () {
      var run = st.seen && !st.held;
      el.classList.toggle('is-running', run);
      if (run) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
      if (btn) btn.textContent = st.held ? 'Play' : 'Pause';
    };
    if (btn) btn.addEventListener('click', function () { st.held = !st.held; sync(); });
    if (snd) snd.addEventListener('click', function () { v.muted = false; v.controls = true; v.currentTime = 0; st.held = false; el.classList.add('sound'); sync(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { st.seen = es[0].isIntersecting; sync(); }, { rootMargin: '300px 0px' }).observe(el);
    else { st.seen = true; sync(); }
  });

  /* ── headlines rise word by word; sections reveal ── */
  $$('[data-split]').forEach(function (h) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
            var o = document.createElement('span'); o.className = 'w'; var t = document.createElement('span'); t.textContent = w;
            t.style.transitionDelay = (i++ * 70) + 'ms'; o.appendChild(t); f.appendChild(o);
          });
          n.parentNode.replaceChild(f, n);
        } else if (n.nodeType === 1) walk(n);
      });
    })(h);
  });
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  $$('.rv,[data-split],.shot-hero .frame,.survey').forEach(function (el) { if (io && !still) io.observe(el); else el.classList.add('in'); });

  /* ── count-up ── */
  $$('[data-count]').forEach(function (el) {
    var to = +el.dataset.count, suf = el.dataset.suf || '';
    if (still || !io) return;
    var o = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; o.disconnect();
      var t0 = performance.now();
      (function step(t) { var p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suf : ''); if (p < 1) requestAnimationFrame(step); })(t0);
    }); o.observe(el);
  });

  /* ── hero: a rail network with trains of light running on it ── */
  var cv = $('#net');
  if (cv && cv.getContext) {
    var cx = cv.getContext('2d'), W, H, D = Math.min(2, devicePixelRatio || 1), nodes = [], edges = [], pulses = [], seed = 7;
    var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    var build = function () {
      W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; cx.setTransform(D, 0, 0, D, 0, 0);
      seed = 7; nodes = []; edges = []; pulses = [];
      var n = Math.round(Math.min(70, W * H / 16000));
      for (var i = 0; i < n; i++) nodes.push({ x: rnd() * W, y: rnd() * H, big: rnd() < .14 });
      nodes.forEach(function (a, i) {
        var near = nodes.map(function (b, j) { return { j: j, d: Math.hypot(a.x - b.x, a.y - b.y) }; }).filter(function (x) { return x.j !== i; }).sort(function (p, q) { return p.d - q.d; }).slice(0, 2);
        near.forEach(function (x) { if (x.d < 260 && !edges.some(function (e) { return (e[0] === x.j && e[1] === i); })) edges.push([i, x.j]); });
      });
      for (var k = 0; k < Math.min(18, edges.length); k++) pulses.push({ e: Math.floor(rnd() * edges.length), t: rnd(), v: .0025 + rnd() * .004, amber: rnd() < .25 });
    };
    var draw = function () {
      cx.clearRect(0, 0, W, H);
      cx.lineWidth = 1; cx.strokeStyle = 'rgba(45,212,163,.11)'; cx.beginPath();
      edges.forEach(function (e) { var a = nodes[e[0]], b = nodes[e[1]]; cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); }); cx.stroke();
      nodes.forEach(function (p) { cx.fillStyle = p.big ? 'rgba(45,212,163,.55)' : 'rgba(232,255,245,.18)'; cx.beginPath(); cx.arc(p.x, p.y, p.big ? 2.6 : 1.4, 0, 6.3); cx.fill(); });
      pulses.forEach(function (p) {
        var e = edges[p.e]; if (!e) return; var a = nodes[e[0]], b = nodes[e[1]];
        var x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t;
        var g = cx.createRadialGradient(x, y, 0, x, y, 14); var c = p.amber ? '255,184,28' : '45,212,163';
        g.addColorStop(0, 'rgba(' + c + ',.9)'); g.addColorStop(1, 'rgba(' + c + ',0)');
        cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, 14, 0, 6.3); cx.fill();
        p.t += p.v; if (p.t > 1) { p.t = 0; p.e = Math.floor(Math.random() * edges.length); }
      });
    };
    var on = true, loop = function () { if (on) draw(); if (!still) requestAnimationFrame(loop); };
    build(); draw(); if (!still) requestAnimationFrame(loop);
    addEventListener('resize', function () { build(); draw(); });
    if (io) new IntersectionObserver(function (es) { on = es[0].isIntersecting; }).observe(cv);
  }

  /* ── the live phone: tilts with the pointer; proof chips land one by one ── */
  var stage = $('#stage'), ph = $('#ph');
  if (stage && ph && fine && !still) {
    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      ph.style.setProperty('--ry', (x * 26) + 'deg'); ph.style.setProperty('--rx', (-y * 18) + 'deg');
    });
    stage.addEventListener('pointerleave', function () { ph.style.removeProperty('--ry'); ph.style.removeProperty('--rx'); });
  }
  var chips = $$('.chip');
  if (chips.length) {
    if (still) chips.forEach(function (c) { c.classList.add('on'); });
    else (function cycle() {
      chips.forEach(function (c, i) { setTimeout(function () { c.classList.add('on'); }, 600 + i * 900); });
      setTimeout(function () { chips.forEach(function (c) { c.classList.remove('on'); }); setTimeout(cycle, 700); }, 600 + chips.length * 900 + 3600);
    })();
  }

  /* ── the 3-minute recording: loads only when he presses play ── */
  $$('.vid').forEach(function (v) {
    var go = function () {
      if (v.classList.contains('playing')) return;
      var el = document.createElement('video'); el.src = v.dataset.src; el.controls = true; el.playsInline = true; el.autoplay = true; el.muted = true;
      el.setAttribute('aria-label', v.getAttribute('aria-label') || 'Product recording');
      var img = $('img', v); v.replaceChild(el, img); v.classList.add('playing'); v.removeAttribute('role'); v.removeAttribute('tabindex');
      var p = el.play(); if (p && p.catch) p.catch(function () {});
    };
    v.addEventListener('click', go);
    v.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });

  /* ── the YouTube film: loads only when pressed ── */
  $$('.film').forEach(function (v) {
    var go = function () {
      if (v.classList.contains('playing')) return;
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + v.dataset.yt + '?autoplay=1&rel=0&playsinline=1';
      f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.title = 'The Munimo film';
      v.appendChild(f); v.classList.add('playing'); v.removeAttribute('role'); v.removeAttribute('tabindex');
    };
    v.addEventListener('click', go);
    v.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });

  /* ── try to cheat it ── */
  var scr = $('#screen');
  if (scr) {
    var got = $('#got'), caught = {}, timer;
    $$('.try').forEach(function (b) {
      b.addEventListener('click', function () {
        clearTimeout(timer);
        $$('.try').forEach(function (x) { x.classList.toggle('on', x === b); });
        scr.classList.add('busy');
        $$('.sim', scr).forEach(function (s) { s.classList.remove('on', 'bad'); $('.verdict', s).classList.remove('on'); });
        var s = $('.sim[data-s="' + b.dataset.t + '"]', scr); s.classList.add('on');
        if (innerWidth < 980) scr.scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' });
        var pin = $('.pin', s), far = $('.far', s);
        if (pin && !still) { pin.style.transition = 'none'; pin.style.transform = 'translate(-150px,130px)'; far.style.opacity = 0;
          requestAnimationFrame(function () { requestAnimationFrame(function () { pin.style.transition = 'transform 1.2s cubic-bezier(.23,1,.32,1)'; pin.style.transform = ''; far.style.transition = 'opacity .4s 1s'; far.style.opacity = 1; }); }); }
        timer = setTimeout(function () {
          s.classList.add('bad'); $('.verdict', s).classList.add('on');
          var l = $('.lbl', s); if (l) l.textContent = 'NO MATCH';
          caught[b.dataset.t] = 1; b.classList.add('done');
          if (got) got.textContent = '0';
          if (Object.keys(caught).length === 3) { var sc = $('.score'); if (sc) sc.innerHTML = 'Got through: <b>0</b> of 3 — <b>every trick caught.</b>'; }
        }, still ? 50 : 1500);
      });
    });
  }

  /* ── one duty, start to payroll: the train moves as you scroll ── */
  var jr = $('#journey'), rt = $('#rt');
  if (jr && rt && rt.getTotalLength) {
    var L = rt.getTotalLength(), lit = $('#rtl'), trn = $('#trn'), ns = $('#nosig'), steps = $$('.js', jr), hudT = $('#jt'), hudK = $('#jk'), hudP = $('#jp');
    lit.style.strokeDasharray = L; lit.style.strokeDashoffset = L;
    var stns = $$('.stn', jr).map(function (g) {
      var t = +g.dataset.t, pt = rt.getPointAtLength(L * t), NS = 'http://www.w3.org/2000/svg';
      var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); c.setAttribute('r', 8);
      var tx = document.createElementNS(NS, 'text'); tx.setAttribute('x', pt.x); tx.setAttribute('y', pt.y + (+g.dataset.dy)); tx.setAttribute('text-anchor', t === 0 ? 'end' : t === 1 ? 'start' : 'middle'); tx.textContent = g.dataset.name;
      g.appendChild(c); g.appendChild(tx); return { g: g, t: t };
    });
    var START = 18 * 60 + 10, MINS = (2 * 1440 + 13 * 60 + 38) - START;
    var paint = function () {
      var r = jr.getBoundingClientRect(), span = jr.offsetHeight - innerHeight;
      var p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight)));
      lit.style.strokeDashoffset = L * (1 - p);
      var pt = rt.getPointAtLength(L * p); trn.setAttribute('cx', pt.x); trn.setAttribute('cy', pt.y);
      stns.forEach(function (s) { s.g.classList.toggle('on', p >= s.t - .001); });
      steps.forEach(function (s) { s.classList.toggle('on', p >= +s.dataset.at); });
      if (ns) ns.classList.toggle('on', p > .35 && p < .7);
      var m = START + Math.round(MINS * p), d = Math.floor(m / 1440) + 1, hh = Math.floor(m % 1440 / 60), mm = m % 60;
      hudT.textContent = 'Day ' + d + ' · ' + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
      hudK.textContent = Math.round(2400 * p).toLocaleString('en-IN') + ' km';
      hudP.textContent = p >= .96 ? '₹1,800 · 3 days' : '₹0';
    };
    addEventListener('scroll', function () { requestAnimationFrame(paint); }, { passive: true });
    addEventListener('resize', paint); paint();
  }

  /* ── price: one slider, one number ── */
  $$('[data-pz]').forEach(function (z) {
    var S = JSON.parse(z.dataset.pz), r = $('.range', z), mode = 'm';
    var o = function (k) { return $('[data-o="' + k + '"]', z); };
    var q = function (w) {
      var s = S.find(function (x) { return w <= x.max; }) || S[S.length - 1];
      var m = Math.max(s.mf, w * s.mr), y = Math.max(s.yf, w * s.yr * 12);
      return { s: s, m: m, y: y, l: s.lic };
    };
    var big = o('big');
    var draw = function () {
      var w = +r.value, x = q(w);
      r.style.setProperty('--p', ((w - r.min) / (r.max - r.min) * 100) + '%');
      o('w').textContent = w.toLocaleString('en-IN') + (w >= 1500 ? '+' : '');
      o('em-m').textContent = inr(x.m) + '/mo'; o('em-y').textContent = 'save ' + inr(x.m * 12 - x.y); o('em-l').textContent = inr(x.l) + ' once';
      var amt, unit, day = '', setup;
      if (mode === 'm') { amt = x.m; unit = '/month'; day = '≈ ₹' + (x.m / w / 30).toFixed(2) + ' per worker a day (₹' + Math.round(x.m / w) + ' a worker a month)'; }
      if (mode === 'y') { amt = x.y; unit = '/year'; day = inr(x.m * 12 - x.y) + ' less than paying monthly'; }
      if (mode === 'l') { amt = x.l; unit = ' once'; day = 'Yours for ever'; }
      big.innerHTML = inr(amt) + '<small>' + unit + '</small>';
      o('gst').innerHTML = '<b>' + inr(amt * 1.18) + '</b> with GST · every feature included';
      o('day').textContent = day;
      setup = mode === 'l' ? 'From year 2, support and updates: ' + inr(x.s.amc) + ' a year (' + inr(x.s.amc * 1.18) + ' with GST).'
        : 'Plus a one-time setup of ' + inr(x.s.setup) + ' (' + inr(x.s.setup * 1.18) + ' with GST). ' + x.s.name + ' plan.';
      o('setup').textContent = setup;
      if (!still) { big.classList.remove('bump'); void big.offsetWidth; big.classList.add('bump'); setTimeout(function () { big.classList.remove('bump'); }, 250); }
    };
    r.addEventListener('input', draw);
    $$('.marks button', z).forEach(function (b) { b.addEventListener('click', function () { r.value = b.dataset.w; draw(); }); });
    $$('.way', z).forEach(function (b) { b.addEventListener('click', function () { mode = b.dataset.m; $$('.way', z).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); }); });
    draw();
  });

  /* ── enquiry form: sent straight to us, never through a mail app ── */
  var LEAD_URL = 'https://live.munimo.online/site-lead';
  var f = $('#lead');
  if (f) {
    var qs = new URLSearchParams(location.search);
    if (qs.get('p') && f.product) { f.product.value = qs.get('p'); }
    var need = function (el) {
      var fld = el.closest('.fld'), v = el.value.trim(), bad = false;
      if (el.name === 'name') bad = !v;
      if (el.name === 'phone') bad = v.replace(/\D/g, '').length < 10;
      if (el.name === 'email') bad = v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
      fld.classList.toggle('bad', bad); return !bad;
    };
    $$('input', f).forEach(function (el) { el.addEventListener('blur', function () { if (el.value) need(el); }); el.addEventListener('input', function () { if (el.closest('.fld.bad')) need(el); }); });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = ['name', 'phone', 'email'].map(function (n) { return f[n] ? need(f[n]) : true; }).every(Boolean);
      if (!ok) { var b = $('.fld.bad input', f); if (b) b.focus(); return; }
      var btn = $('button[type=submit]', f), msg = $('.form-msg', f);
      btn.disabled = true; var label = btn.innerHTML; btn.textContent = 'Sending…'; msg.textContent = '';
      var data = {}; $$('input,select,textarea', f).forEach(function (el) { if (el.name) data[el.name] = el.value; });
      data.page = location.pathname;
      fetch(LEAD_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.success, j: j }; }); })
        .then(function (x) {
          if (!x.ok) throw new Error((x.j && x.j.error) || 'x');
          f.style.display = 'none'; var s = $('.sent'); if (s) { s.style.display = 'block'; $('.sent-name').textContent = data.name.split(' ')[0]; }
        })
        .catch(function (err) {
          btn.disabled = false; btn.innerHTML = label;
          msg.innerHTML = (err.message && err.message !== 'x' && err.message !== 'Failed to fetch') ? err.message
            : 'It did not go through. Please call <a class="link" href="tel:+919599942248">+91 95999 42248</a> — we pick up.';
        });
    });
  }
})();
