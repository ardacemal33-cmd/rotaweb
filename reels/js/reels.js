/* Rotaweb Reels — 3D cihaz animasyonu. Kütüphane yok. */
try { localStorage.setItem("cerez-tercih", "red"); } catch (e) {}
// Siteler nereden yüklensin? Yayında: "../ornekler/". Yerelde test için burayı değiştir.
var BASE = "../ornekler/";

(function () {
  var b = document.body;
  // data-duraklar: "elemanId:Etiket|elemanId:Etiket"
  function duraklar(s) {
    // ilk 3 durak telefonda, sonraki 2 laptopta; sonu "!" olan durakta parmak dokunuşu gösterilir
    return (s || "").split("|").filter(Boolean).map(function (x) {
      var p = x.split(":"), ad = p[1] || "", dok = ad.slice(-1) === "!";
      return { id: p[0], ad: dok ? ad.slice(0, -1) : ad, dokun: dok };
    });
  }
  var siteler = [
    { yol: b.dataset.site1, ad: b.dataset.ad1, duraklar: duraklar(b.dataset.duraklar1) },
    { yol: b.dataset.site2, ad: b.dataset.ad2, duraklar: duraklar(b.dataset.duraklar2) }
  ];
  var sahne = document.getElementById("sahne");
  var cihazlar = document.getElementById("cihazlar");
  var kamera = document.getElementById("kamera");
  var telF = document.querySelector("#telefon iframe");
  var lapF = document.querySelector("#laptop iframe");
  var baslik = document.getElementById("baslik");
  var baslikAd = baslik.querySelector("span");
  var etiket = document.getElementById("etiket");
  var kartlar = document.querySelectorAll(".kart");
  var guven = document.getElementById("guven");
  var kapanis = document.getElementById("kapanis");
  var btn = document.getElementById("baslat");
  var hook = document.getElementById("hook");
  var filigran = document.getElementById("filigran");
  var ilerleme = document.getElementById("ilerleme");
  var dokunus = document.getElementById("dokunus");
  hook.textContent = b.dataset.hook || "";
  var TOPLAM = 52300; // ilerleme çubuğu süresi (yaklaşık video süresi, ms)

  function olcekle() {
    var s = Math.min(innerWidth / 1080, innerHeight / 1920);
    sahne.style.transform = "translate(-50%,-50%) scale(" + s + ")";
  }
  addEventListener("resize", olcekle); olcekle();

  function bekle(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function kam(x, y, s, ry, rx, sure) {
    kamera.style.transitionDuration = (sure == null ? 0.8 : sure) + "s";
    kamera.style.transform = "translate(" + x + "px," + y + "px) scale(" + s + ") rotateX(" + (rx || 0) + "deg) rotateY(" + ry + "deg)";
  }
  // İçerideyken düz 2B (keskin): dönüş yok, ölçek 1
  function iceride(acik, y, ry) {
    // laptop düz modda: kamera dönmez, laptop kendi dönüşünü bırakır, telefon gizlenir (görüntü aynı kalır)
    if (acik) { cihazlar.classList.add("duz"); cihazlar.classList.toggle("lap", !!ry); kamera.style.transitionDuration = "0s";
      kamera.style.transform = "translate(0px," + y + "px)"; }
    else { cihazlar.classList.remove("duz", "lap"); kam(0, y, 1, ry ? 180 : 0, 0, 0); }
  }
  function yukle(i) { var url = BASE + siteler[i].yol + "/"; telF.src = url; lapF.src = url; }
  function pencere(f) { try { var w = f.contentWindow; w.document.documentElement.style.scrollBehavior = "auto"; return w; } catch (e) { return null; } }
  function basaAl(f) { var w = pencere(f); if (w) w.scrollTo(0, 0); }

  // Bir noktaya yumuşak kay (tamsayı piksel)
  function kay(w, hedef, ms) {
    return new Promise(function (bitti) {
      var bas = w.scrollY, t0 = performance.now();
      function adim(t) {
        var p = Math.min(1, (t - t0) / ms), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        w.scrollTo(0, Math.round(bas + (hedef - bas) * e));
        if (p < 1) requestAnimationFrame(adim); else bitti();
      }
      requestAnimationFrame(adim);
    });
  }
  // Dur-kalk tur: her bölüme kay, etiketi göster, bekle
  // Ziyaretçi dokunuyormuş gibi: bölümdeki WhatsApp/randevu düğmesinin üstünde daire + dalga
  async function dokun(w, el, lap) {
    var hedef = null;
    try {
      var kap = el.closest("section") || w.document;
      var sec = 'a[href*="wa.me"],a[href*="whatsapp"],a[href^="tel"],button[type="submit"],.btn,.buton,a[class*="btn"]';
      var adaylar = [].slice.call(kap.querySelectorAll(sec)).concat([].slice.call(w.document.querySelectorAll('a[href*="wa.me"]')));
      for (var i = 0; i < adaylar.length; i++) {
        var r = adaylar[i].getBoundingClientRect();
        if (r.width && r.top > 40 && r.bottom < w.innerHeight - 40) { hedef = r; break; }
      }
    } catch (e) {}
    if (!hedef) return;
    var z = lap ? .75 : 2.7692, ox = 0, oy = lap ? 548 : -209; // ekranın sahnedeki sol-üst köşesi (içerideyken)
    dokunus.style.left = Math.round(ox + (hedef.left + hedef.width / 2) * z) + "px";
    dokunus.style.top = Math.round(oy + (hedef.top + hedef.height / 2) * z) + "px";
    dokunus.classList.remove("gor"); dokunus.offsetWidth; dokunus.classList.add("gor");
    await bekle(600);
  }

  async function tur(f, liste, kayMs, durMs, lap) {
    var w = pencere(f);
    for (var i = 0; i < liste.length; i++) {
      var hedef = null, el = null;
      if (w) {
        el = w.document.getElementById(liste[i].id);
        var max = w.document.documentElement.scrollHeight - w.innerHeight;
        if (el) hedef = Math.max(0, Math.min(max, Math.round(el.getBoundingClientRect().top + w.scrollY - 40)));
      }
      if (hedef !== null) await kay(w, hedef, kayMs); else await bekle(kayMs);
      etiket.textContent = liste[i].ad; etiket.classList.add("gor");
      if (liste[i].dokun && el) { await bekle(500); await dokun(w, el, lap); await bekle(durMs - 500); }
      else await bekle(durMs);
      etiket.classList.remove("gor");
      await bekle(150);
    }
  }

  async function siteAkisi(i) {
    var s = siteler[i];
    cihazlar.classList.remove("duz");
    kamera.style.transition = "none";
    kam(300, 120, .3, -35, 0, 0);
    kamera.offsetWidth;
    kamera.style.transition = "";
    basaAl(telF); basaAl(lapF);

    baslikAd.textContent = s.ad;
    baslik.classList.add("gor");
    // telefon dönerek gelir (başlıkla birlikte), düzleşir, tam görünür
    kam(0, 120, .42, -16, 4, .6); await bekle(600);
    kam(0, 120, .45, 0, 0, .4); await bekle(500);
    // içine gir: ekran sahneyi kaplar
    baslik.classList.remove("gor");
    kam(0, 100, 1, 0, 0, .7); await bekle(750);
    iceride(true, 100, false);
    await tur(telF, s.duraklar.slice(0, 3), 1000, 1600, false);
    // geri çık ve flip → laptop
    iceride(false, 100, false); kamera.offsetWidth;
    kam(0, 120, .45, -10, 0, .5); await bekle(550);
    kam(0, 120, .82, 180, 0, .6); await bekle(950); // dönüş + kısa duruş
    // laptop ekranının içine gir
    kam(0, 121, 1, 180, 0, .7); await bekle(750);
    iceride(true, 121, true);
    await tur(lapF, s.duraklar.slice(3, 5), 1000, 1600, true);
    iceride(false, 121, true); kamera.offsetWidth;
    kam(0, 120, .8, 180, 0, .5); await bekle(500);
  }

  async function oynat() {
    ilerleme.style.transitionDuration = TOPLAM + "ms";
    ilerleme.classList.add("gor");
    yukle(0);
    // açılış cümlesi (hook)
    hook.classList.add("gor"); await bekle(2000);
    hook.classList.remove("gor"); await bekle(300);
    await siteAkisi(0);
    kam(-1400, 120, .8, 180, 0, .6);   // ikinci siteye yana geçiş
    yukle(1);
    await bekle(700);
    await siteAkisi(1);
    kam(1400, 120, .8, 180, 0, .6); await bekle(600);
    // avantaj kartları: tek ekranda birlikte
    for (var k = 0; k < kartlar.length; k++) kartlar[k].classList.add("gor");
    await bekle(3000);
    for (k = 0; k < kartlar.length; k++) kartlar[k].classList.remove("gor");
    await bekle(400);
    // güven sahnesi
    guven.classList.add("gor"); await bekle(4000);
    guven.classList.remove("gor"); await bekle(600);
    // kapanış: logo + örnekler + iletişim
    filigran.classList.add("gizli");
    kapanis.classList.add("gor"); await bekle(4000);
    ilerleme.style.transitionDuration = ".3s"; ilerleme.classList.add("bitti");
  }

  btn.addEventListener("click", function () {
    btn.remove();
    kamera.style.transition = "none"; kam(300, 120, .3, -35, 0, 0); kamera.offsetWidth; kamera.style.transition = "";
    b.classList.add("basladi"); document.documentElement.style.cursor = "none"; oynat();
  });
  addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && document.body.contains(btn)) { e.preventDefault(); btn.click(); } });
  if (/[?&]oto=1/.test(location.search)) setTimeout(function () { if (document.body.contains(btn)) btn.click(); }, 4000);
})();
