// The yard at Vittangiplan after Street View 2022 and 2026: level ground in front of the white house and round its corner, held in by a high wall of rubble granite with red gates and a band of windows over them.
// The parking behind the house lies on top of the wall, with a railing. Towards the parking the house is a low wall of the same granite, without windows. No canopy on either side.
import * as THREE from 'three';
import { rng, tex } from './textures.js';
export const HUS = 21556, NOROOF = [2, 3]; // the sides of the house that have no canopy
const C = [-64.8, 68.8], R = [C, [-70.4, 73.7], [-66.3, 78], [-62.6, 83.4]], TOP = [6, 6.05, 5.3, 3.9], DEEP = 4.4, CUT = 2.9; // the line of the wall, how high it is held up behind, how wide the shelf behind it is, and how far in the ground below goes on, hidden
const W = [-41.1, 48.3], YARD = [W, C, ...R.slice(1), [-56, 84], [-47, 76], [-40, 60]], sm = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
const inside = (x, z, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
const seg = (a, b, x, z) => { const u = b[0] - a[0], v = b[1] - a[1], l = Math.hypot(u, v), t = Math.min(1, Math.max(0, ((x - a[0]) * u + (z - a[1]) * v) / l / l)); return [Math.hypot(a[0] + u * t - x, a[1] + v * t - z), t]; };
const near = (x, z) => { let m = 1e9, y = 0; for (let i = 0; i < 3; i++) { const [d, t] = seg(R[i], R[i + 1], x, z); if (d < m) { m = d; y = mix(TOP[i], TOP[i + 1], t); } } return [m, y]; }, off = (x, z) => x < -82 || x > -40 || z < 46 || z > 92;
// what the hill would be here (h) → what it is
export function yard(x, z, h) {
  if (off(x, z)) return h; const floor = Math.min(h, mix(.3 + Math.max(0, -52 - x) * .035, h, sm((z - 75) / 8.5))), [d, y] = near(x, z), front = seg(W, C, x, z)[0]; if (inside(x, z, YARD) || Math.min(d, front) < CUT) return floor; if (d < 9 && z < 88 && x < -62) return mix(Math.max(h, y - .05), h, sm((d - DEEP) / 4.5)); return h;
}
// the shelf on top of the wall: its height, or null beside it
const QUADS = (() => { const n = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }, N = [0, 1, 2].map(i => n(R[i], R[i + 1])).map((q, i) => { const m = [(R[i][0] + R[i + 1][0]) / 2, (R[i][1] + R[i + 1][1]) / 2]; return inside(m[0] + q[0] * .5, m[1] + q[1] * .5, YARD) ? [-q[0], -q[1]] : q; }); return { N }; })();
export const IN = QUADS.N; // which way is behind, for each part of the wall
const E = [[-68.35, 65.3], [-74.6, 72.9], [-70.1, 80.4], [-66, 85.8]]; // the back edge of the shelf
export const SHELF = [0, 1, 2].map(i => ({ p: [R[i], R[i + 1], E[i + 1], E[i]], y: [TOP[i], TOP[i + 1], TOP[i + 1], TOP[i]] }));
export function shelf(x, z) { if (x < -75 || x > -62 || z < 65 || z > 86) return null; for (let i = 0; i < 3; i++) if (inside(x, z, SHELF[i].p)) { const a = seg(R[i], R[i + 1], x, z)[1], b = seg(E[i], E[i + 1], x, z)[1]; return mix(TOP[i], TOP[i + 1], (a + b) / 2); } return null; }

export const wallTex = () => { // rubble: every stone its own shape, pale joints between
  const S = 512, r = rng(4711), c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), n = 7, P = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) P.push([(i + .5 + (r() - .5) * .8) * S / n, (j + .5 + (r() - .5) * .8) * S / n, 116 + r() * 52 | 0, r()]);
  const D = g.createImageData(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { let a = 1e9, b = 1e9, k = 0; for (let i = 0; i < P.length; i++) { let u = Math.abs(P[i][0] - x), v = Math.abs(P[i][1] - y); if (u > S / 2) u = S - u; if (v > S / 2) v = S - v; const d = Math.hypot(u, v); if (d < a) { b = a; a = d; k = i; } else if (d < b) b = d; } const e = b - a, q = (y * S + x) * 4, t = P[k][2], w = P[k][3]; let v = e < 3.4 ? [168, 163, 154] : e < 6 ? [44, 40, 52] : [t + w * 14, t + 1, t + 6 - w * 10]; if (e > 6 && e < 12) v = v.map(m => m * .86); D.data.set([...v, 255], q); }
  g.putImageData(D, 0, 0); g.strokeStyle = 'rgba(30,26,38,.45)'; g.lineWidth = 1.4; for (const [x, y] of P) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(x - 12 + r() * 10, y - 8 + i * 6); g.lineTo(x + 2 + r() * 12, y - 12 + i * 6); g.stroke(); } return tex(c); };

