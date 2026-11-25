// /jobs results are rendered client-side (planted issue JOBS_PAGE_CSR)
(function () {
  var el = document.getElementById('results'); if (!el) return;
  var esc = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  fetch('/api/jobs?' + el.getAttribute('data-query')).then(function (r) { return r.json(); }).then(function (d) {
    el.innerHTML = d.jobs.map(function (j) {
      return '<a class="job" href="/job/' + j.hash + '"><span class="vic"></span><h3>' + esc(j.title) + '</h3><div class="m"><span>' + esc(j.company) + '</span><span>' + esc(j.location) + '</span><span>' + esc(j.pay) + '</span></div><div class="r"><span class="pill">' + esc(j.vehicle || 'No driving') + '</span></div></a>';
    }).join('') || '<div class="empty">No jobs match these filters.</div>';
  });
})();
