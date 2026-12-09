/* Rotaweb ana sayfa scripti (TR + EN). Metinler <html lang> değerine göre seçilir. */
(function () {
  "use strict";

  var lang = document.documentElement.lang === "en" ? "en" : "tr";
  var T = {
    tr: {
      sending: "Gönderiliyor…",
      ok: "Teşekkürler! Mesajınız bana ulaştı, en kısa sürede dönüş yapacağım.",
      err: "Mesaj gönderilemedi. Lütfen e-posta adresimden doğrudan yazın.",
      subject: "Rotaweb | Yeni teklif talebi: ",
      keys: ["Ad", "E-posta", "Site türü", "Mesaj"]
    },
    en: {
      sending: "Sending…",
      ok: "Thank you! Your message has reached me, I'll get back to you soon.",
      err: "Your message could not be sent. Please email me directly.",
      subject: "Rotaweb | New enquiry (EN): ",
      keys: ["Name", "Email", "Website type", "Message"]
    }
  }[lang];

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var header = document.querySelector("header");
  addEventListener("scroll", function () { header.classList.toggle("scrolled", scrollY > 10); });

  var toggle = document.getElementById("menuToggle");
  var links = document.getElementById("navLinks");
  toggle.addEventListener("click", function () { links.classList.toggle("open"); });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { links.classList.remove("open"); });
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  function fitThumbs() {
    document.querySelectorAll(".demo-thumb").forEach(function (th) {
      th.querySelector("iframe").style.transform = "scale(" + (th.clientWidth / 1280) + ")";
    });
  }
  addEventListener("resize", fitThumbs); fitThumbs();
  document.querySelectorAll("#filters button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll("#filters button").forEach(function (x) { x.classList.toggle("on", x === b); });
      document.querySelectorAll(".demo").forEach(function (d) {
        d.classList.toggle("hide", b.dataset.f !== "all" && d.dataset.s !== b.dataset.f);
      });
      fitThumbs();
    });
  });

  /* İletişim formu: JavaScript varsa sayfadan ayrılmadan gönderir; yoksa form,
     action adresine (FormSubmit) normal şekilde gönderilir. Bal küpü (_honey)
     alanı FormSubmit sunucusunda da kontrol edilir. */
  var form = document.getElementById("contactForm");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = form.querySelector("button[type=submit]");
    var st = document.getElementById("formStatus");
    var f = new FormData(form);
    if (f.get("_honey")) return;
    var label = btn.textContent;
    btn.disabled = true; btn.textContent = T.sending; st.className = "form-status"; st.textContent = "";
    var body = {
      _honey: f.get("_honey") || "",
      _replyto: f.get("eposta"),
      _subject: T.subject + f.get("tur"),
      _template: "table",
      _captcha: "false"
    };
    body[T.keys[0]] = f.get("ad"); body[T.keys[1]] = f.get("eposta");
    body[T.keys[2]] = f.get("tur"); body[T.keys[3]] = f.get("mesaj");
    /* Form servisi bazen çok yavaş yanıt veriyor ama mesajı yine de iletiyor.
       İstek keepalive ile gönderilir (ziyaretçi sayfadan ayrılsa da tamamlanır);
       6 saniyede yanıt gelmezse ziyaretçi bekletilmez, teşekkür mesajı gösterilir. */
    var settled = false;
    function finish(ok) {
      if (settled) return; settled = true; clearTimeout(timer);
      if (ok) { form.reset(); st.className = "form-status ok"; st.textContent = T.ok; }
      else { st.className = "form-status err"; st.textContent = T.err; }
      btn.disabled = false; btn.textContent = label;
    }
    var timer = setTimeout(function () { finish(true); }, 6000);
    fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(body)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok || String(data.success) === "false") throw new Error(data.message || res.status);
        finish(true);
      });
    }).catch(function () { finish(false); });
  });
})();
