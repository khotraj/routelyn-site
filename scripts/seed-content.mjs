// Generates content/site-content.xlsx from the seed modules.
// WARNING: overwrites the workbook. Only run with --force once the team has started editing Excel.
import ExcelJS from 'exceljs';
import fs from 'node:fs';
import { CITIES, VEHICLES, PARTNERS, ROLES } from './seed/data.mjs';
import { buildJobs } from './seed/jobs.mjs';
import { BLOG } from './seed/blog.mjs';
import { PAGES, REDIRECTS, ROBOTS_TXT, SETTINGS, TECH_FLAGS } from './seed/pages.mjs';

const OUT = 'content/site-content.xlsx';
if (fs.existsSync(OUT) && !process.argv.includes('--force')) {
  console.error(`${OUT} already exists. It is the source of truth now. Re-run with --force to overwrite it.`);
  process.exit(1);
}

const wb = new ExcelJS.Workbook();
wb.creator = 'Routelyn seed';

function sheet(name, columns, rows, note) {
  const ws = wb.addWorksheet(name, { views: [{ state: 'frozen', ySplit: 1 }] });
  ws.columns = columns.map(c => ({ header: c.h, key: c.k, width: c.w || 22 }));
  rows.forEach(r => ws.addRow(r));
  const head = ws.getRow(1);
  head.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  head.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF14182B' } };
  ws.eachRow((row, i) => { if (i > 1) row.alignment = { vertical: 'top', wrapText: true }; });
  if (note) ws.getCell('A1').note = note;
  return ws;
}

const jobs = buildJobs();

// ---------- README ----------
const readme = wb.addWorksheet('README');
readme.columns = [{ width: 150 }];
[
  'ROUTELYN SITE CONTENT — this workbook is the source of truth for the website.',
  '',
  'How to change the site:',
  '  1. Edit any cell in the sheets below and save the file.',
  '  2. Run `npm run content` (or just redeploy — the build runs it), then restart the server.',
  '',
  'Tokens you can use in URLs / schema: {BASE} = the site origin (https://your-host), {WWW} = the www. variant of the host, {HTTP} = the http:// variant, {HOST} = bare host, {SELF} = current URL including query string.',
  'schema_json cells hold raw JSON-LD. Paste a JSON object or an array of objects. Invalid JSON is output as-is (that is one of the planted bugs).',
  'Multi-value cells: one item per line. FAQ cells: one "Question :: Answer" per line. day_in_life: "Step :: Description" per line.',
  'Body cells use light markdown: blank line = paragraph, "## " = H2, "### " = H3, "- " = bullet, [text](url) = link, **bold**. Lines starting with "<" are raw HTML.',
  'TechFlags: code-level issues. Set state to FIXED to switch the fix on, BROKEN to restore the planted issue.',
  'Robots / Redirects / Sitemap sheets drive /robots.txt, server redirects and /sitemap.xml directly.',
  '',
  'The answer key (which issues were planted where) is in issue-registry/Routelyn_Planted_Issues.xlsx — it is NOT deployed.',
].forEach(l => readme.addRow([l]));
readme.getRow(1).font = { bold: true, size: 14 };

sheet('Settings', [{ h: 'key', k: 'key', w: 26 }, { h: 'value', k: 'value', w: 60 }, { h: 'notes', k: 'notes', w: 70 }],
  SETTINGS.map(([key, value, notes]) => ({ key, value, notes })));

const pageCols = ['path', 'type', 'ref', 'title', 'meta_description', 'h1', 'h1_mode', 'intro', 'body', 'faq', 'areas', 'canonical', 'robots', 'og_image', 'hreflang', 'schema_json'];
const wide = { title: 50, meta_description: 50, intro: 60, body: 70, faq: 60, schema_json: 70, canonical: 40, hreflang: 40 };
sheet('Pages', pageCols.map(k => ({ h: k, k, w: wide[k] || 18 })), PAGES);

const jobCols = ['hash', 'ref_id', 'status', 'title', 'short_title', 'company', 'city', 'location_label', 'zip', 'vehicle', 'role', 'employment_type', 'pay_min', 'pay_max', 'pay_text', 'schedule', 'posted_date', 'valid_through', 'intro', 'day_in_life', 'responsibilities', 'requirements', 'benefits', 'meta_title', 'meta_description', 'h1_mode', 'canonical', 'robots', 'schema_json', 'linked', 'in_sitemap'];
const jwide = { title: 40, intro: 60, day_in_life: 50, responsibilities: 45, requirements: 45, benefits: 40, meta_title: 45, meta_description: 50, schema_json: 70, canonical: 40, pay_text: 30, schedule: 30 };
sheet('Jobs', jobCols.map(k => ({ h: k, k, w: jwide[k] || 14 })), jobs);

const partnerRows = PARTNERS.map(p => {
  const c = CITIES.find(x => x.slug === p.city);
  const good = p.page !== 'thin';
  return {
    slug: p.slug, name: p.name, city: p.city, founded: p.founded, fleet_size: p.fleet, about: p.about, benefits: p.benefits.join('\n'),
    page_status: p.page, linked_as: p.linkedAs || p.slug,
    title: good ? `${p.name}: Delivery Driver Jobs in ${c.name}, ${c.st} | Routelyn` : p.name,
    meta_description: good ? `${p.name} is hiring delivery drivers in ${c.name}. See open routes, pay, benefits and what it's like to drive for ${p.name}.` : '',
    canonical: good ? `{BASE}/about-us/about-${p.slug}` : '',
    schema_json: good ? JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: p.name, foundingDate: String(p.founded), address: { '@type': 'PostalAddress', addressLocality: c.name, addressRegion: c.st, addressCountry: 'US' } }, null, 2) : '',
    in_sitemap: 'yes',
  };
});
sheet('Partners', ['slug', 'name', 'city', 'founded', 'fleet_size', 'about', 'benefits', 'page_status', 'linked_as', 'title', 'meta_description', 'canonical', 'schema_json', 'in_sitemap'].map(k => ({ h: k, k, w: ['about', 'schema_json', 'meta_description', 'title'].includes(k) ? 55 : 18 })), partnerRows,
  'page_status: good | thin | orphan (no internal links) | broken (linked via linked_as slug which 404s)');

