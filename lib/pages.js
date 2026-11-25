import { C, H, broken, city, vehicle, partner, post, lines, pairs, linkedJobs, partnerLinkable, partnerHref, daysAgo, tokens, cityHasPage } from './content.js';
import { layout, ic, crumbs, washes, jobCard, vcards, steps, reqs, faq, dspDiagram, payWeek, partnerLink, h1, cityHref, vehicleHref, jobHref, jobCount } from './ui.js';
import { md } from './md.js';

const pageOpts = (p, extra = {}) => ({ title: p.title, meta: p.meta_description, canonical: p.canonical, robots: p.robots, ogImage: p.og_image, hreflang: p.hreflang, schema: p.schema_json, ...extra });

// ---------------- HOME ----------------
export function home(req, p) {
  const jobs = linkedJobs();
  const feed = jobs.filter(j => j.city === 'dallas' && j.status !== 'expired').slice(0, 4);
  const cities = C().cities;
  const withPages = cities.filter(c => c.page !== 'no');
  const heroH = H(p.h1).replace('near you', `<span class="hp">${ic('pin')}near you</span>`).replace(/,\s*(.*)$/, ' <em>$1</em>');
  const heroImg = broken('HERO_IMAGE_UNOPTIMIZED')
    ? '<img class="hero-bg" src="/images/hero-wash.png">'
    : '<img class="hero-bg" src="/images/hero-wash-small.png" width="1200" height="675" alt="" fetchpriority="high" decoding="async">';
  const partners = C().partners.filter(partnerLinkable);
  const posts = C().blog.filter(b => b.listed === 'yes').slice(0, 4);
  const regions = [...new Set(cities.map(c => c.region))];
  const body = `
  <section class="hero">${heroImg}${washes}<div class="wrap">
    <div>
      <span class="eyebrow">Delivery partner jobs · United States</span>
      <h1>${heroH}</h1>
      <p class="lead">${H(p.intro)}</p>
      <form class="finder" action="/jobs" method="get">
        <label><span>Where do you want to drive?</span><select name="city" aria-label="City">${cities.map(c => `<option value="${c.slug}" ${c.slug === 'dallas' ? 'selected' : ''}>${H(c.name)}, ${H(c.st)}</option>`).join('')}</select></label>
        <label><span>Which vehicle?</span><select name="vehicle" aria-label="Vehicle"><option value="">Any vehicle</option>${C().vehicles.map(v => `<option value="${v.slug}">${H(v.name)}</option>`).join('')}</select></label>
        <button class="btn btn-p" type="submit">${ic('search')} Search</button>
      </form>
      <div class="chips"><small>Popular:</small>${withPages.filter(c => jobCount(c.slug)).slice(0, 5).map(c => `<a class="chip" href="/locations/${c.slug}">${H(c.name)} <span class="count">${jobCount(c.slug)}</span></a>`).join('')}</div>
      <div class="stats"><div><b>${C().jobs.length}</b><span>open jobs</span></div><div><b>${cities.length}</b><span>cities</span></div><div><b>${C().partners.length}</b><span>delivery partners</span></div></div>
    </div>
    <div class="feed">
      <div class="feed-h"><span><b>Dallas</b> · Updated today at 8:10 a.m.</span><span class="pill live">${jobCount('dallas')} open</span></div>
      ${feed.map(j => { const v = vehicle(j.vehicle); return `<a href="${jobHref(j, 'home')}"><span class="vic">${ic(v ? v.icon : 'role')}</span><b>${H(j.title)}</b><span class="ago">${daysAgo(j.posted_date).replace(' days ago', 'd').replace(' day ago', 'd')}</span><small>${H(partner(j.company).name)} · ${H(j.location_label)}</small></a>`; }).join('')}
      <a class="feed-f" href="/locations/dallas"><span>See all jobs in Dallas</span>${ic('arrow')}</a>
    </div>
  </div></section>
  <div class="ribbon" aria-label="Cities"><div class="ribbon-in">${[0, 1].map(k => cities.filter(c => c.page !== 'no').map(c => `<a href="/locations/${c.slug}" class="${jobCount(c.slug) ? '' : 'zero'}" ${k ? 'aria-hidden="true" tabindex="-1"' : ''}>${H(c.name)} <span class="count">${jobCount(c.slug) ? jobCount(c.slug) + ' open' : 'soon'}</span></a>`).join('')).join('')}</div></div>

  <section class="sec"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">By vehicle</span><h2 class="h2">Choose by what you want to drive</h2></div><a class="more" href="/vehicles/cargo-van">Learn more ${ic('arrow')}</a></div>
    ${vcards()}
    <div class="roles-row"><small>Or by role:</small>${C().roles.map(r => `<a class="chip" href="${broken('NAV_ROLE_LINKS_404') ? '/roles/' + r.slug : '/jobs?role=' + r.slug}">${ic('role')} ${H(r.name)}</a>`).join('')}</div>
  </div></section>

  <section class="sec alt"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">By city</span><h2 class="h2">Cities with open delivery jobs</h2><p class="sub">Grouped by region. Cities without open jobs right now still show the delivery partners active there.</p></div><a class="more" href="/locations">All cities ${ic('arrow')}</a></div>
    <div class="cgrid">${regions.map(r => `<div class="cgroup"><h4><b>${H(r.slice(0, 2).toUpperCase())}</b>${H(r)}</h4>${cities.filter(c => c.region === r && c.page !== 'no').map(c => `<a class="crow ${jobCount(c.slug) ? '' : 'zero'}" href="/locations/${c.slug}"><span class="nm">${H(c.name)}, ${H(c.st)}</span><span class="count">${jobCount(c.slug) ? jobCount(c.slug) + ' open' : 'waitlist'}</span></a>`).join('')}</div>`).join('')}</div>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Getting hired</span><h2 class="h2">From application to your first route</h2></div><a class="more" href="/how-it-works"${broken('NOFOLLOW_INTERNAL') ? ' rel="nofollow"' : ''}>Learn more ${ic('arrow')}</a></div>
    ${steps()}
  </div></section>

  <section class="sec alt"><div class="wrap"><div class="two">
    <div><span class="eyebrow">The delivery partner model</span><h2 class="h2" style="margin-bottom:6px">Who's who on your route</h2><p class="sub" style="margin-bottom:22px">Three parties, one simple flow. You work for a local company, not an anonymous app.</p>${dspDiagram()}</div>
    <div><span class="eyebrow">Pay</span><h2 class="h2" style="margin-bottom:6px">How you get paid</h2><p class="sub" style="margin-bottom:22px">Each partner sets its own rate, and you see it on every job before you apply.</p>${payWeek()}</div>
  </div></div></section>

  <section class="sec"><div class="wrap two">
    <div><span class="eyebrow">Requirements</span><h2 class="h2" style="margin-bottom:20px">What you need to start</h2>${reqs()}</div>
    <div><span class="eyebrow">FAQ</span><h2 class="h2" style="margin-bottom:8px">Common questions</h2>${faq(p.faq)}</div>
  </div></section>

  <section class="sec"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Verified delivery partners</span><h2 class="h2">Delivery partners hiring now</h2></div><a class="more" href="/about-us#partners">See all ${ic('arrow')}</a></div>
    <div class="partners">${partners.map(x => `<a href="${partnerHref(x)}">${H(x.name)}</a>`).join('')}</div>
  </div></section>

  <section class="sec tight"><div class="wrap">
    <div class="sec-head"><div><span class="eyebrow">Guides</span><h2 class="h2">Guides to get started</h2></div><a class="more" href="/blog">See all ${ic('arrow')}</a></div>
    <div class="guides">${posts.map(b => `<a class="guide" href="/blog/${b.slug}"><small>${H(b.category)}</small><b>${H(b.title)}</b><span>${H(b.read)} read</span></a>`).join('')}</div>
  </div></section>

  <section class="sec tight"><div class="wrap"><div class="band"><div><h2>Your next route starts with one application.</h2><p>It takes about five minutes. To browse all open jobs, <a href="/jobs" style="color:#fff;text-decoration:underline">click here</a>.</p></div><a class="btn btn-p" href="/locations">Find a job near me ${ic('arrow')}</a></div></div></section>`;
  return layout(req, pageOpts(p, { isHome: true }), body);
}

