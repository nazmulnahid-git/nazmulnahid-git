// 8. Mosaic: colour-blocked tiles that change size with what they have to say.
import { HEADLINE, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, fmt, icon, logo, months, para, rect, text, tw } from '../lib.mjs';

const R = 'Outfit-Regular', B = 'Outfit-Bold', G = 12;
const tile = (x, y, w, h, c) => rect(x, y, w, h, c, 22);

export default {
  name: 'Mosaic',
  light: { ink: '#2a1038', plum: '#3a1650', onPlum: '#ffeef6', peach: '#ffb8a0', sky: '#bfe0ff', butter: '#ffe184', leaf: '#1d7a5f', onLeaf: '#e9fff6', lilac: '#e5d6ff', on: '#2a1038' },
  dark: { ink: '#f8efff', plum: '#4a1f66', onPlum: '#ffeef6', peach: '#f2a58c', sky: '#a4cdf2', butter: '#f3d16b', leaf: '#1d7a5f', onLeaf: '#e9fff6', lilac: '#cdb8f0', on: '#2a1038' },
  button(t, l) {
    const w = tw(l.label, 17, B) + 44;
    return { w, h: 40, body: rect(0, 0, w, 40, l.primary ? t.plum : t.lilac, 20) + text(w / 2, 26, l.label, { f: B, s: 17, c: l.primary ? t.onPlum : t.on, a: 'middle' }) };
  },
  panels: {
    hero(t, phone, d) {
      const W = phone ? 440 : 880; let body = '';
      const [a, b] = NAME.split(' ');
      const nameTile = (x, y, w, h, s) => tile(x, y, w, h, t.plum) + text(x + 26, y + s * 0.95 + 12, a, { f: B, s, c: t.onPlum, ls: -0.045 }) + text(x + 26, y + s * 1.85 + 12, b, { f: B, s, c: t.onPlum, ls: -0.045 }) + text(x + 30, y + h - 28, ROLE, { f: R, s: phone ? 20 : 23, c: t.peach });
      const saying = (x, y, w, h, s) => tile(x, y, w, h, t.peach) + para(x + 26, y + s + (phone ? 20 : 13), HEADLINE.join(' '), w - 48, { f: B, s, c: t.on, ls: -0.025, lh: 1.1 }).body;
      const place = (x, y, w, h) => tile(x, y, w, h, t.sky) + icon('pin', x + 22, y + 22, 30, t.on, 2) + text(x + 24, y + h - 46, 'Sylhet,', { f: B, s: 23, c: t.on, ls: -0.01 }) + text(x + 24, y + h - 21, 'Bangladesh', { f: R, s: 20, c: t.on });
      const work = (x, y, w, h) => tile(x, y, w, h, t.butter) + text(x + 24, y + 38, 'Software Engineer at', { f: R, s: 18, c: t.on }) + text(x + 24, y + 68, 'AppifyLab', { f: B, s: 29, c: t.on, ls: -0.02 });
      const prods = (x, y, w, h) => tile(x, y, w, h, t.leaf) + text(x + 24, y + 38, 'Working on', { f: R, s: 18, c: t.onLeaf }) + ['EzyCourse', 'EzyStudio', 'EzyCommunity'].map((p, i) => text(x + (phone ? 24 : 136), phone ? y + h - 78 + i * 28 : y + 38 + i * 28, p, { f: B, s: 23, c: t.onLeaf, ls: -0.02 })).join('');
      if (phone) {
        body = nameTile(0, 0, 440, 268, 90) + saying(0, 280, 440, 156, 34) + place(0, 448, 190, 164) + prods(202, 448, 238, 164) + work(0, 624, 440, 96);
        return { w: W, h: 720, body };
      }
      body = nameTile(0, 0, 548, 252, 92) + place(560, 0, 154, 124) + tile(726, 0, 154, 124, t.lilac) + text(750, 62, String(d.longest.len), { f: B, s: 50, c: t.on, ls: -0.04 }) + text(752, 87, 'days, longest', { f: R, s: 16, c: t.on }) + text(752, 106, 'streak', { f: R, s: 16, c: t.on });
      body += prods(560, 136, 320, 116) + saying(0, 264, 548, 104, 33) + work(560, 264, 320, 104);
      return { w: W, h: 368, body };
    },
    about(t, phone) {
      const W = phone ? 440 : 880; let body = '', y = 0;
      const skin = [['plum', 'onPlum'], ['sky', 'on'], ['butter', 'on'], ['leaf', 'onLeaf'], ['peach', 'on'], ['lilac', 'on'], ['leaf', 'onLeaf'], ['sky', 'on']];
      const rows = phone ? ABOUT.map((_, i) => [[i, 440]]) : [[[0, 548], [1, 320]], [[2, 380], [3, 488]], [[4, 284], [5, 284], [6, 288]], [[7, 880]]];
      rows.forEach((row) => {
        const drawn = row.map(([i, w]) => [i, w, para(0, 0, ABOUT[i].text, w - 44, { f: R, s: phone ? 17 : 15.5, c: '', lh: 1.34 }).h]);
        const wide = !phone && row.length === 1, h = wide ? 56 : Math.max(...drawn.map((k) => k[2])) + 66; let x = 0;
        drawn.forEach(([i, w]) => {
          const [bg, on] = skin[i], a = ABOUT[i];
          body += tile(x, y, w, h, t[bg]) + icon(a.icon, x + 22, y + 17, 23, t[on]) + text(x + 55, y + 35, a.head, { f: B, s: 20, c: t[on], ls: -0.015 });
          body += wide ? text(x + 190, y + 34.5, a.text, { f: R, s: 16, c: t[on] }) : para(x + 22, y + 62, a.text, w - 44, { f: R, s: phone ? 17 : 15.5, c: t[on], lh: 1.34 }).body;
          x += w + G;
        });
        y += h + G;
      });
      return { w: W, h: y - G, body };
    },
    stack(t, phone) {
      const W = phone ? 440 : 880, skin = [['butter', 'on'], ['plum', 'onPlum'], ['sky', 'on'], ['leaf', 'onLeaf'], ['peach', 'on'], ['lilac', 'on']]; let y = 0, body = '';
      const rows = phone ? STACK.map((_, i) => [[i, 440, 2]]) : [[[0, 284, 1], [1, 584, 3]], [[2, 434, 3], [3, 434, 3]], [[4, 584, 3], [5, 284, 2]]];
      rows.forEach((row) => {
        const h = 54 + Math.max(...row.map(([i, , c]) => Math.ceil(STACK[i].items.length / c))) * 31 + 10; let x = 0;
        row.forEach(([i, w, c]) => {
          const g = STACK[i], [bg, on] = skin[i], cw = (w - 30) / c; body += tile(x, y, w, h, t[bg]) + text(x + 22, y + 36, g.title, { f: B, s: 21, c: t[on], ls: -0.02 });
          g.items.forEach((it, k) => { const xx = x + 22 + (k % c) * cw, yy = y + 53 + Math.floor(k / c) * 31; body += logo(it, xx, yy, 19, t[on]) + text(xx + 27, yy + 15, it[0], { f: R, s: phone ? 17 : 16, c: t[on] }); });
          x += w + G;
        });
        y += h + G;
      });
      return { w: W, h: y - G, body };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, ms = months(d), max = Math.max(...ms.map((m) => m.total)), hot = ms.findIndex((m) => m.total === max);
      const chart = (x, y, w, h) => {
        let o = tile(x, y, w, h, t.plum) + text(x + 24, y + 38, 'Contributions by month', { f: B, s: 21, c: t.onPlum, ls: -0.01 }); const st = (w - 48) / 12, base = y + h - 38, tall = h - 122;
        ms.forEach((m, i) => { const hh = Math.max(3, (m.total / max) * tall), xx = x + 24 + i * st; o += rect(xx, base - hh, st - 8, hh, i === hot ? t.butter : '#9d6cc0', Math.min(6, hh / 2)) + text(xx + (st - 8) / 2, base + 23, m.name[0], { f: R, s: 15, c: t.onPlum, a: 'middle' }); if (i === hot) o += text(xx + (st - 8) / 2, base - hh - 9, fmt(m.total), { f: B, s: 17, c: t.butter, a: 'middle' }); });
        return o;
      };
      const num = (x, y, w, h, bg, on, v, k, s) => tile(x, y, w, h, t[bg]) + text(x + 22, y + h - (s > 60 ? 52 : 48), v, { f: B, s, c: t[on], ls: -0.045 }) + text(x + 24, y + h - 22, k, { f: R, s: 17, c: t[on] });
      const y1 = `since ${Math.min(...d.years)}`;
      if (phone) return { w: W, h: 584, body: num(0, 0, 440, 142, 'peach', 'on', fmt(d.total12), 'contributions in the last year', 76) + chart(0, 154, 440, 280) + num(0, 446, 214, 138, 'sky', 'on', fmt(d.totalAll), y1, 46) + num(226, 446, 214, 138, 'butter', 'on', String(d.current.len), 'day streak right now', 46) };
      return { w: W, h: 252, body: chart(0, 0, 548, 252) + num(560, 0, 320, 136, 'peach', 'on', fmt(d.total12), 'contributions in the last year', 66) + num(560, 148, 154, 104, 'sky', 'on', fmt(d.totalAll), y1, 38) + num(726, 148, 154, 104, 'butter', 'on', String(d.current.len), 'day streak', 46) };
    },
  },
};
