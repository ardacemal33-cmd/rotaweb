document.querySelectorAll('#tabs button').forEach(function (b) {
  b.addEventListener('click', function () {
    document.querySelectorAll('#tabs button').forEach(function (x) { x.classList.toggle('on', x === b); });
    document.querySelectorAll('.menu').forEach(function (m) { m.classList.toggle('hidden', m.dataset.p !== b.dataset.t); });
  });
});
