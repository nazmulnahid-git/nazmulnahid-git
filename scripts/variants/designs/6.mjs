// 6. Ridgeline: twelve months of commits drawn as a mountain range.
import { FACTS, HEADLINE, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, fmt, logo, months, n1, para, path, rect, text, tw } from '../lib.mjs';

const R = 'Jura-Medium', L = 'Jura-Light';
const mix = (a, b, k) => `#${[1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('')}`;
const smooth = (pts) => pts.slice(1).reduce((s, [x, y], i) => { const [px, py] = pts[i], m = n1((px + x) / 2); return `${s}C${m} ${n1(py)} ${m} ${n1(y)} ${n1(x)} ${n1(y)}`; }, `M${n1(pts[0][0])} ${n1(pts[0][1])}`);
// Smoothed daily counts for one month, as 31 heights from 0 to 1.
function profile(m, max) {
  const v = Array.from({ length: 31 }, (_, i) => m.days.find((x) => +x.date.slice(8) === i + 1)?.count ?? 0);
  return v.map((_, i) => { let s = 0, w = 0; for (let k = -2; k <= 2; k++) if (v[i + k] != null) { const g = [1, 0.45, 0.1][Math.abs(k)]; s += v[i + k] * g; w += g; } return s / w; }).map((k, _, all) => { const top = Math.max(...all, 1); return Math.pow(k / top, 0.8) * (0.42 + 0.58 * Math.sqrt(Math.min(1, top / max))); });
}

export default {
  name: 'Ridgeline',
  light: { sky: ['#ffe9d6', '#d8ecf3'], far: '#f3a683', mid: '#9a6a8c', near: '#11485c', fg: '#0d2f3d', mute: '#456470', line: '#ffffff', rule: '#c7d6db', page: '#0d2f3d', soft: '#4f6871' },
  dark: { sky: ['#102233', '#27405a'], far: '#5a86a3', mid: '#2f4d74', near: '#06121c', fg: '#eef6fa', mute: '#a9c1cf', line: '#ffc09a', rule: '#2c3c48', page: '#eef6fa', soft: '#9fb4c0' },
  button(t, l) {
    const w = tw(l.label, 16, R) + 40;
    return { w, h: 40, body: rect(0.75, 0.75, w - 1.5, 38.5, l.primary ? t.page : 'none', 19, ` stroke="${t.page}" stroke-width="1.5"`) + text(w / 2, 25.5, l.label, { f: R, s: 16, c: l.primary ? (t.page === '#eef6fa' ? '#06121c' : '#ffffff') : t.page, a: 'middle' }) };
  },
  panels: {
    hero(t, phone, d) {
      const W = phone ? 440 : 880, H = phone ? 620 : 560, m = phone ? 26 : 44, ms = months(d);
      const max = Math.max(...ms.flatMap((x) => x.days.map((k) => k.count))) * 0.75;
      let body = rect(0, 0, W, H, 'url(#sky)');
      const top = phone ? 330 : 296, step = (H - top - 14) / 11, amp = phone ? 84 : 104;
      ms.forEach((mo, i) => {
        const base = top + i * step, c = i < 6 ? mix(t.far, t.mid, i / 6) : mix(t.mid, t.near, (i - 6) / 5);
        const pts = profile(mo, max).map((v, k) => [(k / 30) * W, base - v * amp * (0.7 + i * 0.03) + 8]);
        const p = smooth(pts);
        body += `<path d="${p}L${W} ${H}L0 ${H}Z" fill="${c}"/>` + path(p, t.line, 1.3, ` stroke-opacity="${n1(0.55 + i * 0.04)}"`);
      });
      body = `<g clip-path="url(#r)">${body}</g>`;
      let y = phone ? 62 : 80;
      body += text(m - 2, y, NAME, { f: R, s: phone ? 44 : 60, c: t.fg, ls: -0.04 }) + text(m, y + 30, ROLE, { f: R, s: phone ? 18 : 20, c: t.mute }); y += phone ? 76 : 78;
      const h = para(m, y, HEADLINE.join(' '), phone ? 330 : 380, { f: R, s: phone ? 22 : 24, c: t.fg, lh: 1.25 }); body += h.body;
      return { w: W, h: H, body, defs: `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${t.sky[0]}"/><stop offset=".7" stop-color="${t.sky[1]}"/></linearGradient><clipPath id="r"><rect width="${W}" height="${H}" rx="18"/></clipPath>` };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, ms = months(d);
      const cells = [[fmt(d.total12), 'in the last year'], [fmt(d.totalAll), `since ${Math.min(...d.years)}`], [String(d.longest.len), 'days, longest streak'], [String(d.current.len), 'days, current streak']];
      let body = text(0, 24, `Each ridge is a month, from ${ms[0].name} at the back to ${ms.at(-1).name} in front.`, { f: R, s: phone ? 14.5 : 17, c: t.soft });
      if (phone) body = para(0, 20, `Each ridge is a month, from ${ms[0].name} at the back to ${ms.at(-1).name} in front.`, 440, { f: R, s: 16, c: t.soft, lh: 1.4 }).body;
      cells.forEach(([v, k], i) => { const x = phone ? (i % 2) * 230 : i * 220, y = (phone ? 104 : 92) + (phone ? Math.floor(i / 2) * 96 : 0); body += text(x - 2, y, v, { f: L, s: 52, c: t.page, ls: -0.05 }) + text(x, y + 26, k, { f: R, s: 15.5, c: t.soft }); });
      let y = phone ? 268 : 178;
      FACTS.forEach(([, k, v], i) => { const x = phone ? 0 : [0, 290, 660][i]; body += text(x, y, k, { f: R, s: 15.5, c: t.soft }) + text(x, y + 25, v.replace(/ · /g, ', '), { f: R, s: 17, c: t.page }); if (phone) y += 62; });
      return { w: W, h: phone ? y - 24 : 212, body };
    },
    about(t, phone) {
      const W = phone ? 440 : 880, cw = phone ? 440 : 410; let y = [22, 22], body = '';
      ABOUT.forEach((a, i) => {
        const c = phone ? 0 : i % 2, x = c * 470;
        body += text(x, y[c], a.head, { f: R, s: 23, c: t.page, ls: -0.01 });
        const p = para(x, y[c] + 28, a.text, cw, { f: R, s: 16, c: t.soft, lh: 1.5 }); body += p.body; y[c] += p.h + 62;
        if (c === 1) y = [Math.max(...y), Math.max(...y)];
      });
      return { w: W, h: Math.max(...y) - 36, body };
    },
    stack(t, phone) {
      const W = phone ? 440 : 880, cols = phone ? 2 : 4; let y = 0, body = '';
      STACK.forEach((g) => {
        body += rect(0, y, W, 1, t.rule) + text(0, y + 35, g.title, { f: R, s: 21, c: t.page });
        const x0 = phone ? 0 : 200, cw = (W - x0) / (phone ? 2 : 3.0), cc = phone ? 2 : 3, y0 = phone ? y + 66 : y + 34;
        g.items.forEach((it, i) => { const x = x0 + (i % cc) * cw, yy = y0 + Math.floor(i / cc) * 34; body += logo(it, x, yy - 15, 19, t.page) + text(x + 31, yy, it[0], { f: R, s: 17, c: t.page }); });
        y = y0 + Math.ceil(g.items.length / cc) * 34 - 4;
      });
      return { w: W, h: y, body };
    },
  },
};
