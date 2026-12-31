// 5. Departures: a split-flap board. Every character sits in its own flap.
import { FACTS, HEADLINE, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, fmt, months, para, rect, text, wrap } from '../lib.mjs';

const R = 'GeistMono-Regular', B = 'GeistMono-Bold', ADV = 0.6;
// n flaps of width cw and height ch starting at (x, y), showing str in capitals.
function flaps(t, x, y, str, n, cw, ch, c = t.fg, size = Math.min(ch * 0.72, cw * 1.36)) {
  let out = '';
  const cut = rect(x, y + ch / 2 - 0.5, n * cw, 1.2, t.cut);
  for (let i = 0; i < n; i++) out += `<use href="#f${cw}x${ch}" x="${Math.round((x + i * cw) * 10) / 10}" y="${y}"/>`;
  if (ch < 40) out += cut; // on small flaps the fold stays behind the letter, so it reads
  // one text run, spaced so each glyph lands in the middle of its flap
  out += text(x + (cw - size * ADV) / 2, y + ch / 2 + size * 0.355, str.toUpperCase().slice(0, n), { f: B, s: size, c, ls: (cw / size) - ADV });
  return ch < 40 ? out : out + cut;
}
const flap = (t, cw, ch) => `<g id="f${cw}x${ch}"><rect x="1" y="0" width="${cw - 2}" height="${ch}" rx="2.5" fill="${t.lo}"/><rect x="1" y="0" width="${cw - 2}" height="${ch / 2}" rx="2.5" fill="${t.hi}"/></g>`;
const board = (t, W, H, body, sizes) => ({ w: W, h: H, defs: sizes.map(([a, b]) => flap(t, a, b)).join(''), body: rect(0, 0, W, H, t.bg, 14) + body });
const head = (t, x, y, s, a) => text(x, y, s, { f: R, s: 14.5, c: t.mute, a });

