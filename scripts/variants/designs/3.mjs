// 3. Session: the profile as one terminal session.
import { FACTS, HEADLINE, INTRO, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, circle, fmt, months, para, rect, rich, text, tw, wrap } from '../lib.mjs';

const R = 'JetBrainsMono-Regular', B = 'JetBrainsMono-Bold';
const css = '@keyframes k{50%{opacity:0}}.k{animation:k 1.1s steps(1) infinite}@media(prefers-reduced-motion:reduce){.k{animation:none}}';
const size = (phone) => ({ W: phone ? 440 : 880, m: phone ? 20 : 30, s: phone ? 14 : 15 });

function prompt(t, x, y, s, cmd) {
  const u = tw('0', s, R);
  return text(x, y, '~', { f: B, s, c: t.blue }) + text(x + 2 * u, y, '$', { f: B, s, c: t.pink }) + text(x + 4 * u, y, cmd, { f: B, s, c: t.fg });
}
const frame = (t, W, H, body) => ({ w: W, h: H, css, body: rect(0.5, 0.5, W - 1, H - 1, t.bg, 10, ` stroke="${t.edge}"`) + body });
// The site's N, in blocks.
const N = ['##....##', '###...##', '####..##', '##.##.##', '##..####', '##...###', '##....##'];

export default {
  name: 'Session',
  light: { bg: '#fbfaff', edge: '#d9d4ec', bar: '#efecf9', fg: '#231d3b', mute: '#665f80', blue: '#2b5fd9', pink: '#c02b7b', green: '#1a7a4c', gold: '#96610a', violet: '#6b3fd4', faint: '#ddd7ef' },
  dark: { bg: '#17132a', edge: '#352d57', bar: '#211b3b', fg: '#efecff', mute: '#a69fc6', blue: '#82aaff', pink: '#ff85c0', green: '#7be0a8', gold: '#ffcb6b', violet: '#b794ff', faint: '#342c56' },
  button(t, l) {
    const s = `[ ${l.label} ]`, w = tw(s, 15, B) + 10;
    return { w, h: 40, body: text(0, 25, s, { f: B, s: 15, c: l.primary ? t.pink : t.blue }) };
  },
  panels: {
    hero(t, phone) {
      const { W, m, s } = size(phone), u = tw('0', s, R);
      let y = 78, body = rect(1, 1, W - 2, 40, t.bar, 9) + rect(1, 30, W - 2, 11, t.bar) + rect(1, 40.5, W - 2, 1, t.edge);
      ['pink', 'gold', 'green'].forEach((c, i) => { body += circle(m + i * 20, 21, 6, t[c]); });
      body += text(W / 2, 26, 'nazmul: ~', { f: R, s: 14, c: t.mute, a: 'middle' });
      body += prompt(t, m, y, s, 'whoami'); y += 34;
      const px = phone ? 12 : 21, art = 8 * px;
      N.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === '#') body += rect(m + c * px, y - 4 + r * px, px - 2, px - 2, [t.violet, t.pink][+(c > 1 && c < 6)], 1.5); }));
      let x = phone ? m + art + 20 : m + art + 42, w = W - x - m;
      body += text(x, y + 14, NAME, { f: B, s: phone ? 24 : 30, c: t.fg, ls: -0.03 }) + text(x, y + (phone ? 38 : 42), ROLE, { f: R, s: phone ? 15 : 16, c: t.violet });
      if (phone) { y += 7 * px + 28; x = m; w = W - 2 * m; } else y += 74;
      const p = para(x, y, INTRO, w, { f: R, s, c: t.mute, lh: 1.5 }); body += p.body; y += p.h + (phone ? 6 : 8);
      for (const [, k, v] of FACTS) {
        const lines = wrap(v.replace(/ · /g, ', '), w - 12 * u, s, R);
        body += text(x, y, k.toLowerCase(), { f: B, s, c: t.blue });
        lines.forEach((l, i) => { body += text(x + 12 * u, y + i * 22, l, { f: R, s, c: t.fg }); }); y += lines.length * 22 + 4;
      }
      y += 18; body += prompt(t, m, y, s, 'cat headline'); y += phone ? 34 : 40;
      const h = para(m, y, HEADLINE.join(' '), W - 2 * m, { f: B, s: phone ? 23 : 29, c: t.green, ls: -0.04, lh: 1.25 }); body += h.body; y += h.h;
      body += prompt(t, m, y + 4, s, '') + rect(m + 4 * u, y - 9, u, 17, t.fg, 0, ' class="k"');
      return frame(t, W, y + 28, body);
    },
    about(t, phone) {
      const { W, m, s } = size(phone), u = tw('0', s, R);
      let y = 38, body = prompt(t, m, y, s, 'cat about.md'); y += 34;
      ABOUT.forEach((a) => {
        body += text(m, y, '#', { f: B, s, c: t.pink }) + text(m + 2 * u, y, a.head, { f: B, s, c: t.gold });
        const p = rich(m + 2 * u, y + 23, a.rich, W - 2 * m - 2 * u, { f: R, fb: B, s: phone ? 14 : 14.5, c: t.mute, cb: t.fg, lh: 1.52 });
        body += p.body; y += p.h + 40;
      });
      return frame(t, W, y - 6, body);
    },
    stack(t, phone) {
      const { W, m, s } = size(phone), u = tw('0', s, R);
      let y = 38, body = prompt(t, m, y, s, 'tree stack/'); y += 32;
      body += text(m, y, 'stack', { f: B, s, c: t.blue }); y += 26;
      const cols = phone ? 2 : 4, cw = (W - 2 * m - 6 * u) / cols, hues = ['violet', 'blue', 'green', 'gold', 'pink', 'violet'];
      STACK.forEach((g, i) => {
        const last = i === STACK.length - 1, rows = Math.ceil(g.items.length / cols), h = 26 + rows * 23 + 12, gx = m + u / 2;
        body += rect(gx, y - 19, 1.5, last ? 15 : h, t.faint) + rect(gx, y - 5, u * 2, 1.5, t.faint);
        body += text(m + 3 * u, y, g.title, { f: B, s, c: t[hues[i]] }) + text(m + 3 * u + tw(`${g.title} `, s, B), y, String(g.items.length), { f: R, s, c: t.mute });
        g.items.forEach((it, k) => { body += text(m + 6 * u + (k % cols) * cw, y + 26 + Math.floor(k / cols) * 23, it[0], { f: R, s, c: t.fg }); });
        y += h;
      });
      return frame(t, W, y - 6, body);
    },
    activity(t, phone, d) {
      const { W, m, s } = size(phone), u = tw('0', s, R), ms = months(d), max = Math.max(...ms.map((x) => x.total));
      let y = 38, body = prompt(t, m, y, s, 'git log --all --stat'); y += 34;
      const bx = m + (phone ? 12 : 22) * u, bw = W - m - bx, chars = Math.floor(bw / u);
      ms.forEach((x) => {
        body += text(m, y, phone ? x.name.slice(0, 3) : `${x.name} ${x.key.slice(0, 4)}`, { f: R, s, c: t.mute }) + text(bx - 2 * u, y, fmt(x.total), { f: B, s, c: t.fg, a: 'end' });
        const k = Math.round((x.total / max) * chars); if (k) body += text(bx, y, '+'.repeat(k), { f: B, s, c: t.green });
        y += 24;
      });
      y += 14;
      const rows = [[`${fmt(d.total12)}`, 'contributions in the last year'], [fmt(d.totalAll), `contributions since ${Math.min(...d.years)}`], [String(d.longest.len), 'days, longest streak'], [String(d.current.len), 'days, current streak']];
      rows.forEach(([a, b]) => { body += text(m + 6 * u, y, a, { f: B, s, c: t.gold, a: 'end' }) + text(m + 7 * u, y, b, { f: R, s, c: t.fg }); y += 24; });
      return frame(t, W, y + 4, body);
    },
  },
};
