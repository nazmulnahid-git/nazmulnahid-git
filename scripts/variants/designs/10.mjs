// 10. Receipt: the work is payment systems, so the profile is what comes out of one.
import { FACTS, HEADLINE, INTRO, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, date, fmt, para, path, rect, text, tw } from '../lib.mjs';

const R = 'RedHatMono-Regular', B = 'RedHatMono-Bold';
// Paper with torn top and bottom edges.
function paper(t, x, y, w, h) {
  const n = Math.round(w / 14), z = w / n; let p = `M${x} ${y + 7}`;
  for (let i = 0; i < n; i++) p += `l${z / 2} -7l${z / 2} 7`;
  p += `V${y + h - 7}`; for (let i = 0; i < n; i++) p += `l${-z / 2} 7l${-z / 2} -7`;
  return `<path d="${p}Z" fill="${t.paper}" stroke="${t.edge}"/>`;
}
const cutline = (t, x, y, w) => path(`M${x} ${y}h${w}`, t.ink, 1.4, ' stroke-dasharray="5 5"');
const pair = (t, x, y, w, k, v, o = {}) => text(x, y, k, { f: o.f ?? R, s: o.s ?? 15, c: o.c ?? t.ink }) + text(x + w, y, v, { f: o.f ?? R, s: o.s ?? 15, c: o.c ?? t.ink, a: 'end' });

export default {
  name: 'Receipt',
  center: true,
  light: { paper: '#ffffff', edge: '#cfd6e4', ink: '#1b2340', mute: '#5d6684', stamp: '#5b45e0', bg: '#e9edf7' },
  dark: { paper: '#f3f4fa', edge: '#f3f4fa', ink: '#1b2340', mute: '#59617f', stamp: '#5b45e0', bg: '#1c2236' },
  button(t, l) {
    const w = tw(l.label, 15.5, B) + 38;
    return { w, h: 40, body: rect(0.75, 0.75, w - 1.5, 38.5, l.primary ? t.stamp : t.paper, 5, ` stroke="${l.primary ? t.stamp : t.edge}" stroke-width="1.5"`) + text(w / 2, 25, l.label, { f: B, s: 15.5, c: l.primary ? '#ffffff' : t.ink, a: 'middle' }) };
  },
  panels: {
    hero(t, phone) {
      const W = phone ? 440 : 880, pw = phone ? 412 : 600, x = (W - pw) / 2, m = phone ? 26 : 40, ix = x + m, iw = pw - 2 * m, c = W / 2;
      let y = phone ? 78 : 88, body = text(c, y, NAME, { f: B, s: phone ? 40 : 54, c: t.ink, a: 'middle', ls: -0.05 }) + text(c, y + 32, ROLE, { f: R, s: 18, c: t.mute, a: 'middle' }); y += 60;
      body += cutline(t, ix, y, iw); y += phone ? 44 : 50;
      const h = para(ix, y, HEADLINE.join(' '), iw, { f: B, s: phone ? 25 : 32, c: t.stamp, ls: -0.04, lh: 1.2 }); body += h.body; y += h.h + 2;
      const p = para(ix, y, INTRO, iw, { f: R, s: 15.5, c: t.ink, lh: 1.5 }); body += p.body; y += p.h; body += cutline(t, ix, y, iw); y += 32;
      const rows = [['Currently', FACTS[0][2]], ['Working on', 'EzyCourse'], ['', 'EzyStudio'], ['', 'EzyCommunity'], ['Based in', FACTS[2][2]]];
      rows.forEach(([k, v]) => { body += phone && v.length > 28 ? pair(t, ix, y, iw, 'Currently', 'AppifyLab') : pair(t, ix, y, iw, k, v); y += 25; });
      return { w: W, h: y + 26, body: paper(t, x, 10, pw, y + 6) + body };
    },
    all(t, phone, d) {
      const W = phone ? 440 : 880, pw = phone ? 412 : 428, m = 26, iw = pw - 2 * m;
      // Left slip: services
      const slip1 = (x) => {
        const ix = x + m; let y = 62, b = text(ix, y, 'Services', { f: B, s: 25, c: t.ink, ls: -0.03 }); y += 20; b += cutline(t, ix, y, iw); y += 30;
        ABOUT.forEach((a) => { b += text(ix, y, a.head, { f: B, s: 15, c: t.ink }); const p = para(ix, y + 22, a.text, iw - 10, { f: R, s: 14, c: t.mute, lh: 1.42 }); b += p.body; y += p.h + 38; });
        return { b, y };
      };
      // Right slip: tools, then the total
      const slip2 = (x) => {
        const ix = x + m; let y = 62, b = text(ix, y, 'Tools', { f: B, s: 25, c: t.ink, ls: -0.03 }); y += 20; b += cutline(t, ix, y, iw); y += 30;
        STACK.forEach((g) => { b += pair(t, ix, y, iw, g.title, `×${g.items.length}`, { f: B }); const p = para(ix, y + 22, g.items.map((i) => i[0]).join(', '), iw - 40, { f: R, s: 14, c: t.mute, lh: 1.42 }); b += p.body; y += p.h + 34; });
        return { b, y };
      };
      const total = (x, y) => {
        const ix = x + m; let b = cutline(t, ix, y, iw); y += 30; b += text(ix, y, 'GitHub contributions', { f: B, s: 15, c: t.ink }); y += 25;
        [...d.years].reverse().forEach((k) => { b += pair(t, ix, y, iw, String(k), fmt(d.yearTotals[k])); y += 24; });
        b += pair(t, ix, y, iw, 'Longest streak', `${d.longest.len} days`); y += 14; b += rect(ix, y, iw, 1.6, t.ink); y += 38;
        b += pair(t, ix, y, iw, 'Total', fmt(d.totalAll), { f: B, s: 32 }); y += 26;
        // Barcode: one bar a day for the last 60 days, wider for busier days
        const days = d.days.slice(-60), max = Math.max(...days.map((k) => k.count)), ws = days.map((k) => 1 + 4 * (k.count / max)), sum = ws.reduce((a, k) => a + k + 2.4, -2.4), k = iw / sum; let bx = ix;
        ws.forEach((v) => { b += rect(bx, y, v * k, 58, t.ink); bx += (v + 2.4) * k; }); y += 80;
        b += text(ix + iw / 2, y, `The last 60 days, to ${date(d.today)}`, { f: R, s: 13.5, c: t.mute, a: 'middle' }); return { b, y: y + 34 };
      };
      if (phone) {
        const a = slip1(14), h1 = a.y + 4, b = slip2(14), c = total(14, b.y); const H = h1 + 20 + c.y;
        return { w: W, h: H + 4, body: paper(t, 14, 10, pw, h1 - 10) + a.b + `<g transform="translate(0 ${h1 + 14})">${paper(t, 14, 10, pw, c.y - 10)}${b.b}${c.b}</g>` };
      }
      const a = slip1(0), b = slip2(W - pw), c = total(W - pw, b.y);
      return { w: W, h: Math.max(a.y, c.y) + 14, body: paper(t, 1, 10, pw - 1, a.y - 8) + paper(t, W - pw, 10, pw - 1, c.y - 8) + a.b + b.b + c.b };
    },
  },
};
