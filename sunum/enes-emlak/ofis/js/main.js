(function () {
  'use strict';
  var WA = '905423122477';
  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function wa(msg) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg); }
  function tl(n) { return n.toLocaleString('tr-TR') + ' TL'; }
  function fiyatYaz(i) { return i.fiyat == null ? 'Fiyat: [EKSİK]' : tl(i.fiyat) + (i.durum === 'kiralik' ? ' / ay' : ''); }
  function img(id, w) { return F(id, w); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  document.documentElement.classList.add('js');

  /* Üst menü */
  var head = $('.ust');
  function onScroll() { if (head) head.classList.toggle('dolu', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var tog = $('.menu-ac'), menu = $('#menu');
  if (tog && menu) {
    tog.addEventListener('click', function () {
      var acik = tog.getAttribute('aria-expanded') === 'true';
      tog.setAttribute('aria-expanded', String(!acik));
      document.body.classList.toggle('menu-acik', !acik);
    });
    $$('#menu a').forEach(function (a) { a.addEventListener('click', function () {
      tog.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-acik');
    }); });
  }

  /* Genel WhatsApp bağlantıları */
  $$('[data-wa]').forEach(function (a) {
    a.href = wa(a.getAttribute('data-wa') || 'Merhaba Enes Emlak, siteden yazıyorum. Bir konuda bilgi almak istiyorum.');
    a.target = '_blank'; a.rel = 'noopener';
  });

  /* İlan kartı */
  function kart(i) {
    var meta = i.tur === 'arsa'
      ? '<span><b>' + i.brut + '</b> m²</span><span><b>Arsa</b> imarlı</span><span><b>' + esc(i.semt) + '</b></span>'
      : '<span><b>' + i.brut + '</b> m²</span><span><b>' + (i.oda || '—') + '</b> oda</span><span><b>' + (i.kat || '—') + '</b> kat</span>';
    return '<article class="kart"><a href="ilan.html?no=' + i.no + '" aria-label="' + DURUMLAR[i.durum] + ' ' + esc(i.baslik) + ', ' + esc(i.semt) + ' — ' + fiyatYaz(i) + '">' +
      '<div class="kart-foto"><img src="' + img(i.foto[0], 720) + '" alt="' + DURUMLAR[i.durum] + ' ' + esc(TURLER[i.tur].toLowerCase()) + ', ' + esc(i.semt) + ', Kütahya" loading="lazy" width="720" height="540">' +
      '<span class="anahtar">' + i.no + '</span><span class="etiket e-' + i.durum + '">' + DURUMLAR[i.durum] + '</span>' +
      '<span class="foto-say">Örnek ilan</span></div>' +
      '<div class="kart-govde"><p class="fiyat">' + fiyatYaz(i) + '</p><h3>' + esc(i.baslik) + '</h3>' +
      '<p class="semt"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>' + esc(i.semt) + ', Kütahya</p>' +
      '<div class="kunye">' + meta + '</div></div></a></article>';
  }

  /* Vitrin (ana sayfa) */
  var vitrin = $('[data-vitrin]');
  if (vitrin && window.ILANLAR) {
    vitrin.innerHTML = ILANLAR.filter(function (i) { return i.one; }).map(kart).join('') +
      '<a class="kart kart-son" href="ilanlar.html"><span>Tüm ilanlar</span><small>' + ILANLAR.length + ' ilan, filtreyle süzün</small></a>';
  }

  /* Yatay kayan vitrin: masaüstünde dikey kaydırmayla ilerler */
  var yatay = $('.yatay');
  if (yatay && !REDUCED) {
    var ray = $('.yatay-ray', yatay);
    var olc = function () {
      if (window.innerWidth < 960) { yatay.style.height = ''; ray.style.transform = ''; yatay.classList.remove('aktif'); return; }
      yatay.classList.add('aktif');
      var fark = ray.scrollWidth - window.innerWidth + 96;
      yatay.style.height = (window.innerHeight + Math.max(fark, 0)) + 'px';
      yatay._fark = fark;
      kay();
    };
    var kay = function () {
      if (!yatay.classList.contains('aktif')) return;
      var r = yatay.getBoundingClientRect();
      var p = Math.min(Math.max(-r.top / (yatay.offsetHeight - window.innerHeight), 0), 1);
      ray.style.transform = 'translate3d(' + (-p * yatay._fark) + 'px,0,0)';
      var bar = $('.yatay-bar i', yatay); if (bar) bar.style.transform = 'scaleX(' + p + ')';
    };
    window.addEventListener('resize', olc); window.addEventListener('scroll', kay, { passive: true });
    window.addEventListener('load', olc); olc();
  }

  /* Hero parallax */
  var par = $$('[data-parallax]');
  if (par.length && !REDUCED) {
    window.addEventListener('scroll', function () {
      par.forEach(function (el) {
        var k = parseFloat(el.getAttribute('data-parallax')) || 0.2;
        var r = el.parentElement.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) el.style.transform = 'translate3d(0,' + (-r.top * k).toFixed(1) + 'px,0) scale(1.1)';
      });
    }, { passive: true });
  }

  /* Hero arama */
  var ara = $('#ara');
  if (ara) {
    $$('.sekme', ara).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.sekme', ara).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        ara.elements.durum.value = b.getAttribute('data-durum');
        ara.classList.toggle('sat-modu', b.getAttribute('data-durum') === 'sat');
      });
    });
    ara.addEventListener('submit', function (e) {
      var d = ara.elements.durum.value;
      if (d === 'sat') { e.preventDefault(); location.href = '#mulk-sahibi'; }
    });
  }

  /* İlanlar sayfası: filtre */
  var liste = $('[data-liste]');
  if (liste && window.ILANLAR) {
    var form = $('#filtre'), say = $('[data-say]'), bos = $('[data-bos]');
    var semtSel = form.elements.semt;
    ILANLAR.map(function (i) { return i.semt; }).filter(function (s, k, a) { return a.indexOf(s) === k; }).sort(function (a, b) { return a.localeCompare(b, 'tr'); })
      .forEach(function (s) { var o = document.createElement('option'); o.value = s; o.textContent = s; semtSel.appendChild(o); });
    var q = new URLSearchParams(location.search);
    ['durum', 'tur', 'semt', 'min', 'max', 'sira'].forEach(function (k) { if (q.get(k) && form.elements[k]) form.elements[k].value = q.get(k); });
    $$('input[name="durum"]', form).forEach(function (r) { r.checked = r.value === (q.get('durum') || ''); });

    var ciz = function (gecmis) {
      var fd = new FormData(form);
      var d = fd.get('durum') || '', t = fd.get('tur') || '', s = fd.get('semt') || '';
      var mn = parseInt(fd.get('min'), 10) || 0, mx = parseInt(fd.get('max'), 10) || Infinity, sira = fd.get('sira') || 'yeni';
      var sonuc = ILANLAR.filter(function (i) {
        return (!d || i.durum === d) && (!t || i.tur === t) && (!s || i.semt === s) && i.fiyat >= mn && i.fiyat <= mx;
      });
      sonuc.sort(function (a, b) {
        if (sira === 'artan') return a.fiyat - b.fiyat;
        if (sira === 'azalan') return b.fiyat - a.fiyat;
        return b.tarih.localeCompare(a.tarih);
      });
      liste.innerHTML = sonuc.map(kart).join('');
      say.textContent = sonuc.length + ' ilan bulundu';
      bos.hidden = sonuc.length > 0;
      var aranan = [DURUMLAR[d], TURLER[t], s].filter(Boolean).join(', ') || 'her tür';
      $('[data-bos-wa]').href = wa('Merhaba, sitede aradığım ilanı bulamadım. Aradığım: ' + aranan + '. Uygun ilan gelince haber verir misiniz?');
      if (gecmis) {
        var p = new URLSearchParams();
        [['durum', d], ['tur', t], ['semt', s], ['min', mn || ''], ['max', isFinite(mx) ? mx : ''], ['sira', sira === 'yeni' ? '' : sira]]
          .forEach(function (x) { if (x[1]) p.set(x[0], x[1]); });
        history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
      }
      gozle();
    };
    form.addEventListener('input', function () { ciz(true); });
    form.addEventListener('change', function () { ciz(true); });
    form.addEventListener('submit', function (e) { e.preventDefault(); ciz(true); var l = $('#sonuclar'); if (l) l.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' }); });
    form.addEventListener('reset', function () { setTimeout(function () { ciz(true); }, 0); });
    ciz(false);
  }

  /* İlan detay */
  var detay = $('[data-detay]');
  if (detay && window.ILANLAR) {
    var no = new URLSearchParams(location.search).get('no') || ILANLAR[0].no;
    var i = ILANLAR.filter(function (x) { return x.no === no; })[0] || ILANLAR[0];
    var ad = DURUMLAR[i.durum] + ' ' + (i.oda ? i.oda + ' ' : '') + TURLER[i.tur].toLowerCase() + ', ' + i.semt;
    document.title = 'Örnek ilan: ' + ad + ' — Enes Emlak';
    var md = $('meta[name="description"]');
    if (md) md.setAttribute('content', ad + ', ' + i.brut + ' m², Kütahya. İlan no ' + i.no + '. Fotoğraflar, özellikler ve WhatsApp’tan hızlı bilgi.');
    $('[data-d="yol"]').textContent = DURUMLAR[i.durum] + ' / ' + i.semt;
    $('[data-d="no"]').textContent = 'İlan no ' + i.no + ' · Örnek ilan, gerçek ilanla değiştirilecek';
    $('[data-d="h1"]').textContent = ad;
    $('[data-d="alt"]').textContent = i.baslik;
    $$('[data-d="fiyat"]').forEach(function (e) { e.textContent = fiyatYaz(i); });
    $('[data-d="aciklama"]').textContent = i.aciklama;
    $('[data-d="etiket"]').textContent = DURUMLAR[i.durum];
    $('[data-d="etiket"]').className = 'etiket e-' + i.durum;
    var mesaj = 'Merhaba, sitenizdeki ' + i.no + ' numaralı ilan (' + ad + ') hakkında bilgi almak istiyorum. İlan hâlâ geçerli mi?';
    $$('[data-ilan-wa]').forEach(function (a) { a.href = wa(mesaj); a.target = '_blank'; a.rel = 'noopener'; });

    var g = $('[data-d="galeri"]');
    g.innerHTML = i.foto.map(function (f, k) {
      return '<figure class="g' + k + '"><img src="' + img(f, k ? 900 : 1600) + '" alt="' + esc(ad) + ' — fotoğraf ' + (k + 1) + '" width="' + (k ? 900 : 1600) + '" height="' + (k ? 675 : 1067) + '"' + (k ? ' loading="lazy"' : ' fetchpriority="high"') + '></figure>';
    }).join('');
    g.classList.add('adet-' + Math.min(i.foto.length, 3));

    var sat = [['İlan no', i.no], ['Durum', DURUMLAR[i.durum]], ['Tür', TURLER[i.tur]], ['Fiyat', fiyatYaz(i)],
      ['Brüt / net m²', i.net ? i.brut + ' / ' + i.net + ' m²' : i.brut + ' m²'], ['Oda sayısı', i.oda], ['Bulunduğu kat / kat sayısı', i.kat ? i.kat + (i.binaKat ? ' / ' + i.binaKat : '') : null],
      ['Bina yaşı', i.yas != null ? i.yas : null], ['Bahçe', i.bahce ? i.bahce + ' m²' : null], ['İmar durumu', i.imar], ['Isınma', i.isinma],
      ['Aidat', i.aidat ? tl(i.aidat) : (i.aidat === 0 ? 'Yok' : null)], ['Eşya', i.esya && i.esya !== '—' ? i.esya : null], ['Tapu durumu', i.tapu],
      ['Krediye uygun', i.kredi && i.kredi !== '—' ? i.kredi : null], ['Semt', i.semt + ', Kütahya']];
    $('[data-d="tablo"]').innerHTML = sat.filter(function (x) { return x[1] != null && x[1] !== ''; })
      .map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('');

    var ben = ILANLAR.filter(function (x) { return x.no !== i.no && (x.durum === i.durum || x.semt === i.semt); }).slice(0, 3);
    $('[data-d="benzer"]').innerHTML = ben.map(kart).join('');
  }

  /* Talep formları → WhatsApp */
  $$('form[data-wa-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var fd = new FormData(f), parca = [];
      $$('[data-etiket]', f).forEach(function (el) {
        var v = fd.get(el.name); if (v && el.type !== 'checkbox') parca.push(el.getAttribute('data-etiket') + ': ' + v);
      });
      var bas = f.getAttribute('data-wa-form');
      var islem = fd.get('islem');
      if (islem) bas = bas.replace('{islem}', islem);
      window.open(wa(bas + (parca.length ? '\n' + parca.join('\n') : '')), '_blank', 'noopener');
    });
  });

  /* Mülk sahibi sekmesi */
  $$('.hap-grup').forEach(function (g) {
    $$('input', g).forEach(function (r) { r.addEventListener('change', function () {
      $$('label', g).forEach(function (l) { l.classList.toggle('secili', l.querySelector('input').checked); });
    }); });
  });

  /* Kaydırınca görünme */
  var io = 'IntersectionObserver' in window && !REDUCED ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('gorundu'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' }) : null;
  function gozle() {
    $$('.gor:not(.gorundu), .liste .kart:not(.gorundu)').forEach(function (el, k) {
      if (!io) { el.classList.add('gorundu'); return; }
      if (el.classList.contains('kart')) el.style.transitionDelay = (k % 3) * 70 + 'ms';
      io.observe(el);
    });
  }
  gozle();

  /* Sticky süreç: aktif adım */
  var adimlar = $$('.adim');
  if (adimlar.length && 'IntersectionObserver' in window) {
    var sayac = $('[data-adim-no]');
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) {
        adimlar.forEach(function (a) { a.classList.remove('simdi'); }); e.target.classList.add('simdi');
        if (sayac) sayac.textContent = e.target.getAttribute('data-no');
      } });
    }, { rootMargin: '-45% 0px -45% 0px' });
    adimlar.forEach(function (a) { io2.observe(a); });
  }

  /* Yıl */
  $$('[data-yil]').forEach(function (e) { e.textContent = new Date().getFullYear(); });
})();
