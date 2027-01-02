// Getting about above the ground: the canopies over the shops, which he can grab from the street and run along, and the rails of the stairs, which he can slide down on his feet.
// Everything here is only sums. What he does with it is in game.js (updJump), how he looks in characters.js.
import { storeWorld, DEEP } from './store.js';
import { stairWorld, high } from './torget.js';
import { FLIGHTS, roofLift } from './hojd.js';
import { KOL, high as kolHigh } from './kolgrillen.js';
import { trenchWorld, T } from './metro.js';
// ---- canopies. A roof is four corners: a and q along the wall, then out over the street
export const roofs = [], LOW = 2.3; const TOP = 3.81; // LOW: no roof lies lower than this over the street
const put = (id, p) => { const xs = p.map(q => q[0]), zs = p.map(q => q[1]); const R = { p, id, bb: [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)], y: null }; roofs.push(R); return R; };
export function addRoof(id, i, a, q, n, d) { const l = Math.hypot(q[0] - a[0], q[1] - a[1]), R = put(id, [a, q, [q[0] + n[0] * d, q[1] + n[1] * d], [a[0] + n[0] * d, a[1] + n[1] * d]]); Object.assign(R, { i, a, q, n, d, l, u: [(q[0] - a[0]) / l, (q[1] - a[1]) / l] }); }
// two canopies that meet round an outer corner get a piece between them, so that you can run round it. draw(corners) puts it there
export function roofCorners(draw) {
  for (const A of [...roofs]) for (const B of roofs) { if (!A.n || !B.n || A.id !== B.id || Math.hypot(A.q[0] - B.a[0], A.q[1] - B.a[1]) > .05 || roofLift(A.id)) continue; const c = A.n[0] * B.n[0] + A.n[1] * B.n[1], out = A.u[0] * B.n[0] + A.u[1] * B.n[1]; if (out < .25 || c < -.4) continue;
    const v = A.q, d = Math.min(A.d, B.d), m = [A.n[0] + B.n[0], A.n[1] + B.n[1]], k = d / (1 + c), P = [v, [v[0] + A.n[0] * d, v[1] + A.n[1] * d], [v[0] + m[0] * k, v[1] + m[1] * k], [v[0] + B.n[0] * d, v[1] + B.n[1] * d]]; put(A.id, P); draw(P, A); }
}
// a roof that leans: four corners with their heights [x, z, h], in the two halves it is drawn in
const lut = (Q, x, z) => { const [p, q, r, s] = Q, H = (a, b, c) => { const d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]), u = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (z - c[1])) / d, v = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (z - c[1])) / d; return [u, v, u * a[2] + v * b[2] + (1 - u - v) * c[2]]; }, A = H(p, r, q), B = H(p, s, r); return A[0] + A[1] <= 1.001 && A[0] > -.001 && A[1] > -.001 ? A[2] : B[2]; };
export function addSlope(id, Q) { addTop(id, Q.map(q => [q[0], q[1]]), Math.max(...Q.map(q => q[2])), true); tops.at(-1).Q = Q; }
// a market tent: four sides that lean up to a point in the middle. a: how it is turned, hu, hv: half of it each way, y0 at the edge and y1 at the top. The cloth gives a little, so his feet are just over it
export function addTent(x, z, a, hu, hv, y0, y1) { const c = Math.cos(a), s = Math.sin(a), q = (u, v) => [x + u * c + v * s, z - u * s + v * c]; addTop('talt', [q(-hu, -hv), q(hu, -hv), q(hu, hv), q(-hu, hv)], y1, true); tops.at(-1).tent = { x, z, c, s, hu, hv, y0: y0 + .06, y1: y1 + .03 }; }
// a roof of any shape that is one flat sheet, leaning: h says how high it is where he stands
export function addLean(id, P, h) { addTop(id, P, Math.max(...P.map(p => h(...p))), true); tops.at(-1).lean = h; }
const spets = (T, x, z) => { const X = x - T.x, Z = z - T.z, k = Math.max(Math.abs(X * T.c - Z * T.s) / T.hu, Math.abs(X * T.s + Z * T.c) / T.hv); return T.y1 - (T.y1 - T.y0) * Math.min(1, k); };
const yAt = (R, x, z) => R.lean ? R.lean(x, z) : R.tent ? spets(R.tent, x, z) : R.Q ? lut(R.Q, x, z) : yOf(R);
const yOf = R => R.y ??= (R.h ?? TOP) + roofLift(R.id);
// the flat roofs of the houses themselves: up on them where the ground behind is high enough, or from a canopy. lip: how far the edge stands up over the tar
const tops = [], LIP = .45; // low: the roof of a bus or a shelter, with nothing standing up round its edge
export function addTop(id, P, h, low = false) { const c = P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) > 0 ? 1 : -1; const R = put(id, P); R.h = low ? h : h - .28; R.lip = low ? 0 : LIP; R.top = 1; if (low) R.low = 1; tops.push(R); P.forEach((a, i) => { const q = P[(i + 1) % P.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]); if (l > 1.2) edges.push({ R, id, a, q, d: 0, l, u: [(q[0] - a[0]) / l, (q[1] - a[1]) / l], n: [(q[1] - a[1]) / l * c, -(q[0] - a[0]) / l * c], bb: [Math.min(a[0], q[0]), Math.min(a[1], q[1]), Math.max(a[0], q[0]), Math.max(a[1], q[1])] }); }); }
const edges = [];
// the hills lifted some of the walls higher than the house: they end at the edge of the roof again, or he would walk into nothing up there
export function trimTops(segs) { for (const s of segs) for (const R of tops) { const q = R.bb, y = yOf(R) + .28; if (s.y1 <= y || s.y1 > y + 3.2 || s.y0 > y - 2 || Math.min(s.ax, s.bx) < q[0] - .1 || Math.max(s.ax, s.bx) > q[2] + .1 || Math.min(s.az, s.bz) < q[1] - .1 || Math.max(s.az, s.bz) > q[3] + .1) continue; if (R.p.some((a, i) => { const b = R.p[(i + 1) % R.p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), o = (x, z) => Math.abs((x - a[0]) * (b[1] - a[1]) - (z - a[1]) * (b[0] - a[0])) / l; return o(s.ax, s.az) < .1 && o(s.bx, s.bz) < .1; })) s.y1 = y; } }
export const allTops = () => ({ tops, edges, yOf });
const inside = (x, z, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
// the roof under somebody whose feet are at height h, or null
export function roofAt(x, z, h) { if (h < LOW) return null; let b = null; best = null; for (const R of roofs) { const q = R.bb; if (x < q[0] || x > q[2] || z < q[1] || z > q[3]) continue; const y = yAt(R, x, z); if (y <= h + .25 && (b === null || y > b) && inside(x, z, R.p)) { b = y; best = R; } } return b === null || !best.lip ? b : b + uppe(best, x, z); }
// the edge that stands up round a roof: he steps up on it, instead of wading through it
let best = null; const uppe = (R, x, z) => { let m = 9; for (let i = 0; i < R.p.length; i++) { const a = R.p[i], b = R.p[(i + 1) % R.p.length], X = b[0] - a[0], Z = b[1] - a[1], L = X * X + Z * Z || 1, t = Math.min(1, Math.max(0, ((x - a[0]) * X + (z - a[1]) * Z) / L)); m = Math.min(m, Math.hypot(x - a[0] - X * t, z - a[1] - Z * t)); } const k = Math.min(1, Math.max(0, (.62 - m) / .3)); return R.lip * k * k * (3 - 2 * k); };
// is it one of the great roofs he stands on, one with an edge round it?
export const pahus = (x, z, h) => roofAt(x, z, h) !== null && !!best.lip;
// the red house by the buses stands half outside the fence: all of its roof is his, but nobody comes down on the far side
export const udda = (x, z, h) => roofAt(x, z, h) !== null && (best.id === 77705 || (best.id === 'lada' && z < -165));
// the lowest roof over somebody with his feet at h: he gets no higher than under it
export function overHead(x, z, h) { let b = Infinity; for (const R of roofs) { const q = R.bb; if (x < q[0] || x > q[2] || z < q[1] || z > q[3]) continue; const y = yAt(R, x, z); if (y > h + .3 && y < b && inside(x, z, R.p)) b = y; } return b; }
// an edge to grab: he stands in the street just outside it and wants in over it (dx, dz)
// y: where he stands, h: how high his feet are just now. From the ground he takes what a jump reaches, and anywhere in the air whatever his hands reach
const HANDS = 2.25; export function ledgeAt(x, z, y, dx, dz, h = y) {
  for (const L of [roofs, edges]) for (const R of L) { if (!R.n) continue; const q = R.bb, low = R.R ? 1 : 2.7, far = R.R?.low ? 1.35 : .95; /* over a bin or a kerb to a shelter */ if (x < q[0] - 1.4 || x > q[2] + 1.4 || z < q[1] - 1.4 || z > q[3] + 1.4 || dx * R.n[0] + dz * R.n[1] > -.35) continue; const px = x - R.a[0], pz = z - R.a[1], in_ = R.R?.tent || R.R?.lean ? .65 + px * R.n[0] + pz * R.n[1] - R.d : 1, top = yAt(R.R || R, x - R.n[0] * in_, z - R.n[1] * in_), o = px * R.n[0] + pz * R.n[1] - R.d, t = px * R.u[0] + pz * R.u[1]; if (o < (R.R ? -.1 : -.5) || o > far || t < .3 || t > R.l - .3 || top - y < low || top - h < -.2 || (top - y > 4.3 && top - h > HANDS)) continue; /* never one that is under his feet */
    const at = k => [R.a[0] + R.u[0] * t + R.n[0] * (R.d + k), R.a[1] + R.u[1] * t + R.n[1] * (R.d + k)]; return { y: top, low: R.R?.low, lip: R.R ? R.R.lip : 0, id: R.id, n: R.n, hang: at(.34), up: at(.2), on: at(-.65) }; }
  return null;
}
// ---- rails, each a row of points from the top and down
// Every rail is there twice, once for each way along it, and the two know of each other (rev)
let rails = null; const length = p => { const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][2] - p[i - 1][2])); return s; };
const both = (L, p, m, o = {}, side) => { const mk = (p, side) => { const s = length(p); return { p, s, ...(side ? { side } : {}), l: s.at(-1), ...o, bb: [Math.min(...p.map(q => q[0])) - m, Math.min(...p.map(q => q[2])) - m, Math.max(...p.map(q => q[0])) + m, Math.max(...p.map(q => q[2])) + m] }; }, A = mk(p, side), B = mk([...p].reverse(), side && [...side].reverse().map(s => -s)); A.rev = B; B.rev = A; B.back = 1; L.push(A, B); };
// where he is on the other one of the two
export const turned = (R, s) => R.l - s;
const row = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
function lay() {
  const L = [], add = p => both(L, p, 1);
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
export function moreRails(find, fountains = [], laid = [], seats = []) { const L = allRails(); for (const p of seats) both(L, p, 1.4, { seat: 1 }); for (const p of laid) both(L, p, 1);
  for (const { x, z, R } of fountains) both(L, Array.from({ length: 33 }, (_, i) => { const a = i / 32 * Math.PI * 2; return [x + Math.sin(a) * (R - .17), .6, z + Math.cos(a) * (R - .17)]; }), 1.4, { loop: 1, c: [x, z, R - .17] }, Array(32).fill(1)); // the rims of the fountains go round and round
  for (const [p, side] of find(L)) both(L, p, 1.4, { town: 1 }, side.slice(0, p.length - 1)); }
export function onRail(R, s) { if (R.loop) s = (s % R.l + R.l) % R.l; let i = 1; while (i < R.s.length - 1 && R.s[i] < s) i++; if (R.loop) { /* a true circle, not its thirty-two corners: they jolted him and the view ten times a second */ const d = R.back ? -1 : 1, a = d * s / R.l * Math.PI * 2, u = Math.sin(a), v = Math.cos(a); return { i: i - 1, x: R.c[0] + u * R.c[2], y: R.p[0][1], z: R.c[1] + v * R.c[2], dx: v * d, dz: -u * d, dy: 0 }; } const a = R.p[i - 1], b = R.p[i], w = R.s[i] - R.s[i - 1] || 1, k = Math.min(1, Math.max(0, (s - R.s[i - 1]) / w)); return { i: i - 1, x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, z: a[2] + (b[2] - a[2]) * k, dx: (b[0] - a[0]) / w, dz: (b[2] - a[2]) / w, dy: (b[1] - a[1]) / w }; }
// the rail he comes down on: close by, at the height of his feet, and he is on his way down along it
export function railAt(x, z, h, vx, vz, held = false) {
  const v = Math.hypot(vx, vz); if (v < 2.5) return null; let best = null; const m0 = held ? 1.3 : .85; let m = m0;
  for (const R of allRails()) { if (R.no) continue; const q = R.bb; if (R.seat || x < q[0] || x > q[2] || z < q[1] || z > q[3]) continue; for (let i = 1; i < R.p.length; i++) { const a = R.p[i - 1], b = R.p[i], w = R.s[i] - R.s[i - 1], ux = (b[0] - a[0]) / w, uz = (b[2] - a[2]) / w, t = (x - a[0]) * ux + (z - a[2]) * uz; if (t < -.5 || t > w || (vx * ux + vz * uz) / v < (R.loop ? 0 : .55)) continue; const o = Math.abs((x - a[0]) * uz - (z - a[2]) * ux), y = a[1] + (b[1] - a[1]) * t / w; if (o < (R.town && !held ? Math.min(m, .3) : R.loop && held && m === m0 ? 1.8 : m) && h > y - (held ? 1.45 : 1) && h < y + 1.1) { m = o; best = { R, s: R.s[i - 1] + Math.max(0, t) }; } } }
  return best && (best.R.loop || best.R.l - best.s > 1.5) ? best : null;
}
// the bench or low wall ahead of him when he runs along it or in over the end of it (a: his way, reach: how far off). s: where he gets on
export function seatAt(x, z, y, dx, dz, reach) {
  let best = null, m = reach; for (const R of allRails()) { if (R.no) continue; if (!R.seat) continue; const q = R.bb; if (x < q[0] - reach || x > q[2] + reach || z < q[1] - reach || z > q[3] + reach) continue; const r = onRail(R, 0); if (r.dx * dx + r.dz * dz < .5) continue; const t = (x - r.x) * r.dx + (z - r.z) * r.dz, s = Math.max(.12, t + .55), p = onRail(R, s), d = Math.hypot(p.x - x, p.z - z), h = p.y - y;
    if (s > R.l - .9 || h < -.6 || h > .95 || d > m || (d > .7 && ((p.x - x) * dx + (p.z - z) * dz) / d < .45)) continue; m = d; best = { R, s }; } return best; }
// the next thing to land on for somebody who leaves a rail at (x, y, z) at speed v and wants to go (dx, dz): another rail, a bench or a fountain, in front of him and going more or less his way. The one that asks least of him
export function nextRail(x, y, z, v, dx, dz, not, tight = false) { // tight: only what lies straight ahead
  let best = null, m = Infinity; for (const R of allRails()) { if (R.no) continue; if (R === not || R === not.rev) continue; const q = R.bb; if (x < q[0] - 9 || x > q[2] + 9 || z < q[1] - 9 || z > q[3] + 9) continue;
    for (let s = R.loop ? 0 : .15; s < R.l - (R.loop ? 0 : R.seat ? .9 : 1.8); s += .45) { const p = onRail(R, s), X = p.x - x, Z = p.z - z, d = Math.hypot(X, Z), T = d / v, along = (p.dx * X + p.dz * Z) / d; if (d < 1.3 || d > 9 || T > .95 || along < (R.loop ? .3 : .45)) continue; const c = (X * dx + Z * dz) / d; if (c < (tight ? .97 : .86) || (tight && along < .85)) continue; const up = (p.y - y) / T + 7.5 * T; if (up > 7.4 || p.y > y + 1.4 || p.y < y - 4) continue; const w = d * .12 + (1 - c) * 14 + (1 - along) * 2; if (w < m) { m = w; best = { R, s, T: Math.max(.2, T), d }; } } } return best; }
// a rail beside him to get up on and stand on: within reach, at the height of a step or a table over his feet, and in front of him (dx, dz) if he is going anywhere
export function railBy(x, z, y, dx, dz, on) {
  let best = null, m = on ? 1.6 : 1.35; for (const R of allRails()) { if (R.no) continue; const q = R.bb; if (R.back || R.seat || x < q[0] - .5 || x > q[2] + .5 || z < q[1] - .5 || z > q[3] + .5) continue; for (let i = 1; i < R.p.length; i++) { const a = R.p[i - 1], b = R.p[i], w = R.s[i] - R.s[i - 1] || 1, ux = (b[0] - a[0]) / w, uz = (b[2] - a[2]) / w, t = Math.min(w, Math.max(0, (x - a[0]) * ux + (z - a[2]) * uz)), X = a[0] + ux * t - x, Z = a[2] + uz * t - z, d = Math.hypot(X, Z), h = a[1] + (b[1] - a[1]) * t / w - y; if (d >= m || h < .35 || h > 1.5) continue; if (d > .25 && (X * dx + Z * dz) / d < (on ? .7 : .2)) continue; m = d; best = { R, s: R.s[i - 1] + t }; } } return best; }
