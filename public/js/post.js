// Blog article body loaded client-side (planted issue: render=csr in Blog sheet)
(function () {
  var el = document.getElementById('post-body'); if (!el) return;
  setTimeout(function () {
    fetch('/api/posts/' + el.getAttribute('data-slug')).then(function (r) { return r.json(); }).then(function (d) { el.innerHTML = d.html; });
  }, 400);
})();
