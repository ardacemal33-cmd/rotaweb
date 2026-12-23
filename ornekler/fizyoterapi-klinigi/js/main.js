(function () {
  "use strict";
  var az = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var $$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };

  /* Yıl */
  $$("[data-yil]").forEach(function (e) { e.textContent = new Date().getFullYear(); });

  /* Üst menü dolgusu */
  var ust = $("#ust");
  if (ust && !ust.classList.contains("acik-sayfa")) {
    var dol = function () { ust.classList.toggle("dolu", window.scrollY > 40); };
    dol(); window.addEventListener("scroll", dol, { passive: true });
  }

  /* Mobil menü */
  var ac = $(".menu-ac"), menu = $("#menu");
  if (ac && menu) {
    var kapat = function () { ac.setAttribute("aria-expanded", "false"); menu.classList.remove("acik"); ust.classList.remove("menu-acik"); document.body.style.overflow = ""; };
    ac.addEventListener("click", function () {
      var acik = ac.getAttribute("aria-expanded") === "true";
      if (acik) { kapat(); return; }
      ac.setAttribute("aria-expanded", "true"); menu.classList.add("acik"); ust.classList.add("menu-acik"); document.body.style.overflow = "hidden";
      var ilk = menu.querySelector("a"); if (ilk) ilk.focus();
    });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) kapat(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("acik")) { kapat(); ac.focus(); } });
  }

  /* Görünür olunca */
  var ogeler = $$(".gor, .maske");
  if (az || !("IntersectionObserver" in window)) {
    ogeler.forEach(function (e) { e.classList.add("var"); });
  } else {
    var io = new IntersectionObserver(function (g) {
      g.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("var"); io.unobserve(x.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    ogeler.forEach(function (e) { io.observe(e); });
  }

  /* Parallax */
  var px = $("[data-parallax]");
  if (px && !az) {
    var bekle = false;
    window.addEventListener("scroll", function () {
      if (bekle) return; bekle = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, window.innerHeight);
        px.style.transform = "translate3d(0," + (y * 0.25) + "px,0)";
        bekle = false;
      });
    }, { passive: true });
  }

  /* Nereniz ağrıyor? sekmeleri */
  var sekmeler = $$(".sekme");
  if (sekmeler.length) {
    var sec = function (bolge, odak) {
      sekmeler.forEach(function (s) {
        var on = s.getAttribute("data-bolge") === bolge;
        s.setAttribute("aria-selected", on ? "true" : "false");
        s.tabIndex = on ? 0 : -1;
        var p = document.getElementById(s.getAttribute("aria-controls"));
        if (on) { p.hidden = false; p.classList.remove("yeni"); void p.offsetWidth; if (!az) p.classList.add("yeni"); if (odak) s.focus(); }
        else p.hidden = true;
      });
      $$(".nokta").forEach(function (n) { n.classList.toggle("etkin", n.getAttribute("data-bolge") === bolge); });
    };
    sekmeler.forEach(function (s, i) {
      s.addEventListener("click", function () { sec(s.getAttribute("data-bolge")); });
      s.addEventListener("keydown", function (e) {
        var y = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!y) return; e.preventDefault();
        var n = sekmeler[(i + y + sekmeler.length) % sekmeler.length];
        sec(n.getAttribute("data-bolge"), true);
      });
    });
    $$(".nokta").forEach(function (n) { n.addEventListener("click", function () { sec(n.getAttribute("data-bolge")); }); });
  }

  /* Yöntemler sticky görsel değişimi */
  var yontemler = $$(".yontem");
  if (yontemler.length && "IntersectionObserver" in window) {
    var resimler = $$(".yontem-sabit img"), sayac = $("#yontem-sayac");
    var yo = new IntersectionObserver(function (g) {
      g.forEach(function (x) {
        if (!x.isIntersecting) return;
        var i = x.target.getAttribute("data-yontem");
        yontemler.forEach(function (y) { y.classList.toggle("etkin", y === x.target); });
        resimler.forEach(function (r) { r.classList.toggle("etkin", r.getAttribute("data-yontem") === i); });
        if (sayac) sayac.textContent = "0" + (+i + 1);
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    yontemler.forEach(function (y) { yo.observe(y); });
  }

  /* Yatay şerit okları */
  var yatay = $("#yatay");
  $$("[data-kaydir]").forEach(function (b) {
    b.addEventListener("click", function () {
      var li = yatay.querySelector("li");
      yatay.scrollBy({ left: (+b.getAttribute("data-kaydir")) * (li.offsetWidth + 20), behavior: az ? "auto" : "smooth" });
    });
  });

  /* Dikey süreç dolgusu */
  var surec = $(".surec");
  if (surec) {
    var dolgu = $(".surec-dolgu"), adimlar = $$("li", surec);
    var guncelle = function () {
      var r = surec.getBoundingClientRect(), h = window.innerHeight;
      var oran = Math.max(0, Math.min(1, (h * 0.6 - r.top) / r.height));
      if (dolgu) dolgu.style.transform = "scaleY(" + oran + ")";
      adimlar.forEach(function (a) { a.classList.toggle("var", a.getBoundingClientRect().top < h * 0.6); });
    };
    guncelle(); window.addEventListener("scroll", guncelle, { passive: true });
  }

  /* Açık / kapalı rozeti */
  var durum = $("#durum");
  if (durum) {
    var t = new Date(), g = t.getDay(), s = t.getHours() + t.getMinutes() / 60;
    var acik = (g >= 1 && g <= 5 && s >= 9 && s < 19) || (g === 6 && s >= 10 && s < 16);
    durum.lastChild.textContent = acik ? "Şu an açığız" : "Şu an kapalıyız · WhatsApp'tan yazabilirsiniz";
  }

  /* Form → WhatsApp */
  var form = $("#randevu-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var hata = $("#form-hata"), ad = form.ad.value.trim(), tel = form.telefon.value.trim(), onay = form.kvkk.checked;
      if (!ad || !tel || !onay) {
        hata.textContent = !onay ? "Devam etmek için KVKK metnini onaylayın." : "Lütfen adınızı ve telefonunuzu yazın.";
        (!ad ? form.ad : !tel ? form.telefon : form.kvkk).focus();
        return;
      }
      hata.textContent = "";
      var m = "Merhaba, randevu talebim:\nAd soyad: " + ad + "\nTelefon: " + tel +
        "\nKonu: " + form.konu.value + "\nTercih: " + form.zaman.value + "\nŞikâyet: " + form.sikayet.value.trim();
      window.open("https://wa.me/905000000000?text=" + encodeURIComponent(m), "_blank", "noopener");
    });
  }
})();
