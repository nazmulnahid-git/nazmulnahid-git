// 7. Blueprint: the path of a request through a multi-tenant platform, drafted as a plan.
import { FACTS, HEADLINE, NAME, ROLE, STACK } from '../../build.mjs';
import { ABOUT, circle, date, fmt, line, n1, para, path, rect, text, tw, weeks } from '../lib.mjs';

const M = 'DMMono-Regular', H1 = 'BigShoulders-Bold';
const sheet = (t, W, H, body, defs = '', css = '') => ({ w: W, h: H, css, defs: `<pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="${t.grid}"/></pattern><marker id="a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0.5L8 4L0 7.5Z" fill="${t.ink}"/></marker>${defs}`, body: rect(0, 0, W, H, t.bg, 6) + rect(10, 10, W - 20, H - 20, 'url(#g)') + rect(10, 10, W - 20, H - 20, 'none', 0, ` stroke="${t.ink}" stroke-width="1.5"`) + body });
const block = (t, x, y, w, h, title, sub = []) => rect(x, y, w, h, t.bg, 0, ` stroke="${t.ink}" stroke-width="1.6"`) + text(x + 12, y + 25, title, { f: H1, s: 20, c: t.ink, ls: 0.01 }) + sub.map((s, i) => text(x + 12, y + 45 + i * 18, s, { f: M, s: 13.5, c: t.pale })).join('');
const arrow = (d, t, extra = '') => path(d, t.ink, 1.6, ` marker-end="url(#a)"${extra}`);

