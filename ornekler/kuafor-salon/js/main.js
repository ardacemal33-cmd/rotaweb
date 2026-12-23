(function () {
  'use strict';
  var WA = '905000000000';
  var doc = document.documentElement;
  doc.classList.add('js');
  var azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Üst menü
  var ust = document.querySelector('.ust');
  function ustGuncelle() { if (ust) ust.classList.toggle('dolu', window.scrollY > 40); }
  ustGuncelle();
  window.addEventListener('scroll', ustGuncelle, { passive: true });

  var dugme = document.querySelector('.menu-dugme');
  if (dugme) {
    dugme.addEventListener('click', function () {
      var acik = document.body.classList.toggle('menu-acik');
      dugme.setAttribute('aria-expanded', acik ? 'true' : 'false');
      dugme.setAttribute('aria-label', acik ? 'Menüyü kapat' : 'Menüyü aç');
    });
    document.querySelectorAll('.menu a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-acik');
        dugme.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-acik')) {
        document.body.classList.remove('menu-acik');
        dugme.setAttribute('aria-expanded', 'false');
        dugme.focus();
      }
    });
  }

  // Kaydırınca görünme
  var hedefler = document.querySelectorAll('.gel, .maske, .yandan, .sirali');
  if ('IntersectionObserver' in window && !azHareket) {
    var io = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) {
        if (g.isIntersecting) { g.target.classList.add('gorundu'); io.unobserve(g.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    hedefler.forEach(function (h) { io.observe(h); });
  } else {
    hedefler.forEach(function (h) { h.classList.add('gorundu'); });
  }

  // Parallax
  var px = document.querySelectorAll('[data-parallax]');
  if (px.length && !azHareket) {
    var bekliyor = false;
    var calis = function () {
      px.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        var hiz = parseFloat(el.getAttribute('data-parallax')) || 0.15;
        var y = (r.top + r.height / 2 - window.innerHeight / 2) * -hiz;
        el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
      });
      bekliyor = false;
    };
    window.addEventListener('scroll', function () {
      if (!bekliyor) { bekliyor = true; requestAnimationFrame(calis); }
    }, { passive: true });
    calis();
  }

  // Hizmet satırında fareyi izleyen görsel
  var onizleme = document.querySelector('.hizmet-onizleme');
  var inceImlec = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (onizleme && inceImlec && !azHareket) {
    var oImg = onizleme.querySelector('img');
    document.querySelectorAll('.hizmet[data-foto]').forEach(function (s) {
      s.addEventListener('mouseenter', function () {
        oImg.src = s.getAttribute('data-foto');
        onizleme.classList.add('gorunur');
      });
      s.addEventListener('mouseleave', function () { onizleme.classList.remove('gorunur'); });
      s.addEventListener('mousemove', function (e) {
        onizleme.style.left = (e.clientX + 150) + 'px';
        onizleme.style.top = e.clientY + 'px';
      });
    });
  }

  // Ekip kaydırma düğmeleri
  var serit = document.querySelector('.ekip-serit');
  document.querySelectorAll('[data-kaydir]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!serit) return;
      var yon = b.getAttribute('data-kaydir') === 'ileri' ? 1 : -1;
      serit.scrollBy({ left: yon * serit.clientWidth * 0.7, behavior: azHareket ? 'auto' : 'smooth' });
    });
  });

  // Bugünün saatini vurgula
  var gun = new Date().getDay();
  var satir = document.querySelector('.saatler tr[data-gun="' + gun + '"]');
  if (satir) satir.classList.add('bugun');

  // Galeri filtre
  var kutular = Array.prototype.slice.call(document.querySelectorAll('.masonry button'));
  document.querySelectorAll('.filtreler .hap').forEach(function (f) {
    f.addEventListener('click', function () {
      var etiket = f.getAttribute('data-filtre');
      document.querySelectorAll('.filtreler .hap').forEach(function (x) { x.setAttribute('aria-pressed', x === f ? 'true' : 'false'); });
      kutular.forEach(function (k) {
        k.hidden = !(etiket === 'tumu' || k.getAttribute('data-etiket') === etiket);
      });
    });
  });

  // Tam ekran görüntüleyici
  var lb = document.querySelector('.lightbox');
  if (lb && kutular.length) {
    var lbImg = lb.querySelector('img');
    var lbYazi = lb.querySelector('.lb-yazi');
    var simdiki = 0, sonOdak = null;
    var gorunenler = function () { return kutular.filter(function (k) { return !k.hidden; }); };
    var goster = function (i) {
      var liste = gorunenler();
      simdiki = (i + liste.length) % liste.length;
      var k = liste[simdiki];
      var img = k.querySelector('img');
      lbImg.src = k.getAttribute('data-buyuk');
      lbImg.alt = img.alt;
      lbYazi.textContent = img.alt + ' — ' + (simdiki + 1) + ' / ' + liste.length;
    };
    var kapat = function () {
      lb.classList.remove('acik');
      document.body.style.overflow = '';
      if (sonOdak) sonOdak.focus();
    };
    kutular.forEach(function (k) {
      k.addEventListener('click', function () {
        sonOdak = k;
        goster(gorunenler().indexOf(k));
        lb.classList.add('acik');
        document.body.style.overflow = 'hidden';
        lb.querySelector('.lb-kapat').focus();
      });
    });
    lb.querySelector('.lb-kapat').addEventListener('click', kapat);
    lb.querySelector('.lb-onceki').addEventListener('click', function () { goster(simdiki - 1); });
    lb.querySelector('.lb-sonraki').addEventListener('click', function () { goster(simdiki + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) kapat(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('acik')) return;
      if (e.key === 'Escape') kapat();
      if (e.key === 'ArrowLeft') goster(simdiki - 1);
      if (e.key === 'ArrowRight') goster(simdiki + 1);
      if (e.key === 'Tab') {
        var odaklar = lb.querySelectorAll('button');
        var ilk = odaklar[0], son = odaklar[odaklar.length - 1];
        if (e.shiftKey && document.activeElement === ilk) { e.preventDefault(); son.focus(); }
        else if (!e.shiftKey && document.activeElement === son) { e.preventDefault(); ilk.focus(); }
      }
    });
  }

  // Form -> WhatsApp mesajı
  var form = document.querySelector('form[data-whatsapp]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var d = new FormData(form);
      var m = 'Merhaba, randevu almak istiyorum.\n' +
        'Ad: ' + d.get('ad') + '\n' +
        'Telefon: ' + d.get('telefon') + '\n' +
        'Hizmet: ' + d.get('hizmet') + '\n' +
        (d.get('tarih') ? 'İstediğim gün: ' + d.get('tarih') + '\n' : '') +
        (d.get('mesaj') ? 'Not: ' + d.get('mesaj') : '');
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(m), '_blank', 'noopener');
    });
  }
})();
