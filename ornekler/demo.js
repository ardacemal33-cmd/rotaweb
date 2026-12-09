/* Demo sitelerdeki örnek formlar hiçbir yere veri göndermez.
   data-done olan formda düğme yazısı değişir. */
document.querySelectorAll("form[data-demo]").forEach(function (f) {
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var b = f.querySelector("button");
    if (b && f.dataset.done) b.textContent = f.dataset.done;
  });
});
