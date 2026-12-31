// 14. Keycaps: a mechanical keyboard. The name is typed on it and every tool is a key.
import { FACTS, HEADLINE, ROLE, STACK } from '../../build.mjs';
import { ABOUT, fit, flow, fmt, grid, icon, logo, mix, para, rect, text, tw } from '../lib.mjs';

const R = 'Outfit-Regular', B = 'Outfit-Bold';
// One keycap: skirt, then the dished top face.
const key = (x, y, w, h, c, r = 10) => { const e = Math.max(2, Math.min(w, h) * 0.075); return rect(x, y, w, h, mix(c, '#1b2740', 0.32), r) + rect(x + e, y + e * 0.5, w - 2 * e, h - e * 2.6, c, r * 0.8) + rect(x + e + r * 0.6, y + e * 0.5, w - 2 * e - r * 1.2, 1.5, mix(c, '#ffffff', 0.45), 1); };
const deck = (t, x, y, w, h) => rect(x + 0.5, y + 0.5, w - 1, h - 1, t.deck, 18, ` stroke="${t.edge}"`);
const HEX = ['#e8553d', '#f5b82e', '#2f9e73', '#3b6fe0'];

export default {
  name: 'Keycaps',
  light: { deck: '#dfe3ea', edge: '#c7cdd8', cap: '#ffffff', cap2: '#aab3c3', fg: '#20242d', mute: '#535c6d', heat: ['#cfd5df', '#f9d98d', '#f5b82e', '#ee8437', '#e8553d'] },
  dark: { deck: '#1c2029', edge: '#343b49', cap: '#434b5c', cap2: '#2d3441', fg: '#f3f5f9', mute: '#aeb7c8', heat: ['#2d3441', '#6b5320', '#c08c1c', '#e27a30', '#f2654d'] },
  button(t, l) {
    const w = tw(l.label, 17, B) + 46;
    return { w, h: 40, body: key(0, 0, w, 40, l.primary ? HEX[0] : t.cap, 8) + text(w / 2, 23.5, l.label, { f: B, s: 17, c: l.primary ? '#ffffff' : t.fg, a: 'middle' }) };
  },
  panels: {
    hero(t, phone) {
      const W = phone ? 440 : 880, m = phone ? 12 : 20, u = (W - 2 * m) / 6.5, g = phone ? 4 : 7, uh = phone ? u : 92; let body = '', y = m;
      const cap = (x, w, c, s, ink) => key(m + x * u + g / 2, y + g / 2, w * u - g, uh - g, c, phone ? 9 : 15) + (s ? text(m + (x + w / 2) * u, y + uh * (phone ? 0.61 : 0.64), s, { f: B, s: uh * (phone ? 0.52 : 0.62), c: ink, a: 'middle' }) : '');
      [...'Nazmul'].forEach((c, i) => { body += cap(i, 1, i ? t.cap : HEX[0], c, i ? t.fg : '#ffffff'); }); body += cap(6, 0.5, t.cap2); y += uh;
      body += cap(0, 0.5, t.cap2); [...'Nahid'].forEach((c, i) => { body += cap(i + 0.5, 1, i ? t.cap : HEX[3], c, i ? t.fg : '#ffffff'); }); body += cap(5.5, 1, HEX[1]) + icon('code', m + 6 * u - uh * 0.22, y + uh * 0.24, uh * 0.45, '#20242d', 2.4); y += uh;
      // Space bar carries the headline
      const line = HEADLINE.join(' '), bar = (h, w, c, x = 0) => key(m + x + g / 2, y + g / 2, w - g, h - g, c, phone ? 9 : 15), w = W - 2 * m;
      const bh = phone ? 100 : 84; body += bar(bh, w, t.cap);
      if (phone) body += para(m + 26, y + 40, line, w - 44, { f: B, s: 27, c: t.fg, ls: -0.02, lh: 1.15 }).body; else body += text(W / 2, y + 49, line, { f: B, s: Math.min(36, fit(line, w - 130, B, -0.015)), c: t.fg, a: 'middle', ls: -0.015 });
      y += bh;
      const facts = [[ROLE, 'at AppifyLab'], ['Working on', 'EzyCourse, EzyStudio, EzyCommunity'], ['Based in', FACTS[2][2]]], fh = phone ? 62 : 68, ws = phone ? [w, w, w] : [w * 0.27, w * 0.46, w * 0.27]; let x = 0;
      facts.forEach(([k, v], i) => { body += bar(fh, ws[i], t.cap2, x) + text(m + x + 26, y + 26, k, { f: R, s: 15, c: t.fg }) + text(m + x + 26, y + 46, v, { f: B, s: 16.5, c: t.fg }); if (phone) y += fh; else x += ws[i]; });
      if (!phone) y += fh;
      return { w: W, h: y + m, body: deck(t, 0, 0, W, y + m) + body };
    },
    stack(t, phone) {
      const W = phone ? 440 : 880; let y = 0, body = '';
      const g = grid(STACK, phone ? 1 : 2, W, 10, (k, x, w) => {
        const fl = flow(k.items, w - 36, (it) => tw(it[0], 15, B) + 50, 6, 44);
        return { h: fl.h + 50, paint: (yy, h) => deck(t, x, yy, w, h) + text(x + 22, yy + 31, k.title, { f: B, s: 20, c: t.fg, ls: -0.015 })
          + fl.at.map((c) => { const dk = parseInt(c.it[1].slice(0, 2), 16) + parseInt(c.it[1].slice(2, 4), 16) + parseInt(c.it[1].slice(4), 16) < 130, face = dk ? '#2b2f38' : `#${c.it[1]}`, ink = `#${c.it[3] ?? 'ffffff'}`; return key(x + 18 + c.x, yy + 43 + c.y, c.w, 40, face, 9) + logo(c.it, x + 30 + c.x, yy + 52 + c.y, 17, ink) + text(x + 54 + c.x, yy + 65.5 + c.y, c.it[0], { f: B, s: 15, c: c.it[3] === '000000' ? '#000000' : '#ffffff' }); }).join('') };
      });
      return { w: W, h: g.h, body: g.body };
    },
    about(t, phone) {
      const W = phone ? 440 : 880, g = grid(ABOUT, phone ? 1 : 2, W, 10, (a, x, w, i) => {
        const p = (y) => para(x + 78, y, a.text, w - 96, { f: R, s: phone ? 16.5 : 15.5, c: t.mute, lh: 1.36 }), c = HEX[(i + (i >> 1)) % 4];
        return { h: p(0).h + 52, paint: (y, h) => deck(t, x, y, w, h) + key(x + 18, y + 17, 46, 46, c, 10) + icon(a.icon, x + 31, y + 27, 20, c === HEX[1] ? '#20242d' : '#ffffff', 2.2) + text(x + 78, y + 32, a.head, { f: B, s: 19, c: t.fg, ls: -0.01 }) + p(y + 53).body };
      });
      return { w: W, h: g.h, body: g.body };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, m = 20, ws = phone ? d.lastYear.slice(-22) : d.lastYear, st = (W - 2 * m) / ws.length, H = 100 + st * 7 + m;
      let body = deck(t, 0, 0, W, H) + text(m, 54, fmt(d.total12), { f: B, s: 44, c: t.fg, ls: -0.035 }), nx = m + tw(fmt(d.total12), 44, B, -0.035) + 14;
      body += text(nx, 36, 'contributions in the last year', { f: B, s: 17, c: t.fg }) + text(nx, 57, `${d.longest.len}-day longest streak`, { f: R, s: 16.5, c: t.mute });
      if (!phone) body += text(W - m, 36, fmt(d.totalAll), { f: B, s: 20, c: t.fg, a: 'end' }) + text(W - m, 57, `since ${Math.min(...d.years)}`, { f: R, s: 16, c: t.mute, a: 'end' });
      ws.forEach((w, i) => w.forEach((x, j) => { body += key(m + i * st, 84 + (i || w.length === 7 ? j : j + 7 - w.length) * st, st - 2, st - 2, t.heat[x.level], 3); }));
      return { w: W, h: H, body };
    },
  },
};