export default {
  name: 'Departures',
  light: { bg: '#22272b', hi: '#343b40', lo: '#2c3236', cut: '#1a1e21', fg: '#f7f4ea', gold: '#ffd042', mute: '#aeb8bd', ok: '#7fe0a3' },
  dark: { bg: '#1a1f23', hi: '#2d3439', lo: '#252b2f', cut: '#12161a', fg: '#f7f4ea', gold: '#ffd042', mute: '#a5b0b6', ok: '#7fe0a3' },
  button(t, l) {
    const cw = 11.5, w = l.primary ? l.label.length * 9.6 + 32 : l.label.length * cw + 24;
    return { w, h: 40, defs: flap(t, cw, 24), body: rect(0, 0, w, 40, l.primary ? t.gold : t.bg, 8) + (l.primary ? text(w / 2, 25, l.label, { f: B, s: 16, c: '#22272b', a: 'middle' }) : flaps(t, 12, 8, l.label, l.label.length, cw, 24)) };
  },
  panels: {
    hero(t, phone) {
      const W = phone ? 440 : 880, m = phone ? 18 : 32, w = W - 2 * m, big = phone ? [33.5, 50] : [68, 82], row = phone ? [15.5, 27] : [18.1, 30];
      let y = m, body = flaps(t, m, y, NAME, phone ? 12 : 12, ...big); y += big[1] + (phone ? 8 : 10);
      const n = Math.floor(w / row[0]);
      body += flaps(t, m, y, ROLE, n, ...row, t.gold); y += row[1] + (phone ? 26 : 28);
      const line = (k, v) => { body += head(t, m + 2, y, k); y += 10; const ls = wrap(v, n * row[0], row[0], B, 0.4); ls.forEach((l) => { body += flaps(t, m, y, l, n, ...row); y += row[1] + 4; }); y += 20; };
      line('Now boarding', HEADLINE.join(' ').replace(/\.$/, ''));
      if (phone) FACTS.forEach(([, k, v]) => line(k, v.replace(/ · /g, ' ')));
      else {
        const a = 31;
        body += head(t, m + 2, y, FACTS[0][1]) + head(t, m + (a + 1) * row[0] + 2, y, FACTS[2][1]); y += 10;
        body += flaps(t, m, y, FACTS[0][2], a, ...row) + flaps(t, m + (a + 1) * row[0], y, 'Sylhet', n - a - 1, ...row); y += row[1] + 24;
        line(FACTS[1][1], FACTS[1][2].replace(/ · /g, '  '));
      }
      return board(t, W, y - 20 + m - 6, body, [big, row]);
    },
    about(t, phone) {
      const W = phone ? 440 : 880, m = phone ? 18 : 32, cell = phone ? [15.5, 26] : [12.5, 24], n = 17;
      let y = m, body = '';
      ABOUT.forEach((a, i) => {
        body += flaps(t, m, y, a.head, n, ...cell, t.gold);
        const x = phone ? m + 2 : m + n * cell[0] + 28, p = para(x, phone ? y + 46 : y + 17, a.text, W - m - x, { f: R, s: phone ? 15 : 14.5, c: t.fg, lh: 1.4 });
        body += p.body; y += (phone ? 44 : 14) + Math.max(p.h, 10) ;
      });
      return board(t, W, y + m - 14, body, [cell]);
    },
    stack(t, phone) {
      const W = phone ? 440 : 880, m = phone ? 18 : 32, cols = phone ? 2 : 3, gap = phone ? 14 : 26, n = 14;
      const cw = Math.floor(((W - 2 * m - gap * (cols - 1)) / cols / n) * 10) / 10, cell = [cw, phone ? 22 : 21];
      let y = m, body = '';
      for (let i = 0; i < STACK.length; i += cols) {
        const row = STACK.slice(i, i + cols), rows = Math.max(...row.map((g) => g.items.length));
        row.forEach((g, c) => {
          const x = m + c * (n * cw + gap);
          body += text(x + 2, y + 13, g.title, { f: B, s: phone ? 15 : 16, c: t.gold }) + text(x + n * cw - 2, y + 13, String(g.items.length), { f: R, s: 15, c: t.mute, a: 'end' });
          for (let k = 0; k < rows; k++) body += flaps(t, x, y + 25 + k * (cell[1] + 2), g.items[k]?.[0] ?? '', n, ...cell);
        });
        y += 25 + rows * (cell[1] + 2) + 18;
      }
      return board(t, W, y - 18 + m, body, [cell]);
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, m = phone ? 18 : 32, cell = phone ? [15.5, 22] : [16, 22], ms = months(d).reverse(), max = Math.max(...ms.map((x) => x.total));
      const a = phone ? 3 : 14, numX = m + a * cell[0] + (phone ? 12 : 24), barX = numX + 5 * cell[0] + (phone ? 14 : 28), barW = W - m - barX;
      let y = m + 12, body = head(t, m + 2, y, phone ? 'Month' : 'Month') + head(t, numX + (phone ? 6 : 2), y, phone ? 'Total' : 'Total') + head(t, barX, y, 'Daily average');
      y += 12;
      ms.forEach((x) => {
        const avg = x.total / x.days.length;
        body += flaps(t, m, y, phone ? x.name.slice(0, 3) : `${x.name} ${x.key.slice(0, 4)}`, a, ...cell) + flaps(t, numX, y, fmt(x.total).padStart(5), 5, ...cell, t.gold);
        const v = String(Math.round(avg)), full = Math.max(...ms.map((k) => k.total / k.days.length)), bw = (avg / full) * (barW - 44);
        body += rect(barX, y + cell[1] / 2 - 4, bw, 8, t.ok, 2) + text(barX + bw + 9, y + cell[1] / 2 + 5, v, { f: B, s: 15, c: t.fg });
        y += cell[1] + 3;
      });
      y += 24;
      const facts = [[fmt(d.total12), 'in the last year'], [fmt(d.totalAll), `since ${Math.min(...d.years)}`], [String(d.longest.len), 'day best streak']];
      if (phone) facts.forEach(([v, k]) => { body += text(m + 62, y, v, { f: B, s: 17, c: t.gold, a: 'end' }) + text(m + 74, y, k, { f: R, s: 15, c: t.fg }); y += 25; });
      else { facts.forEach(([v, k], i) => { const x = m + [0, 285, 540][i]; body += text(x, y + 6, v, { f: B, s: 26, c: t.gold }) + text(x + v.length * 15.6 + 12, y + 5, k, { f: R, s: 15, c: t.fg }); }); y += 24; }
      return board(t, W, y + m - 18, body, [cell]);
    },
  },
};
