// Drawing helpers and shared content for the README variants.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ABOUT as RAW_ABOUT, ICONS, STACK } from '../build.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const METRICS = JSON.parse(readFileSync(join(HERE, 'fonts', 'metrics.json'), 'utf8'));
const SIMPLE = JSON.parse(readFileSync(join(HERE, '..', 'brand', 'simple-icons.json'), 'utf8'));
const fontData = {};
const font = (f) => (fontData[f] ??= readFileSync(join(HERE, 'fonts', `${f}.woff`)).toString('base64'));

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const n1 = (n) => Math.round(n * 10) / 10;
export const fmt = (n) => n.toLocaleString('en-US');
export const sum = (a) => a.reduce((s, x) => s + x, 0);

// About Me: a short heading, plus the README's own wording ([text] is plain, rich keeps **bold**).
const HEADS = ['Multi-tenant SaaS', 'Full-stack', 'Payments', 'Email marketing', 'Custom domains', 'Security', 'Testing', 'Architecture'];
export const ABOUT = RAW_ABOUT.map(([icon, rich], i) => ({ icon, head: HEADS[i], rich, text: rich.replace(/\*\*/g, '') }));
export const TOOLS = STACK.flatMap((g) => g.items);

// ─── Text ───────────────────────────────────────────────────────────────────
let used = new Set();
export const tw = (s, size, f, ls = 0) => sum([...String(s)].map((c) => (METRICS[f][c] ?? 0.6) + ls)) * size;
export const fit = (s, w, f, ls = 0) => w / tw(s, 1, f, ls);

export function text(x, y, s, { f, s: size = 16, c, a = 'start', ls = 0, x: extra = '' }) {
  used.add(f);
  return `<text x="${n1(x)}" y="${n1(y)}" font-family="${f}" font-size="${n1(size)}" fill="${c}"${ls ? ` letter-spacing="${Math.round(ls * size * 100) / 100}"` : ''}${a === 'start' ? '' : ` text-anchor="${a}"`}${extra} xml:space="preserve">${esc(s)}</text>`;
}

export function wrap(s, w, size, f, ls = 0) {
  const lines = [];
  let line = '';
  for (const word of s.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && tw(next, size, f, ls) > w) { lines.push(line); line = word; } else line = next;
  }
  return line ? [...lines, line] : lines;
}

// Wrapped paragraph. y is the first baseline; h is the height it takes up.
export function para(x, y, s, w, { lh = 1.5, ...o }) {
  const size = o.s ?? 16, lines = wrap(s, w, size, o.f, o.ls);
  return { body: lines.map((l, i) => text(x, y + i * size * lh, l, o)).join(''), h: lines.length * size * lh, n: lines.length };
}

