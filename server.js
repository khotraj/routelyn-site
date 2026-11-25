import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { C, broken, setting, tokens, page, job, partner, post, linkedJobs, H } from './lib/content.js';
import * as P from './lib/pages.js';
import { md } from './lib/md.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);
app.set('strict routing', false);

// Static assets
app.use(express.static(path.join(ROOT, 'public'), { maxAge: '1h', index: false }));

// Redirects from the Excel "Redirects" sheet (exact path match)
app.use((req, res, next) => {
  const r = C().redirects.find(x => x.from === req.path);
  if (r) return res.redirect(r.status, r.to);
  next();
});

const send = (res, html, status = 200) => res.status(status).type('html').send(html);

// ---------- machine files ----------
app.get('/robots.txt', (req, res) => res.type('text/plain').send(tokens(C().robots, req)));

app.get('/llms.txt', (req, res) => {
  const t = setting('llms_txt');
  if (!t) return send(res, P.notFound(req), 404);
  res.type('text/plain').send(tokens(t, req));
});

app.get('/sitemap.xml', (req, res) => {
  const rows = C().sitemap.map(r => `  <url><loc>${H(tokens(r.loc, req))}</loc>${r.lastmod ? `<lastmod>${H(r.lastmod)}</lastmod>` : ''}</url>`).join('\n');
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`);
});

app.get('/sitemap-jobs.xml', (req, res) => {
  if (!broken('ORPHAN_SITEMAP')) return send(res, P.notFound(req), 404);
  const rows = C().jobs.map(j => `  <url><loc>${H(tokens('{BASE}/job/' + j.hash, req))}</loc><lastmod>${j.posted_date}</lastmod></url>`).join('\n');
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`);
});

// ---------- JSON APIs (used by client-side rendered parts) ----------
app.get('/api/jobs', (req, res) => {
  if (!broken('API_CRAWLABLE')) res.set('X-Robots-Tag', 'noindex');
  const list = P.filterJobs(req.query).map(j => ({ hash: j.hash, title: j.title, company: partner(j.company)?.name, location: j.location_label, vehicle: j.vehicle, schedule: j.schedule, pay: j.pay_text, posted: j.posted_date, status: j.status }));
  res.json({ count: list.length, jobs: list });
});
app.get('/api/posts/:slug', (req, res) => {
  if (!broken('API_CRAWLABLE')) res.set('X-Robots-Tag', 'noindex');
  const b = post(req.params.slug);
  if (!b) return res.status(404).json({ error: 'not found' });
  res.json({ slug: b.slug, html: md(b.body) });
});

// ---------- pages ----------
app.get('/', (req, res) => send(res, P.home(req, page('/'))));
app.get('/home', (req, res) => broken('HOME_DUPLICATE_PATH') ? send(res, P.home(req, page('/home'))) : res.redirect(301, '/'));
app.get('/jobs', (req, res) => send(res, P.search(req, page('/jobs'))));
app.get('/locations', (req, res) => send(res, P.directory(req, page('/locations'))));

app.get('/locations/:city', (req, res, next) => {
  const p = page(`/locations/${req.params.city}`);
  if (!p) return next();
  if (req.params.city === 'phoenix' && broken('PHOENIX_500')) throw new Error('City page render failed: cannot read properties of undefined (reading "zones")');
  send(res, P.cityPage(req, p));
});
app.get('/locations/:city/:vehicle', (req, res, next) => {
  const p = page(`/locations/${req.params.city}/${req.params.vehicle}`);
  if (!p) return next();
  send(res, P.cityVehiclePage(req, p));
});
app.get('/driver-jobs/:city', (req, res, next) => {
  const p = page(`/driver-jobs/${req.params.city}`);
  if (!p) return next();
  if (!broken('DRIVER_JOBS_DUPLICATES')) return res.redirect(301, `/locations/${req.params.city}`);
  send(res, P.cityPage(req, p));
});
app.get('/vehicles/:slug', (req, res, next) => {
  const p = page(`/vehicles/${req.params.slug}`);
  if (!p) return next();
  send(res, P.vehiclePage(req, p));
});

app.get('/job/:hash', (req, res, next) => {
  const j = job(req.params.hash);
  if (!j) return next();
  const status = j.status === 'expired' && !broken('EXPIRED_JOBS_200') ? 410 : 200;
  send(res, P.jobPage(req, j), status);
});
app.get('/apply/:hash', (req, res, next) => {
  const j = job(req.params.hash);
  if (!j) return next();
  send(res, P.applyPage(req, j));
});

app.get('/about-us/about-:slug', (req, res, next) => {
  const p = partner(req.params.slug);
  if (!p) return next();
  send(res, P.partnerPage(req, p));
});

app.get('/blog', (req, res) => send(res, P.blogIndex(req, page('/blog'))));
app.get('/blog/:slug', (req, res, next) => {
  const b = post(req.params.slug);
  if (!b) return next();
  send(res, P.blogPost(req, b));
});

// Everything else defined in the Pages sheet (static, faq, legal, Spanish)
app.get('*', (req, res, next) => {
  const p = page(req.path.replace(/\/$/, '') || '/');
  if (!p) return next();
  if (p.type.startsWith('es-')) return send(res, P.spanishPage(req, p));
  send(res, P.staticPage(req, p));
});

// 404
app.use((req, res) => send(res, P.notFound(req), 404));

// 500
app.use((err, req, res, _next) => {
  console.error(err.message);
  res.status(500).type('html').send('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Error</title></head><body><h1>500 Internal Server Error</h1><p>Something went wrong.</p></body></html>');
});

export default app;

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Routelyn running on http://localhost:${port}`));
}
