// Vällingby torg after photographs: the stone stairs between Fontänen and Kulturhuset Trappan, market stalls and strings of bulbs.
// Stair axes: u from the square up the hill along the wall of Fontänen, n from that wall towards Trappan.
import { addTent } from './rorelse.js';
import * as THREE from 'three';
import { rng } from './textures.js';
const O = [-70.5, -2.6], U = [-.6938, .7202], N = [-.7202, -.6938], N0 = .35, N1 = 6.2;
const PROFILE = [[3, 0], [11, 1.85], [13.5, 1.85], [22, 4.2], [30, 4.2], [41, 6.5]], A = PROFILE[0][0], Z = PROFILE.at(-1)[0], MID = (N0 + N1) / 2;
export const TRAPPAN = 77714, FONTANEN = 68149;
export const stairWorld = (u, n) => [O[0] + U[0] * u + N[0] * n, O[1] + U[1] * u + N[1] * n];
export const stairLocal = (x, z) => { const dx = x - O[0], dz = z - O[1]; return [dx * U[0] + dz * U[1], dx * N[0] + dz * N[1]]; };
export const high = u => { for (let i = 1; i < PROFILE.length; i++) { const [a, p] = PROFILE[i - 1], [b, q] = PROFILE[i]; if (u <= b) return p + (q - p) * Math.max(0, u - a) / (b - a); } return 0; };
const near = (x, z) => x > -106 && x < -66 && z > -10 && z < 32;
export const onStair = (x, z, m = 0) => { if (!near(x, z)) return false; const [u, n] = stairLocal(x, z); return u > A - m && u < Z + m && n > N0 - .3 - m && n < N1 + .3 + m; };
// the stairs and the glazed gallery beside them: nothing may be put down here
export const stairTaken = (x, z) => { if (!near(x, z)) return false; const [u, n] = stairLocal(x, z); return u > 0 && u < 44 && n > -.2 && n < (u < 34 ? 13.5 : 7.4); };
export const stairY = (x, z) => onStair(x, z) ? high(stairLocal(x, z)[0]) : 0;
// the way on or off the stairs goes by one of the two ends
export function stairWay(p, g) {
  const a = onStair(p.x, p.z), b = onStair(g.x, g.z); if (a === b) return null; const [q, r] = a ? [p, g] : [g, p], u = stairLocal(q.x, q.z)[0];
  const [x, z] = [[A - 1.2, u - A], [Z + 1.2, Z - u]].map(([e, l]) => { const w = stairWorld(e, MID); return [...w, l + Math.hypot(w[0] - r.x, w[1] - r.z)]; }).sort((c, d) => c[2] - d[2])[0]; return !a && Math.hypot(x - p.x, z - p.z) < 1.4 ? null : { x, z };
}

