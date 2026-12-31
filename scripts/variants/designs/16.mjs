// 16. Arcade: a 16-bit platformer. Title screen, item menu, stage select and high scores.
import { HEADLINE, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, fmt, grid, logo, mix, months, para, rect, sprite, text, tw } from '../lib.mjs';

const P = 'PixelifySans-Medium', K = 'Silkscreen-Regular';
const HERO = ['....KKKKKKK.....', '...KHHHHHHHK....', '..KHHHHHHHHHK...', '..KHHhHHHHHHK...', '.KRKHSSSSSSHK...', '.KRKSSKSSKSSK...', '.KRKSSKSSKSSK...', '..KKSSSSSSSSK...', '...KKSSSSSSK....', '...KBBKKKKBBK...', '..KBBBBWWBBBBK..', '.KBBKBBWWBBKBBK.', '.KBBKBBBBBBKBBK.', '.KSSKBBBBBBKSSK.', '..KKKDDDDDDKKK..', '...KDDDKKDDDK...', '...KDDK..KDDK...', '..KWWWK..KWWWK..', '..KKKKK..KKKKK..'];
const HP = { K: '#1a1033', H: '#4a2a1a', h: '#7a4a2c', R: '#ff4d6d', S: '#f0b98a', B: '#2f7dff', W: '#ffffff', D: '#28407f' };
const COIN = ['..KKKK..', '.KYYYYK.', 'KYYWYYOK', 'KYWYYOOK', 'KYWYYOOK', 'KYYYYOOK', '.KYYOOK.', '..KKKK..'], CP = { K: '#6b3a00', Y: '#ffd83d', W: '#fff7c2', O: '#f09a1a' };
const BUG = ['.K......K.', '..K.KK.K..', '...KGGK...', '.KKGGGGKK.', 'K.KWKKWK.K', '.KGGGGGGK.', 'K.KGggGK.K', '..KGGGGK..', '.K.KKKK.K.'], GP = { K: '#1a1033', G: '#58d858', g: '#2c9a3c', W: '#ffffff' };
const CLOUD = ['....WWWW......', '..WWWWWWWW.WW.', '.WWWWWWWWWWWWW', 'WWWWWWWWWWWWWW', '.LLLLLLLLLLLL.'];
// A pixel-cornered window, like a role-playing game's text box
function win(t, x, y, w, h) {
  const s = 4, r = (a, b, c, d, f) => rect(a, b, c, d, f);
  return `<g shape-rendering="crispEdges">${r(x + s, y, w - 2 * s, h, t.ink)}${r(x, y + s, w, h - 2 * s, t.ink)}${r(x + s, y + s, w - 2 * s, h - 2 * s, t.rim)}${r(x + 2 * s, y + 2 * s, w - 4 * s, h - 4 * s, t.box)}${r(x + 2 * s, y + 2 * s, w - 4 * s, 4, t.box2)}</g>`;
}
// Stepped lettering with a thick shadow
const title = (x, y, s, size, a = 'start') => { let o = ''; for (let i = 7; i > 0; i--) o += text(x + (a === 'start' ? i * 0.6 : 0), y + i * size * 0.016, s, { f: P, s: size, c: i > 4 ? '#1a1033' : '#8a1c5c', a }); return o + text(x, y, s, { f: P, s: size, c: 'url(#gold)', a, x: ` stroke="#1a1033" stroke-width="${size * 0.05}" paint-order="stroke"` }); };
const defs = '<linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset=".25" stop-color="#fff6b0"/><stop offset=".5" stop-color="#ffd83d"/><stop offset=".52" stop-color="#ff9a3d"/><stop offset=".9" stop-color="#ff4d6d"/></linearGradient>';
const bricks = (x, y, w, h, s, a, b, c) => { let o = rect(x, y, w, h, c); for (let r = 0; r * s < h; r++) for (let k = -1; k * s * 2 < w; k++) { const bx = x + k * s * 2 + (r % 2) * s, l = Math.max(bx, x), e = Math.min(bx + s * 2 - 3, x + w); if (e > l) o += rect(l, y + r * s, e - l, Math.min(s - 3, h - r * s), a) + rect(l, y + r * s, e - l, 3, b); } return `<g shape-rendering="crispEdges">${o}</g>`; };

