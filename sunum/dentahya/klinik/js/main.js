(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA = '905558234343';

  // Üst menü
  var header = document.querySelector('.site-header');
  function ustDurum() { if (header) header.classList.toggle('dolu', window.scrollY > 40); }
  ustDurum();
  window.addEventListener('scroll', ustDurum, { passive: true });

  // Mobil panel
  var panel = document.getElementById('panel');
  var acBtn = document.querySelector('.menu-dugme');
  if (panel && acBtn) {
    var kapat = panel.querySelector('.panel-kapat');
    var ac = function () {
      panel.classList.add('acik'); panel.removeAttribute('aria-hidden');
      acBtn.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden';
      setTimeout(function () { kapat.focus(); }, 50);
    };
    var kp = function () {
      panel.classList.remove('acik'); panel.setAttribute('aria-hidden', 'true');
      acBtn.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; acBtn.focus();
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

  // Kaydırınca görünme
  var hedefler = document.querySelectorAll('.rv,.maske,.adim');
  if ('IntersectionObserver' in window && !azHareket) {
    var io = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) { if (g.isIntersecting) { g.target.classList.add('gorunur'); io.unobserve(g.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    hedefler.forEach(function (h) { io.observe(h); });
  } else {
    hedefler.forEach(function (h) { h.classList.add('gorunur'); });
  }

  // Yaklaşım metni: kelime kelime aydınlanma
  var buyuk = document.querySelector('.manifesto-metin .buyuk');
  if (buyuk && !azHareket) {
    var kelimeler = buyuk.textContent.trim().split(/\s+/);
    buyuk.textContent = '';
    kelimeler.forEach(function (k, i) {
      var s = document.createElement('span'); s.className = 'k'; s.textContent = k;
      buyuk.appendChild(s); if (i < kelimeler.length - 1) buyuk.appendChild(document.createTextNode(' '));
    });
    var parcalar = buyuk.querySelectorAll('.k');
    var boya = function () {
      var r = buyuk.getBoundingClientRect(); var h = window.innerHeight;
      var oran = Math.min(1, Math.max(0, (h * 0.85 - r.top) / (r.height + h * 0.35)));
      var n = Math.round(oran * parcalar.length);
      parcalar.forEach(function (p, i) { p.classList.toggle('on', i < n); });
    };
    boya(); window.addEventListener('scroll', boya, { passive: true });
  }

  // Parallax
  var par = document.querySelectorAll('[data-parallax]');
  if (par.length && !azHareket) {
    var bekliyor = false;
    var kaydir = function () {
      par.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect();
        var hiz = parseFloat(el.getAttribute('data-parallax')) || 0.1;
        var m = (r.top + r.height / 2 - window.innerHeight / 2) * -hiz;
        el.style.transform = 'translate3d(0,' + m.toFixed(1) + 'px,0)';
      });
      bekliyor = false;
    };
    window.addEventListener('scroll', function () { if (!bekliyor) { bekliyor = true; requestAnimationFrame(kaydir); } }, { passive: true });
    kaydir();
  }

  // Tedavi kaydırıcı
  var kartlar = document.querySelector('.kartlar');
  if (kartlar) {
    var cubuk = document.querySelector('.kaydir-cubuk i');
    var adimGen = function () { var k = kartlar.querySelector('.kart'); return k ? k.offsetWidth + 24 : 300; };
    document.querySelectorAll('[data-kaydir]').forEach(function (b) {
      b.addEventListener('click', function () {
        kartlar.scrollBy({ left: adimGen() * parseInt(b.getAttribute('data-kaydir'), 10), behavior: azHareket ? 'auto' : 'smooth' });
      });
    });
    var ilerle = function () {
      var maks = kartlar.scrollWidth - kartlar.clientWidth;
      var o = maks > 0 ? kartlar.scrollLeft / maks : 1;
      if (cubuk) cubuk.style.transform = 'scaleX(' + (0.15 + o * 0.85).toFixed(3) + ')';
    };
    kartlar.addEventListener('scroll', ilerle, { passive: true }); ilerle();
    // Fareyle sürükleme
    var basili = false, x0 = 0, s0 = 0, oynadi = false;
    kartlar.addEventListener('mousedown', function (e) { basili = true; oynadi = false; x0 = e.pageX; s0 = kartlar.scrollLeft; kartlar.style.scrollSnapType = 'none'; });
    window.addEventListener('mouseup', function () { if (basili) { basili = false; kartlar.style.scrollSnapType = ''; } });
    kartlar.addEventListener('mousemove', function (e) {
      if (!basili) return; var d = e.pageX - x0; if (Math.abs(d) > 5) oynadi = true;
      kartlar.scrollLeft = s0 - d;
    });
    kartlar.addEventListener('click', function (e) { if (oynadi) { e.preventDefault(); oynadi = false; } }, true);
    kartlar.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }

  // Bugünün saat satırı (çalışma saatleri tablosu eklendiğinde çalışır)
  var gun = new Date().getDay();
  document.querySelectorAll('.saatler tr[data-gun]').forEach(function (tr) {
    if (tr.getAttribute('data-gun').split(',').indexOf(String(gun)) > -1) tr.classList.add('bugun');
  });

  // Tedaviler sayfası grup menüsü
  var grupLink = document.querySelectorAll('.grup-nav a');
  if (grupLink.length && 'IntersectionObserver' in window) {
    var gio = new IntersectionObserver(function (g) {
      g.forEach(function (x) {
        if (x.isIntersecting) {
          grupLink.forEach(function (a) { a.classList.toggle('aktif', a.getAttribute('href') === '#' + x.target.id); });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    document.querySelectorAll('.grup').forEach(function (s) { gio.observe(s); });
  }

  // Form -> WhatsApp (veri sunucuya gitmez, yalnızca cihazda mesaj hazırlanır)
  var form = document.getElementById('randevu-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hata = form.querySelector('.form-hata');
      var ad = form.ad.value.trim(), tel = form.telefon.value.trim();
      if (!ad || !tel) { hata.textContent = '! Lütfen adınızı ve telefonunuzu yazın.'; (ad ? form.telefon : form.ad).focus(); return; }
      if (!form.kvkk.checked) { hata.textContent = '! Devam etmek için aydınlatma metnini okuduğunuzu işaretleyin.'; form.kvkk.focus(); return; }
      hata.textContent = '';
      var m = 'Merhaba, randevu almak istiyorum.\nAd: ' + ad + '\nTelefon: ' + tel +
        '\nKonu: ' + form.konu.value + '\nUygun zaman: ' + form.zaman.value +
        (form.mesaj.value.trim() ? '\nNot: ' + form.mesaj.value.trim() : '');
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(m), '_blank', 'noopener');
    });
  }

  document.querySelectorAll('[data-yil]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