// ---------------- SEARCH (/jobs) ----------------
export function search(req, p) {
  const q = req.query;
  const facet = (k, v, label) => `<a class="chip" href="/jobs?${k}=${v}"${broken('FACET_LINKS_CRAWLABLE') ? '' : ' rel="nofollow"'}>${H(label)}</a>`;
  let results;
  if (broken('JOBS_PAGE_CSR')) {
    results = `<div id="results" class="jobs" data-query="${H(new URLSearchParams(q).toString())}"><div class="csr-loading">Loading jobs…</div></div>`;
  } else {
    const list = filterJobs(q);
    results = `<div class="jobs">${list.map(j => jobCard(j)).join('') || '<div class="empty">No jobs match these filters.</div>'}</div>`;
  }
  const body = `<section class="chero">${washes}<div class="wrap">
    ${crumbs([['Home', '/'], ['Jobs', '']])}
    <div class="g"><div>${h1(p.h1_mode, p.h1)}<p class="lead">Every open delivery job on Routelyn. Filter by city, vehicle or delivery partner.</p></div></div>
  </div></section>
  <section class="sec"><div class="wrap">
    <div class="chips" style="margin-top:0"><small>Vehicle:</small>${C().vehicles.map(v => facet('vehicle', v.slug, v.name)).join('')}</div>
    <div class="chips"><small>City:</small>${C().cities.map(c => facet('city', c.slug, c.name)).join('')}</div>
    <div class="chips" style="margin-bottom:22px"><small>Company:</small>${C().partners.map(x => facet('company', x.slug, x.name)).join('')}</div>
    ${results}
    <div class="pager">${[1, 2, 3, 4].map(n => `<a href="/jobs?page=${n}">${n}</a>`).join('')}</div>
  </div></section>`;
  return layout(req, pageOpts(p, { scripts: broken('JOBS_PAGE_CSR') ? '<script src="/js/search.js"></script>' : '' }), body);
}