// Article schema for the control post is generated here so it is a real JSON value in the sheet
const blogRows = BLOG.map(b => ({
  ...b,
  schema_json: b.schema_json === '__ARTICLE__' ? JSON.stringify([
    { '@context': 'https://schema.org', '@type': 'Article', headline: b.title, datePublished: b.date, dateModified: b.date, author: { '@type': 'Person', name: b.author, jobTitle: 'Lead driver trainer' }, publisher: { '@type': 'Organization', name: 'Routelyn' }, mainEntityOfPage: `{BASE}/blog/${b.slug}` },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: '{BASE}/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: '{BASE}/blog' }, { '@type': 'ListItem', position: 3, name: b.title, item: `{BASE}/blog/${b.slug}` }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [
      { '@type': 'Question', name: 'What is the most common injury for delivery drivers?', acceptedAnswer: { '@type': 'Answer', text: 'Slips and falls while getting out of the vehicle, followed by back strain from lifting.' } },
      { '@type': 'Question', name: 'Do delivery partners provide safety gear?', acceptedAnswer: { '@type': 'Answer', text: 'Most provide high-visibility vests, gloves and a hand truck. Many also provide water and cooling towels in summer.' } }] },
  ], null, 2) : b.schema_json,
}));
sheet('Blog', ['slug', 'render', 'listed', 'in_sitemap', 'title', 'category', 'read', 'meta_title', 'meta_description', 'author', 'date', 'canonical', 'schema_json', 'body'].map(k => ({ h: k, k, w: ['body', 'schema_json'].includes(k) ? 80 : ['title', 'meta_title', 'meta_description'].includes(k) ? 45 : 14 })), blogRows,
  'render: ssr | csr (csr = article body only loaded by JavaScript). listed: yes (blog page 1) | page2 (only on /blog?page=2) | no');

sheet('Cities', ['slug', 'name', 'st', 'state', 'region', 'page', 'label'].map(k => ({ h: k, k, w: 16 })), CITIES,
  'page: yes | no (no city page exists) | error. label = how the city is written on job cards');
sheet('Vehicles', ['slug', 'name', 'long', 'license', 'hub', 'icon', 'note'].map(k => ({ h: k, k, w: k === 'note' ? 70 : 22 })), VEHICLES);
sheet('Roles', [{ h: 'slug', k: 'slug' }, { h: 'name', k: 'name' }], ROLES);
sheet('Redirects', [{ h: 'from', k: 'from', w: 26 }, { h: 'to', k: 'to', w: 26 }, { h: 'status', k: 'status', w: 10 }, { h: 'notes', k: 'notes', w: 60 }],
  REDIRECTS.map(([from, to, status, notes]) => ({ from, to, status, notes })));
const rob = sheet('Robots', [{ h: 'robots_txt', k: 'robots_txt', w: 90 }], [{ robots_txt: ROBOTS_TXT }]);
rob.getRow(2).height = 380;

// Sitemap
const S = (loc) => ({ loc, lastmod: '2024-01-01' });
const smRows = [
  S('{BASE}/'), S('{BASE}/home'), S('{BASE}/jobs'), S('{HTTP}/locations'),
  ...['dallas', 'houston', 'austin', 'phoenix', 'charlotte', 'tampa', 'chicago', 'columbus', 'denver', 'nashville', 'texas'].map(c => S(`{BASE}/locations/${c}`)),
  S('{BASE}/vehicles/cargo-van'), S('{BASE}/vehicles/personal-vehicle'),
  S('{BASE}/drivers'), S('{BASE}/about'), S('{BASE}/about-us'), S('{BASE}/how-it-works'), S('{BASE}/faq'), S('{WWW}/contact'),
  S('{BASE}/privacy-policy'), S('{BASE}/terms-and-conditions'), S('{BASE}/blogs/how-to-become-a-delivery-driver'),
  ...jobs.filter(j => j.in_sitemap === 'yes').map(j => S(`{BASE}/job/${j.hash}`)),
  ...PARTNERS.filter(p => p.page !== 'broken').map(p => S(`{BASE}/about-us/about-${p.slug}`)),
];
sheet('Sitemap', [{ h: 'loc', k: 'loc', w: 70 }, { h: 'lastmod', k: 'lastmod', w: 14 }], smRows, 'Every row becomes a <url> in /sitemap.xml');

sheet('TechFlags', [{ h: 'flag', k: 'flag', w: 30 }, { h: 'state', k: 'state', w: 10 }, { h: 'what it does when BROKEN', k: 'desc', w: 100 }],
  TECH_FLAGS.map(([flag, desc]) => ({ flag, state: 'BROKEN', desc })));

fs.mkdirSync('content', { recursive: true });
await wb.xlsx.writeFile(OUT);
console.log(`Wrote ${OUT}: ${PAGES.length} pages, ${jobs.length} jobs, ${BLOG.length} posts, ${PARTNERS.length} partners, ${smRows.length} sitemap rows.`);
