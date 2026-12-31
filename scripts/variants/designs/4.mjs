// 4. Letterpress: a centred page in one old-style serif. The year is a field of dots, one per day.
import { FACTS, HEADLINE, INTRO, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, circle, date, fmt, months, rect, rich, text, tw, wrap } from '../lib.mjs';

const R = 'CrimsonPro-Regular', B = 'CrimsonPro-Bold', I = 'CrimsonPro-Italic';
const mid = (x, y, s, w, o) => { const p = wrap(s, w, o.s, o.f, o.ls); return { body: p.map((l, i) => text(x, y + i * o.s * o.lh, l, { ...o, a: 'middle' })).join(''), h: p.length * o.s * o.lh }; };
const orn = (x, y, c) => [-14, 0, 14].map((k) => circle(x + k, y, k ? 2 : 3.2, c)).join('');

export default {
  name: 'Letterpress',
  center: true,
  light: { fg: '#16302b', mute: '#50645f', ink: '#0f6b57', none: '#d3dedb', red: '#a8324a' },
  dark: { fg: '#e9f2ee', mute: '#9db3ac', ink: '#6fd0b5', none: '#2a3a37', red: '#f08a9d' },
  button(t, l) {
    const w = tw(l.label, 20, I) + 36;
    return { w, h: 40, body: text(w / 2, 26, l.label, { f: I, s: 20, c: l.primary ? t.red : t.fg, a: 'middle' }) + rect(18, 32, w - 36, 1, l.primary ? t.red : t.mute) };
  },
  panels: {
    hero(t, phone) {
      const W = phone ? 440 : 880, x = W / 2, s = phone ? 45 : 66;
      let y = 40, body = text(x, y, NAME, { f: B, s: phone ? 24 : 26, c: t.fg, a: 'middle' }) + text(x, y + 28, ROLE, { f: I, s: phone ? 20 : 21, c: t.mute, a: 'middle' });
      y += phone ? 90 : 104;
      const h = mid(x, y, HEADLINE.join(' '), phone ? 420 : 800, { f: R, s, c: t.fg, ls: -0.03, lh: 0.98 }); body += h.body; y += h.h - s * 0.42;
      body += orn(x, y, t.red); y += 40;
      const p = mid(x, y, INTRO, phone ? 400 : 480, { f: R, s: phone ? 21 : 21, c: t.fg, lh: 1.28 }); body += p.body; y += p.h + 10;
      const f = FACTS.map(([, k, v]) => [k, v.replace(/ · /g, ', ')]);
      if (phone) f.forEach(([k, v]) => { body += text(x, y, k, { f: I, s: 18, c: t.mute, a: 'middle' }) + text(x, y + 23, v, { f: B, s: 19, c: t.fg, a: 'middle' }); y += 56; });
      else { f.forEach(([k, v], i) => { const cx = [146, 440, 734][i]; body += text(cx, y + 8, k, { f: I, s: 18, c: t.mute, a: 'middle' }) + text(cx, y + 32, v, { f: B, s: 18.5, c: t.fg, a: 'middle' }); }); y += 54; }
      return { w: W, h: y, body };
    },
    about(t, phone) {
      const W = phone ? 440 : 880, cw = phone ? 420 : 404, gap = phone ? 10 : 24;
      const col = [28, 28]; let body = '';
      ABOUT.forEach((a, i) => {
        const c = phone ? 0 : +(i > 3), x = phone ? gap : gap + c * 428;
        const p = rich(x, col[c], a.rich, cw, { f: R, fb: B, s: phone ? 19 : 18.5, c: t.mute, cb: t.fg, lh: 1.26 });
        body += p.body; col[c] += p.h + 13;
      });
      return { w: W, h: Math.max(...col), body };
    },
    stack(t, phone) {
      const W = phone ? 440 : 880, x = W / 2;
      let y = 30, body = '';
      STACK.forEach((g, i) => {
        body += text(x, y, g.title, { f: I, s: 21, c: t.red, a: 'middle' });
        const p = mid(x, y + (phone ? 27 : 28), g.items.map((k) => k[0]).join(', '), phone ? 420 : 690, { f: R, s: phone ? 21 : 22.5, c: t.fg, lh: 1.18, ls: -0.01 });
        body += p.body; y += p.h + (phone ? 42 : 42);
      });
      return { w: W, h: y - 24, body };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, ms = months(d), max = Math.max(...ms.flatMap((m) => m.days.map((x) => x.count)));
      const lab = phone ? 52 : 106, end = phone ? 50 : 76, step = (W - lab - end) / 31, rowH = phone ? 23 : 22.5, big = Math.min(step * 0.62, rowH / 2 - 1);
      let y = 34, body = text(W / 2, y, `${fmt(d.total12)} contributions in a year, a dot for each day`, { f: I, s: phone ? 20 : 25, c: t.fg, a: 'middle' });
      y += phone ? 36 : 40;
      ms.forEach((m) => {
        body += text(lab - 18, y + 6, phone ? m.name.slice(0, 3) : m.name, { f: R, s: phone ? 17 : 19, c: t.mute, a: 'end' });
        m.days.forEach((x) => { const i = +x.date.slice(8) - 1; body += x.count ? circle(lab + (i + 0.5) * step, y, 1.7 + Math.sqrt(x.count / max) * (big - 1.7), t.ink) : circle(lab + (i + 0.5) * step, y, 1.3, t.none); });
        body += text(W, y + 6, fmt(m.total), { f: B, s: phone ? 17 : 19, c: t.fg, a: 'end' });
        y += rowH;
      });
      y += 12;
      const lines = [`Longest streak ${d.longest.len} days, ending ${date(d.longest.to)}.`, `${fmt(d.totalAll)} contributions since ${Math.min(...d.years)}.`];
      if (phone) lines.forEach((l) => { body += text(W / 2, y, l, { f: R, s: 18, c: t.mute, a: 'middle' }); y += 24; });
      else { body += text(W / 2, y, lines.join(' '), { f: R, s: 19, c: t.mute, a: 'middle' }); y += 16; }
      return { w: W, h: y, body };
    },
  },
};
