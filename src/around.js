// The way round cars, benches and fires for those too big to squeeze past them. Works on squares of one metre and only when the straight way is blocked.
import { collide, groundY } from './world.js';
const known = new Map(), p = { x: 0, y: 0, z: 0 }, STEPS = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.42], [1, -1, 1.42], [-1, 1, 1.42], [-1, -1, 1.42]];
export const blocked = (x, z, y, r) => { p.x = x; p.z = z; p.y = y; return collide(p, r, false, 1) && Math.hypot(p.x - x, p.z - z) > .04; };
// what stands there does not move, so every square is only looked at once for each size
const solid = (i, j, y, r) => { const k = `${i},${j},${r},${y < -2 ? 1 : 0}`; let v = known.get(k); if (v === undefined) known.set(k, v = blocked(i, j, y, r)); return v; };
export const forgetWays = () => known.clear();
// can somebody this wide go straight there, down stairs as well? Whatever is within 'near' of the goal does not count
export function lane(a, b, r, near = .5) { const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz); let y = a.y; for (let d = .6; d < l - near; d += .6) { const x = a.x + dx * d / l, z = a.z + dz * d / l; y = groundY(x, z, y); if (blocked(x, z, y, r)) return false; } return true; }
export function around(e, g, dt) {
  const r = e.rad, a = e.p, l = Math.hypot(g.x - a.x, g.z - a.z); if (l > 45 || l < 1.5) return g; if ((e.wt = (e.wt || 0) - dt) > 0) { if (!e.way) return g; if (Math.hypot(e.way.x - a.x, e.way.z - a.z) > .5) return e.way; }
  e.wt = .35; e.way = null; if (lane(a, g, r, 1.6)) return g;
  const X = Math.round(a.x), Z = Math.round(a.z), id = (i, j) => (i - X + 64) * 128 + j - Z + 64, h = (i, j) => Math.hypot(i - g.x, j - g.z), from = new Map([[id(X, Z), null]]), open = [{ i: X, j: Z, y: a.y, c: 0, f: h(X, Z), up: null }], shut = new Set(); let best = open[0], bh = best.f;
  for (let n = 0; open.length && n < 1100; n++) {
    let m = 0; for (let q = 1; q < open.length; q++) if (open[q].f < open[m].f) m = q; const o = open[m]; open[m] = open.at(-1); open.pop(); const k = id(o.i, o.j); if (shut.has(k)) continue; shut.add(k); const w = h(o.i, o.j); if (w < bh) { bh = w; best = o; } if (w < 1.7) break;
    for (const [u, v, c] of STEPS) { const i = o.i + u, j = o.j + v, q = id(i, j), y = groundY(i, j, o.y); if (Math.abs(i - X) > 60 || Math.abs(j - Z) > 60 || shut.has(q) || solid(i, j, y, r) || (u && v && (solid(o.i + u, o.j, y, r) || solid(o.i, o.j + v, y, r)))) continue; const C = o.c + c, old = from.get(q); if (old !== undefined && old !== null && old <= C) continue; from.set(q, C); open.push({ i, j, y, c: C, f: C + h(i, j), up: o }); }
  }
  const way = []; for (let o = best; o; o = o.up) way.push(o); way.reverse(); if (way.length < 2) return g; let to = way[1]; for (let n = Math.min(way.length - 1, 12); n > 1; n--) if (lane(a, { x: way[n].i, z: way[n].j }, r, 0)) { to = way[n]; break; }
  return e.way = { x: to.i, y: to.y, z: to.j };
}
