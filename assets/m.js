/* munimo.online: what answers a press. Nothing here is needed to read a page. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var inr = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };

  /* ── menus and the bar at the bottom of a phone ── */
  var abar = $('.abar');
  if (abar) addEventListener('scroll', function () { abar.classList.toggle('on', scrollY > 500); }, { passive: true });
  function menu(button, panel, show) {
    var b = $(button), p = $(panel); if (!b || !p) return;
    var on = function () { return b.getAttribute('aria-expanded') === 'true'; };
    var set = function (o) { b.setAttribute('aria-expanded', o); show(o, p); };
    b.addEventListener('click', function () { set(!on()); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && on()) { set(false); b.focus(); } });
    document.addEventListener('click', function (e) { if (on() && !b.contains(e.target) && (!p.contains(e.target) || e.target.closest('a'))) set(false); });
  }
  menu('.menu-b', '.mnav', function (o, p) { p.classList.toggle('open', o); document.documentElement.style.overflow = o ? 'hidden' : ''; });
  menu('.nav button', '.pm', function (o, p) { p.hidden = !o; });

  /* ── tabs: one picture at a time ── */
  $$('[role=tablist]').forEach(function (l) {
    var t = $$('[role=tab]', l);
    var pick = function (b, focus) {
      t.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
      if (focus) b.focus();
    };
    t.forEach(function (b, i) {
      b.addEventListener('click', function () { pick(b); });
      b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); pick(t[(i + d + t.length) % t.length], true); } });
    });
  });

  /* ── recordings that play by themselves: only on screen, never under reduced motion, always with Pause ── */
  $$('[data-loop]').forEach(function (el) {
    var v = $('video', el), btn = $('[data-loop-toggle]', el), snd = $('[data-sound]', el), st = { seen: false, held: still };
    var sync = function () {
      if (st.seen && !st.held) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
      if (btn) btn.textContent = st.held ? 'Play' : 'Pause';
    };
    if (btn) btn.addEventListener('click', function () { st.held = !st.held; sync(); });
    if (snd) snd.addEventListener('click', function () { v.muted = false; v.controls = true; v.currentTime = 0; st.held = false; el.classList.add('sound'); sync(); });
    new IntersectionObserver(function (es) { st.seen = es[es.length - 1].isIntersecting; sync(); }, { rootMargin: '120px 0px' }).observe(el);
  });

  /* ── the film on YouTube: nothing is asked of YouTube until it is pressed ── */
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

  /* ── ask Munimo AI: the question is typed, the real answer stands under it ── */
  $$('.ask').forEach(function (z) {
    var said = $('.said', z), bs = $$('.qs button', z), as = $$('.a', z), box = $('.ans', z), timer;
    bs.forEach(function (b, i) {
      b.addEventListener('click', function () {
        clearInterval(timer);
        bs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        as.forEach(function (a) { a.hidden = true; });
        var q = b.textContent.trim(), n = 0;
        var show = function () { clearInterval(timer); said.textContent = q; said.classList.remove('typing'); as[i].hidden = false; };
        if (innerWidth < 992) box.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' });
        if (still) { show(); return; }
        said.textContent = ''; said.classList.add('typing');
        timer = setInterval(function () { n += 2; said.textContent = q.slice(0, n); if (n >= q.length) show(); }, 34);
      });
    });
  });

  /* ── one of several: the pressed button's own panel is shown ── */
  $$('.pl').forEach(function (z) {
    var bs = $$('.pl-s button', z), ds = $$('.pl-d > div', z);
    bs.forEach(function (b, i) { b.addEventListener('click', function () {
      bs.forEach(function (x, k) { x.setAttribute('aria-pressed', x === b); ds[k].hidden = k !== i; });
      if (innerWidth < 992) $('.pl-d', z).scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
    }); });
  });

  /* ── the story: on a wide screen the picture stays and changes with the words beside it ── */
  $$('[data-story]').forEach(function (z) {
    var st = $$('.st', z); z.classList.add('live');
    var ts = $$('.st-t', z), io = new IntersectionObserver(function () {
      var on = 0; ts.forEach(function (t, i) { if (t.getBoundingClientRect().top < innerHeight / 2) on = i; });
      st.forEach(function (x, i) { x.classList.toggle('on', i === on); });
    }, { rootMargin: '-50% 0px -49% 0px' });
    ts.forEach(function (t) { io.observe(t); });
  });

  /* ── the cash book: pick a line, it fills its card; Save puts it in the book ── */
  $$('[data-book]').forEach(function (z) {
    var L = JSON.parse(z.dataset.book), l = L[0], line = $('.bk-line', z), save = $('[data-save]', z), tot = $('[data-total]', z), list = $('.bk-r', z), timer;
    var o = function (k) { return $('[data-o="' + k + '"]', z); }, bs = $$('.bk-try button', z), KS = ['amt', 'head', 'name', 'acc'];
    var put = function (el, k, v) { el.dataset[k] = v; el.textContent = inr(v); };
    var ready = function (y) { save.disabled = !y; };
    $('.bk-try', z).hidden = false; save.hidden = false;
    bs.forEach(function (b, i) { b.addEventListener('click', function () {
      clearInterval(timer); l = L[i]; ready(false); save.textContent = 'Save the entry';
      bs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      o('dir').textContent = l.out ? 'Money out' : 'Money in';
      KS.forEach(function (k) { o(k).textContent = k === 'amt' ? inr(l.amt) : l[k]; o(k).classList.toggle('wait', !still); });
      var n = 0, k = 0;
      if (still) { line.textContent = l.q; ready(true); return; }
      line.textContent = '';
      timer = setInterval(function () {
        if (n < l.q.length) { n += 2; line.textContent = l.q.slice(0, n); return; }
        if (k < 4) { o(KS[k]).classList.remove('wait'); k += 1; return; }
        clearInterval(timer); ready(true);
      }, 38);
    }); });
    save.addEventListener('click', function () {
      var v = l.out ? -l.amt : l.amt, acc = $('[data-acc="' + l.acc + '"]', z), t = +tot.dataset.total + v, li = list.children[0].cloneNode(true);
      put(tot, 'total', t); put(acc, 'v', +acc.dataset.v + v);
      li.className = 'new'; $('time', li).textContent = '30 Dec'; $('span', li).innerHTML = '<b></b>'; $('span b', li).textContent = l.head; $('span', li).append(l.name);
      $('.amt', li).textContent = (l.out ? '−' : '+') + inr(l.amt); $('.amt', li).className = 'amt' + (l.out ? '' : ' in'); $('.bal', li).textContent = inr(t);
      list.prepend(li); list.lastElementChild.remove();
      ready(false); save.textContent = 'Saved. Pick another line';
    });
  });

  /* ── Munimo Hand: one Start, then its story, line by line. It starts by itself once, when seen; STOP stops it ── */
  $$('.job').forEach(function (j) {
    if (still) return;
    var li = $$('.steps li', j), timer, h = $('[data-o=h]', j), p = $('[data-o=p]', j), end = [h.textContent, p.textContent], stop = $('[data-stop]', j), st = $$('[data-start]', j);
    var state = function (s) { j.className = 'job ' + s; };
    var finish = function (s, a, b, c) { clearTimeout(timer); h.textContent = a; p.textContent = b; st[1].textContent = c; state(s); };
    var go = function () {
      clearTimeout(timer); io.disconnect(); state('run'); li.forEach(function (x) { x.classList.remove('on'); });
      var n = 0;
      (function next() { if (n < li.length) { li[n].classList.add('on'); n += 1; timer = setTimeout(next, 620); } else finish('done', end[0], end[1], 'Play it again'); })();
    };
    var io = new IntersectionObserver(function (es) { clearTimeout(timer); if (es[es.length - 1].isIntersecting) timer = setTimeout(go, 2600); }, { threshold: .7 });
    state('wait'); stop.hidden = false; st.forEach(function (b) { b.hidden = false; b.addEventListener('click', go); });
    stop.addEventListener('click', function () { finish('done halt', 'You pressed STOP', 'Nothing more is pressed. What it did so far stands above.', 'Start again'); });
    io.observe(j);
  });

  /* ── price: one slider, one number ── */
  $$('[data-pz]').forEach(function (z) {
    var S = JSON.parse(z.dataset.pz), r = $('.range', z), mode = 'm';
    var o = function (k) { return $('[data-o="' + k + '"]', z); }, big = o('big');
    var draw = function () {
      var w = +r.value, s = S.find(function (x) { return w <= x.max; }) || S[S.length - 1];
      var m = Math.max(s.mf, w * s.mr), y = Math.max(s.yf, w * s.yr * 12), amt, unit, day;
      r.style.setProperty('--p', ((w - r.min) / (r.max - r.min) * 100) + '%');
      o('w').textContent = w.toLocaleString('en-IN') + (w >= 1500 ? '+' : '');
      o('em-m').textContent = inr(m) + '/mo'; o('em-y').textContent = 'save ' + inr(m * 12 - y); o('em-l').textContent = inr(s.lic) + ' once';
      if (mode === 'm') { amt = m; unit = '/month'; day = 'About ₹' + (m / w / 30).toFixed(2) + ' per worker a day (₹' + Math.round(m / w) + ' a worker a month)'; }
      if (mode === 'y') { amt = y; unit = '/year'; day = inr(m * 12 - y) + ' less than paying monthly'; }
      if (mode === 'l') { amt = s.lic; unit = ' once'; day = 'Yours for ever'; }
      big.innerHTML = inr(amt) + '<small>' + unit + '</small>';
      o('gst').innerHTML = '<b>' + inr(amt * 1.18) + '</b> with GST, every feature included';
      o('day').textContent = day;
      o('setup').textContent = mode === 'l' ? 'From year 2, support and updates: ' + inr(s.amc) + ' a year (' + inr(s.amc * 1.18) + ' with GST).'
        : 'Plus a one-time setup of ' + inr(s.setup) + ' (' + inr(s.setup * 1.18) + ' with GST). ' + s.name + ' plan.';
      if (!still) { big.classList.add('bump'); setTimeout(function () { big.classList.remove('bump'); }, 120); }
    };
    r.addEventListener('input', draw);
    $$('.marks button', z).forEach(function (b) { b.addEventListener('click', function () { r.value = b.dataset.w; draw(); }); });
    $$('.way', z).forEach(function (b) { b.addEventListener('click', function () { mode = b.dataset.m; $$('.way', z).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); }); });
    draw();
  });

  /* ── enquiry form: sent straight to us, never through a mail app ── */
  var LEAD_URL = 'https://live.munimo.online/site-lead', f = $('#lead');
  if (!f) return;
  var want = new URLSearchParams(location.search).get('p');
  if (want && $$('option', f.product).some(function (o) { return o.value === want; })) f.product.value = want;
  var need = function (el) {
    var v = el.value.trim(), bad = false;
    if (el.name === 'name') bad = !v;
    if (el.name === 'phone') bad = v.replace(/\D/g, '').length < 10;
    if (el.name === 'email') bad = !!v && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
    el.closest('.fld').classList.toggle('bad', bad); el.setAttribute('aria-invalid', bad);
    return !bad;
  };
  $$('input', f).forEach(function (el) {
    el.addEventListener('blur', function () { if (el.value) need(el); });
    el.addEventListener('input', function () { if (el.closest('.fld.bad')) need(el); });
  });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = ['name', 'phone', 'email'].map(function (n) { return need(f[n]); }).every(Boolean);
    if (!ok) { var b = $('.fld.bad input', f); if (b) b.focus(); return; }
    var btn = $('button[type=submit]', f), msg = $('.form-msg', f), label = btn.textContent, data = {};
    btn.disabled = true; btn.textContent = 'Sending…'; msg.textContent = '';
    $$('input,select,textarea', f).forEach(function (el) { if (el.name) data[el.name] = el.value; });
    data.page = location.pathname;
    fetch(LEAD_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.success) { var x = new Error(j.error || ''); x.said = !!j.error; throw x; } }); })
      .then(function () { f.style.display = 'none'; $('.sent-name').textContent = data.name.split(' ')[0]; $('.sent').style.display = 'block'; })
      .catch(function (err) {
        btn.disabled = false; btn.textContent = label;
        if (err.said) msg.textContent = err.message;
        else msg.innerHTML = 'It did not go through. Please call <a class="link" href="tel:+919599942248">+91 95999 42248</a>, we pick up.';
      });
  });
})();