export function filterJobs(q) {
  return linkedJobs().filter(j => (!q.city || j.city === q.city) && (!q.vehicle || j.vehicle === q.vehicle) && (!q.company || j.company === q.company) && (!q.role || j.role === q.role));
}

// ---------------- DIRECTORY ----------------
export function directory(req, p) {
  const cities = C().cities;
  const regions = [...new Set(cities.map(c => c.region))];
  const body = `<section class="chero">${washes}<div class="wrap">
    ${crumbs([['Home', '/'], ['Locations', '']])}
    <div class="g"><div><span class="eyebrow">By city</span>${h1(p.h1_mode, p.h1)}<p class="lead">${H(p.intro)}</p></div></div>
  </div></section>
  <section class="sec"><div class="wrap">
    <div class="cgrid">${regions.map(r => `<div class="cgroup"><h4><b>${H(r.slice(0, 2).toUpperCase())}</b>${H(r)}</h4>${cities.filter(c => c.region === r).map(c => c.page === 'no'
      ? `<div class="crow zero"><span class="nm">${H(c.name)}, ${H(c.st)}</span><span class="count">coming soon</span></div>`
      : `<a class="crow ${jobCount(c.slug) ? '' : 'zero'}" href="/locations/${c.slug}"><span class="nm">${H(c.name)}, ${H(c.st)}</span><span class="count">${jobCount(c.slug) ? jobCount(c.slug) + ' open' : 'waitlist'}</span></a>`).join('')}</div>`).join('')}</div>
  </div></section>`;
  return layout(req, pageOpts(p), body);
}

