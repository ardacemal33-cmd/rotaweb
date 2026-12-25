(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var header = document.querySelector('.site-header');
  function ustDurum() { if (header) header.classList.toggle('dolu', window.scrollY > 30); }
  ustDurum();
  window.addEventListener('scroll', ustDurum, { passive: true });

  var panel = document.getElementById('panel');
  var acBtn = document.querySelector('.menu-dugme');
  if (panel && acBtn) {
    var kapat = panel.querySelector('.panel-kapat');
    var ac = function () {
      panel.classList.add('acik'); panel.removeAttribute('aria-hidden');
      acBtn.setAttribute('aria-expanded', 'true'); document.body.classList.add('kilit');
      setTimeout(function () { kapat.focus(); }, 50);
    };
    var kp = function () {
      panel.classList.remove('acik'); panel.setAttribute('aria-hidden', 'true');
      acBtn.setAttribute('aria-expanded', 'false'); document.body.classList.remove('kilit'); acBtn.focus();
    };
    acBtn.addEventListener('click', ac);
    kapat.addEventListener('click', kp);
    panel.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', kp); });
    document.addEventListener('keydown', function (e) {
      if (!panel.classList.contains('acik')) return;
      if (e.key === 'Escape') kp();
      if (e.key === 'Tab') {
        var f = panel.querySelectorAll('a,button'); var ilk = f[0], son = f[f.length - 1];
        if (e.shiftKey && document.activeElement === ilk) { e.preventDefault(); son.focus(); }
        else if (!e.shiftKey && document.activeElement === son) { e.preventDefault(); ilk.focus(); }
      }
    });
  }

  var hedefler = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !azHareket) {
    var io = new IntersectionObserver(function (g) {
      g.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('gorunur'); io.unobserve(x.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    hedefler.forEach(function (h) { io.observe(h); });
  } else {
    hedefler.forEach(function (h) { h.classList.add('gorunur'); });
  }

  var yil = document.querySelector('[data-yil]');
  if (yil) yil.textContent = new Date().getFullYear();
})();
