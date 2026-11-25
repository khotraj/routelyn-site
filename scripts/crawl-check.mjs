// Verifies that planted issues are actually present on a running site.
// Usage: npm run check   (SITE=https://your-host npm run check for a deployed site)
import { JOBS } from './issues.mjs';
const SITE = (process.env.SITE || 'http://localhost:3000').replace(/\/$/, '');
const get = async (p, redirect = 'manual') => { const r = await fetch(SITE + p, { redirect }); return { status: r.status, loc: r.headers.get('location'), html: await r.text(), headers: r.headers }; };
const title = h => (h.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
const h1s = h => (h.match(/<h1[\s>]/g) || []).length;
const ld = h => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => m[1]);
let pass = 0, fail = 0;
const ok = (name, cond) => { cond ? pass++ : fail++; console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}`); };
const has = (j, t) => (' ' + j._flags + ' ').includes(' ' + t + ' ');

const home = await get('/');
ok('home: title > 100 chars', title(home.html).length > 100);
ok('home: meta description "Find jobs."', home.html.includes('content="Find jobs."'));
ok('home: two H1s', h1s(home.html) === 2);
ok('home: no JSON-LD', ld(home.html).length === 0);
ok('home: canonical on www host', /rel="canonical" href="[^"]*\/\/www\./.test(home.html));
ok('home: og:url staging leak', home.html.includes('staging.routelyn.internal'));
ok('home: hreflang to /es-us/', home.html.includes('/es-us/'));
ok('home: render-blocking vendor JS', home.html.includes('<script src="/js/vendor-bundle.js"></script>'));
ok('home: tracking param on feed links', home.html.includes('?jclickid='));
ok('home: hero PNG 5MB', (await fetch(SITE + '/images/hero-wash.png')).headers.get('content-length') > 4e6);
ok('/home duplicate 200', (await get('/home')).status === 200);

const jobsPg = await get('/jobs');
ok('/jobs noindex', jobsPg.html.includes('content="noindex,follow"'));
ok('/jobs no H1', h1s(jobsPg.html) === 0);
ok('/jobs CSR shell', jobsPg.html.includes('Loading jobs'));
ok('/jobs?city canonical echoes params', (await get('/jobs?city=dallas')).html.includes('jobs?city=dallas"'));

const austin = await get('/locations/austin'); ok('austin H1 "inAustin"', austin.html.includes('inAustin'));
const tampa = await get('/locations/tampa'); ok('tampa H1/title say Orlando', /<h1>[^<]*Orlando/.test(tampa.html) && title(tampa.html).includes('Orlando'));
ok('tampa canonical → /locations/orlando', tampa.html.includes('/locations/orlando"'));
ok('tampa utm on job links', tampa.html.includes('utm_medium=city_page'));
const clt = await get('/locations/charlotte'); ok('charlotte broken headings + Nashville FAQ', clt.html.includes('H3: H2:') && clt.html.includes('<h2></h2>') && clt.html.includes('Middle Tennessee'));
const col = await get('/locations/columbus'); ok('columbus {{city}} title + noindex', title(col.html).includes('{{city}}') && col.html.includes('noindex'));
ok('phoenix 500', (await get('/locations/phoenix')).status === 500);
ok('houston 404', (await get('/locations/houston')).status === 404);
ok('/driver-jobs/dallas duplicate 200', (await get('/driver-jobs/dallas')).status === 200);
const chi = await get('/locations/chicago'); ok('chicago control: valid FAQPage + Breadcrumb', (() => { try { const a = JSON.parse(ld(chi.html)[0]); return a.length === 2; } catch { return false; } })());

for (const j of JOBS) {
  const r = await get('/job/' + j.hash); const blocks = ld(r.html);
  if (j._flags === 'CONTROL') ok(`job control ${j.hash}: valid JobPosting with salary`, (() => { try { const o = JSON.parse(blocks[0]); return o['@type'] === 'JobPosting' && o.baseSalary && o.datePosted; } catch { return false; } })());
  if (has(j, 'S:none')) ok(`job ${j.hash}: no JSON-LD`, blocks.length === 0);
  if (has(j, 'S:syntax')) ok(`job ${j.hash}: invalid JSON-LD`, (() => { try { JSON.parse(blocks[0]); return false; } catch { return true; } })());
  if (has(j, 'T:undef')) ok(`job ${j.hash}: "undefined" title`, title(r.html).startsWith('undefined'));
  if (has(j, 'EXP')) ok(`job ${j.hash}: expired but 200`, r.status === 200 && r.html.includes('no longer accepting'));
}

// BFS crawl of internal links
const seen = new Set(['/']); const queue = ['/']; const statuses = {}; const linkedJobs = new Set();
while (queue.length && seen.size < 600) {
  const p = queue.shift();
  const r = await get(p); statuses[p] = r.status;
  if (r.status >= 300 && r.status < 400 && r.loc) { const to = new URL(r.loc, SITE).pathname; if (!seen.has(to) && !seen.has(to + '?')) { seen.add(to); queue.push(to); } continue; }
  if (!(r.headers.get('content-type') || '').includes('html')) continue;
  for (const m of r.html.matchAll(/href="(\/[^"#]*)/g)) {
    const u = m[1].replace(/&amp;/g, '&');
    if (/\.(css|svg|png|js|xml|txt)$/.test(u)) continue;
    const path = u.split('?')[0];
    if (path.startsWith('/job/')) linkedJobs.add(path);
    const key = u.includes('?') && !u.startsWith('/jobs') && !u.startsWith('/blog') ? path : u;
    if (!seen.has(key)) { seen.add(key); queue.push(key); }
  }
}
const orphanJobs = JOBS.filter(j => has(j, 'ORPHAN')).map(j => '/job/' + j.hash);
ok('orphan jobs not reachable by crawl', orphanJobs.every(o => !linkedJobs.has(o)));
ok('control jobs reachable by crawl', JOBS.filter(j => j._flags === 'CONTROL').every(j => linkedJobs.has('/job/' + j.hash)));
ok('orphan partner not reachable', !seen.has('/about-us/about-redclay-parcel-group'));
const bad = Object.entries(statuses).filter(([, s]) => s >= 400);
console.log(`\nCrawled ${Object.keys(statuses).length} URLs. Error URLs found by crawl:`, bad.map(([u, s]) => `${s} ${u}`).join(', '));

const rob = await get('/robots.txt'); ok('robots blocks GPTBot + no Sitemap line', /GPTBot\s*\nDisallow: \//.test(rob.html) && !/sitemap:/i.test(rob.html));
ok('llms.txt 404', (await get('/llms.txt')).status === 404);
const sm = await get('/sitemap.xml'); ok('sitemap has 404/500/http URLs', sm.html.includes('/locations/houston') && sm.html.includes('/locations/phoenix') && sm.html.includes('<loc>http://'));
ok('redirect loop /referrals', (await get('/referrals')).loc?.endsWith('/referral') && (await get('/referral')).loc?.endsWith('/referrals'));
ok('/driver-jobs is 302', (await get('/driver-jobs')).status === 302);
const es = await get('/es'); ok('spanish lang="en" + es-SP', es.html.includes('<html lang="en">') && es.html.includes('hreflang="es-SP"'));
ok('CSR blog post shell', (await get('/blog/is-being-a-delivery-driver-hard')).html.includes('Loading article'));
ok('about-us mixed content', (await get('/about-us')).html.includes('src="http://'));
ok('internal note leak', (await get('/blog/what-is-a-delivery-service-partner')).html.includes('Project Rota'));
ok('faq schema/page mismatch (18 vs 21)', (await get('/faq')).html.includes('18 or older'));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