// ---------------- CITY / STATE ----------------
export function cityPage(req, p) {
  const isState = p.type === 'state';
  const c = isState ? null : city(p.ref);
  const jobs = linkedJobs().filter(j => isState ? city(j.city).st === p.ref : j.city === p.ref);
  const name = isState ? 'Texas' : c.name;
  const companies = new Set(jobs.map(j => j.company)).size;
  const jsOnly = broken('JS_ONLY_LINKS');
  const vf = ['all', ...C().vehicles.map(v => v.slug)].map(s => { const v = vehicle(s); const lbl = v ? v.name : 'All vehicles';
    return jsOnly ? `<span role="button" class="fchip" data-vf="${s}" onclick="routelynFilter(this)" aria-pressed="${s === 'all'}">${v ? ic(v.icon) : ''}${H(lbl)}</span>` : `<button data-vf="${s}" onclick="routelynFilter(this)" aria-pressed="${s === 'all'}">${v ? ic(v.icon) : ''}${H(lbl)}</button>`; }).join('');
  const nearby = C().cities.filter(x => !c || (x.slug !== c.slug && x.region === c.region)).slice(0, 6);
  const areas = lines((p.areas || '').replace(/,\s*/g, '\n'));
  const body = `<section class="chero">${washes}<div class="wrap">
    ${crumbs([['Home', '/'], ['Locations', '/locations'], [name, '']])}
    <div class="g"><div>
      <span class="pill live">${jobs.length} open jobs · Updated today</span>
      ${h1(p.h1_mode, p.h1)}
      <p class="lead">${H(p.intro)}</p>
      <div class="acts"><a class="btn btn-p" href="#jobs-list">See ${jobs.length} open jobs</a>${howLinkBtn()}</div>
    </div>
    <div class="facts"><div><b>${jobs.length}</b><span>open jobs in ${H(name)}</span></div><div><b>${companies}</b><span>delivery partners hiring</span></div><div><b>${areas.length || '—'}</b><span>areas covered</span></div></div></div>
  </div></section>
  <section class="sec"><div class="wrap layout">
    <div>
      <div class="block" id="jobs-list"><h2>Open jobs in ${H(name)}</h2>
        ${jobs.length ? `<div class="fbar">${vf}<span class="n">${jobs.length} results</span></div><div class="jobs">${jobs.map(j => jobCard(j, 'city_page')).join('')}</div>`
          : `<div class="empty">No open jobs right now. Check back soon.</div>`}
      </div>
      ${isState ? `<div class="block"><h2>Cities in Texas</h2><div class="tiles">${C().cities.filter(x => x.st === 'TX').map(x => `<a class="tile" href="${cityHref(x.slug)}">${ic('pin')}<span>${H(x.name)}<small>${jobCount(x.slug)} open</small></span></a>`).join('')}</div></div>` : ''}
      ${jobs.length && !isState ? `<div class="block"><h2>By vehicle in ${H(name)}</h2>${vcards(c.slug)}</div>` : ''}
      ${p.body || areas.length ? `<div class="block"><h2>Why drive in ${H(name)}</h2><div class="prose">${md(p.body)}</div>${areas.length ? `<div class="areas">${areas.map(a => `<div>${ic('pin')}${H(a)}</div>`).join('')}</div>` : ''}</div>` : ''}
      ${jobs.length ? `<div class="block"><h2>Requirements</h2>${reqs()}</div><div class="block"><h2>How it works</h2>${steps()}</div>` : ''}
      ${p.faq ? `<div class="block"><h2>FAQ: ${H(name)}</h2>${faq(p.faq)}</div>` : ''}
    </div>
    <aside class="aside">
      <div class="box cta"><b style="font-size:19px">Apply in ${H(name)}</b><p>Online application in about five minutes. The delivery partner contacts you directly.</p><a class="btn btn-p" href="#jobs-list">Browse jobs</a><a class="wa" href="https://wa.me/"${broken('ICON_LINKS_NO_NAME') ? '' : ''}>${ic('chat')} Chat on WhatsApp</a></div>
      ${nearby.length ? `<div class="box"><h4>Nearby cities</h4>${nearby.map(x => `<a class="lnk ${jobCount(x.slug) ? '' : 'zero'}" href="${cityHref(x.slug)}">${H(x.name)} <small>${jobCount(x.slug) || '—'}</small></a>`).join('')}</div>` : ''}
    </aside>
  </div></section>`;
  return layout(req, pageOpts(p), body);
}
const howLinkBtn = () => `<a class="btn btn-g" href="/how-it-works"${broken('NOFOLLOW_INTERNAL') ? ' rel="nofollow"' : ''}>How it works</a>`;

