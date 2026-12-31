// 11. Editor: the profile open in a code editor, every section a file.
import { FACTS, HEADLINE, INTRO, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, circle, code, flow, fmt, grid, icon, logo, para, rect, rich, text, tw } from '../lib.mjs';

const R = 'JetBrainsMono-Regular', B = 'JetBrainsMono-Bold', S = 'InstrumentSans-Regular', SB = 'InstrumentSans-Bold';
const FILES = ['tenants.ts', 'fullstack.ts', 'payments.ts', 'campaigns.ts', 'domains.ts', 'security.ts', 'users.test.ts', 'architecture.md'];
const pane = (t, x, y, w, h) => rect(x + 0.5, y + 0.5, w - 1, h - 1, t.card, 10, ` stroke="${t.edge}"`);
// A card with a file tab on top
function filePane(t, x, y, w, h, name, ic, c) {
  const tab = tw(name, 14, R) + 62;
  return pane(t, x, y, w, h) + `<path d="M${x + 1} ${y + 32}V${y + 11}a10 10 0 0 1 10 -10H${x + w - 11}a10 10 0 0 1 10 10V${y + 32}Z" fill="${t.bar}"/><path d="M${x + 1} ${y + 32}V${y + 11}a10 10 0 0 1 10 -10H${x + tab}V${y + 32}Z" fill="${t.card}"/>` + rect(x + 10, y, tab - 10, 2, c) + icon(ic, x + 15, y + 8, 16, c) + text(x + 40, y + 21.5, name, { f: R, s: 14, c: t.fg });
}

