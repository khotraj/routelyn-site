import { H } from './content.js';

// Tiny markdown renderer used for Excel "body" cells.
function inline(s, opts = {}) {
  return H(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${u.replace(/&amp;/g, '&')}"${opts.rel ? ` rel="${opts.rel}"` : ''}>${t}</a>`);
}

export function md(src, opts = {}) {
  if (!src) return '';
  const blocks = String(src).replace(/\r/g, '').split(/\n{2,}/);
  return blocks.map(b => {
    const t = b.trim();
    if (!t) return '';
    if (t.startsWith('<')) return t; // raw HTML passthrough
    if (t.startsWith('### ')) return `<h3>${inline(t.slice(4))}</h3>`;
    if (t.startsWith('## ')) return `<h2>${inline(t.slice(3))}</h2>`;
    const ls = t.split('\n');
    if (ls.every(l => l.trim().startsWith('- '))) return `<ul>${ls.map(l => `<li>${inline(l.trim().slice(2))}</li>`).join('')}</ul>`;
    return `<p>${ls.map(l => inline(l)).join('<br>')}</p>`;
  }).join('\n');
}