// ---------------- VEHICLE ----------------
export function vehiclePage(req, p) {
  const v = vehicle(p.ref);
  const jobs = linkedJobs().filter(j => j.vehicle === v.slug);
  const cities = [...new Set(jobs.map(j => j.city))];
  const imgAlt = broken('IMAGES_MISSING_ALT') ? '' : ` alt="${H(v.name)} used for package delivery"`;
  const body = `<section class="chero">${washes}<div class="wrap">
    ${crumbs([['Home', '/'], ['Vehicles', ''], [v.name, '']])}
    <div class="g"><div>
      <span class="eyebrow">${ic(v.icon)} ${H(v.license)}</span>
      ${h1('good', p.h1)}
      <p class="lead">${H(p.intro)}</p>
      <div class="acts"><a class="btn btn-p" href="#jobs">See open jobs</a></div>
    </div>
    <div class="facts"><div><b>${cities.length}</b><span>cities hiring</span></div><div><b>${jobs.length}</b><span>open jobs</span></div><div><b>No CDL</b><span>license needed</span></div></div></div>
  </div></section>
  <section class="sec"><div class="wrap layout">
    <div>
      ${p.h1_mode === 'double' ? `<h1 style="font-size:24px;margin-bottom:18px">${H(p.title)} Jobs</h1>` : ''}
      <img src="/images/vehicles/${v.slug}.svg" width="760" height="300"${imgAlt} style="border-radius:28px;background:var(--surface);margin-bottom:40px">
      <div class="block"><h2>${H(v.name)} jobs by city</h2><div class="tiles">${cities.map(cs => { const c = city(cs); return `<a class="tile" href="${cityHref(cs)}">${ic('pin')}<span>${H(c.name)}<small>${jobs.filter(j => j.city === cs).length} open</small></span></a>`; }).join('')}</div></div>
      <div class="block" id="jobs"><h2>Open ${H(v.name.toLowerCase())} jobs</h2><div class="jobs">${jobs.map(j => jobCard(j)).join('')}</div></div>
      <div class="block"><h2>Requirements</h2>${reqs()}</div>
      ${p.faq ? `<div class="block"><h2>FAQ</h2>${faq(p.faq)}</div>` : ''}
    </div>
    <aside class="aside">
      <div class="box cta"><b style="font-size:19px">Ready to drive?</b><p>Apply in about five minutes.</p><a class="btn btn-p" href="#jobs">See open jobs</a></div>
      <div class="box"><h4>Other vehicles</h4>${C().vehicles.filter(x => x.slug !== v.slug).map(x => `<a class="lnk" href="${vehicleHref(x)}">${H(x.name)} <small>→</small></a>`).join('')}</div>
    </aside>
  </div></section>`;
  return layout(req, pageOpts(p), body);
}

export function cityVehiclePage(req, p) {
  const [cs, vs] = p.ref.split('|'); const c = city(cs); const v = vehicle(vs);
  const jobs = linkedJobs().filter(j => j.city === cs && j.vehicle === vs);
  const body = `<section class="chero">${washes}<div class="wrap">
    ${crumbs([['Home', '/'], ['Locations', '/locations'], [c.name, `/locations/${cs}`], [v.name, '']])}
    <div class="g"><div><span class="pill live">${jobs.length} open</span>${h1(p.h1_mode, p.h1)}<p class="lead">${H(p.intro)}</p></div></div>
  </div></section>
  <section class="sec"><div class="wrap"><div class="jobs">${jobs.map(j => jobCard(j)).join('')}</div></div></section>`;
  return layout(req, pageOpts(p), body);
}

