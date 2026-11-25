// Header menus + city page vehicle filter
(function () {
  var hdr = document.getElementById('hdr');
  if (hdr) {
    hdr.addEventListener('click', function (e) {
      var b = e.target.closest('[data-open]');
      if (b) {
        var k = b.getAttribute('data-open'), cls = 'open-' + k, on = !hdr.classList.contains(cls);
        hdr.classList.remove('open-opp', 'open-how');
        hdr.querySelectorAll('[data-open]').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
        if (on) { hdr.classList.add(cls); b.setAttribute('aria-expanded', 'true'); }
        return;
      }
      var d = e.target.closest('[data-drawer]');
      if (d) { var o = hdr.classList.toggle('open-drawer'); d.setAttribute('aria-expanded', String(o)); }
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('#hdr')) hdr.classList.remove('open-opp', 'open-how'); });
  }
})();
window.routelynFilter = function (el) {
  var v = el.getAttribute('data-vf');
  el.parentNode.querySelectorAll('[data-vf]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === el)); });
  var n = 0;
  document.querySelectorAll('.jobs .job').forEach(function (j) { var show = v === 'all' || j.getAttribute('data-veh') === v; j.style.display = show ? '' : 'none'; if (show) n++; });
  var c = el.parentNode.querySelector('.n'); if (c) c.textContent = n + ' results';
};
