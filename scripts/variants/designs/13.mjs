// 13. Reference: the profile as API docs, with the call on the left and the response on the right.
import { FACTS, HEADLINE, INTRO, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, code, flow, fmt, grid, logo, months, para, rect, text, tw } from '../lib.mjs';

const R = 'InstrumentSans-Regular', B = 'InstrumentSans-Bold', M = 'GeistMono-Regular', MB = 'GeistMono-Bold';
const card = (t, x, y, w, h) => rect(x + 0.5, y + 0.5, w - 1, h - 1, t.card, 12, ` stroke="${t.edge}"`);
const CALLS = [['GET', '/tenants'], ['GET', '/stack'], ['POST', '/payments'], ['POST', '/campaigns'], ['PUT', '/domains'], ['GET', '/permissions'], ['POST', '/tests'], ['GET', '/architecture']];
const verb = (t, x, y, m) => { const w = tw(m, 13.5, MB) + 18, c = t[m]; return { w, body: rect(x, y, w, 26, c, 6) + text(x + 9, y + 18, m, { f: MB, s: 13.5, c: t.on }) }; };
const J = { fg: '#d5dcf2', mute: '#8b96b8', str: '#8ee0b0', kw: '#f7a8d8', num: '#ffc98a', key: '#9fc0ff' };
const json = (x, y, w, h, title, lines, s, lh) => rect(x, y, w, h, '#171d33', 12) + rect(x + 0.5, y + 0.5, w - 1, h - 1, 'none', 12, ' stroke="#323c60"') + text(x + 20, y + 28, title, { f: M, s: 13.5, c: J.mute }) + text(x + w - 20, y + 28, '200 OK', { f: MB, s: 13.5, c: J.str, a: 'end' }) + rect(x + 1, y + 43, w - 2, 1, '#323c60') + code(x + 20, y + 70, lines, { f: M, s, lh, t: J });

