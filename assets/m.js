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
      fetch(LEAD_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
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