export function buildVittplan(B, addCircle, sign) {
  const r = rng(38), len = i => Math.hypot(R[i + 1][0] - R[i][0], R[i + 1][1] - R[i][1]), at = (i, t, d) => [R[i][0] + (R[i + 1][0] - R[i][0]) * t / len(i) - IN[i][0] * d, R[i][1] + (R[i + 1][1] - R[i][1]) * t / len(i) - IN[i][1] * d], ang = i => -Math.atan2(R[i + 1][1] - R[i][1], R[i + 1][0] - R[i][0]);
  // everything is given at its true height and drawn when the hill has risen (drawVittplan)
  const face = (k, i, t0, t1, y0, ya, yb, d, rep, col) => { const a = at(i, t0, d), b = at(i, t1, d), n = [-IN[i][0], 0, -IN[i][1]]; RAW.push([k, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], yb, b[1]], [a[0], ya, a[1]]], [[t0 / rep, y0 / rep], [t1 / rep, y0 / rep], [t1 / rep, yb / rep], [t0 / rep, ya / rep]], n, col]); };
  const bx = (k, i, t, y, d, w, h, D, col, rz = 0) => { const [x, z] = at(i, t, d); RAW.push([k, [x, y, z, w, h, D, ang(i), col, 1, 0, rz]]); };
  for (let i = 0; i < 3; i++) { const l = len(i), T0 = TOP[i], T1 = TOP[i + 1]; if (i) face('granit', i, 0, l, -.5, T0 + .02, T1 + .02, .25, 3.2, [1, 1, 1]); else { face('granit', 0, 0, l, -.5, 3.7, 3.7, .25, 3.2, [1, 1, 1]); face('concrete', 0, 0, l, 3.7, T0, T1, .2, 3, [1.8, 1.76, 1.66]); }
    bx('concrete', i, l / 2, (T0 + T1) / 2 + .06, 0, Math.hypot(l, T1 - T0) + .3, .16, .62, [.62, .6, .62], Math.atan2(T1 - T0, l));
    for (let t = 0; t < l; t += 1.4) { const y = mix(T0, T1, t / l); bx('dark', i, t, y + .6, 0, .06, 1.1, .06, [1.2, 1.35, 1.2]); } for (const h of [.55, 1.12]) bx('dark', i, l / 2, (T0 + T1) / 2 + h, 0, Math.hypot(l, T1 - T0), .06, .06, [1.2, 1.35, 1.2], Math.atan2(T1 - T0, l));
  }
  // the gates, the small door, the band of windows with its awnings, a fan box, a lamp
  const L0 = len(0), red = [.95, .16, .16]; bx('dark', 0, 4.55, 1.5, .27, 3.5, 3.1, .08, [.5, .12, .12]); for (const s of [-.83, .83]) { bx('metal', 0, 4.55 + s, 1.55, .33, 1.6, 2.75, .06, red); for (const y of [.8, 1.6, 2.4]) bx('metal', 0, 4.55 + s, y + .1, .37, 1.4, .04, .03, [.7, .1, .1]); } bx('metal', 0, 1.45, 1.35, .3, 1.05, 2.35, .08, red); bx('dark', 0, 1.05, 1.35, .36, .06, .22, .05);
  bx('dark', 0, L0 / 2, 4.65, .24, L0 - 1, 1.05, .06, [.55, .42, .36]); for (let k = 0; k < 5; k++) bx('metal', 0, 1.15 + k * (L0 - 2.3) / 4, 4.65, .28, 1.02, .85, .05, k === 3 ? [1.7, 1.3, .6] : [.24, .32, .42]); bx('canvas', 0, L0 / 2, 5.38, .55, L0 - .8, .05, .75, [1.05, 1.03, .98], 0);
  bx('metal', 0, 1.7, 3.35, .5, .95, 1.1, .45, [.92, .92, .9]); for (const y of [3.1, 3.62]) { const [x, z] = at(0, 1.7, .74); RAW.push(['dark', [x, y, z, .42, .42, .03, ang(0), [.4, .4, .45]]]); } bx('dark', 0, 4.55, 3.3, .4, .5, .14, .26);
  { const [x, z] = at(0, 6.55, .3); const m = sign(x, 1.9, z, Math.atan2(-IN[0][0], -IN[0][1]), 1.15, 'ÅTERVINNING', { bg: '#eceae2', fg: '#17171d', em: .2 }); m.userData.rise = () => {}; }
  // cages of cardboard and black sacks along the wall
  for (const t of [1.1, 2.7, 4.3]) { const [x, z] = at(1, t, 1.05), a = ang(1), q = (u, v) => [x + u * Math.cos(a) + v * Math.sin(a), z - u * Math.sin(a) + v * Math.cos(a)]; for (const u of [-.6, .6]) for (const v of [-.4, .4]) { const [X, Z] = q(u, v); B('metal').box(X, .9, Z, .05, 1.6, .05, a); } for (const y of [.18, .9, 1.65]) for (const v of [-.4, .4]) { const [X, Z] = q(0, v); B('metal').box(X, y, Z, 1.2, .04, .04, a); } for (let k = 0; k < 6; k++) { const [X, Z] = q((r() - .5) * .8, (r() - .5) * .45), y = .35 + (k >> 1) * .42; if ((k + t | 0) % 3) B('dark').geom(new THREE.IcosahedronGeometry(.27 + r() * .08, 1), new THREE.Matrix4().makeTranslation(X, y, Z), [.5, .5, .58]); else B('planks').box(X, y, Z, .55, .34, .4, r() * 3, [1.5, 1.2, .85]); } addCircle(x, z, .62, 1.7); }
  // the back of the house towards the parking: granite with a dark edge, a bench, a grille, a wooden hatch
  { const p = C, q = [-84.3, 49.6], l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], n = [u[1], -u[0]], a = -Math.atan2(u[1], u[0]), s = (n[0] * (-90 - p[0]) + n[1] * (70 - p[1])) > 0 ? 1 : -1, N = [n[0] * s, n[1] * s], pt = (t, d) => [p[0] + u[0] * t + N[0] * d, p[1] + u[1] * t + N[1] * d], A = pt(0, .16), Z = pt(l, .16);
    RAW.push(['granit', [[A[0], 3.4, A[1]], [Z[0], 3.4, Z[1]], [Z[0], 8, Z[1]], [A[0], 8, A[1]]], [[0, 1], [l / 3.2, 1], [l / 3.2, 2.5], [0, 2.5]], [N[0], 0, N[1]], [1, 1, 1]]); const b = (k, t, y, d, w, h, D, c) => { const [x, z] = pt(t, d); RAW.push([k, [x, y, z, w, h, D, a, c]]); }; b('rooftar', l / 2, 8.1, .12, l + .4, .22, .6, [.55, .52, .55]); b('metal', 19.5, 7.1, .2, 1.3, 1.1, .08, [.6, .68, .74]); for (let k = 0; k < 5; k++) b('dark', 19.5, 6.7 + k * .2, .26, 1.2, .04, .03, [.4, .45, .5]); b('planks', 22.3, 7.25, .2, .6, .6, .08, [.9, .6, .4]); }
}
// what must not be moved by the hill is kept aside, and put there when it has risen
const RAW = [];
export function drawVittplan(Batch, mats, scene, ground, addSeg) {
  for (let i = 0; i < 3; i++) for (const [d, y0, y1, cam] of [[.25, -.5, Math.min(TOP[i], TOP[i + 1]), true], [0, Math.min(TOP[i], TOP[i + 1]) - .7, Math.max(TOP[i], TOP[i + 1]) + 1.1, false]]) addSeg(R[i][0] - IN[i][0] * d, R[i][1] - IN[i][1] * d, R[i + 1][0] - IN[i][0] * d, R[i + 1][1] - IN[i][1] * d, y0, y1, cam);
  const bs = {}; for (const [k, a, uv, n, col] of RAW) { const b = bs[k] ||= new Batch(); if (!uv) { b.box(...a.slice(0, 7), a[7] || [1, 1, 1], ...a.slice(8)); continue; } for (let [i, j, m] of [[0, 1, 2], [0, 2, 3]]) { const [p, q, s] = [a[i], a[j], a[m]], e = q.map((v, w) => v - p[w]), f = s.map((v, w) => v - p[w]), d = (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[0] * f[1] - e[1] * f[0]) * n[2]; if (d < 0) [j, m] = [m, j]; b.tri(a[i], a[j], a[m], uv[i], uv[j], uv[m], n, col); } }
  for (const k in bs) scene.add(bs[k].mesh(mats[k])); RAW.length = 0;
  const g = new THREE.BufferGeometry(), p = []; for (const { p: P, y } of SHELF) for (const t of [[0, 1, 2], [0, 2, 3]]) { let [a, b, c] = t; if ((P[b][0] - P[a][0]) * (P[c][1] - P[a][1]) - (P[b][1] - P[a][1]) * (P[c][0] - P[a][0]) > 0) [b, c] = [c, b]; for (const i of [a, b, c]) p.push(P[i][0], y[i] + .01, P[i][1]); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(p.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3 * 2), 2)); const m = new THREE.Mesh(g, ground.material); m.receiveShadow = true; m.matrixAutoUpdate = false; scene.add(m);
}
