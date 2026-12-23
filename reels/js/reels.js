/* Rotaweb Reels — 3D cihaz animasyonu. Kütüphane yok. */
// Siteler nereden yüklensin? Yayında: "../ornekler/". Yerelde test için burayı değiştir.
var BASE = "../ornekler/";

(function () {
  var b = document.body;
  // data-duraklar: "elemanId:Etiket|elemanId:Etiket"
  function duraklar(s) {
    return (s || "").split("|").filter(Boolean).map(function (x) { var p = x.split(":"); return { id: p[0], ad: p[1] }; });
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
  async function tur(f, liste, kayMs, durMs) {
    var w = pencere(f);
    for (var i = 0; i < liste.length; i++) {
      var hedef = null;
      if (w) {
        var el = w.document.getElementById(liste[i].id);
        var max = w.document.documentElement.scrollHeight - w.innerHeight;
        if (el) hedef = Math.max(0, Math.min(max, Math.round(el.getBoundingClientRect().top + w.scrollY - 40)));
      }
      if (hedef !== null) await kay(w, hedef, kayMs); else await bekle(kayMs);
      etiket.textContent = liste[i].ad; etiket.classList.add("gor");
      await bekle(durMs);
      etiket.classList.remove("gor");
      await bekle(250);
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
    await bekle(700);
    // telefon dönerek gelir, düzleşir, tam görünür ve durur
    kam(0, 120, .42, -16, 4, .8); await bekle(900);
    kam(0, 120, .45, 0, 0, .6); await bekle(1300);
    // içine gir: ekran sahneyi kaplar
    baslik.classList.remove("gor");
    kam(0, 100, 1, 0, 0, 1.1); await bekle(1150);
    iceride(true, 100, false);
    await bekle(300);
    await tur(telF, s.duraklar, 1200, 2000);
    await kay(pencere(telF) || { scrollY: 0, scrollTo: function () {} }, 0, 900);
    // geri çık ve flip → laptop
    iceride(false, 100, false); kamera.offsetWidth;
    kam(0, 120, .45, -10, 0, .9); await bekle(950);
    kam(0, 120, .82, 180, 0, .8); await bekle(850);
    await bekle(1200); // laptop tam görünür
    // laptop ekranının içine gir
    kam(0, 121, 1, 180, 0, 1.1); await bekle(1150);
    iceride(true, 121, true);
    await bekle(300);
    await tur(lapF, s.duraklar.slice(1, 3), 1200, 2000);
    iceride(false, 121, true); kamera.offsetWidth;
    kam(0, 120, .8, 180, 0, .8); await bekle(800);
  }

  async function oynat() {
    yukle(0);
    await bekle(500);
    await siteAkisi(0);
    kam(-1400, 120, .8, 180, 0, .7);   // ikinci siteye yana geçiş
    yukle(1);
    await bekle(900);
    await siteAkisi(1);
    kam(1400, 120, .8, 180, 0, .7); await bekle(700);
    // avantaj kartları
    for (var k = 0; k < kartlar.length; k++) { kartlar[k].classList.add("gor"); await bekle(900); }
    await bekle(1000);
    for (k = 0; k < kartlar.length; k++) kartlar[k].classList.remove("gor");
    await bekle(600);
    // güven sahnesi (okunsun diye sabit kalır)
    guven.classList.add("gor"); await bekle(5000);
    guven.classList.remove("gor"); await bekle(900);
    // kapanış: logo + örnekler + iletişim (kalır)
    kapanis.classList.add("gor");
  }

  btn.addEventListener("click", function () {
    btn.remove();
    kamera.style.transition = "none"; kam(300, 120, .3, -35, 0, 0); kamera.offsetWidth; kamera.style.transition = "";
    b.classList.add("basladi"); document.documentElement.style.cursor = "none"; oynat();
  });
  addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && document.body.contains(btn)) { e.preventDefault(); btn.click(); } });
})();