export default {
  name: 'Arcade',
  light: { ink: '#1a1033', rim: '#ffffff', box: '#2b3fae', box2: '#4a62d8', fg: '#ffffff', mute: '#cfd8ff', hot: '#ffd83d', slot: '#1d2c82', sky: ['#5ec8ff', '#7fd6ff', '#a5e4ff', '#cdf1ff', '#ffeecb'], far: '#8fb4ee', mid: '#5a86d8', sun: '#fff3a8' },
  dark: { ink: '#0b0620', rim: '#d9d2ff', box: '#2a1a63', box2: '#4a30a0', fg: '#ffffff', mute: '#cbbdf5', hot: '#ffd83d', slot: '#1b1046', sky: ['#1a1147', '#2f1a66', '#5a2482', '#99337f', '#e85d75'], far: '#4a2a86', mid: '#2c1b5e', sun: '#ffd27a' },
  button(t, l) {
    const s = l.label, w = Math.ceil((tw(s, 18, P) + 32) / 4) * 4, face = l.primary ? '#ff4d6d' : t.box;
    return { w, h: 40, body: `<g shape-rendering="crispEdges">${rect(4, 0, w - 8, 40, t.ink)}${rect(0, 4, w, 32, t.ink)}${rect(4, 4, w - 8, 28, face)}${rect(4, 4, w - 8, 4, mix(face, '#ffffff', 0.4))}</g>` + text(w / 2, 24.5, s, { f: P, s: 18, c: '#ffffff', a: 'middle' }) };
  },
  panels: {
    hero(t, phone, d) {
      const W = phone ? 440 : 880, H = phone ? 610 : 416, s = 4, gy = H - 48; let b = '';
      t.sky.forEach((c, i) => { const h = gy / 5; b += rect(0, i * h, W, h + 1, c); if (i) for (let x = 0; x < W; x += 8) b += rect(x + ((i % 2) * 4), i * h - 4, 4, 4, c); });
      const sx = phone ? 330 : 700, sy = phone ? 250 : 168, sr = phone ? 44 : 60; for (let r = -sr; r < sr; r += 4) { const w = Math.round(Math.sqrt(sr * sr - r * r) / 4) * 4; if (r < 10 || Math.floor(r / 4) % 3) b += rect(sx - w, sy + r, w * 2, 4, t.sun); }
      for (let x = 0; x < W; x += 8) { const a = Math.round((110 + 46 * Math.sin(x / 71) + 24 * Math.sin(x / 23 + 1)) / 8) * 8, m = Math.round((62 + 30 * Math.sin(x / 49 + 2) + 14 * Math.sin(x / 17)) / 8) * 8; b += rect(x, gy - a, 8, a, t.far) + rect(x, gy - m, 8, m, t.mid); }
      b = `<g shape-rendering="crispEdges">${b}</g>`;
      if (t.box === '#2b3fae') b += sprite(CLOUD, { W: '#ffffff', L: '#d3ecfa' }, 40, phone ? 262 : 170, 5) + sprite(CLOUD, { W: '#ffffff', L: '#d3ecfa' }, phone ? 210 : 500, phone ? 60 : 70, 4);
      b += `<g shape-rendering="crispEdges">${rect(0, gy, W, 12, '#58d858')}${rect(0, gy + 12, W, 4, '#2c9a3c')}</g>` + bricks(0, gy + 16, W, 32, 16, '#b5653a', '#d98a56', '#5f2d1c');
      // Score line
      const hud = (x, k, v, a) => text(x, 28, k, { f: K, s: 15, c: '#ffffff', a, x: ' stroke="#1a1033" stroke-width="4" paint-order="stroke"' }) + text(x, 48, v, { f: K, s: 17, c: t.hot, a, x: ' stroke="#1a1033" stroke-width="4" paint-order="stroke"' });
      b += hud(20, 'Score', String(d.totalAll).padStart(6, '0')) + hud(W / 2, 'Best streak', `${d.longest.len} days`, 'middle') + hud(W - 20, '12 months', String(d.total12).padStart(6, '0'), 'end');
      if (phone) b += title(W / 2, 128, 'Nazmul', 84, 'middle') + title(W / 2, 198, 'Nahid', 84, 'middle'); else b += title(W / 2, 134, NAME, 98, 'middle');
      // Dialogue box
      const bx = phone ? 14 : 170, by = phone ? 226 : 162, bw = phone ? 412 : 540, bh = phone ? 158 : 116; b += win(t, bx, by, bw, bh);
      b += text(bx + 24, by + (phone ? 36 : 33), `${ROLE}, AppifyLab`, { f: P, s: 18, c: t.hot }) + para(bx + 24, by + (phone ? 68 : 62), HEADLINE.join(' '), bw - 44, { f: P, s: phone ? 26 : 27, c: t.fg, lh: 1.18 }).body; if (phone) b += text(bx + 24, by + 134, 'Sylhet, Bangladesh', { f: P, s: 18, c: t.mute }); else b += text(bx + bw - 24, by + 33, 'Sylhet, Bangladesh', { f: P, s: 18, c: t.mute, a: 'end' });
      // Products as platforms
      const pl = phone ? [[150, 478, 'EzyCourse'], [288, 432, 'EzyStudio'], [270, 526, 'EzyCommunity']] : [[250, 326, 'EzyCourse'], [440, 318, 'EzyStudio'], [630, 326, 'EzyCommunity']];
      pl.forEach(([x, y, n]) => { const w = Math.ceil((tw(n, 18, P) + 28) / 8) * 8; b += rect(x - 4, y - 4, w + 8, 36, '#1a1033') + `<g shape-rendering="crispEdges">${rect(x, y, w, 28, '#f0a030')}${rect(x, y, w, 4, '#ffe08a')}${rect(x, y + 24, w, 4, '#a85a10')}</g>` + text(x + w / 2, y + 20, n, { f: P, s: 18, c: '#1a1033', a: 'middle' }) + sprite(COIN, CP, x + w / 2 - 12, y - 34, 3); });
      const hs = 5; b += sprite(HERO, HP, phone ? 34 : 80, gy - 19 * hs, hs) + (phone ? '' : sprite(BUG, GP, 806, gy - 36, 4));
      return { w: W, h: H, defs: `${defs}<clipPath id="c"><rect width="${W}" height="${H}" rx="8"/></clipPath>`, body: `<g clip-path="url(#c)">${b}</g>` };
    },
    about(t, phone) {
      const W = phone ? 440 : 880, HUE = ['#ff4d6d', '#2f9dff', '#ffd83d', '#ff8a3d', '#58d858', '#b07cff', '#3dd6d0', '#ff7ad0'];
      const g = grid(ABOUT, phone ? 1 : 2, W, 8, (a, x, w, i) => { const p = (y) => para(x + 74, y, a.text, w - 92, { f: P, s: phone ? 17 : 16, c: t.fg, lh: 1.26 });
        // A gem for each ability
        const gem = ['..KKKKKK..', '.KCLLCCCK.', 'KCLLCCCDDK', 'KKKKKKKKKK', 'KCLCCCDDDK', '.KCLCCDDK.', '..KCCDDK..', '...KCDK...', '....KK....'], c = HUE[i];
        return { h: p(0).h + 56, paint: (y, h) => win(t, x, y, w, h) + sprite(gem, { K: '#1a1033', C: c, L: mix(c, '#ffffff', 0.6), D: mix(c, '#000000', 0.3) }, x + 22, y + 22, 4) + text(x + 74, y + 35, a.head, { f: P, s: 21, c: t.hot }) + p(y + 58).body }; });
      return { w: W, h: g.h, body: g.body };
    },
    stack(t, phone) {
      const W = phone ? 440 : 880, g = grid(STACK, phone ? 1 : 2, W, 8, (k, x, w, i) => { const cols = 3, sw = (w - 32) / cols, rows = Math.ceil(k.items.length / cols);
        return { h: 60 + rows * 42, paint: (y, h) => win(t, x, y, w, h) + text(x + 24, y + 36, `World ${i + 1}`, { f: K, s: 15, c: t.mute }) + text(x + 24 + tw(`World ${i + 1}`, 15, K) + 14, y + 36, k.title, { f: P, s: 21, c: t.hot })
          + k.items.map((it, j) => { const cx = x + 38 + (j % cols) * sw, yy = y + 48 + Math.floor(j / cols) * 42, words = tw(it[0], 14, P) > sw - 42 ? it[0].split(' ') : [it[0]]; return `<g shape-rendering="crispEdges">${rect(cx - 18, yy, 36, 36, t.ink)}${rect(cx - 15, yy + 3, 30, 30, t.slot)}${rect(cx - 15, yy + 30, 30, 3, t.box2)}</g>` + logo(it, cx - 10, yy + 7, 20, '#ffffff') + words.map((q, n) => text(cx + 23, yy + (words.length > 1 ? 15 : 23) + n * 14, q, { f: P, s: 14, c: t.fg })).join(''); }).join('') }; });
      return { w: W, h: g.h, body: g.body };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, H = phone ? 510 : 318, ms = months(d), max = Math.max(...ms.map((m) => m.total)), gy = phone ? 280 : H - 48, u = 16; let b = '';
      t.sky.forEach((c, i) => { b += rect(0, (i * gy) / 5, W, gy / 5 + 1, c); }); b = `<g shape-rendering="crispEdges">${b}</g>`;
      const x0 = phone ? 16 : 24, w0 = phone ? 408 : 570, st = Math.floor(w0 / 12);
      ms.forEach((m, i) => { const h = Math.max(1, Math.round((m.total / max) * (phone ? 9 : 11))) * u, x = x0 + i * st; b += bricks(x, gy - h, st - 4, h, u, '#c9703f', '#eba06a', '#5f2d1c'); if (m.total === max) b += sprite(HERO, HP, x + st / 2 - 26, gy - h - 57, 3); else b += sprite(COIN, CP, x + (st - 4) / 2 - 8, gy - h - 22, 2); });
      b += `<g shape-rendering="crispEdges">${rect(0, gy, W, 8, '#58d858')}${rect(0, gy + 8, W, 4, '#2c9a3c')}${rect(0, gy + 12, W, H - gy - 12, '#5f2d1c')}</g>`;
      ms.forEach((m, i) => { b += text(x0 + i * st + (st - 4) / 2, gy + 33, m.name.slice(0, phone ? 1 : 3), { f: P, s: 17, c: '#ffffff', a: 'middle' }); });
      const bx = phone ? 14 : 612, by = phone ? 336 : 22, bw = phone ? 412 : 248, bh = phone ? 160 : 252; b += win(t, bx, by, bw, bh) + text(bx + 24, by + 42, 'High scores', { f: P, s: 24, c: t.hot });
      const rows = [...d.years.map((y) => [String(y), fmt(d.yearTotals[y])]), ['Total', fmt(d.totalAll)]];
      if (phone) rows.forEach(([k, v], i) => { b += text(bx + 24, by + 70 + i * 23, k, { f: P, s: 19, c: t.mute }) + text(bx + bw - 24, by + 70 + i * 23, v, { f: P, s: 19, c: t.fg, a: 'end' }); });
      else { rows.forEach(([k, v], i) => { b += text(bx + 24, by + 78 + i * 30, k, { f: P, s: 21, c: t.mute }) + text(bx + bw - 24, by + 78 + i * 30, v, { f: P, s: 21, c: t.fg, a: 'end' }); }); b += text(bx + 24, by + 214, 'Streak', { f: P, s: 21, c: t.mute }) + text(bx + bw - 24, by + 214, `${d.longest.len} days`, { f: P, s: 21, c: t.hot, a: 'end' }); }
      return { w: W, h: H, defs: `<clipPath id="c"><rect width="${W}" height="${H}" rx="8"/></clipPath>`, body: `<g clip-path="url(#c)">${b}</g>` };
    },
  },
};