export default {
  name: 'Editor',
  light: { card: '#ffffff', bar: '#eef1f6', edge: '#d5dbe5', fg: '#1d2433', mute: '#5f6b80', str: '#0a7a53', kw: '#b3277f', num: '#a85a00', key: '#1b5fc4', chip: '#f3f5f9', hues: ['#1b5fc4', '#b3277f', '#0a7a53', '#a85a00', '#6a45c9', '#c23a3a'], heat: ['#e8ecf2', '#b9d2f5', '#7dabec', '#3f7fd9', '#1b4f9f'] },
  dark: { card: '#141a26', bar: '#1c2433', edge: '#2d3850', fg: '#e8edf7', mute: '#93a0b8', str: '#79d9a8', kw: '#ff8fce', num: '#ffbe6b', key: '#7fb4ff', chip: '#1f283a', hues: ['#7fb4ff', '#ff8fce', '#79d9a8', '#ffbe6b', '#b9a0ff', '#ff8f8f'], heat: ['#1f283a', '#1f3f70', '#2c62ad', '#4c8fe6', '#a3ccff'] },
  button(t, l) {
    const w = tw(l.label, 14, B) + 50;
    return { w, h: 40, body: rect(0.75, 0.75, w - 1.5, 38.5, l.primary ? t.key : t.card, 8, ` stroke="${l.primary ? t.key : t.edge}" stroke-width="1.5"`) + icon(l.icon, 12, 11, 18, l.primary ? t.card : t.fg) + text(37, 25, l.label, { f: B, s: 14, c: l.primary ? t.card : t.fg }) };
  },
  panels: {
    hero(t, phone) {
      const W = phone ? 440 : 880, src = ['// Hello, I am', 'const engineer = {', `  name: '${NAME}',`, `  role: '${ROLE}',`, "  experience: '2.5+ yrs',", "  company: 'AppifyLab',", '  building: [', "    'EzyCourse',", "    'EzyStudio',", "    'EzyCommunity',", '  ],', `  basedIn: '${FACTS[2][2]}',`, '};', '', 'export default engineer;'];
      const H = phone ? 700 : 392, cx = phone ? 0 : 172, bar = 42;
      let body = pane(t, 0, 0, W, H) + `<path d="M1 ${bar}V11a10 10 0 0 1 10 -10H${W - 11}a10 10 0 0 1 10 10V${bar}Z" fill="${t.bar}"/>`;
      ['#f0655a', '#f2b93b', '#4fc06a'].forEach((c, i) => { body += circle(20 + i * 19, 21, 5.5, c); });
      const tx = phone ? 84 : cx; body += rect(tx, 1, 142, bar - 1, t.card) + rect(tx, 0, 142, 2.5, t.key) + text(tx + 18, 27, 'engineer.ts', { f: R, s: 14, c: t.fg });
      if (!phone) {
        body += rect(1, bar, cx - 1, H - bar - 30, t.bar) + rect(cx, bar, 1, H - bar - 30, t.edge) + text(18, 72, 'nazmul-nahid', { f: B, s: 13.5, c: t.fg });
        ['engineer.ts', ...FILES].forEach((f, i) => { const y = 98 + i * 26; if (!i) body += rect(8, y - 18, cx - 16, 26, t.card, 5); body += rect(24, y - 9, 9, 9, t.hues[i % 6], 2) + text(42, y, f, { f: R, s: 13, c: i ? t.mute : t.fg }); });
      }
      const cs = phone ? 14.5 : 14.5, lh = phone ? 21 : 20, y0 = bar + 28, nx = cx + 38;
      src.forEach((_, i) => { body += text(nx, y0 + i * lh, String(i + 1), { f: R, s: 13, c: t.mute, a: 'end' }); });
      body += code(nx + 18, y0, src, { f: R, s: cs, lh, t });
      // Preview pane
      const px = phone ? 16 : 574, py = phone ? 378 : bar + 14, pw = phone ? 408 : 288, ph = phone ? 286 : H - bar - 58;
      body += rect(px, py, pw, ph, t.key, 10) + text(px + 24, py + 32, 'Preview', { f: S, s: 15, c: t.card });
      const h = para(px + 24, py + (phone ? 84 : 72), HEADLINE.join(' '), pw - 44, { f: SB, s: phone ? 38 : 29, c: t.card, ls: -0.035, lh: 1.08 });
      body += h.body + para(px + 24, py + ph - (phone ? 60 : 78), INTRO, pw - 44, { f: S, s: 15.5, c: t.card, lh: 1.38 }).body;
      // Status bar
      body += `<path d="M1 ${H - 30}H${W - 1}V${H - 11}a10 10 0 0 1 -10 10H11a10 10 0 0 1 -10 -10Z" fill="${t.bar}"/>` + rect(1, H - 30.5, W - 2, 1, t.edge) + text(18, H - 10, 'main', { f: B, s: 13, c: t.key }) + text(70, H - 10, 'No problems', { f: R, s: 13, c: t.mute }) + text(W - 18, H - 10, 'TypeScript', { f: R, s: 13, c: t.mute, a: 'end' });
      return { w: W, h: H, body };
    },
    about(t, phone) {
      const W = phone ? 440 : 880, g = grid(ABOUT, phone ? 1 : 2, W, 10, (a, x, w, i) => {
        const p = (y) => rich(x + 20, y, a.rich, w - 40, { f: S, fb: SB, s: phone ? 16 : 15, c: t.mute, cb: t.fg, lh: 1.4 });
        return { h: p(0).h + 52, paint: (y, h) => filePane(t, x, y, w, h, FILES[i], a.icon, t.hues[i % 6]) + p(y + 55).body };
      });
      return { w: W, h: g.h, body: g.body };
    },
    stack(t, phone) {
      const W = phone ? 440 : 880, g = grid(STACK, phone ? 1 : 2, W, 10, (k, x, w, i) => {
        const fl = flow(k.items, w - 36, (it) => tw(it[0], 14, R) + 42, 7, 36);
        return { h: fl.h + 46, paint: (y, h) => filePane(t, x, y, w, h, `${k.title.toLowerCase().replace(/ & | /g, '-')}.json`, ['code', 'layers', 'blocks', 'database', 'cloud', 'flask'][i], t.hues[i]) + text(x + w - 18, y + 21.5, `${k.items.length} items`, { f: R, s: 13, c: t.mute, a: 'end' })
          + fl.at.map((c) => rect(x + 18 + c.x, y + 42 + c.y, c.w, 30, t.chip, 7, ` stroke="${t.edge}"`) + logo(c.it, x + 28 + c.x, y + 49.5 + c.y, 15, t.hues[i]) + text(x + 50 + c.x, y + 62 + c.y, c.it[0], { f: R, s: 14, c: t.fg })).join('') };
      });
      return { w: W, h: g.h, body: g.body };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, ws = phone ? d.lastYear.slice(-27) : d.lastYear, st = (W - 40) / ws.length, H = 134 + st * 7;
      let body = filePane(t, 0, 0, W, H, 'activity.log', 'logs', t.hues[2]);
      const items = [[fmt(d.total12), 'in the last year'], [fmt(d.totalAll), `since ${Math.min(...d.years)}`], [`${d.longest.len} days`, 'longest streak'], [`${d.current.len} days`, 'current streak']];
      items.slice(0, phone ? 3 : 4).forEach(([v, k], i) => { const x = 20 + i * (phone ? 138 : 212); body += text(x, 68, v, { f: SB, s: phone ? 25 : 31, c: t.fg, ls: -0.03 }) + text(x, 89, k, { f: S, s: 15, c: t.mute }); });
      ws.forEach((w, i) => w.forEach((x, j) => { body += rect(20 + i * st, 108 + (i || w.length === 7 ? j : j + 7 - w.length) * st, st - 3, st - 3, t.heat[x.level], 3); }));
      return { w: W, h: H, body };
    },
  },
};