// Kulturhuset Trappan after the picture from the air and Street View: five white houses in a row up the hill. Every wall follows the outline of the map, so that nothing stands beside the house (hojd.js lifts what does).
// p: corners of the outline that hold up the roof, f: the wall towards the square above the roof of the house in front, y: the roof at its highest corner, which is the first of p
const HUS = [{ p: [0, 1, 16, 17, 18], y: 10 }, { p: [1, 2, 14, 15, 16], f: [1, 16], y: 10.7 }, { p: [3, 4, 12, 13, 14, 2], f: [2, 14], y: 11.3 }, { p: [5, 6, 10, 11, 12, 4], f: [4, 12], y: 12 }, { p: [7, 8, 9, 10, 6], f: [6, 10], y: 13 }];
const OWN = [0, 1, 2, 2, 3, 3, 4, 4, 4, 4, 3, 3, 2, 2, 1, 1, 0, 0, 0, 0], RUTOR = [2, 4, 6, 18, 19], PUTS = [1.9, 1.86, 1.78], SVART = [.5, .48, .5]; // which house each wall of the outline belongs to, and which walls are glass
export const TRAPP_Y = 5.2, trappWall = i => RUTOR.includes(i) ? ['f_trappan', 11, 14] : ['concrete', 3, 3, PUTS]; // the walls up to here are drawn in world.js, with their doors
function buildTrappan(W, B, addSeg) {
  const Q = W.map.buildings.find(b => b.id === TRAPPAN).p, top = (k, i) => { const o = Q[HUS[k].p[0]], x = Q[i][0] - o[0], z = Q[i][1] - o[1]; return HUS[k].y - .1 * (z * .59 - x * .807) - .14 * -(x * .59 + z * .807); };
  const wall = (k, i, j, glass, y0 = TRAPP_Y) => { const a = Q[i], b = Q[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]), [m, vs, us, c] = trappWall(glass ? 2 : 0), n = [(b[1] - a[1]) / l, 0, -(b[0] - a[0]) / l], u = glass ? Math.max(1, Math.round(l / 1.75)) / 8 : l / us, ya = top(k, i), yb = top(k, j), A = [[b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], ya, a[1]], [b[0], yb, b[1]]], T = [[0, y0 / vs], [u, y0 / vs], [u, ya / vs], [0, yb / vs]];
    for (const [d, e, f] of [[0, 1, 2], [0, 2, 3]]) B(m).tri(A[d], A[e], A[f], T[d], T[e], T[f], n, c || [1, 1, 1]);
    B('rooftar').box((a[0] + b[0]) / 2, (ya + yb) / 2 + .02, (a[1] + b[1]) / 2, Math.hypot(l, yb - ya) + .3, .34, .5, -Math.atan2(b[1] - a[1], b[0] - a[0]), SVART, 1, 0, Math.atan2(yb - ya, l)); addSeg(...a, ...b, y0, Math.min(ya, yb)); };
  Q.forEach((_, i) => wall(OWN[i], i, (i + 1) % Q.length, RUTOR.includes(i)));
  HUS.forEach(({ p, f }, k) => { if (f) wall(k, f[1], f[0], true, 6);
    for (const t of THREE.ShapeUtils.triangulateShape(p.map(i => new THREE.Vector2(...Q[i])), [])) { let [a, b, c] = t.map(i => p[i]); const s = (Q[b][0] - Q[a][0]) * (Q[c][1] - Q[a][1]) - (Q[b][1] - Q[a][1]) * (Q[c][0] - Q[a][0]); if (s > 0) [b, c] = [c, b]; const v = i => [Q[i][0], top(k, i) + .12, Q[i][1]], w = i => [Q[i][0] * .2, Q[i][1] * .2]; B('rooftar').tri(v(a), v(b), v(c), w(a), w(b), w(c), [.08, .98, .12], SVART); } });
}

