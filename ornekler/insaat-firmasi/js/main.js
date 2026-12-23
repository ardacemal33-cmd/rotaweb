/* İnşaat · Kütahya — etkileşimler (Rotaweb şablonu) */
document.documentElement.classList.add('js');

(function () {
  'use strict';
  var WA = '905000000000';
  var azHareket = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var U = function (id, w) { return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 1600) + '&q=75'; };

  /* Proje verisi: müşteriye uyarlarken yalnızca burası ve kartlar değişir */
  var PROJELER = {
    'zafertepe-konutlari': {
      ad: 'Zafertepe Konutları', durum: 'satista', durumAd: 'Satışta', tur: 'Konut', mahalle: 'Zafertepe',
      yil: '2025 – 2027', kat: '6 kat + çatı', daire: '24 daire', otopark: 'Kapalı otopark', ilerleme: 62,
      ozet: 'Okul ve parka yürüme mesafesinde, iki blokta 2+1 ve 3+1 daireler. Kaba inşaat tamamlandı, ince işler sürüyor.',
      kapak: '1545324418-cc1a3fa10c00',
      tipler: [['2+1', '92 m²', '108 m²', '12 daire'], ['3+1', '124 m²', '146 m²', '10 daire'], ['3+1 dubleks', '168 m²', '196 m²', '2 daire']],
      galeri: [['1541888946425-d81bb19240f5', 'Aralık 2026', 'Cephe iskelesi ve mantolama'], ['1504307651254-35680f356dfd', 'Ekim 2026', 'Çatı katı betonu'], ['1600607687939-ce8a6c25118c', 'Kasım 2026', 'Örnek daire salon'], ['1484154218962-a197022b5858', 'Kasım 2026', 'Mutfak dolapları montajı'], ['1590069261209-f8e9b8642343', 'Temmuz 2026', '4. kat döşeme demiri']]
    },
    'alipasa-rezidans': {
      ad: 'Alipaşa Rezidans', durum: 'devam', durumAd: 'Devam ediyor', tur: 'Konut', mahalle: 'Alipaşa',
      yil: '2026 – 2028', kat: '8 kat', daire: '32 daire', otopark: 'Açık + kapalı otopark', ilerleme: 28,
      ozet: 'Şehir merkezine yakın, asansörlü ve jeneratörlü 8 katlı konut. Temel ve bodrum perdeleri tamamlandı.',
      kapak: '1460317442991-0ec209397118',
      tipler: [['1+1', '58 m²', '70 m²', '8 daire'], ['2+1', '96 m²', '114 m²', '16 daire'], ['3+1', '128 m²', '150 m²', '8 daire']],
      galeri: [['1508450859948-4e04fabaa4ea', 'Aralık 2026', 'Kule vinç kurulumu'], ['1599707367072-cd6ada2bc375', 'Kasım 2026', 'Bodrum perde kalıpları'], ['1574359411659-15573a27fd0c', 'Ekim 2026', 'Radye temel demiri'], ['1503387762-592deb58ef4e', 'Eylül 2026', 'Uygulama projesi kontrolü'], ['1531834685032-c34bf0d84c77', 'Ağustos 2026', 'Hafriyat ve zemin iyileştirme']]
    },
    'sera-bahce-evleri': {
      ad: 'Sera Bahçe Evleri', durum: 'tamam', durumAd: 'Tamamlandı', tur: 'Müstakil', mahalle: 'Sera',
      yil: '2023 – 2025', kat: '2 kat + bodrum', daire: '6 müstakil ev', otopark: 'Her eve ayrı garaj', ilerleme: 100,
      ozet: 'Bahçeli, ısı pompalı ve yerden ısıtmalı altı müstakil ev. Tüm konutların iskânı alındı ve teslim edildi.',
      kapak: '1600585154340-be6161a56a0c',
      tipler: [['4+1 villa', '186 m²', '220 m²', '4 ev'], ['5+1 villa', '232 m²', '268 m²', '2 ev']],
      galeri: [['1600047509807-ba8f99d2cdde', 'Mayıs 2025', 'Teslim günü cephe'], ['1600566753190-17f0baa2a6c3', 'Nisan 2025', 'Salon ve yemek alanı'], ['1513694203232-719a280e022f', 'Nisan 2025', 'Oturma odası'], ['1535732759880-bbd5c7265e3f', 'Haziran 2024', 'Karkas tamamlandı'], ['1484154218962-a197022b5858', 'Mart 2025', 'Mutfak']]
    },
    'cumhuriyet-is-merkezi': {
      ad: 'Cumhuriyet İş Merkezi', durum: 'devam', durumAd: 'Devam ediyor', tur: 'Ticari', mahalle: 'Cumhuriyet',
      yil: '2026 – 2027', kat: 'Zemin + 5 kat', daire: '4 dükkân, 20 ofis', otopark: 'Kapalı otopark', ilerleme: 45,
      ozet: 'Cadde cepheli dükkânlar ve üst katlarda bölünebilir ofis katları. Karkas 3. kata ulaştı.',
      kapak: '1486406146926-c627a92ad1ab',
      tipler: [['Dükkân', '84 m²', '96 m²', '4 birim'], ['Ofis', '62 m²', '74 m²', '12 birim'], ['Ofis (geniş)', '118 m²', '136 m²', '8 birim']],
      galeri: [['1541888946425-d81bb19240f5', 'Aralık 2026', '3. kat kolonları'], ['1504307651254-35680f356dfd', 'Kasım 2026', 'Döşeme betonu dökümü'], ['1590069261209-f8e9b8642343', 'Ekim 2026', 'Kiriş demiri'], ['1503387762-592deb58ef4e', 'Haziran 2026', 'Statik proje onayı'], ['1508450859948-4e04fabaa4ea', 'Temmuz 2026', 'Şantiye kurulumu']]
    },
    'yunus-emre-apartmani': {
      ad: 'Yunus Emre Apartmanı', durum: 'tamam', durumAd: 'Tamamlandı', tur: 'Konut', mahalle: 'Yunus Emre',
      yil: '2022 – 2024', kat: '5 kat', daire: '10 daire', otopark: 'Açık otopark', ilerleme: 100,
      ozet: 'Kat karşılığı yapılan, eski iki katlı yapının yerine yükselen 5 katlı apartman. Arsa sahiplerine daireleri sözleşmedeki takvimde teslim edildi.',
      kapak: '1487958449943-2429e8be8625',
      tipler: [['2+1', '90 m²', '106 m²', '6 daire'], ['3+1', '120 m²', '140 m²', '4 daire']],
      galeri: [['1502672260266-1c1ef2d93688', 'Ocak 2024', 'Teslim edilen daire'], ['1600607687939-ce8a6c25118c', 'Ocak 2024', 'Salon'], ['1574359411659-15573a27fd0c', 'Mayıs 2022', 'Temel demiri'], ['1599707367072-cd6ada2bc375', 'Ağustos 2022', 'Kalıp işleri'], ['1484154218962-a197022b5858', 'Aralık 2023', 'Mutfak']]
    },
    'evliya-celebi-villalari': {
      ad: 'Evliya Çelebi Villaları', durum: 'satista', durumAd: 'Satışta', tur: 'Müstakil', mahalle: 'Evliya Çelebi',
      yil: '2026 – 2027', kat: '2 kat', daire: '8 villa', otopark: 'Her villaya 2 araç', ilerleme: 35,
      ozet: 'Şehir manzaralı yamaçta, bahçeli sekiz villa. Satış ofisinde kat planları ve malzeme listesi incelenebilir.',
      kapak: '1600596542815-ffad4c1539a9',
      tipler: [['4+1 villa', '196 m²', '232 m²', '6 villa'], ['5+1 villa', '244 m²', '286 m²', '2 villa']],
      galeri: [['1600585154340-be6161a56a0c', 'Görsel temsilidir', 'Mimari cephe çalışması'], ['1531834685032-c34bf0d84c77', 'Kasım 2026', 'Temel kazısı'], ['1600566753190-17f0baa2a6c3', 'Görsel temsilidir', 'İç mekân konsepti'], ['1503387762-592deb58ef4e', 'Ekim 2026', 'Ruhsat projeleri'], ['1513694203232-719a280e022f', 'Görsel temsilidir', 'Oturma alanı']]
    },
    'germiyan-konaklari': {
      ad: 'Germiyan Konakları', durum: 'tamam', durumAd: 'Tamamlandı', tur: 'Konut', mahalle: 'Germiyan',
      yil: '2021 – 2023', kat: '4 kat', daire: '16 daire', otopark: 'Kapalı otopark', ilerleme: 100,
      ozet: 'Taş kaplama cepheli, geniş balkonlu dört katlı konutlar. Tüm daireler sahiplerine teslim edildi.',
      kapak: '1582268611958-ebfd161ef9cf',
      tipler: [['2+1', '94 m²', '110 m²', '8 daire'], ['3+1', '126 m²', '148 m²', '8 daire']],
      galeri: [['1600047509807-ba8f99d2cdde', 'Eylül 2023', 'Bitmiş cephe'], ['1502672260266-1c1ef2d93688', 'Eylül 2023', 'Daire içi'], ['1535732759880-bbd5c7265e3f', 'Nisan 2022', 'Karkas'], ['1600607687939-ce8a6c25118c', 'Ağustos 2023', 'Salon'], ['1574359411659-15573a27fd0c', 'Ekim 2021', 'Temel']]
    },
    'fatih-is-hani-yenileme': {
      ad: 'Fatih İş Hanı Yenileme', durum: 'tamam', durumAd: 'Tamamlandı', tur: 'Tadilat', mahalle: 'Fatih',
      yil: '2025', kat: 'Zemin + 3 kat', daire: '14 ofis', otopark: '—', ilerleme: 100,
      ozet: 'Eski bir iş hanının cephe, tesisat ve iç mekân yenilemesi; yapı kullanılırken etaplar hâlinde tamamlandı.',
      kapak: '1600566753190-17f0baa2a6c3',
      tipler: [['Ofis', '48 m²', '56 m²', '10 birim'], ['Ofis (köşe)', '72 m²', '84 m²', '4 birim']],
      galeri: [['1513694203232-719a280e022f', 'Ekim 2025', 'Yenilenen ortak alan'], ['1504307651254-35680f356dfd', 'Haziran 2025', 'Cephe sökümü'], ['1600607687939-ce8a6c25118c', 'Eylül 2025', 'Ofis iç mekânı'], ['1503387762-592deb58ef4e', 'Mart 2025', 'Rölöve ve proje'], ['1484154218962-a197022b5858', 'Ekim 2025', 'Mutfak alanı']]
    }
  };

  function hazir(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

  hazir(function () {
    /* Yıl */
    document.querySelectorAll('[data-yil]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

    /* Üst menü: dolma ve gizlenme */
    var ust = document.querySelector('.ust');
    var sonY = 0;
    function ustGuncelle() {
      var y = window.scrollY;
      if (!ust) return;
      ust.classList.toggle('dolu', y > 40 || document.body.classList.contains('sayfa-acik'));
      if (!document.documentElement.classList.contains('menu-acik')) ust.classList.toggle('gizli', y > 500 && y > sonY);
      sonY = y;
    }
    window.addEventListener('scroll', ustGuncelle, { passive: true });
    ustGuncelle();

    /* Mobil menü */
    var md = document.querySelector('.menu-dugme');
    if (md) {
      md.addEventListener('click', function () {
        var acik = document.documentElement.classList.toggle('menu-acik');
        md.setAttribute('aria-expanded', acik ? 'true' : 'false');
        md.setAttribute('aria-label', acik ? 'Menüyü kapat' : 'Menüyü aç');
        document.body.style.overflow = acik ? 'hidden' : '';
      });
      document.querySelectorAll('.menu a').forEach(function (a) {
        a.addEventListener('click', function () {
          document.documentElement.classList.remove('menu-acik');
          md.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && document.documentElement.classList.contains('menu-acik')) md.click();
      });
    }

    /* Proje detay doldurma */
    var detay = document.querySelector('[data-proje-detay]');
    if (detay) {
      var slug = new URLSearchParams(location.search).get('p');
      if (!slug || !PROJELER[slug]) slug = 'zafertepe-konutlari';
      detayDoldur(PROJELER[slug], slug);
    }

    /* Kelime kelime açılan metin */
    document.querySelectorAll('.kelime-sar').forEach(function (el) {
      var kelimeler = el.textContent.trim().split(/\s+/);
      el.textContent = '';
      kelimeler.forEach(function (k, i) {
        var s = document.createElement('span');
        s.className = 'k';
        s.textContent = k;
        el.appendChild(s);
        if (i < kelimeler.length - 1) el.appendChild(document.createTextNode(' '));
      });
    });

    /* Kaydırınca görünme */
    var gorulecek = document.querySelectorAll('[data-gor],[data-maske],.surec-cizgi,.ilerleme-bar,.dikey-surec li');
    if ('IntersectionObserver' in window && !azHareket) {
      var io = new IntersectionObserver(function (girdiler) {
        girdiler.forEach(function (g) {
          if (g.isIntersecting) { g.target.classList.add('gor'); io.unobserve(g.target); }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
      gorulecek.forEach(function (el) { io.observe(el); });

      var kio = new IntersectionObserver(function (girdiler) {
        girdiler.forEach(function (g) {
          if (g.isIntersecting) {
            g.target.querySelectorAll('.k').forEach(function (k, i) { setTimeout(function () { k.classList.add('gor'); }, i * 45); });
            kio.unobserve(g.target);
          }
        });
      }, { threshold: 0.3 });
      document.querySelectorAll('.kelime-sar').forEach(function (el) { kio.observe(el); });
    } else {
      gorulecek.forEach(function (el) { el.classList.add('gor'); });
      document.querySelectorAll('.k').forEach(function (k) { k.classList.add('gor'); });
    }

    /* Parallax */
    var px = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    if (px.length && !azHareket) {
      var bekliyor = false;
      var pxGuncelle = function () {
        var h = window.innerHeight;
        px.forEach(function (el) {
          var r = el.parentElement.getBoundingClientRect();
          if (r.bottom < 0 || r.top > h) return;
          var oran = parseFloat(el.getAttribute('data-parallax')) || 0.15;
          var orta = (r.top + r.height / 2 - h / 2);
          el.style.transform = 'translate3d(0,' + (orta * -oran).toFixed(1) + 'px,0)';
        });
        bekliyor = false;
      };
      window.addEventListener('scroll', function () { if (!bekliyor) { bekliyor = true; requestAnimationFrame(pxGuncelle); } }, { passive: true });
      pxGuncelle();
    }

    /* Hizmet satırında imleci izleyen görsel */
    var imlec = document.querySelector('.imlec-foto');
    if (imlec && window.matchMedia('(hover: hover)').matches) {
      var img = imlec.querySelector('img');
      var hx = 0, hy = 0, cx = 0, cy = 0, calisiyor = false;
      var takip = function () {
        cx += (hx - cx) * 0.16; cy += (hy - cy) * 0.16;
        imlec.style.left = cx + 'px'; imlec.style.top = cy + 'px';
        if (Math.abs(hx - cx) > 0.5 || Math.abs(hy - cy) > 0.5) requestAnimationFrame(takip); else calisiyor = false;
      };
      document.querySelectorAll('.hizmet[data-foto]').forEach(function (h) {
        h.addEventListener('mouseenter', function () {
          img.src = U(h.getAttribute('data-foto'), 640);
          img.alt = '';
          imlec.classList.add('gor');
        });
        h.addEventListener('mouseleave', function () { imlec.classList.remove('gor'); });
        h.addEventListener('mousemove', function (e) {
          hx = e.clientX; hy = e.clientY;
          if (!calisiyor) { calisiyor = true; if (!cx) { cx = hx; cy = hy; } requestAnimationFrame(takip); }
        });
      });
    }

    /* Sticky anlatım */
    var sahne = document.querySelector('.anlati-sahne');
    if (sahne && 'IntersectionObserver' in window) {
      var figurler = sahne.querySelectorAll('figure');
      var sayac = sahne.querySelector('.anlati-sayac');
      var bloklar = document.querySelectorAll('.adim-blok');
      var aio = new IntersectionObserver(function (girdiler) {
        girdiler.forEach(function (g) {
          if (!g.isIntersecting) return;
          var i = Array.prototype.indexOf.call(bloklar, g.target);
          bloklar.forEach(function (b, j) { b.classList.toggle('aktif', j === i); });
          figurler.forEach(function (f, j) { f.classList.toggle('aktif', j === i); });
          if (sayac) sayac.textContent = '0' + (i + 1) + ' / 0' + bloklar.length;
        });
      }, { rootMargin: '-45% 0px -45% 0px' });
      bloklar.forEach(function (b) { aio.observe(b); });
    }

    /* Yatay proje şeridi: oklar ve sürükleme */
    var serit = document.querySelector('.proje-serit');
    if (serit) {
      document.querySelectorAll('[data-serit]').forEach(function (b) {
        b.addEventListener('click', function () {
          var kart = serit.querySelector('.kart');
          var adim = kart ? kart.getBoundingClientRect().width + 24 : 400;
          serit.scrollBy({ left: b.getAttribute('data-serit') === 'ileri' ? adim : -adim, behavior: azHareket ? 'auto' : 'smooth' });
        });
      });
      var basX = 0, basS = 0, basili = false, oynadi = false;
      serit.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse') return;
        basili = true; oynadi = false; basX = e.clientX; basS = serit.scrollLeft;
      });
      window.addEventListener('pointermove', function (e) {
        if (!basili) return;
        var d = e.clientX - basX;
        if (Math.abs(d) > 5) { oynadi = true; serit.classList.add('surukle'); }
        serit.scrollLeft = basS - d;
      });
      window.addEventListener('pointerup', function () { basili = false; serit.classList.remove('surukle'); });
      serit.addEventListener('click', function (e) { if (oynadi) { e.preventDefault(); oynadi = false; } }, true);
      serit.addEventListener('dragstart', function (e) { e.preventDefault(); });
    }

    /* Proje filtresi */
    var izgara = document.querySelector('.proje-izgara');
    if (izgara) {
      var secim = { durum: 'hepsi', tur: 'hepsi' };
      var q = new URLSearchParams(location.search);
      if (q.get('durum')) secim.durum = q.get('durum');
      if (q.get('tur')) secim.tur = q.get('tur');
      var kartlar = izgara.querySelectorAll('.kart');
      var bos = document.querySelector('.bos');
      var say = document.querySelector('[data-sayac]');
      var uygula = function () {
        var n = 0;
        kartlar.forEach(function (k) {
          var uy = (secim.durum === 'hepsi' || k.getAttribute('data-durum') === secim.durum) &&
                   (secim.tur === 'hepsi' || k.getAttribute('data-tur') === secim.tur);
          k.hidden = !uy;
          if (uy) n++;
        });
        izgara.classList.toggle('filtreli', secim.durum !== 'hepsi' || secim.tur !== 'hepsi');
        if (bos) bos.classList.toggle('gor', n === 0);
        if (say) say.textContent = n;
        document.querySelectorAll('.hap').forEach(function (h) {
          h.setAttribute('aria-pressed', secim[h.getAttribute('data-grup')] === h.getAttribute('data-deger') ? 'true' : 'false');
        });
      };
      document.querySelectorAll('.hap').forEach(function (h) {
        h.addEventListener('click', function () {
          secim[h.getAttribute('data-grup')] = h.getAttribute('data-deger');
          uygula();
          var url = new URL(location.href);
          ['durum', 'tur'].forEach(function (g) { if (secim[g] === 'hepsi') url.searchParams.delete(g); else url.searchParams.set(g, secim[g]); });
          history.replaceState(null, '', url);
        });
      });
      var sifirla = document.querySelector('[data-sifirla]');
      if (sifirla) sifirla.addEventListener('click', function () { secim.durum = 'hepsi'; secim.tur = 'hepsi'; uygula(); history.replaceState(null, '', location.pathname); });
      uygula();
    }

    /* Formlar → WhatsApp mesajı */
    document.querySelectorAll('form[data-wa]').forEach(function (f) {
      var durum = f.querySelector('.form-durum');
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var hataVar = false;
        f.querySelectorAll('[required]').forEach(function (alan) {
          var kap = alan.closest('.alan');
          var gecerli = alan.type === 'checkbox' ? alan.checked : alan.value.trim() !== '';
          if (alan.type === 'tel' && gecerli) gecerli = alan.value.replace(/\D/g, '').length >= 10;
          if (kap) {
            kap.classList.toggle('hata', !gecerli);
            var hm = kap.querySelector('.hata-metin');
            if (hm) hm.textContent = gecerli ? '' : (alan.type === 'tel' ? 'Lütfen geçerli bir telefon numarası yazın.' : 'Bu alan gerekli.');
          }
          alan.setAttribute('aria-invalid', gecerli ? 'false' : 'true');
          if (!gecerli && !hataVar) { hataVar = true; alan.focus(); }
        });
        if (hataVar) {
          if (durum) durum.textContent = 'Lütfen işaretli alanları kontrol edin.';
          return;
        }
        var satirlar = [f.getAttribute('data-wa')];
        f.querySelectorAll('input:not([type=checkbox]),select,textarea').forEach(function (alan) {
          if (alan.value.trim()) {
            var lbl = f.querySelector('label[for="' + alan.id + '"]');
            satirlar.push((lbl ? lbl.textContent.replace('*', '').trim() : alan.name) + ': ' + alan.value.trim());
          }
        });
        var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(satirlar.join('\n'));
        if (durum) durum.textContent = 'WhatsApp açılıyor; mesajınızı gönderdiğinizde bize ulaşır.';
        window.open(url, '_blank', 'noopener');
      });
    });
  });

  function detayDoldur(p, slug) {
    var set = function (ad, deger) { document.querySelectorAll('[data-f="' + ad + '"]').forEach(function (el) { el.textContent = deger; }); };
    document.title = p.ad + ' · Kütahya | Proje detayı';
    set('ad', p.ad); set('ozet', p.ozet); set('tur', p.tur); set('mahalle', p.mahalle + ', Kütahya');
    set('yil', p.yil); set('kat', p.kat); set('daire', p.daire); set('otopark', p.otopark); set('durumAd', p.durumAd);
    set('ilerleme', '%' + p.ilerleme);
    var bar = document.querySelector('.ilerleme-bar i');
    if (bar) bar.style.setProperty('--yuzde', p.ilerleme + '%');
    var rozet = document.querySelector('[data-f-rozet]');
    if (rozet) rozet.className = 'rozet rozet-' + p.durum;
    var kapak = document.querySelector('[data-f-kapak]');
    if (kapak) { kapak.src = U(p.kapak, 2000); kapak.alt = p.ad + ' cephe görünümü (görsel temsilidir)'; }
    var tb = document.querySelector('[data-f-tipler]');
    if (tb) {
      tb.textContent = '';
      p.tipler.forEach(function (t) {
        var tr = document.createElement('tr');
        t.forEach(function (h) { var td = document.createElement('td'); td.textContent = h; tr.appendChild(td); });
        tb.appendChild(tr);
      });
    }
    document.querySelectorAll('[data-f-galeri] figure').forEach(function (fig, i) {
      var g = p.galeri[i];
      if (!g) { fig.hidden = true; return; }
      var im = fig.querySelector('img');
      im.src = U(g[0], i === 0 ? 1600 : 900);
      im.alt = p.ad + ': ' + g[2];
      fig.querySelector('time').textContent = g[1];
      fig.querySelector('span').textContent = g[2];
    });
    document.querySelectorAll('[data-diger] .kart').forEach(function (k) {
      if (k.getAttribute('data-slug') === slug) k.hidden = true;
    });
    var visible = document.querySelectorAll('[data-diger] .kart:not([hidden])');
    for (var i = 3; i < visible.length; i++) visible[i].hidden = true;
    var wa = document.querySelectorAll('[data-f-wa]');
    wa.forEach(function (a) { a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Merhaba, ' + p.ad + ' projesi hakkında bilgi almak istiyorum.'); });
  }
})();
