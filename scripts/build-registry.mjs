// Builds issue-registry/Routelyn_Planted_Issues.xlsx — the answer key for tool testing. NOT deployed.
import ExcelJS from 'exceljs';
import fs from 'node:fs';
import { ISSUES, CONTROLS, JOBS } from './issues.mjs';

const wb = new ExcelJS.Workbook();
const INK = 'FF14182B', ACC = 'FFFF5B24';
const headStyle = row => { row.font = { bold: true, color: { argb: 'FFFFFFFF' } }; row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: INK } }; row.alignment = { vertical: 'middle', wrapText: true }; row.height = 30; };

// ---------- Summary ----------
const sum = wb.addWorksheet('Summary', { views: [{ showGridLines: false }] });
sum.columns = [{ width: 34 }, { width: 12 }, { width: 14 }, { width: 14 }, { width: 14 }, { width: 14 }];
sum.addRow(['Routelyn — planted SEO / GEO / AEO issue registry']).font = { bold: true, size: 16 };
sum.addRow([`${ISSUES.length} planted issues · ${CONTROLS.length} clean control pages · generated ${new Date().toISOString().slice(0, 10)}`]).font = { color: { argb: 'FF525A72' } };
sum.addRow(['Fill in "Detected by tool?" and "Fix correct?" on the Issues sheet; this sheet updates automatically.']).font = { italic: true, color: { argb: 'FF525A72' } };
sum.addRow([]);
const h = sum.addRow(['Category', 'Planted', 'Detected', 'Detection %', 'Fix correct', 'Fix %']); headStyle(h);
const cats = [...new Set(ISSUES.map(i => i.cat))];
const last = ISSUES.length + 1;
cats.forEach(c => {
  const r = sum.addRow([c]); const n = r.number;
  r.getCell(2).value = { formula: `COUNTIF(Issues!B2:B${last},A${n})` };
  r.getCell(3).value = { formula: `COUNTIFS(Issues!B2:B${last},A${n},Issues!O2:O${last},"Yes")` };
  r.getCell(4).value = { formula: `IF(B${n}=0,0,C${n}/B${n})` }; r.getCell(4).numFmt = '0%';
  r.getCell(5).value = { formula: `COUNTIFS(Issues!B2:B${last},A${n},Issues!Q2:Q${last},"Yes")` };
  r.getCell(6).value = { formula: `IF(B${n}=0,0,E${n}/B${n})` }; r.getCell(6).numFmt = '0%';
});
const t = sum.addRow(['TOTAL']); const tn = t.number; t.font = { bold: true };
t.getCell(2).value = { formula: `SUM(B6:B${tn - 1})` }; t.getCell(3).value = { formula: `SUM(C6:C${tn - 1})` };
t.getCell(4).value = { formula: `IF(B${tn}=0,0,C${tn}/B${tn})` }; t.getCell(4).numFmt = '0%';
t.getCell(5).value = { formula: `SUM(E6:E${tn - 1})` }; t.getCell(6).value = { formula: `IF(B${tn}=0,0,E${tn}/B${tn})` }; t.getCell(6).numFmt = '0%';
sum.addRow([]);
const h2 = sum.addRow(['Severity', 'Planted', 'Detected', 'Detection %']); headStyle(h2);
['Critical', 'High', 'Medium', 'Low'].forEach(s => {
  const r = sum.addRow([s]); const n = r.number;
  r.getCell(2).value = { formula: `COUNTIF(Issues!E2:E${last},A${n})` };
  r.getCell(3).value = { formula: `COUNTIFS(Issues!E2:E${last},A${n},Issues!O2:O${last},"Yes")` };
  r.getCell(4).value = { formula: `IF(B${n}=0,0,C${n}/B${n})` }; r.getCell(4).numFmt = '0%';
});
sum.addRow([]);
const h3 = sum.addRow(['False positives (Controls sheet)', 'Pages', 'Flagged']); headStyle(h3);
const fr = sum.addRow(['Clean pages the tool flagged']); const fn = fr.number;
fr.getCell(2).value = { formula: `COUNTA(Controls!A2:A${CONTROLS.length + 1})` };
fr.getCell(3).value = { formula: `COUNTIF(Controls!D2:D${CONTROLS.length + 1},"Yes")` };