export function buildTorget(W, scene, B, addSeg, addCircle, sign, place) {
  const P = stairWorld, ang = -Math.atan2(U[1], U[0]), r = rng(1972), white = [1.9, 1.86, 1.78], gold = [.95, .72, .3], black = [.5, .48, .5], V3 = (u, y, n) => { const [x, z] = P(u, n); return [x, y, z]; };
  const bx = (k, u, y, n, w, h, d, c, rz = 0) => { const [x, z] = P(u, n); B(k).box(x, y, z, w, h, d, ang, c, 1, 0, rz); }; // w along u, d along n
  // a quad that always faces the way of `hint` (u, y, n)
  const quad = (k, pts, hint, uv = [0, 0, 1, 1], c) => { let q = pts.map(p => V3(...p)); const h = [U[0] * hint[0] + N[0] * hint[2], hint[1], U[1] * hint[0] + N[1] * hint[2]], e = q[1].map((v, i) => v - q[0][i]), f = q[2].map((v, i) => v - q[0][i]), m = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = Math.hypot(...m), s = m[0] * h[0] + m[1] * h[1] + m[2] * h[2] < 0 ? -1 : 1, [u0, v0, u1, v1] = uv, T = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], nn = m.map(v => v / l * s), t = (a, b, d) => s > 0 ? B(k).tri(q[a], q[b], q[d], T[a], T[b], T[d], nn, c || [1, 1, 1]) : B(k).tri(q[a], q[d], q[b], T[a], T[d], T[b], nn, c || [1, 1, 1]); t(0, 1, 2); t(0, 2, 3); };
  const wall = (u0, n0, u1, n1, y1, cam = true) => addSeg(...P(u0, n0), ...P(u1, n1), -.5, y1, cam);

  // ---- the stairs: steps, a landing, the terrace and the last flight up to the square behind
  const stone = [1.5, 1.42, 1.32], w = N1 - N0;
  for (let i = 1; i < PROFILE.length; i++) { const [a, p] = PROFILE[i - 1], [b, q] = PROFILE[i], n = p === q ? Math.ceil((b - a) / 2) : Math.round(Math.abs(q - p) / .15); for (let k = 0; k < n; k++) { const u = a + (b - a) * (k + .5) / n, y = p === q ? p : Math.max(high(a + (b - a) * k / n), high(a + (b - a) * (k + 1) / n)) - .03, s = .9 + (k % 2) * .1; bx('stone', u, y - .3, MID, (b - a) / n + .02, .6, w, stone.map(v => v * s)); } }
  for (let u = A; u < Z; u += 1) { const v = Math.min(Z, u + 1); for (const [n, f] of [[N1 + .06, 1], [N0 - .06, -1]]) if (f > 0 || u > 36) quad('concrete', [[u, -.1, n], [v, -.1, n], [v, high(v), n], [u, high(u), n]], [0, 0, f], [0, 0, .5, 1], [1.2, 1.15, 1.05]); const y = Math.max(high(u), high(v)) + 1; wall(u, N1, v, N1, y, false); wall(u, N0, v, N0, y, false); }
  const rail = (n, u0, u1) => { for (let u = u0; u < u1; u += 1) { const v = Math.min(u1, u + 1), a = high(u), b = high(v), l = Math.hypot(v - u, b - a); bx('dark', (u + v) / 2, (a + b) / 2 + .95, n, l + .03, .06, .06, [1.4, 1.3, 1.2], Math.atan2(b - a, v - u)); if (Math.round(u - u0) % 2 === 0) bx('dark', u, a + .47, n, .05, .95, .05, [1.4, 1.3, 1.2]); } };
  rail(N0 + .1, A, Z); rail(N1 - .1, A, Z); rail(MID, A, 22);

  // ---- the glazed entrance and the gallery that climbs beside the stairs
  const gu = 33.4, gn = N1 + .25, lid = u => high(u) + 2.9; wall(1.6, gn, 1.4, 10.2, 4); wall(1.6, gn, A, N1, 4);
  for (let u = 1.6; u < gu; u += 2) { const v = Math.min(gu, u + 2), a = u < A ? 0 : high(u), b = high(v); quad('f_trappan', [[u, a, gn], [v, b, gn], [v, lid(v), gn], [u, lid(u), gn]], [0, 0, -1], [0, .1, (v - u) / 14, .8]); bx('metal', u, a + 1.45, gn - .03, .08, 2.9, .08, gold); quad('rooftar', [[u, lid(u), gn - .5], [v, lid(v), gn - .5], [v, Math.max(6.95, lid(v) + .4), 14.2], [u, Math.max(5, lid(u) + 1.2), 14.2]], [0, 1, -.2], [0, 0, 1, 3], black); }
  quad('f_trappan', [[1.6, 0, gn], [1.4, 0, 10.2], [1.4, 3.1, 10.2], [1.6, 3.1, gn]], [-1, 0, 0], [0, .1, .26, .85]); bx('rooftar', 1.7, 3.25, 8.2, 1.5, .4, 4.6, black); for (const n of [6.5, 7.7, 8.9, 10.1]) bx('metal', 1.5, 1.55, n, .1, 3.1, .1, gold);
  { const [x, z] = P(.9, 8.3); sign(x, 3.95, z, Math.atan2(-U[0], -U[1]), 4.6, 'TRAPPAN', { fg: '#f4f2ea', font: '70px Spartan', em: .9 }).material.side = 0; W.lamps.push({ x: P(.2, 8.3)[0], y: 2.6, z: P(.2, 8.3)[1], c: 0xffd8a0, i: 14, f: 3 }); }
  // the five houses climb the hill like steps, each with its own sloping black roof and a tall window towards the square
  buildTrappan(W, B, addSeg);
  // shrubs along the glass, two lamps
  for (let u = 4; u < 28; u += 1.5) { const [x, z] = P(u + r() * .6, N1 - .28), s = .24 + r() * .16; B('leaves').geom(new THREE.IcosahedronGeometry(s, 1), new THREE.Matrix4().makeTranslation(x, high(u + .3) + .22, z), [.8, 1, .6]); }
  const bulbs = []; for (const [u, n] of [[2.2, .3], [21.5, N1 - .35], [40.6, .3]]) { const [x, z] = P(u, n), y = high(u); B('dark').cyl(x, y + 1.9, z, .05, .07, 3.8, 6); for (const k of [-1, 1]) { B('dark').box(x + U[0] * k * .25, y + 3.75, z + U[1] * k * .25, .5, .05, .05, ang); bulbs.push([x + U[0] * k * .48, y + 3.95, z + U[1] * k * .48, 1.7]); } W.lamps.push({ x, y: y + 3.7, z, c: 0xff9a45, i: 26, f: u }); }

  // ---- the market: cream tents with flower racks, clothes rails and fruit
  const stall = (x, z, a, kind) => { [x, z] = place(x, z, 2.2); const q = (dx, dz) => [x + dx * Math.cos(a) + dz * Math.sin(a), z - dx * Math.sin(a) + dz * Math.cos(a)], b = (k, dx, y, dz, w, h, d, c, rx = 0) => { const [X, Z] = q(dx, dz); B(k).box(X, y, Z, w, h, d, a, c, 1, rx); }, cream = [1.2, 1.15, 1.02];
    for (const i of [-1.6, 1.6]) for (const j of [-1.3, 1.3]) { b('metal', i, 1.15, j, .06, 2.3, .06); addCircle(...q(i, j), .08, 2); } B('cloth').geom(new THREE.ConeGeometry(2.55, 1, 4, 1, true).rotateY(Math.PI / 4).scale(1, 1, .84), new THREE.Matrix4().makeRotationY(a).setPosition(x, 2.75, z), cream); addTent(x, z, a, 1.803, 1.514, 2.25, 3.25);
    for (const s of [-1, 1]) { b('cloth', 0, 2.14, s * 1.5, 3.5, .26, .03, cream); b('cloth', s * 1.78, 2.14, 0, .03, .26, 3, cream); } b('concrete', 0, 1.15, -1.32, 3.2, 2.1, .03, [1.7, 1.6, 1.4]);
    if (kind === 'kläder') { for (const j of [-.7, .5]) { b('metal', 0, 1.62, j, 2.8, .04, .04); const c = [[.75, .1, .2], [.12, .22, .6], [.85, .8, .7], [.1, .4, .3], [.12, .12, .14], [.9, .55, .1]]; for (let i = -9; i < 10; i++) b('cloth', i * .145, 1.15 + r() * .08, j, .09, .85, .42, c[r() * 6 | 0]); for (const s of [-1, 0, 1]) addCircle(...q(s, j), .3, 1.5); } }
    else { const c = kind === 'blommor' ? [[1.1, .15, .2], [1.15, .5, .75], [1.2, .9, .2], [.7, .3, .9], [1.2, 1.15, 1.1]] : [[1, .3, .12], [1.1, .7, .1], [.35, .75, .2], [.6, .12, .35], [1, .85, .3]]; for (let j = 0; j < 3; j++) { b('planks', 0, .3 + j * .34, -.75 + (2 - j) * .42 - .1, 3, .07, .5, [1.4, 1.1, .8]); for (let i = -6; i < 7; i++) { const C = c[(i + 9 + j * 2) * 3 % 5]; if (kind === 'blommor') { b('leaves', i * .22, .46 + j * .34, -.45 + (1 - j) * .42, .16, .2, .16, [.7, .95, .6]); b('cloth', i * .22, .6 + j * .34, -.45 + (1 - j) * .42, .14, .12, .14, C); } else b('cloth', i * .22, .41 + j * .34, -.45 + (1 - j) * .42, .19, .14, .3, C); } } for (const s of [-1, 0, 1]) addCircle(...q(s, -.35), .55, 1.2); } };
  stall(-40, -28, .78, 'blommor'); stall(-35, -23, .78, 'kläder'); stall(-66, -30, 2.35, 'frukt'); stall(-75.6, -24.7, 2.35, 'kläder'); stall(-22, 40, -.78, 'blommor'); stall(-30, 47, 2.4, 'frukt');
  // café tables with folded red parasols by Åhlénshuset
  for (const p of [[-29, -6], [-26, -9], [-23, -12]]) { const [x, z] = place(...p, 1.2); B('dark').cyl(x, .37, z, .04, .22, .74, 6); B('metal').cyl(x, .75, z, .45, .45, .04, 10, [1, 1, 1]); B('metal').cyl(x, 1.5, z, .025, .025, 2.6, 5); B('cloth').cyl(x, 2.05, z, .05, .24, 1.4, 7, [.95, .08, .16]); addCircle(x, z, .45, 1.6); for (let i = 0; i < 3; i++) { const a = i * 2.1 + r(), X = x + Math.cos(a) * .85, Zz = z + Math.sin(a) * .85; B('metal').box(X, .45, Zz, .4, .04, .4, -a, [.35, .75, .8]); B('metal').box(X + Math.cos(a) * .19, .7, Zz + Math.sin(a) * .19, .04, .46, .4, -a, [.35, .75, .8]); for (const s of [-.16, .16]) B('metal').box(X + Math.cos(a) * s, .22, Zz + Math.sin(a) * s, .04, .44, .34, -a, [.35, .75, .8]); } }
  for (let i = 0; i < 3; i++) r(); // there was a fourth, alone in the middle of the square: the dice are thrown all the same, so that nothing else moves
  // strings of bulbs fan out over the fountains from the corner of Åhlénshuset
  const top = [-33.2, 8.4, .6]; for (const [x, y, z] of [[-52, 5.4, -30], [-66, 5.4, -22], [-64.6, 8.4, 4.4], [-57.4, 8.4, 12], [-30, 5.4, -28]]) { const l = Math.hypot(x - top[0], z - top[2]), n = Math.round(l / 1.15); let last; for (let i = 0; i <= n; i++) { const t = i / n, p = [top[0] + (x - top[0]) * t, top[1] + (y - top[1]) * t - Math.sin(t * Math.PI) * l * .045, top[2] + (z - top[2]) * t]; if (i && i < n) bulbs.push([p[0], p[1] - .1, p[2], .42]); if (last) { const d = Math.hypot(p[0] - last[0], p[2] - last[2]); B('dark').box((p[0] + last[0]) / 2, (p[1] + last[1]) / 2, (p[2] + last[2]) / 2, Math.hypot(d, p[1] - last[1]), .025, .025, -Math.atan2(p[2] - last[2], p[0] - last[0]), [1, 1, 1], 1, 0, Math.atan2(p[1] - last[1], d)); } last = p; } }
  const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.13, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.25, .6) }), bulbs.length); bulbs.forEach(([x, y, z, s], i) => m.setMatrixAt(i, new THREE.Matrix4().makeScale(s, s, s).setPosition(x, y, z))); m.computeBoundingSphere(); scene.add(m);
}
