// 9. Transit: the stack as a metro map. Six lines, one station per tool.
import { FACTS, HEADLINE, INTRO, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, circle, fmt, icon, months, para, path, rect, text, tw } from '../lib.mjs';

const R = 'WorkSans-Regular', B = 'WorkSans-Bold';
const LINES = ['#e4002b', '#0067c5', '#00893e', '#8a3ab9', '#f08a00', '#00a0a8'];
const stop = (t, x, y, r = 5.5, w = 3.2) => circle(x, y, r, t.bg, ` stroke="${t.fg}" stroke-width="${w}"`);

export default {
  name: 'Transit',
  light: { bg: '#ffffff', fg: '#17191c', mute: '#5a6069', sign: '#17191c', on: '#ffffff', soft: '#e3e6ea' },
  dark: { bg: '#0d1117', fg: '#f2f4f7', mute: '#9ca5b1', sign: '#f2f4f7', on: '#0d1117', soft: '#2b323c' },
  button(t, l) {
    const w = tw(l.label, 16, B) + 36;
    return { w, h: 40, body: rect(0, 0, w, 40, l.primary ? LINES[1] : t.sign, 4) + text(w / 2, 25.5, l.label, { f: B, s: 16, c: l.primary ? '#ffffff' : t.on, a: 'middle' }) };
  },
  panels: {
    hero(t, phone) {
      const W = phone ? 440 : 880, s = phone ? 54 : 88, m = phone ? 22 : 34; let y = 0;
      const sh = phone ? 128 : 178; let body = rect(0, 0, W, sh, t.sign, 6) + text(m - 3, phone ? 70 : 104, NAME, { f: B, s, c: t.on, ls: -0.04 }) + text(m, sh - (phone ? 24 : 32), ROLE, { f: R, s: phone ? 20 : 25, c: t.on });
      // The six lines leave the station
      LINES.forEach((c, i) => { body += rect(0, sh + 10 + i * 7, W, 5, c); }); y = sh + (phone ? 98 : 112);
      const h = para(0, y, HEADLINE.join(' '), phone ? 440 : 560, { f: B, s: phone ? 31 : 40, c: t.fg, ls: -0.03, lh: 1.1 }); body += h.body;
      const p = para(0, y + h.h + (phone ? 0 : -2), INTRO, phone ? 430 : 480, { f: R, s: 17, c: t.mute, lh: 1.42 }); body += p.body;
      const x = phone ? 10 : 602; let fy = phone ? y + h.h + p.h + 18 : y - 20;
      body += path(`M${x} ${fy}V${fy + (phone ? 128 : 136)}`, LINES[1], 6);
      FACTS.forEach(([, k, v], i) => { const yy = fy + i * (phone ? 64 : 68); const lines = v.replace(/ · /g, ', '); body += stop(t, x, yy, 7.5, 3.6) + text(x + 24, yy - 3, k, { f: R, s: 14.5, c: t.mute }) + text(x + 24, yy + 17, phone || i !== 1 ? lines : 'EzyCourse, EzyStudio,', { f: B, s: 15.5, c: t.fg }); if (!phone && i === 1) body += text(x + 24, yy + 36, 'EzyCommunity', { f: B, s: 15.5, c: t.fg }); });
      return { w: W, h: Math.max(fy + (phone ? 154 : 162), y + h.h + p.h), body };
    },
    stack(t, phone) {
      const W = phone ? 440 : 880; let body = '';
      if (phone) {
        // Two platforms of three lines, read top to bottom
        const cols = [[1, 2, 5], [4, 3, 0]]; let H = 0;
        cols.forEach((ids, c) => { let y = 14; const x = 9 + c * 226; ids.forEach((i) => {
          const g = STACK[i]; body += rect(x - 9, y - 12, tw(g.title, 16, B) + 22, 28, LINES[i], 4) + text(x + 2, y + 7, g.title, { f: B, s: 16, c: '#ffffff' });
          const y0 = y + 38, end = y0 + (g.items.length - 1) * 28; body += path(`M${x} ${y + 16}V${end}`, LINES[i], 6);
          g.items.forEach((it, k) => { body += stop(t, x, y0 + k * 28) + text(x + 19, y0 + k * 28 + 5.5, it[0], { f: R, s: 16, c: t.fg }); }); y = end + 48; }); H = Math.max(H, y); });
        return { w: W, h: H - 26, body };
      }
      // A trunk of six parallel lines on the left; each peels off to the right in turn
      const n = STACK.length, gap = 8, rowH = 104, top = 64, x0 = 6, rad = 18; let labels = '';
      STACK.forEach((g, i) => {
        const tx = x0 + (n - 1 - i) * gap, y = top + i * rowH, start = 214, step = Math.min(92, (W - start - 46) / (g.items.length - 1)), end = start + step * (g.items.length - 1);
        body += path(`M${tx} 0V${y - rad}Q${tx} ${y} ${tx + rad} ${y}H${end}`, LINES[i], 6, ' stroke-linecap="butt"');
        labels += rect(66, y - 15, tw(g.title, 15, B) + 20, 30, LINES[i], 4) + text(76, y + 5.5, g.title, { f: B, s: 15, c: '#ffffff' });
        g.items.forEach((it, k) => { const sx = start + 20 + k * (end - start - 20) / (g.items.length - 1), up = k % 2 === 1; labels += stop(t, sx, y) + text(Math.min(sx, W - tw(it[0], 15, R) / 2 - 1), up ? y - 17 : y + 28, it[0], { f: R, s: 15, c: t.fg, a: 'middle' }); });
      });
      return { w: W, h: top + (n - 1) * rowH + 44, body: body + labels };
    },
    about(t, phone) {
      const W = phone ? 440 : 880, cw = phone ? 440 : 416; const col = [8, 8]; let body = text(0, 24, 'What runs on these lines', { f: B, s: 26, c: t.fg, ls: -0.02 });
      col[0] = col[1] = 66; const ids = [0, 1, 4, 2, 5, 3, 2, 1];
      ABOUT.forEach((a, i) => {
        const c = phone ? 0 : i % 2, x = c * 464, y = col[c], bg = LINES[ids[i]];
        body += circle(x + 17, y + 2, 17, bg) + icon(a.icon, x + 8, y - 7, 18, '#ffffff', 2.2) + text(x + 48, y + 8, a.head, { f: B, s: 18.5, c: t.fg, ls: -0.01 });
        const p = para(x + 48, y + 33, a.text, cw - 48, { f: R, s: 15.5, c: t.mute, lh: 1.45 }); body += p.body; col[c] += p.h + 52; if (c === 1) col[0] = col[1] = Math.max(...col);
      });
      return { w: W, h: Math.max(...col) - 22, body };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, ms = months(d), max = Math.max(...ms.map((m) => m.total)); let body = '';
      body += text(0, 40, fmt(d.total12), { f: B, s: 50, c: t.fg, ls: -0.045 }) + text(tw(fmt(d.total12), 50, B, -0.045) + 14, 20, 'contributions in the last year', { f: B, s: 16, c: t.fg }) + text(tw(fmt(d.total12), 50, B, -0.045) + 14, 41, `Longest streak ${d.longest.len} days`, { f: R, s: 16, c: t.mute });
      const r = (m) => 5 + Math.sqrt(m.total / max) * (phone ? 21 : 27);
      if (phone) {
        const y0 = 96, st = 48, x = 118; body += path(`M${x} ${y0}V${y0 + 11 * st}`, LINES[2], 8);
        ms.forEach((m, i) => { const y = y0 + i * st; body += text(0, y + 6, m.name.slice(0, 3), { f: R, s: 17, c: t.fg }) + stop(t, x, y, r(m), 4) + text(166, y + 6, fmt(m.total), { f: B, s: 18, c: t.fg }); });
        return { w: W, h: y0 + 11 * st + 34, body };
      }
      const y = 122, st = (W - 68) / 11; body += path(`M34 ${y}H${W - 34}`, LINES[2], 8);
      ms.forEach((m, i) => { const x = 34 + i * st; body += stop(t, x, y, r(m), 4) + text(x, y + 56, fmt(m.total), { f: B, s: 16, c: t.fg, a: 'middle' }) + text(x, y + 77, m.name.slice(0, 3), { f: R, s: 15, c: t.mute, a: 'middle' }); });
      return { w: W, h: 206, body };
    },
  },
};
