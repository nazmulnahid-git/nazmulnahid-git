// 2. Tenants: a multi-tenant building in isometric. Floors are the stack, the city is the year.
import { FACTS, HEADLINE, INTRO, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, fmt, n1, para, poly, rect, text, tw } from '../lib.mjs';

const R = 'BricolageGrotesque-Regular', B = 'BricolageGrotesque-Bold';
const C = 0.866, S = 0.5;
// A box standing on the floor point (ox, oy): a runs right-down, b runs left-down, h goes up.
function box(ox, oy, a, b, h, [top, left, right]) {
  const p = (i, j, k) => [ox + (i - j) * C, oy + (i + j) * S - k];
  return poly([p(0, 0, h), p(a, 0, h), p(a, b, h), p(0, b, h)], top) + poly([p(0, b, h), p(a, b, h), p(a, b, 0), p(0, b, 0)], left) + poly([p(a, 0, h), p(a, b, h), p(a, b, 0), p(a, 0, 0)], right);
}
const PAINT = [['#8fa8ff', '#3358f0', '#2341c4'], ['#ffb59e', '#ff7352', '#d9502f'], ['#ffdf80', '#ffbf2e', '#e09c00'], ['#8fe6c8', '#2fbf92', '#1c9870'], ['#d5b8ff', '#9a66f0', '#7a45d1'], ['#a6def5', '#3fb0dd', '#218bb8']];
// Windows on the two visible faces; the pattern of lit ones comes from real days on GitHub.
function windows(ox, oy, a, b, h, days, on, off) {
  let out = '', i = 0;
  const rows = Math.floor(h / 24), cell = 20;
  for (let r = 0; r < rows; r++) {
    const k = h - 10 - r * 24, k2 = k - 12;
    for (let c = 0; c < Math.floor(a / cell); c++) {
      const u = 6 + c * cell, v = u + 9, f = (m, kk) => [ox + (m - b) * C, oy + (m + b) * S - kk];
      out += poly([f(u, k), f(v, k), f(v, k2), f(u, k2)], days[i++ % days.length] ? on : off);
    }
    for (let c = 0; c < Math.floor(b / cell); c++) {
      const u = 6 + c * cell, v = u + 9, f = (m, kk) => [ox + (a - m) * C, oy + (a + m) * S - kk];
      out += poly([f(u, k), f(v, k), f(v, k2), f(u, k2)], days[i++ % days.length] ? on : off);
    }
  }
  return out;
}

