(function () {
  var h = document.getElementById('h'), w = document.getElementById('w');
  function upd() {
    document.getElementById('hv').textContent = h.value;
    document.getElementById('wv').textContent = w.value;
    var b = w.value / Math.pow(h.value / 100, 2);
    document.getElementById('bmi').textContent = b.toFixed(1).replace('.', ',');
    document.getElementById('cat').textContent = b < 18.5 ? 'Zayıf' : b < 25 ? 'Normal' : b < 30 ? 'Fazla kilolu' : 'Obez';
  }
  h.addEventListener('input', upd); w.addEventListener('input', upd); upd();
})();