// ---------------- JOB ----------------
export function jobPage(req, j) {
  const c = city(j.city); const v = vehicle(j.vehicle); const p = partner(j.company);
  const expired = j.status === 'expired';
  const initials = p.name.split(' ').map(w => w[0]).slice(0, 2).join('');
  const day = pairs(j.day_in_life);
  const titleTag = j.meta_title;
  const showH1 = j.h1_mode !== 'none';
  const table = `<table class="${broken('WIDE_TABLE_MOBILE') ? 'wide-table' : ''}"><thead><tr><th>Shift</th><th>Start</th><th>Typical length</th><th>Days</th><th>Pay</th><th>Vehicle</th></tr></thead><tbody><tr><td>${H(j.schedule.split(',')[0])}</td><td>${j.role === 'dispatcher' ? '4:30 a.m.' : '9:30–11:00 a.m.'}</td><td>${j.employment_type === 'PART_TIME' ? '5–6 hours' : '8–10 hours'}</td><td>${H(j.schedule)}</td><td>${H(j.pay_text)}</td><td>${H(v ? v.long : 'Not applicable')}</td></tr></tbody></table>`;
  const tableWrap = broken('WIDE_TABLE_MOBILE') ? `<div class="prose">${table}</div>` : `<div class="tbl">${table}</div>`;
  const related = !broken('RELATED_JOBS_MISSING')
    ? `<div class="block"><h2>Similar jobs nearby</h2><div class="jobs">${linkedJobs().filter(x => x.hash !== j.hash && x.city === j.city && x.status !== 'expired').slice(0, 3).map(x => jobCard(x)).join('')}</div></div>` : '';
  const body = `<section class="jhero">${washes}<div class="wrap">
    ${broken('JOB_BREADCRUMBS_MISSING') ? '' : crumbs([['Home', '/'], ['Jobs', '/jobs'], [c.name, cityHref(c.slug)], [j.title, '']])}
    ${expired ? `<div class="notice gone" style="margin-top:18px">${ic('clock')}<div><b>This job is no longer accepting applications.</b>It was posted on ${H(j.posted_date)} and closed on ${H(j.valid_through)}. See other open jobs in ${H(c.name)}.</div></div>` : ''}
    ${showH1 ? `<h1>${H(j.title)}</h1>` : `<div style="font-family:var(--f-display);font-weight:600;font-size:clamp(28px,3.6vw,46px);line-height:1.06;margin-top:16px;letter-spacing:-.05em">${H(j.title)}</div>`}
    <div class="co"><span class="lg">${H(initials)}</span>${j.h1_mode === 'double' ? `<h1 style="font:inherit;margin:0">${H(p.name)}</h1>` : `<span>${H(p.name)}</span>`} · <span>${H(j.location_label)}</span></div>
    <div class="kv"><div><small>Pay</small><b>${H(j.pay_text.replace(' per hour', '/hr'))}</b></div><div><small>Schedule</small><b>${H(j.schedule.split(',')[0])}</b></div><div><small>Vehicle</small><b>${H(v ? v.name : 'None')}</b></div><div><small>Job type</small><b>${H(j.employment_type.replace('_', '-').toLowerCase())}</b></div></div>
  </div></section>
  <section class="sec"><div class="wrap layout">
    <div>
      <div class="block"><h2>About the job</h2><div class="prose"><p>${H(j.intro)}</p></div></div>
      ${day.length ? `<div class="block"><h2>What a typical day looks like</h2><div class="timeline">${day.map(([a, b]) => `<div><span></span><b>${H(a)}</b><p>${H(b)}</p></div>`).join('')}</div></div>` : ''}
      ${j.responsibilities ? `<div class="block"><h2>What you'll do</h2><div class="prose"><ul>${lines(j.responsibilities).map(x => `<li>${H(x)}</li>`).join('')}</ul></div></div>` : ''}
      ${j.requirements ? `<div class="block"><h2>What you need</h2>${reqs(lines(j.requirements).map(x => [x, '']))}</div>` : ''}
      ${j.benefits ? `<div class="block"><h2>Pay and benefits</h2><div class="prose"><p>Pay: <strong>${H(j.pay_text)}</strong>, paid weekly.</p><ul>${lines(j.benefits).map(x => `<li>${H(x)}</li>`).join('')}</ul></div></div>` : ''}
      <div class="block"><h2>Schedule</h2>${tableWrap}</div>
      <div class="block"><h2>About ${H(p.name)}</h2><div class="prose"><p>${H(p.about)}</p></div></div>
      ${related}
    </div>
    <aside class="aside">
      <div class="box cta"><b style="font-size:19px">${expired ? 'This job has closed' : 'Apply for this job'}</b><p>${expired ? 'Browse other open jobs in ' + H(c.name) + '.' : 'Takes about five minutes. ' + H(p.name) + ' will contact you.'}</p><a class="btn btn-p" href="${expired ? cityHref(c.slug) : '/apply/' + j.hash}">${expired ? 'See open jobs' : 'Apply now'}</a></div>
      <div class="box"><h4>Delivery partner</h4><div class="lnk">${partnerLink(p)}</div><p style="font-size:14px;color:var(--ink2)">Founded ${H(p.founded)} · ${H(p.fleet_size)} vehicles</p></div>
      <div class="box"><h4>More jobs</h4><a class="lnk" href="${cityHref(c.slug)}">Jobs in ${H(c.name)} <small>→</small></a>${v ? `<a class="lnk" href="${vehicleHref(v)}">${H(v.name)} jobs <small>→</small></a>` : ''}</div>
    </aside>
  </div></section>`;
  return layout(req, { title: titleTag, meta: j.meta_description, canonical: j.canonical, robots: expired && !broken('EXPIRED_JOBS_200') ? 'noindex' : j.robots, schema: j.schema_json }, body);
}

export function applyPage(req, j) {
  const p = partner(j.company); const c = city(j.city);
  const body = `<section class="chero">${washes}<div class="wrap"><div class="g"><div>
    <span class="eyebrow">Apply</span>
    <h1>${H(j.title)}</h1>
    <p class="lead">${H(p.name)} · ${H(c.name)}, ${H(c.st)}</p>
  </div></div></div></section>
  <section class="sec"><div class="wrap" style="max-width:760px">
    <div class="notice">${ic('clock')}<div><b>Applications for this route are paused.</b>${H(p.name)} has filled its current training class for this route. New classes open regularly, so check back soon or browse other open jobs.</div></div>
    <a class="btn btn-p" href="${cityHref(c.slug)}">See other jobs in ${H(c.name)}</a>
  </div></section>`;
  const fixed = !broken('APPLY_PAGES_INDEXABLE');
  return layout(req, { title: fixed ? `Apply: ${j.title} in ${c.name} | Routelyn` : 'Apply | Routelyn', meta: '', robots: fixed ? 'noindex,follow' : 'index,follow', canonical: '' }, body);
}

// ---------------- PARTNER ----------------
export function partnerPage(req, p) {
  const c = city(p.city);
  const jobs = linkedJobs().filter(j => j.company === p.slug);
  const thin = p.page_status === 'thin';
  const body = `<section class="chero">${washes}<div class="wrap">
    ${crumbs([['Home', '/'], ['About us', '/about-us'], [p.name, '']])}
    <div class="g"><div><span class="eyebrow">Delivery partner · ${H(c.name)}, ${H(c.st)}</span><h1>${H(p.name)}</h1><p class="lead">${H(p.about)}</p>
      <div class="acts"><a class="btn btn-p" href="/jobs?company=${p.slug}">See all jobs at ${H(p.name)}</a></div></div>
    ${thin ? '' : `<div class="facts"><div><b>${H(p.founded)}</b><span>founded</span></div><div><b>${H(p.fleet_size)}</b><span>vehicles</span></div><div><b>${jobs.length}</b><span>open jobs</span></div></div>`}</div>
  </div></section>
  ${thin ? '' : `<section class="sec"><div class="wrap two">
    <div><h2 class="h2" style="margin-bottom:18px">Open jobs</h2><div class="jobs">${jobs.map(j => jobCard(j)).join('') || '<div class="empty">No open jobs right now.</div>'}</div></div>
    <div><h2 class="h2" style="margin-bottom:18px">Benefits</h2>${reqs(lines(p.benefits).map(b => [b, '']))}</div>
  </div></section>`}`;
  return layout(req, { title: p.title, meta: p.meta_description, canonical: p.canonical, schema: p.schema_json }, body);
}

// ---------------- BLOG ----------------
export function blogIndex(req, p) {
  const pg = req.query.page === '2' ? 2 : 1;
  const list = C().blog.filter(b => pg === 1 ? b.listed === 'yes' : b.listed === 'page2');
  const readMore = broken('BLOG_INDEX_READ_MORE');
  const body = `<section class="chero">${washes}<div class="wrap">
    ${crumbs([['Home', '/'], ['Blog', '']])}
    <div class="g"><div>${h1(p.h1_mode, p.h1)}<p class="lead">${H(p.intro)}</p></div></div>
  </div></section>
  <section class="sec"><div class="wrap">
    <div class="guides">${list.map(b => readMore
      ? `<div class="guide"><small>${H(b.category)}</small><b>${H(b.title)}</b><a href="/blog/${b.slug}" style="color:var(--accent);font-weight:600">Read more →</a></div>`
      : `<a class="guide" href="/blog/${b.slug}"><small>${H(b.category)}</small><b>${H(b.title)}</b><span>${H(b.read)} read</span></a>`).join('')}</div>
    <div class="pager"><a href="/blog">1</a><a href="/blog?page=2">2</a></div>
  </div></section>`;
  return layout(req, pageOpts(p), body);
}

export function blogPost(req, b) {
  const csr = b.render === 'csr';
  const hasH1 = !/^<h2/.test(b.body.trim());
  const body = `<section class="chero">${washes}<div class="wrap"><div class="article">
    ${crumbs([['Home', '/'], ['Blog', '/blog'], [b.title, '']])}
    <span class="eyebrow" style="margin-top:20px">${H(b.category)}</span>
    ${hasH1 ? `<h1>${H(b.title)}</h1>` : ''}
    ${b.author || b.date ? `<div class="byline">${b.author ? `<span>By ${H(b.author)}</span>` : ''}${b.date ? `<span>${H(b.date)}</span>` : ''}<span>${H(b.read)} read</span></div>` : ''}
  </div></div></section>
  <section class="sec" style="padding-top:20px"><div class="wrap"><div class="article">
    ${csr ? `<div class="prose" id="post-body" data-slug="${H(b.slug)}"><p class="csr-loading">Loading article…</p></div>` : `<div class="prose">${md(b.body)}</div>`}
    <div class="band" style="margin-top:40px"><div><h2>Ready to start driving?</h2><p>Browse open delivery jobs near you.</p></div><a class="btn btn-p" href="/jobs">See jobs</a></div>
  </div></div></section>`;
  return layout(req, { title: b.meta_title, meta: b.meta_description, canonical: b.canonical, schema: b.schema_json, scripts: csr ? '<script src="/js/post.js"></script>' : '' }, body);
}

// ---------------- STATIC ----------------
export function staticPage(req, p) {
  let extra = '';
  if (p.ref === 'about') {
    extra = `<div class="block" id="partners"><h2>Our delivery partners</h2><div class="partners">${C().partners.filter(partnerLinkable).map(x => `<a href="${partnerHref(x)}">${H(x.name)}</a>`).join('')}</div></div>`;
  }
  if (p.ref === 'how') extra = `<div class="block"><h2>Step by step</h2>${steps()}</div><div class="block"><h2>Who's who</h2>${dspDiagram()}</div>`;
  const body = `<section class="chero">${washes}<div class="wrap">
    ${crumbs([['Home', '/'], [p.h1, '']])}
    <div class="g"><div>${h1(p.h1_mode, p.h1)}${p.intro ? `<p class="lead">${H(p.intro)}</p>` : ''}</div></div>
  </div></section>
  <section class="sec"><div class="wrap"><div class="article ${p.type === 'legal' ? 'legal' : ''}">
    ${p.type === 'faq' ? faq(p.faq) : ''}
    ${p.body ? `<div class="block prose">${md(tokens(p.ref === 'about' && !broken('MIXED_CONTENT_IMAGE') ? p.body.replace('http://{HOST}', '{BASE}') : p.body, req))}</div>` : ''}
    ${extra}
  </div></div></section>`;
  return layout(req, pageOpts(p), body);
}