export default {
  name: 'Tenants',
  light: { bg: '#e6ecff', fg: '#141c4a', mute: '#4a5482', on: '#fff6cf', off: '#00000030', low: ['#d3dcfb', '#bccaf5', '#a9b9ec'], card: '#ffffff' },
  dark: { bg: '#131a3d', fg: '#f1f3ff', mute: '#aab4e3', on: '#ffe9a3', off: '#00000045', low: ['#2a3569', '#222c5a', '#1b244c'], card: '#1d2653' },
  button(t, l) {
    const w = tw(l.label, 16, B) + 40;
    return { w, h: 40, body: rect(0, 0, w, 40, l.primary ? '#3358f0' : t.bg, 10) + text(w / 2, 25.5, l.label, { f: B, s: 16, c: l.primary ? '#ffffff' : t.fg, a: 'middle' }) };
  },
  panels: {
    hero(t, phone, d) {
      const W = phone ? 440 : 880, H = phone ? 770 : 396, m = phone ? 28 : 44, days = d.days.slice(-150).map((x) => x.count > 12);
      let body = rect(0, 0, W, H, t.bg, 20), y = phone ? 48 : 52;
      body += text(m, y, NAME, { f: B, s: 22, c: t.fg }) + text(m, y + 25, ROLE, { f: R, s: 17, c: t.mute });
      y += phone ? 80 : 80;
      const h = para(m, y, HEADLINE.join(' '), phone ? 390 : 420, { f: B, s: phone ? 37 : 39, c: t.fg, ls: -0.035, lh: 1.02 });
      body += h.body; y += h.h - (phone ? 6 : 8);
      const p = para(m, y, INTRO, phone ? 380 : 370, { f: R, s: 17, c: t.mute, lh: 1.4 });
      body += p.body; y += p.h + 12;
      body += text(m, y, FACTS[0][2], { f: B, s: 16, c: t.fg }) + text(m, y + 23, FACTS[2][2], { f: R, s: 16, c: t.mute });
      // One plot, three products. The scene is drawn large and scaled to the panel.
      const front = body; body = '';
      const ox = phone ? 220 : 648, oy = phone ? 480 : 166;
      body += box(ox, oy, 250, 250, 0, [t.low[0], t.low[1], t.low[2]]) + box(ox, oy + 14, 250, 250, 14, t.low);
      const sites = [['EzyCourse', 14, 14, 100, 100, 140, 0], ['EzyStudio', 136, 14, 96, 100, 88, 1], ['EzyCommunity', 14, 136, 100, 96, 64, 2]];
      const at = (i, j) => [ox + (i - j) * C, oy + (i + j) * S];
      for (const [, i, j, a, b, hh, c] of sites) { const [x0, y0] = at(i, j); body += box(x0, y0, a, b, hh, PAINT[c]) + windows(x0, y0, a, b, hh, days.slice(c * 40), t.on, t.off); }
      // Garden in the fourth plot, with trees
      const [gx, gy] = at(136, 136); body += box(gx, gy, 96, 96, 3, PAINT[3]);
      for (const [i, j] of [[156, 160], [200, 152], [160, 204], [204, 204]]) { const [a, b] = at(i, j); body += box(a, b - 3, 14, 14, 20, ['#5fd0a8', '#1c9870', '#127454']); }
      // Names on the ground edges
      const ly = phone ? 748 : 446, names = sites.map((s) => s[0]), full = names.reduce((s, n) => s + tw(n, 15, B) + 40, -18);
      let lx = ox - full / 2;
      names.forEach((n, i) => { body += rect(lx, ly - 11, 13, 13, PAINT[i][1], 3) + text(lx + 20, ly, n, { f: B, s: 15, c: t.fg }); lx += tw(n, 15, B) + 40; });
      const z = phone ? 1 : 0.83;
      return { w: W, h: H, body: `${front}<g transform="translate(${n1(ox * (1 - z))} ${phone ? 0 : 2}) scale(${z})">${body}</g>` };
    },
    about(t, phone) {
      const W = phone ? 440 : 880, cw = phone ? 440 : 418;
      const col = [6, 6]; let body = '';
      ABOUT.forEach((a, i) => {
        const c = phone ? 0 : i % 2, x = c * 462, y = col[c];
        body += box(x + 17, y, 19, 19, 13 + (i % 3) * 5, PAINT[i % 6]) + text(x + 50, y + 15, a.head, { f: B, s: 20, c: t.fg, ls: -0.01 });
        const p = para(x + 50, y + 37, a.text, cw - 50, { f: R, s: phone ? 16 : 15, c: t.mute, lh: 1.36 });
        body += p.body; col[c] += p.h + 47;
        if (!phone && c === 1) col[0] = col[1] = Math.max(...col);
      });
      return { w: W, h: Math.max(...col), body: `<g transform="translate(0 16)">${body}</g>` };
    },
    stack(t, phone) {
      const W = phone ? 440 : 880, n = STACK.length, m = phone ? 28 : 44;
      const fh = phone ? 0 : 65, H = phone ? 0 : 60 + n * fh + 106;
      if (phone) {
        let y = 50, out = '';
        STACK.forEach((g, i) => {
          out += box(m + 26, y - 16, 28, 28, 12, PAINT[i]) + text(m + 68, y + 2, g.title, { f: B, s: 20, c: t.fg });
          const p = para(m + 68, y + 28, g.items.map((x) => x[0]).join(', '), 330, { f: R, s: 16, c: t.mute, lh: 1.42 });
          out += p.body; y += p.h + 44;
        });
        return { w: W, h: y - 14, body: rect(0, 0, W, y - 14, t.bg, 20) + out };
      }
      let body = rect(0, 0, W, H, t.bg, 20);
      const ox = 208, a = 130;
      body += box(ox, 40 + (n - 1) * fh + 34, a + 24, a, 8, t.low);
      // Ground floor first, so each floor covers the one below
      for (let i = n - 1; i >= 0; i--) {
        const y = 40 + i * fh, g = STACK[i];
        body += box(ox, y + 46, a, a - 24, 42, PAINT[i]) + windows(ox, y + 46, a, a - 24, 42, g.items.flatMap(() => [1, 0, 1]).concat(1), t.on, t.off);
      }
      STACK.forEach((g, i) => {
        const y = 40 + i * fh + 74;
        body += `<path d="M350 ${y - 14}H392" stroke="${PAINT[i][1]}" stroke-width="2"/>` + text(404, y - 9, g.title, { f: B, s: 19, c: t.fg });
        body += para(404, y + 10, g.items.map((x) => x[0]).join(', '), 440, { f: R, s: 14.5, c: t.mute, lh: 1.2 }).body;
      });
      return { w: W, h: H, body };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, m = phone ? 28 : 44, ws = phone ? d.lastYear.slice(-27) : d.lastYear, u = phone ? 12.5 : 11.6;
      const max = Math.max(...ws.flat().map((x) => x.count)), n = ws.length;
      const wide = (n + 7) * u * C, x0 = (W - wide) / 2 + 7 * u * C, y0 = phone ? 200 : 96, tall = 78;
      const H = y0 + (n + 7) * u * S + 34;
      let body = rect(0, 0, W, H, t.bg, 20);
      ws.forEach((w, i) => w.forEach((x, j) => {
        const jj = i === 0 ? j + 7 - w.length : j, h = x.count ? 4 + Math.sqrt(x.count / max) * tall : 2;
        body += box(x0 + (i - jj) * u * C, y0 + (i + jj) * u * S, u - 2, u - 2, h, x.count ? PAINT[[0, 5, 3, 2, 1][x.level]] : t.low);
      }));
      const tx = phone ? m : W - m, an = phone ? 'start' : 'end';
      body += text(tx, 74, fmt(d.total12), { f: B, s: 54, c: t.fg, ls: -0.04, a: an }) + text(tx, 100, 'contributions in the last year', { f: R, s: 17, c: t.mute, a: an });
      body += text(tx, 124, `${d.longest.len}-day best streak`, { f: B, s: 16, c: t.fg, a: an });
      if (!phone) body += text(m, H - 62, fmt(d.totalAll), { f: B, s: 26, c: t.fg }) + text(m, H - 40, `since ${Math.min(...d.years)}`, { f: R, s: 16, c: t.mute });
      return { w: W, h: H, body };
    },
  },
};