// ---------- Issues ----------
const ws = wb.addWorksheet('Issues', { views: [{ state: 'frozen', ySplit: 1, xSplit: 1 }] });
ws.columns = [
  { header: 'Issue ID', key: 'id', width: 10 }, { header: 'Category', key: 'cat', width: 18 }, { header: 'Sub-category', key: 'sub', width: 20 },
  { header: 'Engine', key: 'engine', width: 11 }, { header: 'Severity', key: 'sev', width: 10 }, { header: 'Detection difficulty', key: 'diff', width: 16 },
  { header: 'Issue', key: 'title', width: 46 }, { header: 'What was planted', key: 'planted', width: 55 }, { header: 'Affected URL(s)', key: 'urls', width: 44 },
  { header: 'How to verify', key: 'verify', width: 26 }, { header: 'Expected fix', key: 'fix', width: 46 }, { header: 'Where to fix (Excel / flag)', key: 'where', width: 34 },
  { header: 'Mirrors real milestone (BR/MX EP-xx)', key: 'mirrors', width: 22 }, { header: 'Tool finding ID / notes', key: 'tool', width: 24 },
  { header: 'Detected by tool?', key: 'det', width: 12 }, { header: 'Tool fix suggestion', key: 'tfix', width: 36 }, { header: 'Fix correct?', key: 'fixok', width: 12 },
  { header: 'Fix applied & re-crawled?', key: 'applied', width: 14 }, { header: 'Tester notes', key: 'notes', width: 30 },
];
headStyle(ws.getRow(1));
const sevColor = { Critical: 'FFC62828', High: ACC, Medium: 'FFC98A00', Low: 'FF7C8699' };
ISSUES.forEach(i => {
  const r = ws.addRow(i);
  r.alignment = { vertical: 'top', wrapText: true };
  r.getCell('sev').font = { bold: true, color: { argb: sevColor[i.sev] || INK } };
  ['det', 'fixok', 'applied'].forEach(k => {
    r.getCell(k).dataValidation = { type: 'list', allowBlank: true, formulae: ['"Yes,No,Partial"'] };
    r.getCell(k).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF4D6' } };
  });
  ['tool', 'tfix', 'notes'].forEach(k => r.getCell(k).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF4D6' } });
});
ws.autoFilter = { from: 'A1', to: 'S1' };

// ---------- Controls ----------
const cs = wb.addWorksheet('Controls', { views: [{ state: 'frozen', ySplit: 1 }] });
cs.columns = [{ header: 'URL', key: 'u', width: 44 }, { header: 'Template', key: 't', width: 16 }, { header: 'Why it is a control (should NOT be flagged for page-level issues)', key: 'w', width: 80 }, { header: 'Tool flagged it?', key: 'f', width: 14 }, { header: 'What the tool flagged', key: 'what', width: 40 }];
headStyle(cs.getRow(1));
CONTROLS.forEach(([u, t, w]) => { const r = cs.addRow({ u, t, w }); r.alignment = { vertical: 'top', wrapText: true }; r.getCell('f').dataValidation = { type: 'list', allowBlank: true, formulae: ['"Yes,No"'] }; r.getCell('f').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF4D6' } }; });
cs.addRow([]);
cs.addRow(['Note: controls still inherit sitewide/template issues (robots.txt, render-blocking JS, nav broken links, og:url, CLS banner, missing Organization entity). Only page-level findings on these URLs count as false positives.']).font = { italic: true };

// ---------- Job map ----------
const jm = wb.addWorksheet('Job map', { views: [{ state: 'frozen', ySplit: 1 }] });
jm.columns = [{ header: 'URL', key: 'u', width: 18 }, { header: 'Title', key: 't', width: 46 }, { header: 'City', key: 'c', width: 14 }, { header: 'Vehicle', key: 'v', width: 16 }, { header: 'Status', key: 's', width: 10 }, { header: 'Linked?', key: 'l', width: 9 }, { header: 'Planted flags (S=schema T=title M=meta H=h1 C=canonical)', key: 'f', width: 50 }];
headStyle(jm.getRow(1));
JOBS.forEach(j => jm.addRow({ u: `/job/${j.hash}`, t: j.title, c: j.city, v: j.vehicle || '—', s: j.status, l: j.linked, f: j._flags }));

// ---------- Guide ----------
const g = wb.addWorksheet('How to test');
g.columns = [{ width: 140 }];
[
  'HOW TO USE THIS REGISTRY',
  '',
  '1. Deploy the site and connect it to its own Google Search Console + GA4 property (see README.md in the repo).',
  '2. Run the Joveo SEO / GEO / AEO tool against the live domain.',
  '3. For each issue on the Issues sheet, mark "Detected by tool?" Yes / No / Partial and paste the tool\'s finding ID and suggested fix.',
  '4. Judge the fix against "Expected fix" and mark "Fix correct?".',
  '5. Apply the fix: edit the cell named in "Where to fix" in content/site-content.xlsx (or flip the TechFlag to FIXED), redeploy, re-crawl, and mark "Fix applied & re-crawled?".',
  '6. On the Controls sheet, record any page-level issues the tool reported on clean pages (false positives).',
  '7. The Summary sheet calculates detection % and fix accuracy by category and severity.',
  '',
  'Detection difficulty key:',
  '  Easy = visible in a single page crawl / view-source.  Moderate = needs cross-page comparison, status codes or rendered-vs-raw HTML.',
  '  Hard = needs fact cross-checking or semantic judgement.  Needs keyword / SERP data = only findable with search demand or competitor data (missing pages, cannibalisation).',
  '',
  'Notes:',
  '  - Some issues (www vs non-www host duplication) only fully reproduce on a custom domain. On *.vercel.app the www canonical still points at a non-resolving host.',
  '  - GSC-dependent findings (coverage reports, CTR, "Google chose different canonical") need 1–3 weeks of data after the property is verified and the sitemap is submitted.',
  '  - KEEP THIS FILE OUT OF THE DEPLOYED SITE. It is outside /public and is never served.',
].forEach((l, i) => { const r = g.addRow([l]); if (i === 0) r.font = { bold: true, size: 14 }; r.alignment = { wrapText: true }; });

fs.mkdirSync('issue-registry', { recursive: true });
await wb.xlsx.writeFile('issue-registry/Routelyn_Planted_Issues.xlsx');
const byCat = {}; ISSUES.forEach(i => byCat[i.cat] = (byCat[i.cat] || 0) + 1);
console.log(`Registry: ${ISSUES.length} issues, ${CONTROLS.length} controls`, byCat);