export default {
  name: 'Blueprint',
  light: { bg: '#1c4fb0', grid: '#3565c0', ink: '#ffffff', pale: '#d3e1ff', hot: '#ffe066' },
  dark: { bg: '#0e2a63', grid: '#1b3a79', ink: '#eaf1ff', pale: '#aec5f5', hot: '#ffe066' },
  button(t, l) {
    const w = tw(l.label, 18, H1, 0.02) + 40;
    return { w, h: 40, body: rect(1, 1, w - 2, 38, l.primary ? t.hot : t.bg, 0, ` stroke="${l.primary ? t.hot : t.ink}" stroke-width="1.5"`) + text(w / 2, 26, l.label, { f: H1, s: 18, c: l.primary ? '#0e2a63' : t.ink, a: 'middle', ls: 0.02 }) };
  },
  panels: {
    hero(t, phone, d) {
      const W = phone ? 440 : 880, m = phone ? 28 : 36;
      let body = '', y = phone ? 82 : 100;
      const s = phone ? 58 : 82; if (!phone) body += text(W - m, y, ROLE, { f: M, s: 20, c: t.ink, a: 'end' }); body += text(m, y, NAME, { f: H1, s, c: t.ink, ls: -0.005 }); y += phone ? 36 : 40;
      const h = para(m, y, HEADLINE.join(' '), W - 2 * m, { f: M, s: phone ? 17 : 20, c: t.hot, lh: 1.4 }); body += h.body; y += h.h + (phone ? 6 : 14);
      const css = '.p{offset-rotate:0deg;animation:p 7s linear infinite}@keyframes p{from{offset-distance:0%}to{offset-distance:100%}}@media(prefers-reduced-motion:reduce){.p{display:none}}';
      let route, H;
      if (!phone) {
        const by = y, r1y = by + 44;
        body += block(t, 36, by, 150, 88, 'Visitor', ['any browser']) + block(t, 234, by, 176, 88, 'Custom domain', ['DNS, SSL', 'white-label']) + block(t, 458, by, 164, 88, 'Edge', ['CDN, cache', 'routing']) + block(t, 670, by, 174, 88, 'Tenant router', ['permissions', 'isolation']);
        body += arrow(`M186 ${r1y}H232`, t) + arrow(`M410 ${r1y}H456`, t) + arrow(`M622 ${r1y}H668`, t);
        const b2 = by + 148;
        body += arrow(`M757 ${by + 88}V${b2 - 2}`, t);
        body += rect(22, b2 - 18, 836, 128, 'none', 0, ` stroke="${t.hot}" stroke-width="1.4" stroke-dasharray="8 5"`) + rect(226, b2 - 28, tw('One codebase, many tenants', 14, M) + 14, 20, t.bg) + text(233, b2 - 13, 'One codebase, many tenants', { f: M, s: 14, c: t.hot });
        body += block(t, 670, b2, 174, 92, 'API', ['auth', 'caching']) + block(t, 458, b2, 164, 92, 'Products', ['EzyCourse', 'EzyStudio', 'EzyCommunity']) + block(t, 234, b2, 176, 92, 'Payments', ['Stripe, PayPal', 'webhooks']);
        body += arrow(`M670 ${b2 + 46}H624`, t) + arrow(`M458 ${b2 + 46}H412`, t);
        body += block(t, 36, b2, 150, 92, 'Data', ['MySQL', 'PostgreSQL', 'Redis']) + arrow(`M234 ${b2 + 46}H188`, t);
        route = `M186 ${r1y}H757V${b2 + 46}H111`; y = b2 + 134; 
        const cells = [[FACTS[0][1], FACTS[0][2], 330], ['Working on', 'Ezy products', 0], [FACTS[2][1], FACTS[2][2], 250], ['Drawn', date(d.today), 228]].filter((c) => c[2]);
        let x = m; cells.forEach(([k, v, w]) => { body += rect(x, y, w, 58, t.bg, 0, ` stroke="${t.ink}" stroke-width="1.5"`) + text(x + 12, y + 21, k, { f: M, s: 13, c: t.pale }) + text(x + 12, y + 44, v, { f: M, s: 15.5, c: t.ink }); x += w; });
        H = y + 58 + 36;
      } else {
        const rows = [['Visitor', ['any browser']], ['Custom domain', ['DNS, SSL, white-label']], ['Edge', ['CDN, cache, routing']], ['Tenant router', ['permissions, isolation']], ['API', ['auth, caching']], ['Products', ['EzyCourse, EzyStudio, EzyCommunity']], ['Payments and data', ['Stripe, PayPal, MySQL, Redis']]];
        rows.forEach(([a, b], i) => { const by = y + i * 84; body += block(t, m, by, W - 2 * m, 60, a, b); if (i) body += arrow(`M220 ${by - 24}V${by - 2}`, t); });
        route = `M220 ${y + 60}V${y + 6 * 84}`; y += rows.length * 84 - 2;
        [FACTS[0], FACTS[2]].forEach(([, k, v]) => { body += rect(m, y, W - 2 * m, 54, t.bg, 0, ` stroke="${t.ink}" stroke-width="1.5"`) + text(m + 12, y + 20, k, { f: M, s: 13, c: t.pale }) + text(m + 12, y + 41, v, { f: M, s: 15.5, c: t.ink }); y += 54; });
        H = y + 28;
      }
      body += `<circle class="p" r="5" fill="${t.hot}" style="offset-path:path('${route}')"/>`;
      return sheet(t, W, H, body, '', css);
    },
    about(t, phone) {
      const W = phone ? 440 : 880, m = phone ? 28 : 36; let y = phone ? 62 : 70, body = text(m, y, 'General notes', { f: H1, s: 34, c: t.ink }); y += 38;
      const cw = phone ? W - 2 * m : 388, col = [y, y];
      ABOUT.forEach((a, i) => {
        const c = phone ? 0 : +(i > 3), x = m + c * 420;
        body += circle(x + 13, col[c] - 6, 12.5, t.bg, ` stroke="${t.ink}" stroke-width="1.5"`) + text(x + 13, col[c] - 1, String(i + 1), { f: M, s: 14, c: t.ink, a: 'middle' }) + text(x + 38, col[c] + 1, a.head, { f: H1, s: 21, c: t.hot, ls: 0.01 });
        const p = para(x + 38, col[c] + 25, a.text, cw - 38, { f: M, s: 14, c: t.ink, lh: 1.5 }); body += p.body; col[c] += p.h + 54;
      });
      return sheet(t, W, Math.max(...col) - 8, body);
    },
    stack(t, phone) {
      const W = phone ? 440 : 880, m = phone ? 28 : 36, w = W - 2 * m; let y = phone ? 62 : 70, body = text(m, y, 'Bill of materials', { f: H1, s: 34, c: t.ink }); y += 22;
      const y0 = y, qx = m + 48, tx = m + 226; let rows = '';
      STACK.forEach((g) => {
        const p = para(phone ? qx + 12 : tx + 14, phone ? y + 52 : y + 27, g.items.map((x) => x[0]).join(', '), phone ? w - 72 : w - 226 - 28, { f: M, s: 14.5, c: t.ink, lh: 1.5 });
        const h = phone ? p.h + 46 : Math.max(44, p.h + 24);
        rows += line(m, y, m + w, y, t.ink, 1.2) + text(m + 24, y + 28, String(g.items.length), { f: M, s: 15, c: t.hot, a: 'middle' }) + text(qx + 12, y + 28, g.title, { f: H1, s: 20, c: t.ink, ls: 0.01 }) + p.body; y += h;
      });
      body += rect(m, y0, w, y - y0, t.bg, 0, ` stroke="${t.ink}" stroke-width="1.5"`) + rows + line(qx, y0, qx, y, t.ink, 1.2) + (phone ? '' : line(tx, y0, tx, y, t.ink, 1.2));
      return sheet(t, W, y + (phone ? 28 : 36), body);
    },
    activity(t, phone, d) {
      const W = phone ? 440 : 880, m = phone ? 28 : 36, all = weeks(d), ws = phone ? all.slice(-27) : all, max = Math.max(...ws.map((w) => w.total));
      const x0 = m, x1 = W - m, base = phone ? 300 : 312, tall = 170, st = (x1 - x0) / ws.length;
      let body = text(m, phone ? 62 : 70, 'Section through one year', { f: H1, s: 34, c: t.ink }).replace('one year', phone ? 'six months' : 'one year'), p = `M${x0} ${base}`;
      ws.forEach((w, i) => { const y = base - (w.total / max) * tall; p += `L${n1(x0 + i * st)} ${n1(y)}L${n1(x0 + (i + 1) * st)} ${n1(y)}`; });
      p += `L${x1} ${base}Z`;
      body += `<path d="${p}" fill="url(#h)" stroke="${t.ink}" stroke-width="1.8" stroke-linejoin="round"/>`;
      const pk = ws.findIndex((w) => w.total === max), px = x0 + (pk + 0.5) * st, py = base - tall, left = px > W * 0.6;
      body += line(px, py - 5, px, py - 20, t.hot, 1.4) + text(px + (left ? 6 : -6), py - 27, `${fmt(max)} in the best week`, { f: M, s: 14, c: t.hot, a: left ? 'end' : 'start' });
      // Dimension line for the longest streak
      const idx = (s) => ws.findIndex((w) => w.days.some((k) => k.date === s)), a = Math.max(0, idx(d.longest.from)), b = idx(d.longest.to), sx = x0 + a * st, ex = x0 + (b + 1) * st, dy = base + 26;
      if (b >= 0) { body += line(sx, base + 6, sx, dy + 8, t.hot) + line(ex, base + 6, ex, dy + 8, t.hot) + path(`M${n1(sx)} ${dy}H${n1(ex)}`, t.hot, 1.4); const lab = `${d.longest.len} days without a gap`, lw = tw(lab, 14, M); body += text(Math.min(Math.max((sx + ex) / 2, m + lw / 2), x1 - lw / 2), dy + 24, lab, { f: M, s: 14, c: t.hot, a: 'middle' }); }
      let y = base + 84; const cells = [[fmt(d.total12), 'last 12 months'], ...d.years.map((k) => [fmt(d.yearTotals[k]), `in ${k}`])], cw = (W - 2 * m) / (phone ? 2 : 4);
      cells.slice(0, 4).forEach(([v, k], i) => { const x = m + (phone ? i % 2 : i) * cw, yy = y + (phone ? Math.floor(i / 2) * 70 : 0); body += rect(x, yy, cw, 70, t.bg, 0, ` stroke="${t.ink}" stroke-width="1.5"`) + text(x + 14, yy + 36, v, { f: H1, s: 30, c: t.ink }) + text(x + 14, yy + 57, k, { f: M, s: 13.5, c: t.pale }); });
      return sheet(t, W, y + (phone ? 140 : 70) + (phone ? 28 : 36), body, `<pattern id="h" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="9" fill="${t.bg}"/><path d="M0 0V9" stroke="${t.pale}" stroke-width="1.4"/></pattern>`);
    },
  },
};
