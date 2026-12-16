/* Munimo site — small, dependency-free. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var LEAD_URL = 'https://live.munimo.online/site-lead';

  // header border once scrolled; phone action bar after the hero
  var hd = $('.hd'), bar = $('.abar');
  function onScroll() { var y = window.scrollY; if (hd) hd.classList.toggle('sc', y > 4); if (bar) bar.classList.toggle('on', y > 520); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // mobile menu, grows from its button
  var mb = $('.menu-b'), mn = $('.mnav');
  if (mb && mn) {
    mb.addEventListener('click', function () { var o = !mn.classList.contains('open'); mn.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); });
    document.addEventListener('click', function (e) { if (mn.classList.contains('open') && !mn.contains(e.target) && !mb.contains(e.target)) { mn.classList.remove('open'); mb.setAttribute('aria-expanded', false); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { mn.classList.remove('open'); mb.setAttribute('aria-expanded', false); } });
  }

  // reveal
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('.rv,.shot-hero').forEach(function (el) { io.observe(el); });
  } else $$('.rv,.shot-hero').forEach(function (el) { el.classList.add('in'); });

  // pricing: monthly / yearly / one-time, everything quoted with GST shown
  var inr = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
  $$('[data-seg]').forEach(function (seg) {
    var grp = seg.getAttribute('data-seg');
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      $$('button', seg).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var mode = b.getAttribute('data-mode');
      $$('[data-g="' + grp + '"] [data-p]').forEach(function (el) {
        var d = JSON.parse(el.getAttribute('data-p')); var v = d[mode];
        $('.amt', el).textContent = inr(v[0]); $('.per', el).textContent = v[1];
        var t = $('.tot', el); if (t) t.textContent = v[2] || '';
      });
    });
  });
  var calc = $('#calc');
  if (calc) {
    var S = JSON.parse(calc.getAttribute('data-slabs')), r = $('input', calc);
    var paint = function () {
      var n = +r.value, s = S.find(function (x) { return n <= x.max; }) || S[S.length - 1];
      var m = Math.max(s.monthFloor, n * s.monthRate), y = Math.max(s.yearFloor, n * s.yearRate * 12);
      $('#c-n').textContent = n.toLocaleString('en-IN'); $('#c-s').textContent = s.name;
      $('#c-m').textContent = inr(m); $('#c-mg').textContent = inr(m * 1.18);
      $('#c-y').textContent = inr(y); $('#c-yg').textContent = inr(y * 1.18);
      $('#c-pw').textContent = inr(y / 12 / n); $('#c-set').textContent = inr(s.setup);
      $('#c-sv').textContent = m * 12 - y > 0 ? inr(m * 12 - y) : '—';
    };
    r.addEventListener('input', paint); paint();
  }

  // enquiry form: sent straight to us, never through a mail app
  var f = $('#lead');
  if (f) {
    var q = new URLSearchParams(location.search);
    if (q.get('p') && f.product) { f.product.value = q.get('p'); }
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

/* ── Studio motion. Everything here is decoration: the page reads the same without it. ── */
(function () {
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(pointer: fine)').matches;
  document.body.classList.add('page-in');

  // header hides on the way down, returns on the way up
  var hd = document.querySelector('.hd'), lastY = 0;
  window.addEventListener('scroll', function () { var y = scrollY; if (hd) hd.classList.toggle('up', y > 300 && y > lastY && !document.querySelector('.mnav.open')); lastY = y; }, { passive: true });

  // headline: every word rises out of its own mask, one after another
  $$('[data-split]').forEach(function (h) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var f = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return; if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
            var o = document.createElement('span'); o.className = 'sw'; var s = document.createElement('span');
            s.textContent = w; s.style.transitionDelay = (0.08 + i++ * 0.07) + 's'; o.appendChild(s); f.appendChild(o);
          });
          n.parentNode.replaceChild(f, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    })(h);
    requestAnimationFrame(function () { requestAnimationFrame(function () { h.classList.add('sw-in'); }); });
  });

  // stagger reveals inside a group
  $$('.bento,.steps,.prods,.plans,.stats').forEach(function (g) { $$('.rv', g).forEach(function (el, k) { el.style.setProperty('--d', (k * 0.07) + 's'); }); });

  if (!still && fine) {
    // magnetic buttons
    $$('.btn-p,.btn-g,.btn-lg').forEach(function (b) {
      b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * 0.18) + 'px,' + ((e.clientY - r.top - r.height / 2) * 0.28) + 'px)'; });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
    // spotlight follows the pointer across cards
    document.addEventListener('pointermove', function (e) { var c = e.target.closest && e.target.closest('.card'); if (!c) return; var r = c.getBoundingClientRect(); c.style.setProperty('--x', (e.clientX - r.left) + 'px'); c.style.setProperty('--y', (e.clientY - r.top) + 'px'); }, { passive: true });
  }

  // count up when seen
  var countIO = 'IntersectionObserver' in window && new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; countIO.unobserve(e.target);
      var el = e.target, to = +el.getAttribute('data-count'), suf = el.getAttribute('data-suf') || '', t0 = performance.now(), D = 1600;
      if (still) { el.textContent = to.toLocaleString('en-IN') + suf; return; }
      (function step(t) { var p = Math.min(1, (t - t0) / D), v = Math.round(to * (1 - Math.pow(1 - p, 4))); el.textContent = v.toLocaleString('en-IN') + suf; if (p < 1) requestAnimationFrame(step); })(t0);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach(function (el) { if (countIO) countIO.observe(el); });

  // scroll story: the picture follows the paragraph being read
  var story = document.querySelector('.story');
  if (story && 'IntersectionObserver' in window) {
    var steps = $$('.story-txt>div', story), pics = $$('.story-pic .frame', story);
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) return; var k = steps.indexOf(e.target);
        steps.forEach(function (s, j) { s.classList.toggle('on', j === k); }); pics.forEach(function (p, j) { p.classList.toggle('on', j === k); }); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(function (s) { sio.observe(s); });
  }

  // the segmented control's pill glides to the chosen option
  $$('.seg').forEach(function (seg) {
    var bg = document.createElement('span'); bg.className = 'pillbg'; seg.insertBefore(bg, seg.firstChild);
    var place = function () { var b = seg.querySelector('[aria-pressed=true]'); if (!b) return; bg.style.left = b.offsetLeft + 'px'; bg.style.width = b.offsetWidth + 'px'; };
    seg.addEventListener('click', function () { setTimeout(place, 0); }); window.addEventListener('resize', place); setTimeout(place, 50);
  });

  // split-flap departure board
  var board = document.querySelector('.board');
  if (board) {
    var ROWS = JSON.parse(board.getAttribute('data-rows')), rowsEl = $$('.b-row', board), CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ✓';
    var clock = board.querySelector('.b-clock');
    var tick = function () { if (clock) clock.textContent = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }) + ' IST'; };
    tick(); setInterval(tick, 15000);
    var paint = function (cell, text, w, animate) {
      text = String(text).toUpperCase().padEnd(w).slice(0, w);
      if (!cell.firstChild) for (var i = 0; i < w; i++) { var s = document.createElement('span'); s.className = 'fl'; s.textContent = ' '; cell.appendChild(s); }
      $$('.fl', cell).forEach(function (f, i) {
        var want = text[i]; if (f.textContent === want) return;
        if (!animate || still) { f.textContent = want; return; }
        var n = 3 + Math.floor(Math.random() * 6), k = 0;
        (function flip() { f.classList.remove('f'); void f.offsetWidth; f.classList.add('f');
          f.textContent = k++ < n ? CH[Math.floor(Math.random() * CH.length)] : want; if (k <= n) setTimeout(flip, 70); })();
      });
    };
    var W = [6, 18, 3, 9], start = 0;
    var show = function (animate) {
      rowsEl.forEach(function (r, i) {
        var d = ROWS[(start + i) % ROWS.length], cells = $$('span[data-c]', r);
        cells.forEach(function (c, j) { setTimeout(function () { paint(c, d[j], W[j], animate); }, animate ? i * 140 + j * 60 : 0); });
        r.classList.toggle('ok', /PROVEN/.test(d[3]));
      });
    };
    show(false);
    var bio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { board._vis = es[0].isIntersecting; }) : null;
    if (bio) bio.observe(board); else board._vis = true;
    setTimeout(function () { show(true); }, 400);
    setInterval(function () {
      if (!board._vis || document.hidden) return;
      var d = ROWS[start % ROWS.length]; // the top row's duty is checked, then the board moves on
      if (!/PROVEN/.test(d[3])) { d[3] = 'PROVEN ✓'; } else { start = (start + 1) % ROWS.length; ROWS.forEach(function (r) { if (Math.random() < .3 && r !== d) r[3] = r[3] === 'PROVEN ✓' ? 'ON DUTY' : r[3]; }); }
      show(true);
    }, 3200);
  }
})();
