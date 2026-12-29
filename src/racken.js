// Every rail in town that he can slide on. Nobody lists them: whatever long, thin bar is drawn into the town while it is built is written down here (see Batch.box in world.js), and those that lie at the height of a rail over ground where he can walk, with room over them for somebody standing up, become rails. Pieces that meet are one rail.
let bars = []; export const noteBar = (x, y, z, w, h, d, m) => {
  const e = m.elements, a = w >= d, l = (a ? w : d) / 2, X = e[a ? 0 : 8] * l, Y = e[a ? 1 : 9] * l, Z = e[a ? 2 : 10] * l; if (Math.abs(Y) > l * .7) return; bars.push([x - X, y - Y + h / 2, z - Z, x + X, y + Y + h / 2, z + Z]);
};
export const liftBars = lift => { for (const b of bars) for (const i of [0, 3]) b[i + 1] += lift(b[i], b[i + 1], b[i + 2], false); }; // the hills come afterwards and take the bars with them
const LOW = .62, HIGH = 1.6, STEP = 1.2, D = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]);
// ground(x, z, y), room(x, z, y): nothing in the way of him with his feet at y, walk(x, z, y): can he stand there. old: the rails that are laid by hand
export function findRails({ ground, room, walk, clear }, old) {
  const P = [], taken = old.flatMap(R => { const o = []; for (let i = 1; i < R.p.length; i++) { const a = R.p[i - 1], b = R.p[i], n = Math.max(1, Math.ceil(D(a, b))); for (let k = 0; k <= n; k++) o.push(a.map((v, j) => v + (b[j] - v) * k / n)); } return o; });
  const G = new Map(), cell = (x, z) => (x + 600 >> 1) * 4096 + (z + 600 >> 1), near = (x, z) => { const o = []; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const l = G.get(cell(x + i * 2, z + j * 2)); if (l) o.push(...l); } return o; }, put = q => { const k = cell(q.m[0], q.m[2]); (G.get(k) || G.set(k, []).get(k)).push(q); };
  for (const b of bars) { const l = Math.hypot(b[3] - b[0], b[5] - b[2]), n = Math.max(1, Math.round(l / STEP)); if (l < .5) continue; for (let i = 0; i < n; i++) { const at = k => [b[0] + (b[3] - b[0]) * k / n, b[1] + (b[4] - b[1]) * k / n, b[2] + (b[5] - b[2]) * k / n], a = at(i), c = at(i + 1), m = at(i + .5), u = [(b[3] - b[0]) / l, (b[5] - b[2]) / l], w = l / n;
    /* how high over the ground beside it, on the side where he can stand */ const S = [1, -1].map(s => { let best = null; for (const o of [.6, 1]) { const x = m[0] - u[1] * s * o, z = m[2] + u[0] * s * o, y = ground(x, z, m[1] - 1), h = m[1] - y; if (h > LOW && h < HIGH && walk(x, z, y)) best = 1; } return best; });
    if (!S[0] && !S[1]) continue; if (taken.some(q => D(q, m) < .75 && Math.abs(q[1] - m[1]) < .6)) continue; const q = { a, c, m, u, w, side: S[0] && S[1] ? 0 : S[0] ? 1 : -1 }; P.push(q); put(q); } }
  bars = [];
  // the top one of several bars over each other, and one of two that lie in the same place
  const top = P.filter((q, i) => { q.i = i; return true; }).filter(q => !near(q.m[0], q.m[2]).some(o => o !== q && D(o.m, q.m) < Math.max(.2, o.w / 2) && Math.abs(o.u[0] * q.u[0] + o.u[1] * q.u[1]) > .9 && Math.abs((o.m[0] - q.m[0]) * q.u[1] - (o.m[2] - q.m[2]) * q.u[0]) < .22 && (o.m[1] > q.m[1] + .03 ? o.m[1] < q.m[1] + 1 : o.m[1] > q.m[1] - .03 && o.i < q.i))).filter(q => room(...q.m) && room(...q.a) && room(...q.c));
  G.clear(); for (const q of top) put(q);
  // from piece to piece
  const used = new Set(), out = [], next = (e, d) => { let b = null, m = .55; for (const q of near(e[0], e[2])) { if (used.has(q)) continue; for (const f of [0, 1]) { const s = f ? q.c : q.a, t = f ? q.a : q.c, k = (t[0] - s[0]) / q.w * d[0] + (t[2] - s[2]) / q.w * d[1], g = D(s, e); if (k > .6 && g < m && Math.abs(s[1] - e[1]) < .3 && clear(e, t)) { m = g; b = { q, t, d: [(t[0] - s[0]) / q.w, (t[2] - s[2]) / q.w], f }; } } } return b; };
  for (const q of top) { if (used.has(q)) continue; used.add(q); const p = [q.a, q.c], sides = [q.side, q.side]; let n; let e = q.c, d = q.u; while ((n = next(e, d))) { used.add(n.q); p.push(e = n.t); sides.push(n.f ? -n.q.side : n.q.side); d = n.d; } e = q.a; d = q.u.map(v => -v); while ((n = next(e, d))) { used.add(n.q); p.unshift(e = n.t); sides.unshift(n.f ? n.q.side : -n.q.side); d = n.d; }
    let l = 0; for (let i = 1; i < p.length; i++) l += D(p[i - 1], p[i]); if (l < 2.6) continue; const fall = p[0][1] - p.at(-1)[1], back = () => [[...p].reverse(), [...sides].reverse().map(s => -s)]; if (Math.abs(fall) < l * .1) out.push([p, sides], back()); else out.push(fall > 0 ? [p, sides] : back()); }
  return out;
}
