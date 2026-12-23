/* Rotaweb Reels — 3D cihaz animasyonu. Kütüphane yok. */
// Siteler nereden yüklensin? Yayında: "../ornekler/". Yerelde test için burayı değiştir.
var BASE = "../ornekler/";

(function () {
  var b = document.body;
  var siteler = [
    { yol: b.dataset.site1, ad: b.dataset.ad1 },
    { yol: b.dataset.site2, ad: b.dataset.ad2 }
  ];
  var sahne = document.getElementById("sahne");
  var kamera = document.getElementById("kamera");
  var tel = document.getElementById("telefon");
  var lap = document.getElementById("laptop");
  var telF = tel.querySelector("iframe");
  var lapF = lap.querySelector("iframe");
  var baslik = document.getElementById("baslik");
  var baslikAd = baslik.querySelector("span");
  var kartlar = document.querySelectorAll(".kart");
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
  function yukle(i) {
    var url = BASE + siteler[i].yol + "/";
    telF.src = url; lapF.src = url;
  }
  function basaAl(f) { try { f.contentWindow.scrollTo(0, 0); } catch (e) {} }
  // iframe içini sabit hızda (başı/sonu yumuşak) kaydır
  function kaydir(f, ms) {
    return new Promise(function (bitti) {
      var w, max = 0;
      try { w = f.contentWindow; var d = w.document.documentElement; max = d.scrollHeight - w.innerHeight;
        d.style.scrollBehavior = "auto"; } catch (e) { w = null; }
      if (!w || max <= 0) { setTimeout(bitti, ms); return; }
      var t0 = performance.now();
      function adim(t) {
        var p = Math.min(1, (t - t0) / ms);
        var e = p - Math.sin(2 * Math.PI * p) / (2 * Math.PI); // başı/sonu yumuşak, ortası akıcı
        w.scrollTo(0, max * e);
        if (p < 1) requestAnimationFrame(adim); else bitti();
      }
      requestAnimationFrame(adim);
    });
  }

  async function siteAkisi(i) {
    // başlangıç: telefon yandan, uzakta, görünmez; laptop arkada
    tel.style.transition = lap.style.transition = "none";
    kamera.style.transition = "none";
    kam(260, 120, .6, -35, 0, 0);
    kamera.offsetWidth;
    kamera.style.transition = "";
    tel.style.transition = lap.style.transition = "";
    tel.style.opacity = 1; lap.style.opacity = 1;
    basaAl(telF); basaAl(lapF);

    baslikAd.textContent = siteler[i].ad;
    baslik.classList.add("gor");
    await bekle(700);
    // 2. telefon döner gelir
    kam(0, 60, .82, -16, 4, .8); await bekle(1100);
    // 3. yaklaş, düzel, kaydır
    baslik.classList.remove("gor");
    kam(0, -40, 1.62, 0, 0, .7); await bekle(750);
    await kaydir(telF, 4500);
    // 4. geri çekil ve flip → laptop
    kam(0, 60, .82, -10, 0, .6); await bekle(650);
    kam(0, 60, .9, 180, 0, .8); await bekle(850);
    // 5. laptop ekranına yaklaş, kaydır
    kam(0, 60, 1.12, 180, 0, .7); await bekle(750);
    await kaydir(lapF, 4500);
    kam(0, 60, .95, 180, 0, .5); await bekle(500);
  }

  async function oynat() {
    yukle(0);
    await bekle(400);
    await siteAkisi(0);
    // 6. ikinci siteye yumuşak kaydırma geçişi
    kam(-1300, 60, .95, 180, 0, .7);
    yukle(1);
    await bekle(800);
    await siteAkisi(1);
    // 7. avantajlar
    kam(1300, 60, .95, 180, 0, .7); await bekle(700);
    for (var k = 0; k < kartlar.length; k++) { kartlar[k].classList.add("gor"); await bekle(1100); }
    await bekle(1200);
    for (k = 0; k < kartlar.length; k++) kartlar[k].classList.remove("gor");
    await bekle(600);
    // 8. kapanış
    kapanis.classList.add("gor");
  }

  btn.addEventListener("click", function () { btn.remove(); kamera.style.transition = "none"; kam(260, 120, .6, -35, 0, 0); kamera.style.opacity = 0; kamera.offsetWidth; kamera.style.transition = ""; kamera.style.opacity = ""; b.classList.add("basladi"); document.documentElement.style.cursor = "none"; oynat(); });
  addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && document.body.contains(btn)) { e.preventDefault(); btn.click(); } });
})();