export default {
  name: 'Reference',
  light: { card: '#ffffff', edge: '#d9ddea', well: '#f1f3fa', fg: '#161c31', mute: '#586180', on: '#ffffff', GET: '#2463d1', POST: '#087f5b', PUT: '#a34e00' },
  dark: { card: '#12172a', edge: '#2c3553', well: '#1c2440', fg: '#eef1fb', mute: '#a0aaca', on: '#0d1222', GET: '#8db7ff', POST: '#6fdcae', PUT: '#ffbb7c' },
  button(t, l) {
    const w = tw(l.label, 16, B) + 36;
    return { w, h: 40, body: rect(0.75, 0.75, w - 1.5, 38.5, l.primary ? t.GET : t.card, 8, ` stroke="${l.primary ? t.GET : t.edge}" stroke-width="1.5"`) + text(w / 2, 25.5, l.label, { f: B, s: 16, c: l.primary ? t.on : t.fg, a: 'middle' }) };
  },
  panels: {
    hero(t, phone) {
      const W = phone ? 440 : 880, lines = ['{', `  "name": "${NAME}",`, `  "role": "${ROLE}",`, '  "experience": "2.5+ yrs",', '  "company": "AppifyLab",', '  "working_on": [', '    "EzyCourse",', '    "EzyStudio",', '    "EzyCommunity"', '  ],', `  "based_in": "${FACTS[2][2]}"`, '}'];
      const v = verb(t, 0, 4, 'GET'); let y = 78, body = v.body + text(v.w + 12, 22.5, '/v1/engineers/nazmul', { f: M, s: 16, c: t.mute });
      const lw = phone ? 440 : 420; body += text(-2, y + 14, NAME, { f: B, s: phone ? 54 : 58, c: t.fg, ls: -0.045 }); y += 64;
      const h = para(0, y, HEADLINE.join(' '), lw, { f: B, s: 29, c: t.GET, ls: -0.025, lh: 1.16 }); body += h.body; y += h.h + 2;
      const p = para(0, y, INTRO, lw - 10, { f: R, s: 17.5, c: t.mute, lh: 1.48 }); body += p.body; y += p.h;
      const jx = phone ? 0 : 456, jy = phone ? y : 0, jh = 322; body += json(jx, jy, W - jx, jh, 'Response', lines, 14.5, 21.3);
      return { w: W, h: phone ? jy + jh : jh, body };
    },
    about(t, phone) {
      const W = phone ? 440 : 880, g = grid(ABOUT, phone ? 1 : 2, W, 10, (a, x, w, i) => {
        const [m, u] = CALLS[i], p = (y) => para(x + 22, y, a.text, w - 44, { f: R, s: phone ? 16 : 15, c: t.mute, lh: 1.42 });
        return { h: p(0).h + 64, paint: (y, h) => { const v = verb(t, x + 16, y + 10, m); return card(t, x, y, w, h) + v.body + text(x + 27 + v.w, y + 28, u, { f: M, s: 15.5, c: t.fg }) + rect(x + 1, y + 45, w - 2, 1, t.edge) + text(x + w - 20, y + 29, a.head, { f: B, s: 17.5, c: t.fg, ls: -0.015, a: 'end' }) + p(y + 69).body; } };
      });
      return { w: W, h: g.h, body: g.body };
    },
    stack(t, phone) {
      const W = phone ? 440 : 880; let y = 48, body = '';
      STACK.forEach((k, i) => {
        const x0 = phone ? 22 : 232, fl = flow(k.items, W - x0 - 20, (it) => tw(it[0], 15, R) + 44, 7, 36), top = phone ? 56 : 10, h = fl.h + top + 6;
        body += rect(1, y, W - 2, 1, t.edge) + text(22, y + 27, k.title, { f: MB, s: 15.5, c: t.fg });
        body += phone ? text(W - 22, y + 27, `array of ${k.items.length}`, { f: M, s: 14, c: t.mute, a: 'end' }) : text(22, y + 47, `array of ${k.items.length}`, { f: M, s: 14, c: t.mute });
        body += fl.at.map((c) => rect(x0 + c.x, y + top - (phone ? 10 : 0) + c.y, c.w, 30, t.well, 8) + logo(c.it, x0 + c.x + 12, y + top - (phone ? 10 : 0) + c.y + 7, 16, t.GET) + text(x0 + c.x + 35, y + top - (phone ? 10 : 0) + c.y + 20.5, c.it[0], { f: R, s: 15, c: t.fg })).join('');
        y += Math.max(h, phone ? 0 : 62);
      });
      return { w: W, h: y, body: card(t, 0, 0, W, y) + text(22, 32, 'Attributes', { f: B, s: 21, c: t.fg, ls: -0.015 }) + body };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, cw = phone ? 440 : 510, H = 256, ms = months(d), max = Math.max(...ms.map((m) => m.total)), st = (cw - 44) / 12;
      const v = verb(t, 16, 10, 'GET'); let body = card(t, 0, 0, cw, H) + v.body + text(27 + v.w, 28, '/contributions', { f: M, s: 15.5, c: t.fg }) + rect(1, 45, cw - 2, 1, t.edge);
      ms.forEach((m, i) => { const h = Math.max(3, (m.total / max) * 130), x = 22 + i * st; body += rect(x, 220 - h, st - 8, h, t.GET, 3) + text(x + (st - 8) / 2, 241, m.name.slice(0, phone ? 1 : 3), { f: R, s: 14, c: t.mute, a: 'middle' }) + (m.total === max ? text(x + (st - 8) / 2, 211 - h, fmt(m.total), { f: B, s: 15, c: t.fg, a: 'middle' }) : ''); });
      const lines = ['{', `  "last_year": ${d.total12},`, `  "all_time": ${d.totalAll},`, `  "since": ${Math.min(...d.years)},`, '  "streak": {', `    "current": ${d.current.len},`, `    "longest": ${d.longest.len}`, '  }', '}'];
      body += json(phone ? 0 : cw + 14, phone ? H + 14 : 0, phone ? 440 : W - cw - 14, H, 'Response', lines, 14.5, 21.3);
      return { w: W, h: phone ? H * 2 + 14 : H, body };
    },
  },
};
