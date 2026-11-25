import { ICON, ILL } from './art.js';
import { C, H, broken, setting, tokens, city, vehicle, cityHasPage, partnerLinkable, partnerHref, partner, daysAgo, pairs, lines } from './content.js';

export const ic = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ''}</svg>`;
const SOC = {
  fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a0 0 0 0 1 0 0z"/>',
  ig: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".6"/>',
  in: '<path d="M6 10v8M6 6v.01M10 18v-5a3 3 0 0 1 6 0v5M10 10v8"/>',
};

// ---------- <head> ----------
export function head(req, o) {
  const s = C().settings;
  const canonical = tokens(o.canonical, req);
  const ogUrl = broken('OG_URL_HARDCODED_HOST') ? (setting('staging_host') + req.path) : tokens('{BASE}', req) + req.path;
  const schema = (o.schema || '').trim();
  const hreflang = (() => { try { return o.hreflang ? JSON.parse(o.hreflang) : []; } catch { return []; } })();
  const fonts = broken('FONTS_RENDER_BLOCKING')
    ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@200;300;400;500;600;700;800;900&family=Onest:wght@100;200;300;400;500;600;700;800;900">`
    : `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;600;700&family=Onest:wght@400;500;600;700&display=swap">`;
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${H(o.title)}</title>
${o.meta ? `<meta name="description" content="${H(o.meta)}">` : ''}
${o.robots && o.robots !== 'index,follow' ? `<meta name="robots" content="${H(o.robots)}">` : ''}
${canonical ? `<link rel="canonical" href="${H(canonical)}">` : ''}
${hreflang.map(([l, u]) => `<link rel="alternate" hreflang="${H(l)}" href="${H(tokens(u, req))}">`).join('\n')}
<meta property="og:url" content="${H(ogUrl)}">
${o.ogImage ? `<meta property="og:title" content="${H(o.title)}"><meta property="og:image" content="${H(tokens(o.ogImage, req))}"><meta property="og:type" content="website">` : ''}
${s.gsc_verification ? `<meta name="google-site-verification" content="${H(s.gsc_verification)}">` : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${fonts}
<link rel="stylesheet" href="/css/site.css">
${broken('RENDER_BLOCKING_VENDOR_JS') ? '<script src="/js/vendor-bundle.js"></script>' : ''}
${s.ga4_measurement_id ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${H(s.ga4_measurement_id)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${H(s.ga4_measurement_id)}');</script>` : ''}
${schema ? `<script type="application/ld+json">\n${tokens(schema, req)}\n</script>` : ''}
${o.extraHead || ''}
</head>`;
}

// ---------- navigation ----------
const findJobsHref = () => broken('NAV_LINKS_TO_REDIRECT') ? '/drivers' : '/jobs';
const roleHref = r => broken('NAV_ROLE_LINKS_404') ? `/roles/${r.slug}` : `/jobs?role=${r.slug}`;
export const vehicleHref = v => v.hub === 'yes' ? `/vehicles/${v.slug}` : `/jobs?vehicle=${v.slug}`;
export const cityHref = slug => cityHasPage(slug) ? `/locations/${slug}` : `/jobs?city=${slug}`;
const howLink = (label, cls = '') => `<a ${cls ? `class="${cls}" ` : ''}href="/how-it-works"${broken('NOFOLLOW_INTERNAL') ? ' rel="nofollow"' : ''}>${label}</a>`;

export function jobCount(slug) { return C().jobs.filter(j => j.city === slug && j.linked !== 'no').length; }

function mega() {
  const cities = C().cities;
  const regions = [...new Set(cities.map(c => c.region))].map(r => {
    const list = cities.filter(c => c.region === r && (c.page !== 'no' || (broken('NAV_CITY_LINKS_404') && ['houston', 'atlanta'].includes(c.slug))));
    return `<div class="rg"><b>${H(r)}</b>${list.map(c => {
      const href = c.page === 'no' ? `/locations/${c.slug}` : `/locations/${c.slug}`;
      const n = jobCount(c.slug);
      return `<a href="${href}" class="${n ? '' : 'zero'}"><span>${H(c.name)}</span><span class="count">${n || '—'}</span></a>`;
    }).join('')}</div>`;
  }).join('');
  const vs = C().vehicles.map(v => `<a href="${vehicleHref(v)}">${ic(v.icon)}<b>${H(v.name)}</b><small>${H(v.license)}</small></a>`).join('');
  const rs = C().roles.map(r => `<a href="${roleHref(r)}">${H(r.name)}</a>`).join('');
  return `<div class="mega" role="region" aria-label="Find jobs"><div class="wrap">
    <div><h4>Cities with open jobs</h4><div class="regions">${regions}</div></div>
    <div class="vl"><h4>Vehicles</h4>${vs}</div>
    <div class="rl"><h4>Roles</h4>${rs}</div>
    <div class="qs"><h4>Quick search</h4><form action="/jobs" method="get" class="in">${ic('search')}<input name="q" placeholder="City or ZIP" aria-label="City or ZIP"></form><div class="combo"><small style="color:var(--ink3);font-weight:600;font-size:12.5px">Popular</small><a href="/locations/dallas/cargo-van">Cargo van in Dallas →</a><a href="/locations/chicago">Delivery jobs in Chicago →</a><a href="/vehicles/cargo-van">Cargo van jobs →</a></div></div>
    <div class="foot"><a class="more" href="/locations">All cities ${ic('arrow')}</a><a class="more" href="${findJobsHref()}">All jobs: ${C().jobs.length} open ${ic('arrow')}</a></div>
  </div></div>`;
}

function logo(isHome) {
  const inner = `<a class="logo" href="/" aria-label="Routelyn home"><span class="mk">${ic('util')}</span><span>route<b>lyn</b></span></a>`;
  return isHome && broken('HOME_DOUBLE_H1') ? `<h1 style="margin:0;font:inherit;letter-spacing:inherit">${inner}</h1>` : inner;
}

export function header(isHome) {
  return `<header class="hdr" id="hdr"><div class="wrap">
    ${logo(isHome)}
    <ul class="nav">
      <li><button class="top" data-open="opp" aria-expanded="false">Find jobs ${ic('chev')}</button></li>
      <li style="position:relative"><button class="top" data-open="how" aria-expanded="false">How it works ${ic('chev')}</button>
        <div class="drop">${howLink('How Routelyn works')}<a href="/faq">FAQ</a><a href="/blog/how-to-become-a-delivery-driver">How to become a driver</a><a href="/blog/what-is-a-delivery-service-partner">What is a delivery partner?</a></div></li>
      <li><a class="top" href="/about-us#partners">Delivery partners</a></li>
      <li><a class="top" href="/blog">Guides</a></li>
    </ul>
    <div class="hdr-r"><span class="mkt"><b>US</b> English · <a href="/es">ES</a></span><a class="btn btn-p btn-sm" href="${findJobsHref()}">Find jobs</a></div>
    <button class="burger" data-drawer aria-label="Menu" aria-expanded="false">${ic('menu')}</button>
  </div>
  ${mega()}
  <div class="drawer"><div class="wrap">
    <details open><summary>By city ${ic('chev')}</summary><div class="dl">${C().cities.filter(c => c.page !== 'no').map(c => `<a href="/locations/${c.slug}"><span>${H(c.name)}</span></a>`).join('')}<a href="/locations" style="color:var(--accent);font-weight:600">All cities →</a></div></details>
    <details><summary>By vehicle ${ic('chev')}</summary><div class="dl">${C().vehicles.map(v => `<a href="${vehicleHref(v)}">${H(v.name)}</a>`).join('')}</div></details>
    <details><summary>By role ${ic('chev')}</summary><div class="dl">${C().roles.map(r => `<a href="${roleHref(r)}">${H(r.name)}</a>`).join('')}</div></details>
    <a class="solo" href="/how-it-works">How it works</a><a class="solo" href="/blog">Guides</a>
    <a class="btn btn-p" href="${findJobsHref()}">Find delivery jobs</a>
  </div></div>
  </header>`;
}

export function footer() {
  const s = C().settings;
  const socials = (s.social_links || '').split(',').map(x => x.trim()).filter(Boolean);
  const noName = broken('ICON_LINKS_NO_NAME');
  const socialHtml = ['fb', 'ig', 'in'].map((k, i) => {
    const href = socials[i] || '#';
    const label = { fb: 'Facebook', ig: 'Instagram', in: 'LinkedIn' }[k];
    return `<a href="${H(href)}"${noName ? '' : ` aria-label="Routelyn on ${label}"`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${SOC[k]}</svg></a>`;
  }).join('');
  const entity = [s.legal_entity_name, s.legal_address].filter(Boolean).join(' · ');
  const top = C().cities.filter(c => c.page === 'yes' || c.page === 'error').slice(0, 8);
  return `<footer class="ftr"><div class="wrap"><div class="fgrid">
    <div class="about">${logo(false)}<p>Routelyn lists delivery driver jobs from independent, locally owned delivery partners. You are hired by the delivery partner, not by Routelyn.</p><div class="socials">${socialHtml}</div></div>
    <div><h5>Popular cities</h5>${top.map(c => `<a href="/locations/${c.slug}">${H(c.name)}</a>`).join('')}<a href="/locations" style="color:var(--accent);font-weight:600">All cities</a></div>
    <div><h5>Vehicles</h5>${C().vehicles.map(v => `<a href="${vehicleHref(v)}">${H(v.name)}</a>`).join('')}</div>
    <div><h5>Roles</h5>${C().roles.map(r => `<a href="${roleHref(r)}">${H(r.name)}</a>`).join('')}</div>
    <div><h5>Company</h5>${howLink('How it works')}<a href="/about-us">About us</a><a href="/faq">FAQ</a><a href="/contact">Contact</a>${broken('FOOTER_BROKEN_LINKS') ? '<a href="/careers/benefits">Driver benefits</a><a href="/referrals">Referral program</a>' : ''}<a href="/privacy-policy">Privacy</a><a href="/terms-and-conditions">Terms</a></div>
  </div>
  <div class="fbase"><span>© 2026 Routelyn${entity ? ' · ' + H(entity) : ''}</span><span class="sites"><a href="/">English</a><a href="/es">Español</a></span></div>
  </div></footer>
  <div class="mbar"><a class="btn btn-p" href="${findJobsHref()}">Find delivery jobs</a><a class="btn btn-g wa" href="https://wa.me/"${noName ? '' : ' aria-label="Chat on WhatsApp"'}>${ic('chat')}</a></div>`;
}

export function layout(req, o, body) {
  const lang = o.lang || 'en';
  const promoStatic = !broken('PROMO_BANNER_CLS') ? `<div class="promo">Holiday peak hiring is open: routes start December 1. <a href="/jobs">See open jobs</a></div>` : '';
  return `<!doctype html>
<html lang="${lang}">
${head(req, o)}
<body>
${promoStatic}
<div class="site">
${header(o.isHome)}
<main>
${body}
</main>
${footer()}
</div>
<script src="/js/site.js" defer></script>
${broken('PROMO_BANNER_CLS') ? '<script src="/js/promo.js"></script>' : ''}
${o.scripts || ''}
</body>
</html>`;
}

// ---------- components ----------
export function crumbs(items) {
  return `<nav class="crumbs" aria-label="breadcrumb">${items.map((it, i) => i === items.length - 1 ? `<span aria-current="page">${H(it[0])}</span>` : `<a href="${it[1]}">${H(it[0])}</a><i>/</i>`).join('')}</nav>`;
}
export const washes = '<div class="washes" aria-hidden="true"><i></i><i></i><i></i></div>';

export function jobHref(j, src) {
  if (!broken('TRACKING_PARAMS_ON_LINKS') || !src) return `/job/${j.hash}`;
  return src === 'home' ? `/job/${j.hash}?jclickid=${j.ref_id}h` : `/job/${j.hash}?utm_source=routelyn&utm_medium=${src}`;
}

export function jobCard(j, src) {
  const v = vehicle(j.vehicle);
  const p = partner(j.company);
  return `<a class="job" href="${jobHref(j, src)}" data-veh="${H(j.vehicle || 'none')}">
    <span class="vic">${ic(v ? v.icon : 'role')}</span>
    <h3>${H(j.title)}</h3>
    <div class="m"><span>${ic('building')}${H(p ? p.name : '')}</span><span>${ic('pin')}${H(j.location_label)}</span><span>${ic('clock')}${H(j.schedule.split(',')[0])}</span></div>
    <div class="r"><span class="pill">${H(v ? v.name : 'No driving')}</span><small>Posted ${daysAgo(j.posted_date)}</small></div></a>`;
}

export function vcards(citySlug) {
  return `<div class="vgrid">${C().vehicles.map(v => {
    const jobs = C().jobs.filter(j => j.vehicle === v.slug && j.linked !== 'no' && (!citySlug || j.city === citySlug));
    let href = vehicleHref(v);
    if (citySlug) href = (citySlug === 'dallas' && v.slug === 'cargo-van') ? '/locations/dallas/cargo-van' : `/jobs?city=${citySlug}&vehicle=${v.slug}`;
    return `<a class="vcard" href="${href}">${ic(v.icon)}<h3>${H(v.name)}</h3><p>${H(v.note)}</p><div class="meta"><span>${H(v.license)}</span><span>${jobs.length} open →</span></div></a>`;
  }).join('')}</div>`;
}

const STEPS = [['Pick a job', 'Filter by city and vehicle and compare pay and schedules from each delivery partner.'], ['Apply online', 'Contact details, license and consent for a background check. About five minutes.'], ['Background check', 'The delivery partner runs a background check and drug screen, usually 3–7 business days.'], ['Paid training', 'Classroom time on safety and the driver app, then ride-along days with a lead driver.'], ['First routes', 'Start on lighter routes and build up to a full route in your first weeks.']];
const STEP_META = ['On Routelyn', 'Online, ~5 min', 'By the delivery partner', 'Paid', 'Week 2'];
export function steps() {
  return `<ol class="journey">${STEPS.map(([b, p], i) => `<li class="jstep"><div class="jill"><span class="jn">${i + 1}</span>${ILL[i]}</div><div class="jtxt"><b>${H(b)}</b><p>${H(p)}</p><span class="jmeta">${H(STEP_META[i])}</span></div></li>`).join('')}</ol>`;
}

const REQS = [['Valid driver\'s license', 'A standard U.S. license. No CDL needed for vans or non-CDL box trucks.'], ['21 or older', 'Required by most delivery partners for driving roles.'], ['Background check', 'Plus a drug screen, run by the delivery partner.'], ['On your feet', 'Able to lift up to 50 lbs and walk most of the shift.'], ['Smartphone', 'For the driver app, navigation and delivery photos.']];
export function reqs(list = REQS) { return `<div class="reqs">${list.map(([b, p]) => `<div class="req">${ic('check')}<div><b>${H(b)}</b>${p ? `<p>${H(p)}</p>` : ''}</div></div>`).join('')}</div>`; }

export function faq(cell) {
  const ps = pairs(cell);
  if (!ps.length) return '';
  return `<div class="faq">${ps.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${H(q)} ${ic('chev')}</summary><p>${H(a || '')}</p></details>`).join('')}</div>`;
}

export function dspDiagram() {
  const n = [['You', 'The driver, with a valid license. The van is usually provided.'], ['Delivery partner', 'A local company that hires, trains, schedules and pays you.'], ['Delivery network', 'Hands packages and planned routes to the partner at the station.']];
  return `<div class="dsp">
    <svg viewBox="0 0 720 120" class="dsp-svg" aria-hidden="true">
      <path d="M150 60 H300" class="d-line"/><path d="M150 60 H300" class="d-flow"/>
      <path d="M420 60 H570" class="d-line"/><path d="M570 60 H420" class="d-flow d-rev"/>
      <circle r="5" class="d-dot"><animateMotion dur="3.2s" repeatCount="indefinite" path="M150 60 H300"/></circle>
      <rect width="12" height="11" rx="2" x="-6" y="-5.5" class="d-pkg"><animateMotion dur="3.2s" repeatCount="indefinite" path="M570 60 H420"/></rect>
      <text x="225" y="44" text-anchor="middle" class="d-lbl">hiring and routes</text><text x="495" y="44" text-anchor="middle" class="d-lbl">packages</text>
      <g transform="translate(90 60)"><circle r="46" class="d-node"/><g transform="translate(-16 -16) scale(1.35)" class="d-ic">${ICON.role}</g></g>
      <g transform="translate(360 60)"><circle r="54" class="d-node d-op"/><g transform="translate(-16 -16) scale(1.35)" class="d-ic">${ICON.building}</g></g>
      <g transform="translate(630 60)"><circle r="46" class="d-node"/><g transform="translate(-16 -16) scale(1.35)" class="d-ic">${ICON.util}</g></g>
    </svg>
    <div class="dsp-cap">${n.map(([b, p]) => `<div><b>${H(b)}</b><p>${H(p)}</p></div>`).join('')}</div>
    <p class="dsp-note">Your employer is the delivery partner. Each partner sets its own pay, schedules and benefits.</p>
  </div>`;
}

export function payWeek() {
  const d = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']; const on = [1, 1, 0, 1, 1, 0, 0];
  return `<div class="pay"><div class="pay-days">${d.map((x, i) => `<div class="pd ${on[i] ? 'on' : ''}" style="--i:${i}"><span>${x}</span><i></i><small>${on[i] ? 'route' : 'off'}</small></div>`).join('')}<div class="pd pay-out" style="--i:7"><span>Payday</span><i></i><small>every Friday</small></div></div><p class="pay-note">Example 4×10 week: four 10-hour routes, three days off, paid weekly by direct deposit.</p></div>`;
}

export function partnerLink(p) {
  if (!p) return '';
  return partnerLinkable(p) ? `<a href="${partnerHref(p)}">${H(p.name)}</a>` : `<span>${H(p.name)}</span>`;
}

export function h1(mode, text, extraClass = '') {
  if (mode === 'none') return `<div class="h1like ${extraClass}" style="font-family:var(--f-display);font-weight:650;font-size:clamp(30px,4vw,50px);line-height:1.05;letter-spacing:-.05em;margin-top:16px">${H(text)}</div>`;
  return `<h1${extraClass ? ` class="${extraClass}"` : ''}>${H(text)}</h1>`;
}

export { lines, pairs };
