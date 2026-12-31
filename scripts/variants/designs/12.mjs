// 12. Monitor: an observability dashboard. Every number on it is real.
import { FACTS, HEADLINE, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, circle, date, fmt, grid, icon, line, logo, months, n1, para, path, rect, sum, text, tw, weeks } from '../lib.mjs';

const R = 'WorkSans-Regular', B = 'WorkSans-Bold', M = 'DMMono-Regular';
const card = (t, x, y, w, h) => rect(x + 0.5, y + 0.5, w - 1, h - 1, t.card, 12, ` stroke="${t.edge}"`);

export default {
  name: 'Monitor',
  light: { card: '#ffffff', edge: '#d4dede', well: '#eef4f3', fg: '#10292b', mute: '#567073', hot: '#00857a', hot2: '#e0672f', c3: '#4a62d8', on: '#ffffff', grid: '#dfe8e7' },
  dark: { card: '#101c1f', edge: '#26393d', well: '#172629', fg: '#e6f3f2', mute: '#8fabae', hot: '#35d6c1', hot2: '#ff9a62', c3: '#93a5ff', on: '#06201d', grid: '#203135' },
  button(t, l) {
    const w = tw(l.label, 15.5, B) + 50;
    return { w, h: 40, body: rect(0.75, 0.75, w - 1.5, 38.5, l.primary ? t.hot : t.card, 9, ` stroke="${l.primary ? t.hot : t.edge}" stroke-width="1.5"`) + icon(l.icon, 12, 11, 18, l.primary ? t.on : t.fg) + text(37, 25.5, l.label, { f: B, s: 15.5, c: l.primary ? t.on : t.fg }) };
  },
  panels: {
    hero(t, phone, d) {
      const W = phone ? 440 : 880, G = 12, hh = phone ? 302 : 190, ws = weeks(d);
      let body = card(t, 0, 0, W, hh);
      body += text(24, 46, NAME, { f: B, s: 25, c: t.fg, ls: -0.02 }) + text(24, 70, ROLE, { f: R, s: 16, c: t.mute });
      const h = para(24, phone ? 116 : 116, HEADLINE.join(' '), phone ? 392 : 470, { f: B, s: phone ? 34 : 38, c: t.fg, ls: -0.035, lh: 1.08 }); body += h.body;
      const facts = FACTS.map(([ic, k, v]) => [ic, k, v.replace(/ · /g, ', ')]);
      facts.forEach(([ic, k, v], i) => { const x = phone ? 24 : 548, y = phone ? 214 + i * 30 : 36 + i * 54; body += icon(ic, x, y - 13, 18, t.hot); body += phone ? text(x + 28, y + 2, v, { f: R, s: 15.5, c: t.fg }) : text(x + 30, y - 1, k, { f: R, s: 14, c: t.mute }) + text(x + 30, y + 19, v, { f: B, s: 15, c: t.fg }); });
      // Stat cards
      const yr = d.days.slice(-365), cells = [[fmt(d.total12), 'Last 12 months', t.hot], [fmt(d.totalAll), `Since ${Math.min(...d.years)}`, t.c3], [String(d.longest.len), 'Longest streak, days', t.hot2], [String(Math.round(sum(yr.map((x) => x.count)) / yr.length)), 'Average a day', t.hot]];
      const cols = phone ? 2 : 4, cw = (W - G * (cols - 1)) / cols;
      cells.forEach(([v, k, c], i) => { const x = (i % cols) * (cw + G), y = hh + G + Math.floor(i / cols) * (92 + G); body += card(t, x, y, cw, 92) + rect(x + 20, y + 15, 26, 4, c, 2) + text(x + 19, y + 53, v, { f: B, s: 33, c: t.fg, ls: -0.04 }) + text(x + 20, y + 76, k, { f: R, s: 15, c: t.mute }); });
      return { w: W, h: hh + G + (phone ? 196 : 92), body };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, G = 12, H1 = 232, ws = weeks(d), max = Math.ceil(Math.max(...ws.map((w) => w.total)) / 200) * 200;
      const x0 = 62, x1 = W - 24, y0 = 62, y1 = H1 - 38;
      let body = card(t, 0, 0, W, H1) + text(22, 33, 'Contributions per week', { f: B, s: 18, c: t.fg, ls: -0.01 });
      for (let k = 0; k <= 4; k++) { const y = y1 - (k / 4) * (y1 - y0); body += line(x0, y, x1, y, t.grid) + text(x0 - 10, y + 5, fmt((max * k) / 4), { f: M, s: 13, c: t.mute, a: 'end' }); }
      const p = ws.map((w, i) => [x0 + (i / (ws.length - 1)) * (x1 - x0), y1 - (w.total / max) * (y1 - y0)]), dd = 'M' + p.map(([a, b]) => `${n1(a)} ${n1(b)}`).join('L');
      body += `<path d="${dd}L${x1} ${y1}L${x0} ${y1}Z" fill="${t.hot}" fill-opacity=".16"/>` + path(dd, t.hot, 2.4, ' stroke-linejoin="round"');
      const pk = ws.findIndex((w) => w.total === Math.max(...ws.map((q) => q.total))); body += circle(p[pk][0], p[pk][1], 5, t.card, ` stroke="${t.hot2}" stroke-width="3"`) + text(p[pk][0] - 12, p[pk][1] + 5, `${fmt(ws[pk].total)} at the peak`, { f: B, s: 14, c: t.hot2, a: 'end' });
      body += text(x0, H1 - 14, date(ws[0].from), { f: M, s: 13, c: t.mute }) + text(x1, H1 - 14, date(d.today), { f: M, s: 13, c: t.mute, a: 'end' });
      // By weekday, and by month
      const by = Array(7).fill(0); d.days.slice(-365).forEach((x) => { by[new Date(x.date).getUTCDay()] += x.count; });
      const bars = (x, y, w, title, rows, c) => { const mx = Math.max(...rows.map((r) => r[1])), h = 50 + rows.length * 21; return card(t, x, y, w, h) + text(x + 22, y + 31, title, { f: B, s: 18, c: t.fg, ls: -0.01 }) + rows.map(([k, v], i) => { const yy = y + 58 + i * 21, bx = x + 66, bw = w - 146; return text(x + 22, yy, k, { f: R, s: 15, c: t.mute }) + rect(bx, yy - 10, bw, 11, t.well, 3) + rect(bx, yy - 10, Math.max(3, (v / mx) * bw), 11, c, 3) + text(x + w - 22, yy, fmt(v), { f: M, s: 14, c: t.fg, a: 'end' }); }).join(''); };
      const ms = months(d).slice(-7).map((m) => [m.name.slice(0, 3), m.total]), wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((k, i) => [k, by[i]]), y2 = H1 + G, cw = phone ? W : (W - G) / 2, h2 = 50 + 7 * 21;
      body += bars(0, y2, cw, 'By weekday', wd, t.c3) + bars(phone ? 0 : cw + G, phone ? y2 + h2 + G : y2, cw, 'Last seven months', ms, t.hot2);
      return { w: W, h: y2 + h2 + (phone ? h2 + G : 0), body };
    },
    about(t, phone) {
      const W = phone ? 440 : 880, c = [t.hot, t.c3, t.hot2, t.hot], g = grid(ABOUT, phone ? 1 : 2, W, 10, (a, x, w, i) => {
        const p = (y) => para(x + 68, y, a.text, w - 86, { f: R, s: phone ? 15.5 : 14.5, c: t.mute, lh: 1.4 });
        return { h: p(0).h + 50, paint: (y, h) => card(t, x, y, w, h) + rect(x + 18, y + 17, 36, 36, t.well, 9) + icon(a.icon, x + 27, y + 26, 18, c[(i + (i >> 1)) % 3]) + text(x + 68, y + 30, a.head, { f: B, s: 18.5, c: t.fg, ls: -0.01 }) + p(y + 52).body };
      });
      return { w: W, h: g.h, body: g.body };
    },
    stack(t, phone) {
      const W = phone ? 440 : 880, c = [t.hot, t.c3, t.hot2], g = grid(STACK, phone ? 1 : 2, W, 10, (k, x, w, i) => {
        const two = phone ? 2 : 3, rows = Math.ceil(k.items.length / two);
        return { h: 56 + rows * 27, paint: (y, h) => card(t, x, y, w, h) + text(x + 22, y + 31, k.title, { f: B, s: 18.5, c: t.fg, ls: -0.01 }) + rect(x + w - 54, y + 13, 34, 25, t.well, 6) + text(x + w - 37, y + 30.5, String(k.items.length), { f: M, s: 14.5, c: c[i % 3], a: 'middle' })
          + k.items.map((it, j) => { const xx = x + 20 + (j % two) * ((w - 28) / two), yy = y + 62 + Math.floor(j / two) * 27; return logo(it, xx, yy - 14, 18, c[i % 3]) + text(xx + 24, yy, it[0], { f: R, s: phone ? 16 : 14, c: t.fg }); }).join('') };
      });
      return { w: W, h: g.h, body: g.body };
    },
  },
};