// The same, with **bold** runs in their own font and colour.
export function rich(x, y, s, w, { f, fb, s: size = 16, c, cb, lh = 1.5 }) {
  used.add(f); used.add(fb);
  const words = [];
  s.split('**').forEach((part, i) => part.split(/(?<= )/).forEach((t) => t && words.push({ t, b: i % 2 === 1 })));
  const lines = [[]];
  let at = 0;
  words.forEach(({ t, b }) => {
    const width = tw(t, size, b ? fb : f);
    if (at && at + tw(t.trimEnd(), size, b ? fb : f) > w && /^\w|^\(/.test(t)) { lines.push([]); at = 0; }
    const line = lines.at(-1), last = line.at(-1);
    if (last && last.b === b) last.t += t; else line.push({ t, b });
    at += width;
  });
  const body = lines.map((line, i) => `<text x="${n1(x)}" y="${n1(y + i * size * lh)}" font-size="${size}" xml:space="preserve">${line.map((r) => `<tspan font-family="${r.b ? fb : f}" fill="${r.b ? cb : c}">${esc(r.t)}</tspan>`).join('')}</text>`).join('');
  return { body, h: lines.length * size * lh, n: lines.length };
}

// ─── Shapes ─────────────────────────────────────────────────────────────────
export const rect = (x, y, w, h, fill, r = 0, extra = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}"${r ? ` rx="${r}"` : ''} fill="${fill}"${extra}/>`;
export const line = (x1, y1, x2, y2, c, w = 1, extra = '') => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" stroke="${c}" stroke-width="${w}"${extra}/>`;
export const circle = (x, y, r, fill, extra = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}"${extra}/>`;
export const poly = (pts, fill, extra = '') => `<path d="M${pts.map(([x, y]) => `${n1(x)} ${n1(y)}`).join('L')}Z" fill="${fill}"${extra}/>`;
export const path = (d, c, w = 1, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${extra}/>`;

export function icon(name, x, y, size, c, sw = 2) {
  return `<g transform="translate(${n1(x)} ${n1(y)}) scale(${Math.round((size / 24) * 1000) / 1000})" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g>`;
}
// A tool's logo in one colour. item is a STACK entry.
export function logo(item, x, y, size, c) {
  const slug = item[2];
  if (slug.startsWith('lucide:')) return icon(slug.slice(7), x, y, size, c);
  return `<path transform="translate(${n1(x)} ${n1(y)}) scale(${Math.round((size / 24) * 1000) / 1000})" fill="${c}" d="${SIMPLE[slug]}"/>`;
}

export function svg({ w, h, body, defs = '', css = '' }, label) {
  const faces = [...used].map((f) => `@font-face{font-family:${f};src:url(data:font/woff;base64,${font(f)}) format('woff')}`).join('');
  used = new Set();
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${n1(w)}" height="${Math.ceil(h)}" viewBox="0 0 ${n1(w)} ${Math.ceil(h)}" role="img" aria-label="${esc(label)}"><title>${esc(label)}</title><defs><style>${faces}${css}</style>${defs}</defs>${body}</svg>\n`;
}

// ─── Dates and data ─────────────────────────────────────────────────────────
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const date = (s) => { const [y, m, d] = s.split('-').map(Number); return `${d} ${MONTHS[m - 1].slice(0, 3)} ${y}`; };

// The last 12 calendar months, oldest first.
export function months(d) {
  const by = new Map();
  for (const x of d.days) { const k = x.date.slice(0, 7); if (!by.has(k)) by.set(k, []); by.get(k).push(x); }
  return [...by.entries()].slice(-12).map(([k, days]) => ({ key: k, name: MONTHS[+k.slice(5) - 1], days, total: sum(days.map((x) => x.count)) }));
}
export const weeks = (d) => d.lastYear.map((w) => ({ from: w[0].date, days: w, total: sum(w.map((x) => x.count)) }));

// ─── Cards, chips, code and sprites (README.11.md onwards) ──────────────────
export const mix = (a, b, k) => `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;

// Lay items out left to right, wrapping at w. widthOf(item) gives each one's width.
export function flow(items, w, widthOf, gap, rowH) {
  let x = 0, y = 0;
  const at = items.map((it) => { const iw = widthOf(it); if (x && x + iw > w + 0.5) { x = 0; y += rowH; } const p = { it, x, y, w: iw }; x += iw + gap; return p; });
  return { at, h: y + rowH };
}

// Rows of cards, each row as tall as its tallest card. draw(item, x, w, i) returns { h, paint(y, h) }.
export function grid(items, cols, W, gap, draw) {
  const w = (W - gap * (cols - 1)) / cols;
  let y = 0, body = '';
  for (let i = 0; i < items.length; i += cols) {
    const row = items.slice(i, i + cols).map((it, c) => draw(it, c * (w + gap), w, i + c)), h = Math.max(...row.map((r) => r.h));
    body += row.map((r) => r.paint(y, h)).join('');
    y += h + gap;
  }
  return { body, h: y - gap };
}

// Highlighted code. t needs fg, mute, str, kw, num and key colours.
export function code(x, y, lines, { f, s = 14, lh = 22, t }) {
  used.add(f);
  return lines.map((l, i) => {
    const runs = l.match(/\/\/.*|'[^']*'|"[^"]*"(?=:)|"[^"]*"|[A-Za-z_]+(?=:)|[A-Za-z_]+|\d[\d.,]*(?=\D|$)|\s+|./g) ?? [];
    return `<text x="${n1(x)}" y="${n1(y + i * lh)}" font-family="${f}" font-size="${s}" xml:space="preserve">${runs.map((r, k) => {
      const isKey = runs[k + 1] === ':' && /^["A-Za-z_]/.test(r);
      const c = r.startsWith('//') ? t.mute : isKey ? t.key : /^['"]/.test(r) ? t.str : /^(const|export|default|import|from|true|return)$/.test(r) ? t.kw : /^\d/.test(r) ? t.num : t.fg;
      return `<tspan fill="${c}">${esc(r)}</tspan>`;
    }).join('')}</text>`;
  }).join('');
}

// Pixel art from rows of characters; '.' and ' ' are see-through.
export function sprite(rows, palette, x, y, s) {
  let out = '';
  rows.forEach((row, r) => { for (let c = 0; c < row.length;) { let e = c + 1; while (row[e] === row[c]) e++; if (palette[row[c]]) out += `<rect x="${n1(x + c * s)}" y="${n1(y + r * s)}" width="${n1((e - c) * s)}" height="${s}" fill="${palette[row[c]]}"/>`; c = e; } });
  return `<g shape-rendering="crispEdges">${out}</g>`;
}
