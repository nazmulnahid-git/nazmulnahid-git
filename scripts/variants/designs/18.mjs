// 18. Manga: a black-and-white comic strip, inked by hand. Every line goes through a slight wobble.
import { FACTS, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, circle, fit, fmt, grid, icon, logo, months, n1, para, path, poly, rect, text, tw } from '../lib.mjs';

const B = 'NationalPark-Bold', R = 'NationalPark-Regular', X = 'Boldonse-Regular', K = '#111111', W_ = '#ffffff';
const defs = '<filter id="ink" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="4.5" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="pen"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="1" seed="3"/><feDisplacementMap in="SourceGraphic" scale="1.6" xChannelSelector="R" yChannelSelector="G"/></filter><pattern id="t1" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.5" cy="3.5" r="1.25" fill="#111"/></pattern><pattern id="t2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3" cy="3" r="2" fill="#111"/></pattern><pattern id="ht" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V6" stroke="#111" stroke-width="1.5"/></pattern>';
const ink = (s) => `<g filter="url(#ink)">${s}</g>`, pen = (s) => `<g filter="url(#pen)">${s}</g>`;
const L = (d, w = 3, f = 'none') => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
let clip = 0;
// A panel: art is clipped to its frame, which may be slanted. pts are the corners.
const panel = (pts, art, over = '') => { const id = `p${clip++}`, d = `M${pts.map((p) => p.join(' ')).join('L')}Z`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path d="${d}" fill="#fff"/>${art}</g>${ink(L(d, 5))}${over}`; };
// Lines rushing toward (cx, cy), leaving a clear middle
const rush = (cx, cy, r0, r1, n = 64) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + Math.sin(i * 7.3) * 0.05, w = 0.008 + 0.014 * Math.abs(Math.sin(i * 3.7)), r = r0 * (1 + 0.28 * Math.abs(Math.sin(i * 5.1))); return poly([[cx + r * Math.cos(a), cy + r * 0.75 * Math.sin(a)], [cx + r1 * Math.cos(a - w), cy + r1 * Math.sin(a - w)], [cx + r1 * Math.cos(a + w), cy + r1 * Math.sin(a + w)]], K); }).join('');
// Speech bubble around centred lettering, tail pointing to (tx, ty)
function bubble(cx, cy, lines, s, tx, ty, o = {}) {
  const w = Math.max(...lines.map((l) => tw(l, s, B))) * 0.62 + 26, h = (lines.length * s * 1.16) * 0.66 + 20, a = Math.atan2((ty - cy) / h, (tx - cx) / w), p = (k) => [cx + w * Math.cos(k), cy + h * Math.sin(k)], [x1, y1] = p(a - 0.17), [x2, y2] = p(a + 0.17);
  const shape = `M${n1(x2)} ${n1(y2)}A${n1(w)} ${n1(h)} 0 1 1 ${n1(x1)} ${n1(y1)}L${tx} ${ty}Z`;
  return ink(L(shape, 3.5, W_)) + pen(lines.map((l, i) => text(cx, cy + (i - (lines.length - 1) / 2) * s * 1.16 + s * 0.35, l, { f: B, s, c: K, a: 'middle' })).join(''));
}
const caption = (x, y, s, size = 17) => { const w = tw(s, size, B) + 24; return ink(rect(x, y, w, size * 1.85, W_, 0, ` stroke="${K}" stroke-width="3"`)) + pen(text(x + 12, y + size * 1.27, s, { f: B, s: size, c: K })); };
const sfx = (x, y, s, size, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})">${ink(text(0, 0, s, { f: X, s: size, c: W_, x: ` stroke="${K}" stroke-width="${size * 0.3}" stroke-linejoin="round" paint-order="stroke"` }))}</g>`;

// The developer: seen from behind at the desk, and close up
const back = () => ink(`${L('M-118 40H118V-104H-118Z', 5, W_)}${rect(-110, -96, 220, 128, K)}${[[-96, 70], [-80, 110], [-80, 60], [-64, 120], [-80, 84], [-96, 40]].map(([x, w], i) => rect(x, -82 + i * 17, w, 6, W_)).join('')}${L('M-190 96H190', 6)}${L('M-14 40V66H14V40', 4, W_)}${L('M-150 96V62Q-150 56 -144 56H-124Q-118 56 -118 62V96Z', 4, W_)}${L('M-118 68Q-100 70 -118 86', 4)}${L('M-146 44Q-152 34 -144 26M-132 44Q-138 34 -130 26', 3)}`
  + `${L('M-104 190Q-104 104 -44 88Q0 76 44 88Q104 104 104 190Z', 5, 'url(#t1)')}${L('M-42 90Q0 128 42 90Q30 70 0 70Q-30 70 -42 90Z', 4, W_)}<path d="M-46 22Q-62 -30 -30 -44L-34 -60L-12 -50L0 -66L10 -50L32 -58L30 -42Q62 -28 46 22Q42 66 24 80Q0 90 -24 80Q-42 66 -46 22Z" fill="${K}"/>${L('M-52 14Q-58 -62 0 -64Q58 -62 52 14', 9)}${L('M-62 4H-46V44H-62ZM46 4H62V44H46Z', 4, W_)}<path d="M-20 -30Q-8 -40 6 -38M-26 -14Q-22 -22 -16 -26" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>`);
const face = () => ink(`${L('M-150 -70Q-156 60 -90 122Q-40 164 0 166Q40 164 90 122Q156 60 150 -70Z', 5, W_)}<path d="M-176 40Q-196 -150 0 -160Q196 -150 176 40L150 -20L132 -46L112 6L84 -60L58 0L30 -64L4 -6L-22 -64L-48 2L-78 -58L-104 8L-130 -46L-150 -16Z" fill="${K}"/>`
  + [-1, 1].map((s) => `<g transform="translate(${s * 68} 26)">${L('M-54 -30H54L48 34Q0 46 -48 34Z', 6, W_)}<path d="M-54 -30H54L48 34Q0 46 -48 34Z" fill="url(#t1)" fill-opacity=".5"/>${L('M-34 -6Q0 -24 34 -6', 6)}<ellipse cx="0" cy="8" rx="15" ry="19" fill="${K}"/><circle cx="5" cy="0" r="6" fill="#fff"/><path d="M26 -26L6 32H16L36 -26Z" fill="#fff"/></g>`).join('') + `${L('M-14 14Q0 6 14 14', 6)}${L('M-6 82L6 86', 4)}${L('M-26 116Q4 132 34 108', 5)}${L('M-116 -34L-40 -20M116 -34L40 -20', 9)}`);
const city = (W, H, seed = 1) => { let o = rect(0, 0, W, H, K) + circle(W - 92, 60, 34, W_), x = -10, i = seed; for (let k = 0; k < 46; k++) o += circle((k * 97.3) % W, (k * 41.7) % (H * 0.5), k % 5 ? 1.2 : 2.2, W_); while (x < W) { const w = 46 + ((i * 37) % 44), h = 56 + ((i * 53) % 82); o += rect(x, H - h, w, h, W_) + rect(x, H - h, w, h, i % 2 ? W_ : 'url(#t2)', 0, ` stroke="${K}" stroke-width="3"`); if (i % 2) for (let r = 0; r < Math.floor((h - 14) / 20); r++) for (let c = 0; c < Math.floor((w - 12) / 15); c++) o += rect(x + 9 + c * 15, H - h + 11 + r * 20, 8, 11, (r * 3 + c * 5 + i) % 4 ? K : W_, 0, ` stroke="${K}" stroke-width="1.5"`); x += w; i++; } return ink(o); };

const page = (t, w, h, body) => ({ w, h, defs, body: rect(0, 0, w, h, '#ffffff', t.r) + body });
export default {
  name: 'Manga',
  light: { r: 0 },
  dark: { r: 6, rim: W_ },
  button(t, l) {
    const w = tw(l.label, 18, B) + 40;
    return { w, h: 40, defs, body: ink(rect(3, 3, w - 6, 33, l.primary ? K : W_, 3, ` stroke="${t.rim ?? K}" stroke-width="3.5"`)) + pen(text(w / 2, 25.5, l.label, { f: B, s: 18, c: l.primary ? W_ : K, a: 'middle' })) };
  },
  panels: {
    hero(t, phone) {
      clip = 0; const W = phone ? 440 : 880, g = 12; let b = '';
      const name = (x, y, s) => pen(text(x, y, NAME, { f: X, s, c: K }));
      if (phone) {
        const s = fit(NAME, 412, X); b += name(12, 58, s) + pen(text(14, 92, `${ROLE} at AppifyLab`, { f: B, s: 20, c: K }));
        b += panel([[12, 110], [428, 110], [428, 300], [12, 330]], `<g transform="translate(12 110)">${city(416, 222, 3)}</g>`, caption(24, 122, FACTS[2][2]));
        b += panel([[12, 344], [428, 314], [428, 640], [12, 640]], rect(0, 300, 440, 350, 'url(#t1)', 0, ' fill-opacity=".45"') + `<g transform="translate(220 474) scale(1.04)">${back()}</g>`, sfx(30, 420, 'TAP', 26, -12) + sfx(334, 398, 'TAP', 22, 10));
        b += panel([[12, 654], [428, 654], [428, 1010], [12, 1010]], ink(rush(220, 890, 190, 480)) + `<g transform="translate(220 890) scale(.82)">${face()}</g>`, bubble(222, 712, ['Building multi-tenant', 'SaaS platforms at scale.'], 22, 262, 830));
        return page(t, W, 1050, `<g transform="translate(0 28)">${b}</g>`);
      }
      const s = fit(NAME, 560, X); b += name(14, 66, s) + pen(text(866, 42, ROLE, { f: B, s: 21, c: K, a: 'end' }) + text(866, 68, 'at AppifyLab', { f: R, s: 21, c: K, a: 'end' }));
      b += panel([[12, 90], [400, 90], [352, 300], [12, 300]], `<g transform="translate(12 90)">${city(400, 210, 3)}</g>`, caption(26, 104, FACTS[2][2]));
      b += panel([[414, 90], [868, 90], [868, 420], [339, 420]], rect(330, 90, 550, 330, 'url(#t1)', 0, ' fill-opacity=".45"') + `<g transform="translate(622 254)">${back()}</g>`, sfx(412, 210, 'TAP', 30, -12) + sfx(776, 178, 'TAP', 26, 10) + sfx(786, 300, 'TAP', 20, 4));
      b += panel([[12, 314], [349, 314], [325, 420], [12, 420]], ink(rush(170, 368, 128, 330, 54)), pen(text(168, 352, 'Working on', { f: R, s: 18, c: K, a: 'middle' }) + text(168, 376, 'EzyCourse, EzyStudio', { f: B, s: 20, c: K, a: 'middle' }) + text(168, 400, 'and EzyCommunity', { f: B, s: 20, c: K, a: 'middle' })));
      b += panel([[12, 434], [868, 434], [868, 740], [12, 740]], ink(rush(250, 610, 215, 900, 90)) + `<g transform="translate(250 610) scale(.86)">${face()}</g>`, bubble(642, 580, ['Building multi-tenant', 'SaaS platforms', 'at scale.'], 30, 432, 654));
      return page(t, W, 790, `<g transform="translate(0 38)">${b}</g>`);
    },
    about(t, phone) {
      clip = 0; const W = phone ? 440 : 880, g = grid(ABOUT, phone ? 1 : 2, W - 24, 14, (a, x, w, i) => { const tone = i % 4, p = (y) => para(x + 132, y, a.text, w - 156, { f: R, s: 17, c: K, lh: 1.32 });
        return { h: Math.max(136, p(0).h + 74), paint: (y, h) => { const X0 = x + 12, Y = y + 12, sl = i % 2 ? 10 : -10, art = tone === 0 ? rect(X0, Y, 116, h, K) : tone === 1 ? rect(X0, Y, 116, h, 'url(#t1)') : tone === 2 ? ink(rush(X0 + 56, Y + h / 2, 40, 170, 40)) : rect(X0, Y, 116, h, 'url(#ht)');
          return panel([[X0, Y], [X0 + w, Y], [X0 + w, Y + h], [X0, Y + h]], `<clipPath id="a${i}"><path d="M${X0} ${Y}H${X0 + 108 + sl}L${X0 + 108 - sl} ${Y + h}H${X0}Z"/></clipPath><g clip-path="url(#a${i})">${art}</g>${ink(L(`M${X0 + 108 + sl} ${Y}L${X0 + 108 - sl} ${Y + h}`, 4))}`, ink(circle(X0 + 54, Y + h / 2, 34, W_, ` stroke="${K}" stroke-width="4"`) + icon(a.icon, X0 + 35, Y + h / 2 - 19, 38, K, 2.2)) + `<g transform="translate(12 0)">${pen(text(x + 132, Y + 38, a.head, { f: B, s: 23, c: K }) + p(Y + 64).body)}</g>`); } }; });
      return page(t, W, g.h + 24, g.body);
    },
    stack(t, phone) {
      clip = 0; const W = phone ? 440 : 880, g = grid(STACK, phone ? 1 : 2, W - 24, 14, (k, x, w, i) => { const cols = 2, rows = Math.ceil(k.items.length / cols);
        return { h: 76 + rows * 35, paint: (y, h) => { const X0 = x + 12, Y = y + 12, dark = i % 3 === 0, th = 48; return panel([[X0, Y], [X0 + w, Y], [X0 + w, Y + h], [X0, Y + h]], rect(X0, Y, w, th, dark ? K : i % 3 === 1 ? 'url(#t1)' : 'url(#ht)') + ink(L(`M${X0} ${Y + th}H${X0 + w}`, 4)), (dark ? pen(text(X0 + 20, Y + 33, k.title, { f: B, s: 23, c: W_ })) : caption(X0 + 12, Y + 7, k.title, 19)) + pen(k.items.map((it, j) => { const xx = X0 + 22 + (j % cols) * ((w - 24) / cols), yy = Y + 82 + Math.floor(j / cols) * 35; return logo(it, xx, yy - 17, 21, K) + text(xx + 33, yy, it[0], { f: B, s: 18, c: K }); }).join(''))); } }; });
      return page(t, W, g.h + 24, g.body);
    },
    activity(t, phone, d) {
      clip = 0; const W = phone ? 440 : 880, H = phone ? 560 : 370, ms = months(d), max = Math.max(...ms.map((m) => m.total)), ay = phone ? 300 : 12, x0 = phone ? 12 : 384, w = W - x0 - 12, h = phone ? 248 : 346;
      const cx = phone ? 220 : 184, P1 = phone ? [[12, 12], [428, 12], [428, 270], [12, 286]] : [[12, 12], [398, 12], [348, 358], [12, 358]], cy = phone ? 128 : 172, num = fmt(d.total12), big = phone ? 58 : 48;
      let b = panel(P1, ink(rush(cx, cy, phone ? 176 : 164, 520, 80)), pen(text(cx, cy + 10, num, { f: X, s: big, c: K, a: 'middle' }) + text(cx, cy + 52, 'contributions', { f: B, s: 25, c: K, a: 'middle' }) + text(cx, cy + 78, 'in the last year!', { f: B, s: 25, c: K, a: 'middle' })));
      const tl = phone ? x0 : 412, bl = phone ? x0 : 362, st = (W - 34 - (phone ? 24 : 424)) / 12, base = ay + h - 40; let bars = '';
      ms.forEach((m, i) => { const bh = Math.max(4, (m.total / max) * (h - 130)), x = (phone ? 26 : 416) + i * st; bars += rect(x, base - bh, st - 8, bh, m.total === max ? K : i % 2 ? 'url(#t2)' : 'url(#ht)', 0, ` stroke="${K}" stroke-width="3"`); });
      b += panel([[tl, ay + (phone ? 0 : 0)], [868 - (phone ? 440 : 0), ay], [868 - (phone ? 440 : 0), ay + h], [bl, ay + h]], ink(bars + L(`M0 ${base}H${W}`, 4)), pen(ms.map((m, i) => text((phone ? 26 : 416) + i * st + (st - 8) / 2, base + 25, m.name.slice(0, phone ? 1 : 3), { f: B, s: 16, c: K, a: 'middle' })).join('')) + bubble(phone ? 140 : 556, ay + (phone ? 66 : 82), [`${d.longest.len} days in a row,`, `${fmt(d.totalAll)} since ${Math.min(...d.years)}.`], phone ? 18 : 21, (phone ? 26 : 416) + 9.2 * st, base - 0.62 * (h - 130)));
      return page(t, W, H, b);
    },
  },
};
