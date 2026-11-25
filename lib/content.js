import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.join(ROOT, 'content/generated/content.json');

let cache = null, mtime = 0;
export function C() {
  const st = fs.statSync(FILE);
  if (!cache || st.mtimeMs !== mtime) { cache = JSON.parse(fs.readFileSync(FILE, 'utf8')); mtime = st.mtimeMs; }
  return cache;
}

/** true when the planted issue is active (state BROKEN or missing) */
export const broken = f => (C().flags[f] || 'BROKEN') !== 'FIXED';
export const setting = k => (C().settings[k] || '').trim();

export function origin(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'http').split(',')[0];
  return `${proto}://${req.headers['x-forwarded-host'] || req.headers.host}`;
}

export function tokens(str, req) {
  if (!str) return '';
  const base = origin(req);
  const u = new URL(base);
  const wwwHost = u.host.startsWith('www.') ? u.host : 'www.' + u.host;
  return String(str)
    .replace(/\{BASE\}/g, base)
    .replace(/\{WWW\}/g, `${u.protocol}//${wwwHost}`)
    .replace(/\{HTTP\}/g, `http://${u.host}`)
    .replace(/\{HOST\}/g, u.host)
    .replace(/\{SELF\}/g, base + req.originalUrl);
}

export const H = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const lines = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);
export const pairs = s => lines(s).map(l => l.split('::').map(x => x.trim()));

export const page = p => C().pages.find(x => x.path === p);
export const city = slug => C().cities.find(c => c.slug === slug);
export const vehicle = slug => C().vehicles.find(v => v.slug === slug);
export const role = slug => C().roles.find(r => r.slug === slug);
export const partner = slug => C().partners.find(p => p.slug === slug);
export const job = hash => C().jobs.find(j => j.hash === hash);
export const post = slug => C().blog.find(b => b.slug === slug);

export const linkedJobs = () => C().jobs.filter(j => j.linked !== 'no');
export const activeJobs = () => C().jobs.filter(j => j.status !== 'expired');
export const cityHasPage = slug => !!C().pages.find(p => p.path === `/locations/${slug}` && p.type === 'city');
export const partnerLinkable = p => p && p.page_status !== 'orphan';
export const partnerHref = p => `/about-us/about-${p.page_status === 'broken' ? p.linked_as : p.slug}`;

export function daysAgo(iso) {
  const d = Math.round((Date.parse('2026-11-26') - Date.parse(iso)) / 864e5);
  return d <= 0 ? 'today' : d === 1 ? '1 day ago' : `${d} days ago`;
}
