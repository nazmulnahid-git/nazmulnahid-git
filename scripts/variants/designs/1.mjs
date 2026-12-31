// 1. Index: one big name, then a plain two-column index. No boxes, one blue.
import { FACTS, HEADLINE, INTRO, NAME, STACK } from '../../build.mjs';
import { ABOUT, date, fit, fmt, line, para, rect, rich, text, tw, weeks } from '../lib.mjs';

const R = 'InstrumentSans-Regular', B = 'InstrumentSans-Bold';
const split = (phone) => (phone ? { W: 440, x: 0, w: 440 } : { W: 880, x: 240, w: 640 });

export default {
  name: 'Index',
  light: { fg: '#0c0d10', mute: '#5b616b', rule: '#0c0d10', soft: '#d5d9e0', hot: '#1f45ff', on: '#ffffff' },
  dark: { fg: '#f3f5f8', mute: '#9aa3b0', rule: '#f3f5f8', soft: '#303743', hot: '#7f9bff', on: '#0d1117' },
  button(t, l) {
    const w = tw(l.label, 16, B) + 28;
    return { w, h: 40, body: text(0, 25, l.label, { f: B, s: 16, c: l.primary ? t.hot : t.fg }) + rect(0, 32, w - 28, 2, l.primary ? t.hot : t.fg) };
  },
  panels: {
    hero(t, phone) {
      const { W, x, w } = split(phone), s = fit(NAME, W * 1.02, B, -0.05);
      let y = s * 0.78, body = text(-s * 0.06, y, NAME, { f: B, s, c: t.fg, ls: -0.05 });
      y += phone ? 50 : 52;
      const hs = phone ? 27 : 28.5;
      const h = para(x, y, HEADLINE.join(' '), w, { f: B, s: hs, c: t.hot, ls: -0.025, lh: 1.14 });
      body += h.body; y += h.h + (phone ? 4 : 2);
      const p = para(x, y, INTRO, w * 0.94, { f: R, s: phone ? 17 : 18, c: t.mute });
      body += p.body; y += p.h + 14;
      for (const [, k, v] of FACTS) {
        body += line(0, y, W, y, t.soft) + text(0, y + 23, k, { f: B, s: 16, c: t.fg });
        body += text(phone ? 110 : x, y + 23, v.replace(/ · /g, ', '), { f: R, s: 16, c: t.fg });
        y += 35;
      }
      return { W, w: W, h: y + 6, body };
    },
    about(t, phone) {
      const { W, x, w } = split(phone);
      let y = 0, body = '';
      ABOUT.forEach((a) => {
        body += rect(0, y, W, 1.5, t.rule) + text(0, y + 25, a.head, { f: B, s: 18, c: t.fg, ls: -0.01 });
        const p = rich(x, phone ? y + 49 : y + 25, a.rich, w, { f: R, fb: B, s: phone ? 16 : 15.5, c: t.mute, cb: t.fg, lh: 1.4 });
        body += p.body; y += p.h + (phone ? 42 : 18);
      });
      return { w: W, h: y, body };
    },
    stack(t, phone) {
      const { W, x, w } = split(phone);
      let y = 0, body = '';
      STACK.forEach((g) => {
        body += rect(0, y, W, 1.5, t.rule) + text(0, y + 26, g.title, { f: B, s: 18, c: t.fg, ls: -0.01 });
        const p = para(x, phone ? y + 52 : y + 26, g.items.map((i) => i[0]).join(', '), w, { f: R, s: phone ? 18 : 18.5, c: t.fg, ls: -0.01, lh: 1.34 });
        body += p.body; y += p.h + (phone ? 42 : 19);
      });
      return { w: W, h: y, body };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, all = weeks(d), ws = phone ? all.slice(-27) : all, max = Math.max(...ws.map((w) => w.total));
      const H = phone ? 120 : 118, step = W / ws.length;
      let body = text(0, 40, fmt(d.total12), { f: B, s: 54, c: t.hot, ls: -0.045 });
      const nx = tw(fmt(d.total12), 54, B, -0.045) + 16;
      body += text(nx, 20, 'contributions in the last year.', { f: B, s: 16, c: t.fg }) + text(nx, 41, `${fmt(d.totalAll)} since ${Math.min(...d.years)}.`, { f: R, s: 16, c: t.mute });
      const top = 66, base = top + H;
      ws.forEach((w, i) => { const h = Math.max(2, (w.total / max) * H); body += rect(i * step, base - h, step - (phone ? 4 : 5), h, i === ws.length - 1 ? t.hot : t.fg); });
      body += text(0, base + 25, date(ws[0].from), { f: R, s: 14, c: t.mute }) + text(W, base + 25, 'This week', { f: B, s: 14, c: t.hot, a: 'end' });
      let y = base + 46;
      for (const [k, v] of [['Current streak', `${d.current.len} days, since ${date(d.current.from)}`], ['Longest streak', `${d.longest.len} days, from ${date(d.longest.from)}`], ...d.years.map((yr) => [String(yr), `${fmt(d.yearTotals[yr])} contributions`])]) {
        body += line(0, y, W, y, t.soft) + text(0, y + 22, k, { f: B, s: 16, c: t.fg }) + text(phone ? 140 : 240, y + 22, v, { f: R, s: 16, c: t.fg });
        y += 33;
      }
      return { w: W, h: y, body };
    },
  },
};
