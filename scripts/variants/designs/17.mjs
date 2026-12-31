// 17. Stickers: a laptop lid covered in die-cut meme stickers. All the doodles are original.
import { HEADLINE, ROLE, STACK } from '../../build.mjs';
import { ABOUT, circle, fit, flow, fmt, grid, logo, n1, para, path, rect, text, tw } from '../lib.mjs';

const I = 'BigShoulders-Bold', B = 'BricolageGrotesque-Bold', R = 'BricolageGrotesque-Regular', INK = '#17151f';
// The die cut: a rounded white border around any shape, plus a small shadow
const defs = '<filter id="d" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur in="SourceAlpha" stdDeviation="3.2"/><feComponentTransfer result="o"><feFuncA type="linear" slope="26" intercept="-1.2"/></feComponentTransfer><feFlood flood-color="#fff"/><feComposite in2="o" operator="in" result="w"/><feDropShadow in="w" dx="1.5" dy="3" stdDeviation="2.2" flood-color="#000" flood-opacity=".38" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>';
const st = (x, y, rot, inner, k = 1) => `<g transform="translate(${Math.round(x)} ${Math.round(y)}) rotate(${rot}) scale(${k})" filter="url(#d)">${inner}</g>`;
const meme = (x, y, s, size, a = 'middle') => text(x, y, s.toUpperCase(), { f: I, s: size, c: '#ffffff', a, x: ` stroke="${INK}" stroke-width="${size * 0.14}" stroke-linejoin="round" paint-order="stroke"` });
const lid = (t, W, H) => rect(0, 0, W, H, t.lid, 22) + rect(1, 1, W - 2, H - 2, 'none', 21, ` stroke="${t.rim}" stroke-width="2"`);
const O = ` stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

// Doodles, each drawn around (0, 0) at about 100 across
const cat = () => `<path d="M-44 -18L-40 -56L-14 -40Q0 -44 14 -40L40 -56L44 -18Q52 34 0 38Q-52 34 -44 -18Z" fill="#ffb347"${O}/><path d="M-20 -40L-16 -26M0 -42V-28M20 -40L16 -26" fill="none"${O}/><path d="M-46 -14H46L42 6Q24 14 6 2L0 -4L-6 2Q-24 14 -42 6Z" fill="${INK}"/><path d="M-34 -8L-22 4M14 -8L26 4" stroke="#fff" stroke-width="3"/><path d="M-5 16H5L0 21ZM0 21V26M0 26Q-7 32 -12 26M0 26Q7 32 12 26M-30 20L-56 16M-30 26L-54 30M30 20L56 16M30 26L54 30" fill="${INK}"${O}/>`;
const duck = () => `<path d="M-50 10Q-58 -12 -38 -8Q-18 2 -8 -8Q-20 -48 12 -50Q42 -48 36 -16Q58 8 38 30Q0 48 -34 32Q-46 24 -50 10Z" fill="#ffd92e"${O}/><path d="M34 -32Q58 -34 60 -24Q52 -14 34 -18Z" fill="#ff8a1f"${O}/><circle cx="20" cy="-32" r="5" fill="${INK}"/><path d="M-22 12Q-2 28 16 8" fill="none"${O}/>`;
const mug = () => `<path d="M34 -14Q62 -16 58 8Q54 26 32 22" fill="none" stroke="${INK}" stroke-width="13"/><path d="M34 -14Q62 -16 58 8Q54 26 32 22" fill="none" stroke="#ff5d7e" stroke-width="7"/><path d="M-38 -26H36L32 34Q30 42 22 42H-24Q-32 42 -34 34Z" fill="#ff5d7e"${O}/><path d="M-38 -26H36L35 -14H-37Z" fill="#5b2e1a"${O}/><path d="M-20 -38Q-28 -48 -18 -58M2 -38Q-6 -48 4 -58" fill="none"${O}/><circle cx="-14" cy="8" r="4" fill="${INK}"/><circle cx="12" cy="8" r="4" fill="${INK}"/><path d="M-10 20Q-1 28 8 20" fill="none"${O}/>`;
const bug = () => `<path d="M-24 -20L-42 -34M24 -20L42 -34M-30 4H-52M30 4H52M-24 26L-42 40M24 26L42 40M-10 -40L-18 -56M10 -40L18 -56" fill="none"${O}/><ellipse cx="0" cy="4" rx="32" ry="38" fill="#7ed957"${O}/><path d="M-27 -16Q0 -2 27 -16Q22 -42 0 -42Q-22 -42 -27 -16Z" fill="#2c7a3a"${O}/><circle cx="-10" cy="-24" r="6" fill="#fff"/><circle cx="10" cy="-24" r="6" fill="#fff"/><circle cx="-9" cy="-23" r="3"/><circle cx="11" cy="-23" r="3"/><path d="M0 -8V40" ${O}/><circle cx="-15" cy="10" r="5" fill="#2c7a3a"/><circle cx="15" cy="16" r="5" fill="#2c7a3a"/>`;
const card$ = () => `<rect x="-54" y="-34" width="108" height="68" rx="9" fill="#6c5cff"${O}/><rect x="-54" y="-20" width="108" height="14" fill="${INK}"/><rect x="-42" y="6" width="26" height="16" rx="3" fill="#ffd92e"${O}/><path d="M2 14H40" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;
const letter = () => `<rect x="-52" y="-34" width="104" height="70" rx="6" fill="#fff"${O}/><path d="M-50 -30L0 10L50 -30" fill="#ffe7ec"${O}/><circle cx="44" cy="-32" r="17" fill="#ff3b4e"${O}/>` + text(44, -25, '1', { f: B, s: 21, c: '#ffffff', a: 'middle' });
const globe = () => `<circle r="46" fill="#4db5ff"${O}/><path d="M-26 -36Q-4 -30 -10 -12Q-22 -2 -36 -10ZM8 -20Q34 -26 40 -8Q38 16 20 26Q6 12 10 0Z" fill="#7ed957"${O}/><circle cx="-14" cy="6" r="4" fill="${INK}"/><circle cx="8" cy="6" r="4" fill="${INK}"/><path d="M-10 17Q-3 24 4 17" fill="none"${O}/>`;
const lock = () => `<path d="M-22 -8V-26Q-22 -50 0 -50Q22 -50 22 -26V-8" fill="none" stroke="${INK}" stroke-width="15"/><path d="M-22 -8V-26Q-22 -50 0 -50Q22 -50 22 -26V-8" fill="none" stroke="#c9d2de" stroke-width="8"/><rect x="-38" y="-10" width="76" height="54" rx="9" fill="#ffb02e"${O}/><path d="M-20 8L-8 12M20 8L8 12" ${O}/><circle cx="-13" cy="17" r="4" fill="${INK}"/><circle cx="13" cy="17" r="4" fill="${INK}"/><path d="M-9 32Q0 25 9 32" fill="none"${O}/>`;
const tower = () => [['#ff5d7e', 22], ['#ffd92e', -4], ['#4db5ff', -30]].map(([c, y], i) => `<path d="M0 ${y - 18}L46 ${y}L0 ${y + 18}L-46 ${y}Z" fill="${c}"${O}/>`).join('');
const rocket = () => `<g transform="rotate(35)"><path d="M-12 34Q0 66 12 34Z" fill="#ff8a1f"${O}/><path d="M-20 14L-38 36L-16 32ZM20 14L38 36L16 32Z" fill="#ff3b4e"${O}/><path d="M0 -58Q32 -26 18 34H-18Q-32 -26 0 -58Z" fill="#fff"${O}/><circle cy="-12" r="10" fill="#4db5ff"${O}/></g>`;
const DOODLE = [tower, cat, card$, letter, globe, lock, bug, rocket];
const JOKE = ['One app, many homes', 'Yes, both ends', 'Money goes brrr', 'Not in your spam', 'It was DNS', 'Nice try, tenant 2', 'Works on prod too', 'Delete code, sleep well'];
const FILL = ['#ffe14d', '#ff9ecb', '#9be7ff', '#c4f59a', '#d9c2ff', '#ffc08a', '#ffe14d', '#9be7ff'];