// ---------------- SPANISH ----------------
export function spanishPage(req, p) {
  const lang = broken('SPANISH_LANG_ATTR_EN') ? 'en' : 'es';
  let main = '';
  if (p.type === 'es-jobs') main = `<div class="jobs">${linkedJobs().filter(j => j.status !== 'expired').slice(0, 20).map(j => jobCard(j)).join('')}</div>`;
  if (p.type === 'es-city') main = `<div class="jobs">${linkedJobs().filter(j => j.city === p.ref).map(j => jobCard(j)).join('')}</div>`;
  if (p.type === 'es-home') main = `<div class="tiles"><a class="tile" href="/es/empleos">${ic('search')}<span>Ver empleos<small>Todas las ciudades</small></span></a><a class="tile" href="/es/empleos/dallas">${ic('pin')}<span>Dallas<small>Empleos</small></span></a><a class="tile" href="/es/blog/como-ser-repartidor">${ic('doc')}<span>Cómo ser repartidor<small>Guía</small></span></a></div>`;
  const body = `<section class="chero">${washes}<div class="wrap">
    ${crumbs([['Inicio', '/es'], [p.h1, '']])}
    <div class="g"><div>${h1(p.h1_mode, p.h1)}<p class="lead">${H(p.intro)}</p></div></div>
  </div></section>
  <section class="sec"><div class="wrap">${p.body ? `<div class="prose article">${md(p.body)}</div>` : ''}${main}</div></section>`;
  return layout(req, pageOpts(p, { lang }), body);
}

export function notFound(req) {
  const body = `<section class="chero">${washes}<div class="wrap"><div class="g"><div><span class="eyebrow">404</span><h1>We couldn't find that page</h1><p class="lead">The page may have moved. Try the job search or browse by city.</p><div class="acts"><a class="btn btn-p" href="/jobs">Search jobs</a><a class="btn btn-g" href="/locations">Browse cities</a></div></div></div></div></section>`;
  return layout(req, { title: 'Page not found | Routelyn', meta: '', robots: 'noindex' }, body);
}
