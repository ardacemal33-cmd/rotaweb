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
  if (header) addEventListener("scroll", function () { header.classList.toggle("scrolled", scrollY > 10); });

  var toggle = document.getElementById("menuToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
  toggle.addEventListener("click", function () { links.classList.toggle("open"); });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { links.classList.remove("open"); });
  });
  }

  document.querySelectorAll("details.mob a").forEach(function (a) {
    a.addEventListener("click", function () { a.closest("details").open = false; });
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

  /* İletişim formu (Web3Forms). JavaScript varsa sayfadan ayrılmadan gönderir;
     yoksa form, action adresine normal şekilde gönderilir. "botcheck" bal küpü
     alanı Web3Forms sunucusunda kontrol edilir: doluysa mesaj reddedilir. */
  /* Formu dolduran kişiye "Mesajınızı aldık" e-postası (Cloudflare Worker + Resend).
     Bildirim e-postası Web3Forms'tan gelir; bu çağrı başarısız olsa da form çalışır. */
  function sendAutoReply(b, token) {
    try {
      fetch("https://rotaweb-mail.ardacemal33.workers.dev", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang: lang, name: b.name, email: b.email, site_type: b[T.keys[2]], message: b.message, botcheck: "", turnstile: token || "" }),
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }

  var form = document.getElementById("contactForm");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = form.querySelector("button[type=submit]");
    var st = document.getElementById("formStatus");
    var f = new FormData(form);
    if (f.get("botcheck")) return;
    var label = btn.textContent;
    btn.disabled = true; btn.textContent = T.sending; st.className = "form-status"; st.textContent = "";
    var body = {
      access_key: f.get("access_key"),
      subject: f.get("subject") + ": " + f.get("site_type"),
      from_name: f.get("from_name"),
      botcheck: "",
      name: f.get("name"),
      email: f.get("email"),
      message: f.get("message")
    };
    body[T.keys[2]] = f.get("site_type");
    var ctrl = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(body),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok || data.success !== true) throw new Error(data.message || res.status);
        sendAutoReply(body, f.get("cf-turnstile-response"));
        if (window.turnstile) try { window.turnstile.reset(); } catch (e) {}
        form.reset(); st.className = "form-status ok"; st.textContent = T.ok;
      });
    }).catch(function () {
      st.className = "form-status err"; st.textContent = T.err;
    }).then(function () { clearTimeout(timer); btn.disabled = false; btn.textContent = label; });
  });
})();