export default {
  name: 'Stickers',
  light: { lid: '#c9ced6', rim: '#b2b8c2' },
  dark: { lid: '#2b2e36', rim: '#454a55' },
  button(t, l) {
    const w = tw(l.label.toUpperCase(), 21, I) + 40, c = l.primary ? '#ff3b4e' : l.key === 'li' ? '#4db5ff' : '#ffd92e';
    return { w, h: 40, body: rect(1.5, 1.5, w - 3, 37, '#ffffff', 11, ' stroke="#b2b8c2"') + rect(5, 5, w - 10, 30, c, 8) + text(w / 2, 27.5, l.label.toUpperCase(), { f: I, s: 21, c: l.primary ? '#ffffff' : INK, a: 'middle' }) };
  },
  panels: {
    hero(t, phone, d) {
      const W = phone ? 440 : 880, H = phone ? 760 : 438, z = phone ? 1 : 0.865; let b = lid(t, W, H);
      const tag = (s, size, bg, c, f = B) => { const w = tw(s, size, f) + size * 1.2; return rect(-w / 2, -size * 0.95, w, size * 1.65, bg, size * 0.35) + text(0, size * 0.25, s, { f, s: size, c, a: 'middle' }); };
      const nm = (s) => text(0, 0, s, { f: I, s: phone ? 118 : 130, c: '#ff3b4e', a: 'middle', ls: -0.01, x: ` stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"` });
      const head = (w, size) => { const p = para(0, 0, HEADLINE.join(' '), w - 40, { f: B, s: size, c: INK, ls: -0.02, lh: 1.1 }); return `<g transform="translate(${-w / 2} ${-p.h / 2})">${rect(0, -size * 0.45, w, p.h + size * 0.75, '#ffe14d', 14, O)}<g transform="translate(20 ${size * 0.72})">${p.body}</g></g>`; };
      const seal = () => `<path d="${Array.from({ length: 36 }, (_, i) => { const r = i % 2 ? 58 : 66, a = (i * Math.PI) / 18; return `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; }).join('')}Z" fill="#6c5cff"${O}/><circle r="48" fill="none" stroke="#fff" stroke-width="2.5"/>` + ['WORKS ON', 'MY MACHINE', 'AND YOURS'].map((s, i) => text(0, -13 + i * 22, s, { f: I, s: 21, c: '#ffffff', a: 'middle' })).join('');
      const items = phone
        ? [[215, 122, -5, nm('NAZMUL')], [226, 232, 3, nm('NAHID')], [220, 278, -2, tag(ROLE, 25, INK, '#ffffff')], [190, 372, -2, head(330, 31)], [368, 462, 9, seal(), 0.86], [84, 494, -8, cat(), 1.15], [214, 484, 5, tag('EzyCourse', 21, '#4db5ff', INK)], [226, 534, -4, tag('EzyStudio', 21, '#7ed957', INK)], [250, 584, 3, tag('EzyCommunity', 21, '#ff9ecb', INK)], [78, 662, 7, duck(), 0.95], [364, 664, -8, mug(), 0.95], [226, 656, -2, tag('AppifyLab', 25, '#ffffff', '#6c5cff')], [226, 712, 2, tag('Made in Sylhet', 21, '#0a8f5b', '#ffffff')]]
        : [[228, 146, -5, nm('NAZMUL')], [296, 278, 2, nm('NAHID')], [600, 66, 3, tag(ROLE, 29, INK, '#ffffff')], [656, 164, -3, head(360, 36)], [92, 262, -9, cat(), 1.1], [546, 306, 7, seal(), 1], [746, 290, 8, mug(), 1.15], [676, 384, -5, tag('AppifyLab', 23, '#ffffff', '#6c5cff')], [112, 410, 6, duck(), 1.15], [288, 368, -3, tag('EzyCourse', 27, '#4db5ff', INK)], [282, 434, 3, tag('EzyStudio', 27, '#7ed957', INK)], [488, 430, -3, tag('EzyCommunity', 27, '#ff9ecb', INK)], [738, 448, 3, tag('Made in Sylhet', 24, '#0a8f5b', '#ffffff')]];
      b += `<g transform="translate(${n1((W - W * z) / 2)} 0) scale(${z})">${items.map(([x, y, r, g, k]) => st(x, y, r, g, k)).join('')}</g>`;
      return { w: W, h: H, defs, body: b };
    },
    about(t, phone) {
      const W = phone ? 440 : 880, m = 26, g = grid(ABOUT, phone ? 1 : 2, W - 2 * m, 20, (a, x, w, i) => { const p = (y) => para(18, y, a.text, w - 36, { f: R, s: phone ? 17 : 15.5, c: INK, lh: 1.32 }), jw = w - 112, js = Math.min(33, fit(JOKE[i].toUpperCase(), jw, I));
        return { h: p(0).h + 100, paint: (y, h) => st(m + x, m + y, [-0.9, 0.8, 0.7, -0.8][i % 4], rect(0, 0, w, h, FILL[i], 14) + `<g transform="translate(48 43) scale(.6) rotate(${[-6, 5][i % 2]})">${DOODLE[i]()}</g>` + meme(94 + jw / 2, 44 + js * 0.36, JOKE[i], js) + text(18, 91, a.head, { f: B, s: 19, c: INK, ls: -0.015 }) + p(112).body) }; });
      return { w: W, h: g.h + 2 * m + 4, defs, body: lid(t, W, g.h + 2 * m + 4) + g.body };
    },
    stack(t, phone) {
      const W = phone ? 440 : 880, m = 26; let y = 20, b = '';
      STACK.forEach((k, i) => {
        // The group's name is the first sticker in its row.
        const fl = flow([[k.title, '17151f'], ...k.items], W - 2 * m, (it) => tw(it[0], it[2] ? 16 : 19, B) + (it[2] ? 52 : 28), 13, 50);
        fl.at.forEach((c, j) => { const lt = c.it[3] === '000000', bg = `#${c.it[1]}`; b += st(m + c.x + c.w / 2, y + c.y + 24, [-3, 2, -1.5, 3, -2, 1.5, 2.5][(j * 3 + i) % 7], rect(-c.w / 2, -18, c.w, 36, bg, [18, 7, 12][(j + i) % 3]) + (c.it[2] ? logo(c.it, -c.w / 2 + 12, -9.5, 19, `#${c.it[3] ?? 'ffffff'}`) : '') + text(-c.w / 2 + (c.it[2] ? 39 : 14), 6, c.it[0], { f: B, s: c.it[2] ? 16 : 19, c: lt ? '#000000' : '#ffffff' })); });
        y += fl.h + 12;
      });
      return { w: W, h: y + 6, defs, body: lid(t, W, y + 6) + b };
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, m = 28, ws = phone ? d.lastYear.slice(-24) : d.lastYear, sw = (W - 2 * m - 36) / ws.length, gh = 7 * sw + 34, H = gh + (phone ? 350 : 214), G = ['#e6eadf', '#b9ec8d', '#7ed957', '#3fae4a', '#1c6e35']; let b = lid(t, W, H);
      let gr = rect(0, 0, W - 2 * m, gh, '#ffffff', 12); ws.forEach((w, i) => w.forEach((x, j) => { gr += rect(18 + i * sw, 18 + (i || w.length === 7 ? j : j + 7 - w.length) * sw, sw - 2.5, sw - 2.5, G[x.level], 2.5); }));
      b += st(m, phone ? 118 : 104, 0.4, gr); const top = (s, size) => { const w = tw(s.toUpperCase(), size, I); return `<g>${meme(0, 0, s, size)}</g>`; };
      if (phone) b += st(W / 2, 54, -1.5, top('The only grass', 46)) + st(W / 2, 98, -1.5, top('I touch', 46)); else b += st(W / 2, 72, -1, top('The only grass I touch', 60));
      const y = gh + (phone ? 178 : 160), badge = (v, k, c, vs) => { const w = Math.max(tw(v, vs, I), tw(k, 17, B)) + 40; return rect(-w / 2, -vs, w, vs + 32, c, 14, O) + text(0, -vs * 0.1, v, { f: I, s: vs, c: INK, a: 'middle' }) + text(0, 20, k, { f: B, s: 17, c: INK, a: 'middle' }); };
      if (phone) b += st(146, y + 8, -4, badge(fmt(d.total12), 'in the last year', '#ffe14d', 60)) + st(334, y, 5, badge(fmt(d.totalAll), `since ${Math.min(...d.years)}`, '#9be7ff', 44)) + st(140, y + 112, 3, badge(`${d.longest.len} days`, 'longest streak', '#ff9ecb', 46)) + st(330, y + 100, -5, duck(), 0.95);
      else b += st(150, y, -4, badge(fmt(d.total12), 'in the last year', '#ffe14d', 60)) + st(372, y, 3, badge(fmt(d.totalAll), `since ${Math.min(...d.years)}`, '#9be7ff', 56)) + st(582, y, -3, badge(`${d.longest.len} days`, 'longest streak', '#ff9ecb', 56)) + st(772, y - 18, 6, duck(), 1.05);
      return { w: W, h: H, defs, body: b };
    },
  },
};
