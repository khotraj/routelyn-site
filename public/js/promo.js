// Late-injected promo banner (planted issue PROMO_BANNER_CLS)
setTimeout(function () {
  var b = document.createElement('div');
  b.className = 'promo';
  b.innerHTML = 'Holiday peak hiring is open: routes start December 1. <a href="/jobs">See open jobs</a>';
  document.body.insertBefore(b, document.body.firstChild);
}, 1200);
