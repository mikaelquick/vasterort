// Getting about above the ground: the canopies over the shops, which he can grab from the street and run along, and the rails of the stairs, which he can slide down on his feet.
// Everything here is only sums. What he does with it is in game.js (updJump), how he looks in characters.js.
import { storeWorld, DEEP } from './store.js';
import { stairWorld, high } from './torget.js';
import { FLIGHTS, roofLift } from './hojd.js';
import { KOL, high as kolHigh } from './kolgrillen.js';
import { trenchWorld, T } from './metro.js';
// ---- canopies. A roof is four corners: a and q along the wall, then out over the street
export const roofs = []; const TOP = 3.81;
const put = (id, p) => { const xs = p.map(q => q[0]), zs = p.map(q => q[1]); const R = { p, id, bb: [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)], y: null }; roofs.push(R); return R; };
export function addRoof(id, i, a, q, n, d) { const l = Math.hypot(q[0] - a[0], q[1] - a[1]), R = put(id, [a, q, [q[0] + n[0] * d, q[1] + n[1] * d], [a[0] + n[0] * d, a[1] + n[1] * d]]); Object.assign(R, { i, a, q, n, d, l, u: [(q[0] - a[0]) / l, (q[1] - a[1]) / l] }); }
// two canopies that meet round an outer corner get a piece between them, so that you can run round it. draw(corners) puts it there
export function roofCorners(draw) {
  for (const A of [...roofs]) for (const B of roofs) { if (!A.n || !B.n || A.id !== B.id || Math.hypot(A.q[0] - B.a[0], A.q[1] - B.a[1]) > .05 || roofLift(A.id)) continue; const c = A.n[0] * B.n[0] + A.n[1] * B.n[1], out = A.u[0] * B.n[0] + A.u[1] * B.n[1]; if (out < .25 || c < -.4) continue;
    const v = A.q, d = Math.min(A.d, B.d), m = [A.n[0] + B.n[0], A.n[1] + B.n[1]], k = d / (1 + c), P = [v, [v[0] + A.n[0] * d, v[1] + A.n[1] * d], [v[0] + m[0] * k, v[1] + m[1] * k], [v[0] + B.n[0] * d, v[1] + B.n[1] * d]]; put(A.id, P); draw(P, A); }
}
const yOf = R => R.y ??= TOP + roofLift(R.id);
const inside = (x, z, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
// the roof under somebody whose feet are at height h, or null
export function roofAt(x, z, h) { if (h < 3) return null; let b = null; for (const R of roofs) { const q = R.bb; if (x < q[0] || x > q[2] || z < q[1] || z > q[3]) continue; const y = yOf(R); if (y <= h + .25 && (b === null || y > b) && inside(x, z, R.p)) b = y; } return b; }
// an edge to grab: he stands in the street just outside it and wants in over it (dx, dz)
export function ledgeAt(x, z, y, dx, dz) {
  for (const R of roofs) { if (!R.n) continue; const q = R.bb; if (x < q[0] - 1.2 || x > q[2] + 1.2 || z < q[1] - 1.2 || z > q[3] + 1.2 || dx * R.n[0] + dz * R.n[1] > -.35) continue; const top = yOf(R), px = x - R.a[0], pz = z - R.a[1], o = px * R.n[0] + pz * R.n[1] - R.d, t = px * R.u[0] + pz * R.u[1]; if (o < -.1 || o > .95 || t < .3 || t > R.l - .3 || top - y < 2.7 || top - y > 4.3) continue;
    const at = k => [R.a[0] + R.u[0] * t + R.n[0] * (R.d + k), R.a[1] + R.u[1] * t + R.n[1] * (R.d + k)]; return { y: top, n: R.n, hang: at(.34), up: at(.2), on: at(-.65) }; }
  return null;
}
// ---- rails, each a row of points from the top and down
let rails = null; const row = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
function lay() {
  const L = [], add = p => { const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][2] - p[i - 1][2])); L.push({ p, s, l: s.at(-1), bb: [Math.min(...p.map(q => q[0])) - 1, Math.min(...p.map(q => q[2])) - 1, Math.max(...p.map(q => q[0])) + 1, Math.max(...p.map(q => q[2])) + 1] }); };
  const on = (f, u0, u1, y, n = 24) => add(row(n, k => { const u = u0 + (u1 - u0) * k, [x, z] = f(u); return [x, y(u), z]; }));
  for (const [n, u] of [[.45, 41], [6.1, 41], [3.275, 22]]) on(u => stairWorld(u, n), u, 3, u => high(u) + .98, 38); // the long stairs by Trappan
  for (const s of [-1.92, 1.92]) on(u => KOL.S.to(u, s), KOL.Z, 0, u => kolHigh(u) + 1.08, 17); // down to Vittangiplan
  for (const f of FLIGHTS) for (const s of [-1, 1]) on(t => f.to(t * f.l, s * (f.w / 2 + .1)), 1, 0, t => f.at(t) + 1.13, 40);
  for (const u of [11.72, 15, 18.28]) on(v => storeWorld(u, v), 9, 25, v => DEEP * (v - 9) / 16 + 1.05, 8); // the escalators at Coop
  for (const s of [4.82, 7.58, -4.82, -7.58]) on(t => trenchWorld(t, s), 0, T.stairs, t => -T.d * t / T.stairs + .98, 6); // and down to the trains
  return rails = L;
}
export const allRails = () => rails || lay();
// the rails that racken.js has found: town, not laid by hand. They want F held, or that he comes down right on them
export function moreRails(find) { const L = allRails(); L.push(...find(L).map(([p, side]) => { const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][2] - p[i - 1][2])); return { p, s, side, l: s.at(-1), town: 1, bb: [Math.min(...p.map(q => q[0])) - 1.4, Math.min(...p.map(q => q[2])) - 1.4, Math.max(...p.map(q => q[0])) + 1.4, Math.max(...p.map(q => q[2])) + 1.4] }; })); }
export function onRail(R, s) { let i = 1; while (i < R.s.length - 1 && R.s[i] < s) i++; const a = R.p[i - 1], b = R.p[i], w = R.s[i] - R.s[i - 1] || 1, k = Math.min(1, Math.max(0, (s - R.s[i - 1]) / w)); return { i: i - 1, x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, z: a[2] + (b[2] - a[2]) * k, dx: (b[0] - a[0]) / w, dz: (b[2] - a[2]) / w, dy: (b[1] - a[1]) / w }; }
// the rail he comes down on: close by, at the height of his feet, and he is on his way down along it
export function railAt(x, z, h, vx, vz, held = false) {
  const v = Math.hypot(vx, vz); if (v < 2.5) return null; let best = null, m = held ? 1.3 : .85;
  for (const R of allRails()) { const q = R.bb; if (x < q[0] || x > q[2] || z < q[1] || z > q[3]) continue; for (let i = 1; i < R.p.length; i++) { const a = R.p[i - 1], b = R.p[i], w = R.s[i] - R.s[i - 1], ux = (b[0] - a[0]) / w, uz = (b[2] - a[2]) / w, t = (x - a[0]) * ux + (z - a[2]) * uz; if (t < -.5 || t > w || (vx * ux + vz * uz) / v < .55) continue; const o = Math.abs((x - a[0]) * uz - (z - a[2]) * ux), y = a[1] + (b[1] - a[1]) * t / w; if (o < (R.town && !held ? Math.min(m, .3) : m) && h > y - (held ? 1.45 : 1) && h < y + 1.1) { m = o; best = { R, s: R.s[i - 1] + Math.max(0, t) }; } } }
  return best && best.R.l - best.s > 1.5 ? best : null;
}
