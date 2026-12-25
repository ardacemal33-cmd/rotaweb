(function () {
  var ogeler = document.querySelectorAll('.belir');
  if (!('IntersectionObserver' in window)) {
    ogeler.forEach(function (o) { o.classList.add('gorunur'); });
    return;
  }
  var izle = new IntersectionObserver(function (girdiler) {
    girdiler.forEach(function (g) {
      if (g.isIntersecting) { g.target.classList.add('gorunur'); izle.unobserve(g.target); }
    });
  }, { threshold: 0.12 });
  ogeler.forEach(function (o) { izle.observe(o); });
})();
