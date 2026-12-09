document.querySelectorAll('.days button').forEach(function (b) {
  b.addEventListener('click', function () {
    document.querySelectorAll('.days button').forEach(function (x) { x.classList.toggle('on', x === b); });
  });
});
