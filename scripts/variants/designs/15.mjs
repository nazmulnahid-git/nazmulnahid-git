// 15. Branches: the profile as a git graph. Skills are branches merged into main.
import { FACTS, HEADLINE, INTRO, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, circle, flow, fmt, icon, logo, months, para, path, rect, text, tw } from '../lib.mjs';

const R = 'WorkSans-Regular', B = 'WorkSans-Bold', M = 'RedHatMono-Bold';
const BR = ['feat/multi-tenant', 'feat/full-stack', 'feat/payments', 'feat/email-marketing', 'feat/custom-domains', 'fix/security', 'test/end-to-end', 'refactor/architecture'];
const X = 14, card = (t, x, y, w, h) => rect(x + 0.75, y + 0.75, w - 1.5, h - 1.5, t.card, 12, ` stroke="${t.edge}" stroke-width="1.5"`);
const dot = (t, x, y, c, r = 7) => circle(x, y, r, t.card, ` stroke="${c}" stroke-width="4"`);
const pill = (t, x, y, s, c) => rect(x, y, tw(s, 14, M) + 20, 27, c, 13.5) + text(x + 10, y + 18.5, s, { f: M, s: 14, c: t.on });
// Rows of cards; each hangs off main on its own branch and merges back below.
function branches(t, W, rows, draw) {
  const bx = 42, cx = 70; let y = 0, graph = '', cards = '';
  rows.forEach((r, i) => { const c = t.hues[i % 5], o = draw(r, cx, y, W - cx, c, i), mid = y + 30, end = y + o.h - 4;
    graph += path(`M${X} ${y - 4}C${X} ${y + 14} ${bx} ${y + 6} ${bx} ${mid}V${end - 26}C${bx} ${end - 4} ${X} ${end - 14} ${X} ${end + 8}`, c, 3.5) ; cards += path(`M${bx} ${mid}H${cx}`, c, 3.5) + dot(t, bx, mid, c) + card(t, cx, y, W - cx, o.h) + o.body; y += o.h + 16; });
  return { h: y, body: path(`M${X} 0V${y}`, t.main, 4) + graph + rows.map(() => '').join('') + cards };
}

