// 18. Manga: a black-and-white comic strip, inked by hand. Every line goes through a slight wobble.
import { FACTS, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, circle, fit, fmt, grid, icon, logo, months, n1, para, poly, rect, text, tw } from '../lib.mjs';

const B = 'NationalPark-Bold', R = 'NationalPark-Regular', X = 'Boldonse-Regular', K = '#111111', W_ = '#ffffff';
const defs = '<filter id="ink" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="4.5" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="pen"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="1" seed="3"/><feDisplacementMap in="SourceGraphic" scale="1.6" xChannelSelector="R" yChannelSelector="G"/></filter><pattern id="t1" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3.5" cy="3.5" r="1.25" fill="#111"/></pattern><pattern id="t2" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="3" cy="3" r="2" fill="#111"/></pattern><pattern id="ht" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0V6" stroke="#111" stroke-width="1.5"/></pattern>';
const ink = (s) => `<g filter="url(#ink)">${s}</g>`, pen = (s) => `<g filter="url(#pen)">${s}</g>`;
const L = (d, w = 3, f = 'none') => `<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
let clip = 0;
// A panel: art is clipped to its frame, which may be slanted. pts are the corners.
const panel = (pts, art, over = '') => { const id = `p${clip++}`, d = `M${pts.map((p) => p.join(' ')).join('L')}Z`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><path d="${d}" fill="#fff"/>${art}</g>${ink(L(d, 4))}${over}`; };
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
    // One strip, kept short: the profile shows it about 850px wide, so the whole opening fits on a screen.
    hero(t, phone) {
      clip = 0; const W = phone ? 440 : 880; let b = '';
      const place = FACTS[2][2], says = ['Building', 'multi-tenant', 'SaaS platforms', 'at scale.'], tone = (x, y, w, h) => rect(x, y, w, h, 'url(#t1)', 0, ' fill-opacity=".45"');
      const talk = (x0, w, y, h, slant, fx, bx) => panel([[x0 + slant, y], [x0 + w, y], [x0 + w, y + h], [x0 - slant, y + h]], ink(rush(fx, y + h * 0.56, 118, 560, 70)) + `<g transform="translate(${fx} ${y + h * 0.56}) scale(.5)">${face()}</g>`, bubble(bx, y + h * 0.47, says, 20, fx + 72, y + h * 0.78));
      if (phone) {
        b += pen(text(12, 66, NAME, { f: X, s: fit(NAME, 412, X), c: K }) + text(14, 98, `${ROLE} at AppifyLab`, { f: B, s: 20, c: K }));
        b += panel([[12, 116], [226, 116], [206, 306], [12, 306]], `<g transform="translate(12 116)">${city(214, 190, 3)}</g>`, caption(20, 268, place, 16));
        b += panel([[238, 116], [428, 116], [428, 306], [218, 306]], tone(210, 110, 230, 200) + `<g transform="translate(326 212) scale(.66)">${back()}</g>`, sfx(384, 264, 'TAP', 15, 10));
        b += talk(12, 416, 318, 214, 0, 104, 308);
        return page(t, W, 558, `<g transform="translate(0 14)">${b}</g>`);
      }
      b += pen(text(14, 64, NAME, { f: X, s: fit(NAME, 390, X), c: K }) + text(866, 38, `${ROLE} at AppifyLab`, { f: B, s: 19, c: K, a: 'end' }) + text(866, 63, 'Working on EzyCourse, EzyStudio and EzyCommunity', { f: R, s: 17, c: K, a: 'end' }));
      b += panel([[12, 84], [240, 84], [212, 324], [12, 324]], `<g transform="translate(12 84)">${city(228, 240, 3)}</g>`, caption(22, 284, place, 16));
      b += panel([[252, 84], [482, 84], [454, 324], [224, 324]], tone(220, 80, 270, 250) + `<g transform="translate(354 200) scale(.76)">${back()}</g>`, sfx(258, 126, 'TAP', 17, -12) + sfx(436, 118, 'TAP', 15, 10));
      b += talk(480, 388, 84, 240, 14, 566, 748);
      return page(t, W, 348, `<g transform="translate(0 12)">${b}</g>`);
    },
    about(t, phone) {
      clip = 0; const W = phone ? 440 : 880, s = phone ? 17 : 15.5, bw = phone ? 84 : 76, g = grid(ABOUT, phone ? 1 : 2, W - 24, 10, (a, x, w, i) => { const tone = i % 4, p = (y) => para(x + bw + 20, y, a.text, w - bw - 36, { f: R, s, c: K, lh: 1.3 });
        return { h: p(0).h + (phone ? 58 : 52), paint: (y, h) => { const X0 = x + 12, Y = y + 12, sl = i % 2 ? 6 : -6, art = tone === 0 ? rect(X0, Y, bw + 8, h, K) : tone === 1 ? rect(X0, Y, bw + 8, h, 'url(#t1)') : tone === 2 ? ink(rush(X0 + bw / 2, Y + h / 2, 32, 130, 36)) : rect(X0, Y, bw + 8, h, 'url(#ht)');
          return panel([[X0, Y], [X0 + w, Y], [X0 + w, Y + h], [X0, Y + h]], `<clipPath id="a${i}"><path d="M${X0} ${Y}H${X0 + bw + sl}L${X0 + bw - sl} ${Y + h}H${X0}Z"/></clipPath><g clip-path="url(#a${i})">${art}</g>${ink(L(`M${X0 + bw + sl} ${Y}L${X0 + bw - sl} ${Y + h}`, 3))}`, ink(circle(X0 + bw / 2, Y + h / 2, 24, W_, ` stroke="${K}" stroke-width="3"`) + icon(a.icon, X0 + bw / 2 - 13, Y + h / 2 - 13, 26, K, 2.2)) + `<g transform="translate(12 0)">${pen(text(x + bw + 20, Y + 28, a.head, { f: B, s: phone ? 21 : 19, c: K }) + p(Y + (phone ? 51 : 48)).body)}</g>`); } }; });
      return page(t, W, g.h + 24, g.body);
    },
    stack(t, phone) {
      clip = 0; const W = phone ? 440 : 880, cols = phone ? 2 : 3, lh = phone ? 32 : 28, s = phone ? 17 : 14, g = grid(STACK, phone ? 1 : 2, W - 24, 10, (k, x, w, i) => { const rows = Math.ceil(k.items.length / cols), th = 36;
        return { h: th + 14 + rows * lh, paint: (y, h) => { const X0 = x + 12, Y = y + 12, dark = i % 3 === 0; return panel([[X0, Y], [X0 + w, Y], [X0 + w, Y + h], [X0, Y + h]], rect(X0, Y, w, th, dark ? K : i % 3 === 1 ? 'url(#t1)' : 'url(#ht)') + ink(L(`M${X0} ${Y + th}H${X0 + w}`, 3)), (dark ? pen(text(X0 + 16, Y + 25, k.title, { f: B, s: 19, c: W_ })) : caption(X0 + 8, Y + 4, k.title, 15.5)) + pen(k.items.map((it, j) => { const xx = X0 + (phone ? 16 : 12) + (j % cols) * ((w - (phone ? 10 : 22)) / cols), yy = Y + th + 7 + lh * 0.68 + Math.floor(j / cols) * lh; return logo(it, xx, yy - 14, 18, K) + text(xx + 24, yy, it[0], { f: B, s, c: K }); }).join(''))); } }; });
      return page(t, W, g.h + 24, g.body);
    },
    activity(t, phone, d) {
      clip = 0; const W = phone ? 440 : 880, ms = months(d), max = Math.max(...ms.map((m) => m.total)), ay = phone ? 214 : 12, h = phone ? 232 : 224, H = ay + h + 12, R0 = W - 12;
      const P1 = phone ? [[12, 12], [428, 12], [428, 188], [12, 202]] : [[12, 12], [350, 12], [318, 236], [12, 236]], cx = phone ? 220 : 170, cy = phone ? 82 : 104;
      let b = panel(P1, ink(rush(cx, cy + 14, phone ? 158 : 142, 460, 74)), pen(text(cx, cy + 8, fmt(d.total12), { f: X, s: phone ? 46 : 40, c: K, a: 'middle' }) + text(cx, cy + 40, 'contributions', { f: B, s: 21, c: K, a: 'middle' }) + text(cx, cy + 63, 'in the last year!', { f: B, s: 21, c: K, a: 'middle' })));
      const x0 = phone ? 26 : 364, st = (R0 - 6 - x0) / 12, base = ay + h - 32, top = h - 74, bh = (m) => Math.max(4, (m.total / max) * top);
      const bars = ms.map((m, i) => rect(x0 + i * st, base - bh(m), st - 8, bh(m), W_) + rect(x0 + i * st, base - bh(m), st - 8, bh(m), m.total === max ? K : i % 2 ? 'url(#t2)' : 'url(#ht)', 0, ` stroke="${K}" stroke-width="3"`)).join('');
      b += panel([[phone ? 12 : 362, phone ? ay : ay], [R0, ay], [R0, ay + h], [phone ? 12 : 330, ay + h]], ink(bars + L(`M0 ${base}H${W}`, 3)), pen(ms.map((m, i) => text(x0 + i * st + (st - 8) / 2, base + 21, m.name.slice(0, phone ? 1 : 3), { f: B, s: phone ? 16 : 15, c: K, a: 'middle' })).join('')) + bubble(phone ? 140 : 530, ay + 58, [`${d.longest.len} days in a row,`, `${fmt(d.totalAll)} since ${Math.min(...d.years)}.`], 18, x0 + 9.2 * st, base - bh(ms[9]) - 6));
      return page(t, W, H, b);
    },
  },
};
