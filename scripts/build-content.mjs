// Reads content/site-content.xlsx and writes content/generated/content.json (what the server reads).
import ExcelJS from 'exceljs';
import fs from 'node:fs';

const SRC = 'content/site-content.xlsx';
const OUT = 'content/generated/content.json';

function cellText(v) {
  if (v === null || v === undefined) return '';
  if (typeof v === 'object') {
    if (v.richText) return v.richText.map(r => r.text).join('');
    if (v.text !== undefined) return String(v.text);
    if (v.result !== undefined) return String(v.result);
    if (v instanceof Date) return v.toISOString().slice(0, 10);
  }
  return String(v);
}

function readSheet(ws) {
  const header = [];
  ws.getRow(1).eachCell({ includeEmpty: true }, (c, i) => { header[i] = cellText(c.value).trim(); });
  const rows = [];
  ws.eachRow((row, r) => {
    if (r === 1) return;
    const o = {}; let any = false;
    header.forEach((h, i) => { if (!h) return; const t = cellText(row.getCell(i).value); o[h] = t; if (t !== '') any = true; });
    if (any) rows.push(o);
  });
  return rows;
}

const wb = new ExcelJS.Workbook();
await wb.xlsx.readFile(SRC);
const get = n => { const ws = wb.getWorksheet(n); if (!ws) throw new Error(`Missing sheet ${n}`); return readSheet(ws); };

const settings = Object.fromEntries(get('Settings').map(r => [r.key, r.value]));
const flags = Object.fromEntries(get('TechFlags').map(r => [r.flag, (r.state || 'BROKEN').trim().toUpperCase()]));
const content = {
  builtAt: new Date().toISOString(),
  settings, flags,
  pages: get('Pages'), jobs: get('Jobs'), partners: get('Partners'), blog: get('Blog'),
  cities: get('Cities'), vehicles: get('Vehicles'), roles: get('Roles'),
  redirects: get('Redirects').map(r => ({ ...r, status: Number(r.status) || 301 })),
  robots: (get('Robots')[0] || {}).robots_txt || '',
  sitemap: get('Sitemap'),
};
fs.mkdirSync('content/generated', { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(content, null, 1));
console.log(`content.json: ${content.pages.length} pages, ${content.jobs.length} jobs, ${content.blog.length} posts, ${Object.keys(flags).length} flags`);