export default {
  name: 'Branches',
  light: { card: '#ffffff', edge: '#d8dbe6', well: '#f3f4f9', fg: '#1c1e2e', mute: '#5b6078', main: '#1c1e2e', on: '#ffffff', hues: ['#c4366f', '#2f66d6', '#0b8064', '#a85b00', '#7846cf'] },
  dark: { card: '#141622', edge: '#30344a', well: '#1f2233', fg: '#f0f1f8', mute: '#a3a8c0', main: '#f0f1f8', on: '#10121c', hues: ['#ff8ab4', '#86b0ff', '#5fd8b2', '#ffb960', '#bd9dff'] },
  button(t, l) {
    const w = tw(l.label, 13.5, M) + 44, c = l.primary ? t.hues[0] : t.card;
    return { w, h: 40, body: rect(0.75, 0.75, w - 1.5, 38.5, c, 20, ` stroke="${l.primary ? c : t.edge}" stroke-width="1.5"`) + icon(l.icon, 11, 11, 18, l.primary ? t.on : t.fg) + text(33, 25, l.label, { f: M, s: 13.5, c: l.primary ? t.on : t.fg }) };
  },
  panels: {
    hero(t, phone) {
      const W = phone ? 440 : 880, x = 70, w = W - x, s = phone ? 47 : 84; let y = s * 0.78 + 8;
      let body = text(x - 3, y, NAME, { f: B, s, c: t.fg, ls: -0.045 }); const y1 = y - s * 0.34; y += phone ? 32 : 38;
      body += text(x, y, `${ROLE} at AppifyLab`, { f: R, s: phone ? 19 : 22, c: t.mute }); y += 30;
      const top = y, h = para(x + 26, y + (phone ? 46 : 54), HEADLINE.join(' '), w - 50, { f: B, s: phone ? 28 : 35, c: t.fg, ls: -0.03, lh: 1.12 }), p = para(x + 26, y + (phone ? 46 : 52) + h.h, INTRO, w - 52, { f: R, s: 17, c: t.mute, lh: 1.45 }), ch = h.h + p.h + (phone ? 48 : 48);
      body += card(t, x, top, w, ch) + h.body + p.body; y = top + ch + 16;
      const tags = [...FACTS[1][2].split(' · ').map((v, i) => [v, t.hues[i]]), [FACTS[2][2], t.main]]; const fl = flow(tags, w, (g) => tw(g[0], 14, M) + 20, 8, 36);
      body += fl.at.map((g) => pill(t, x + g.x, y + g.y, g.it[0], g.it[1])).join('');
      const H = y + fl.h; const ty = y + 13;
      return { w: W, h: H, body: path(`M${X} ${y1}V${H}`, t.main, 4) + path(`M${X} ${top + 40}H${x}M${X} ${ty}H${x}`, t.main, 4) + dot(t, X, y1, t.main, 11) + dot(t, X, top + 40, t.main) + dot(t, X, ty, t.main) + body };
    },
    about(t, phone) {
      const W = phone ? 440 : 880, b = branches(t, W, ABOUT, (a, x, y, w, c, i) => {
        const p = para(x + 22, y + (phone ? 82 : 78), a.text, w - 44, { f: R, s: 16, c: t.mute, lh: 1.45 }), pw = tw(BR[i], 14, M) + 20;
        return { h: p.h + (phone ? 78 : 72), body: icon(a.icon, x + 22, y + (phone ? 21 : 20), 22, c, 2.2) + text(x + 55, y + 37.5, a.head, { f: B, s: 19.5, c: t.fg, ls: -0.015 }) + (phone ? '' : pill(t, x + w - pw - 18, y + 18, BR[i], c)) + p.body };
      });
      return { w: W, h: b.h, body: b.body };
    },
    stack(t, phone) {
      const W = phone ? 440 : 880, b = branches(t, W, STACK, (k, x, y, w, c) => {
        const fl = flow(k.items, w - 40, (it) => tw(it[0], 16, R) + 48, 8, 42);
        return { h: fl.h + 68, body: text(x + 22, y + 38, k.title, { f: B, s: 19.5, c: t.fg, ls: -0.015 }) + text(x + w - 22, y + 37, `${k.items.length} commits`.replace('commits', 'tools'), { f: M, s: 14, c, a: 'end' }) + fl.at.map((g) => rect(x + 20 + g.x, y + 58 + g.y, g.w, 34, t.well, 8) + logo(g.it, x + 32 + g.x, y + 66.5 + g.y, 17, c) + text(x + 56 + g.x, y + 80.5 + g.y, g.it[0], { f: R, s: 16, c: t.fg })).join('') };
      });
      return { w: W, h: b.h, body: b.body };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, x = 70, w = W - x, ms = months(d), max = Math.max(...ms.map((m) => m.total)); let body = '', graph = '';
      const H1 = 250, st = (w - 44) / 12; body += card(t, x, 0, w, H1) + text(x + 22, 52, fmt(d.total12), { f: B, s: 40, c: t.fg, ls: -0.04 }); const nx = x + 34 + tw(fmt(d.total12), 40, B, -0.04);
      body += text(nx, 36, phone ? 'in the last year' : 'contributions in the last year', { f: B, s: 16, c: t.fg }) + text(nx, 56, `Longest streak ${d.longest.len} days`, { f: R, s: 15.5, c: t.mute });
      ms.forEach((m, i) => { const h = Math.max(3, (m.total / max) * 118), xx = x + 22 + i * st; body += rect(xx, 208 - h, st - 7, h, t.hues[m.total === max ? 0 : 1], 3) + text(xx + (st - 7) / 2, 230, m.name.slice(0, phone ? 1 : 3), { f: R, s: 14, c: t.mute, a: 'middle' }); });
      let y = H1 + 16; graph += dot(t, X, 40, t.main) + path(`M${X + 9} 40H${x}`, t.main, 4);
      const ym = Math.max(...d.years.map((k) => d.yearTotals[k]));
      d.years.forEach((k, i) => { const c = t.hues[i + 2]; body += card(t, x, y, w, 58) + pill(t, x + 18, y + 16, `v${k}`, c) + text(x + w - 20, y + 36, fmt(d.yearTotals[k]), { f: B, s: 18, c: t.fg, a: 'end' }); const bx = x + 96, bw = w - 180; body += rect(bx, y + 24, bw, 10, t.well, 5) + rect(bx, y + 24, Math.max(10, (d.yearTotals[k] / ym) * bw), 10, c, 5); graph += dot(t, X, y + 29, c) + path(`M${X + 9} ${y + 29}H${x}`, c, 4); y += 70; });
      return { w: W, h: y - 12, body: path(`M${X} 0V${y - 41}`, t.main, 4) + graph + body };
    },
  },
};
