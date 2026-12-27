// The hill in the west, after Lantmäteriet's own heights (data/hojd.json): the square lies at 29.5 m, the library and Folkets hus five to eight metres higher, and Vittangigatan runs along the ridge.
// The town is built flat, as it always was, so that nothing in it moves sideways. When all of it stands, raise() lifts it: things by the ground under them, houses in one piece with a foot of concrete where the ground falls away.
import * as THREE from 'three';
import DATA from '../data/hojd.json';
import { stairLocal, high as stairHigh, TRAPPAN, FONTANEN } from './torget.js';
import { yard, shelf } from './vittplan.js';
import { WALLS, KOL, high as kolHigh } from './kolgrillen.js';
const X0 = -320, Z0 = -70, S = 2, NX = 196, NZ = 186, F = new Float32Array(NX * NZ), LONG = 21567, BANK = 21556, SEA = 29.6;
const sm = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
const raw = (x, z) => { const R = DATA.rows, u = Math.min(R[0].length - 1.001, Math.max(0, (x - DATA.x0) / DATA.step)), v = Math.min(R.length - 1.001, Math.max(0, (z - DATA.z0) / DATA.step)), i = u | 0, j = v | 0, a = sm(u - i) * .5 + (u - i) * .5, b = sm(v - j) * .5 + (v - j) * .5; return mix(mix(R[j][i], R[j][i + 1], a), mix(R[j + 1][i], R[j + 1][i + 1], a), b) - SEA; };
// Vittangigatan from north to south. On its outer side the real ground falls eight metres behind the houses; nobody can go there, so the houses stand on the level of the street
const V = [[-172, -67], [-176, -54], [-188, -18], [-185, 0], [-182, 4], [-171, 20], [-135, 45], [-109, 69], [-94, 82], [-88, 91], [-83, 99], [-68, 120], [-62, 129], [-56, 138], [-36, 168], [-33, 173]];
const street = (x, z) => { let m = 1e9, r = null; for (let i = 0; i + 1 < V.length; i++) { const [a, b] = [V[i], V[i + 1]], u = b[0] - a[0], v = b[1] - a[1], l = Math.hypot(u, v), t = Math.min(1, Math.max(0, ((x - a[0]) * u + (z - a[1]) * v) / l / l)), X = a[0] + u * t, Z = a[1] + v * t, d = Math.hypot(x - X, z - Z); if (d < m) { m = d; r = [X, Z, (z - a[1]) * u - (x - a[0]) * v > 0 ? d : -d]; } } return r; };
// the line of the shops round the square: this side of it is as flat as it is
const EDGE = [[-100, -40], [-93, -20], [-79, -9], [-70.5, -2.6], [-56.7, 12.7], [-61, 24], [-61.5, 27.6], [-41, 48.3], [-44, 62], [-52, 78], [-42, 88], [-10, 84], [70, 84]];
const off = (P, x, z) => { let m = 1e9, s = 0, e = 0; for (let i = 0; i + 1 < P.length; i++) { const [a, b] = [P[i], P[i + 1]], u = b[0] - a[0], v = b[1] - a[1], l = Math.hypot(u, v), q = ((x - a[0]) * u + (z - a[1]) * v) / l, t = Math.min(l, Math.max(0, q)), d = Math.hypot(a[0] + u * t / l - x, a[1] + v * t / l - z); if (d < m - 1e-6) { m = d; s = (z - a[1]) * u - (x - a[0]) * v; e = i === 0 && q < 0 ? -q : i === P.length - 2 && q > l ? q - l : 0; } } return [s > 0 ? m : -m, e]; };
const GARDEN = [WALLS[0][1], WALLS[0][0], WALLS[1][0], WALLS[1][1]];
// the stairs between Fontänen and the bank with the tall house (36 steps), and between Trappan and the church (40)
export const FLIGHTS = [{ a: [-61.5, 21], b: [-79, 37.3], w: 4.6, top: 5.1, rest: [[.42, .5]] }, { a: [-109.8, -24], b: [-116.6, 6], w: 3, top: 5.7, rest: [[.3, .36], [.64, .7]] }];
for (const f of FLIGHTS) { f.l = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]); f.d = [(f.b[0] - f.a[0]) / f.l, (f.b[1] - f.a[1]) / f.l]; const n = f.rest.reduce((s, [a, b]) => s - (b - a), 1); f.at = t => { let q = t; for (const [a, b] of f.rest) q -= Math.max(0, Math.min(t, b) - a); return f.low + (f.top - f.low) * Math.min(1, Math.max(0, q / n)); }; f.loc = (x, z) => { const p = x - f.a[0], q = z - f.a[1]; return [p * f.d[0] + q * f.d[1], -p * f.d[1] + q * f.d[0]]; }; f.to = (s, n) => [f.a[0] + f.d[0] * s - f.d[1] * n, f.a[1] + f.d[1] * s + f.d[0] * n]; }
const make = (x, z) => {
  const [X, Z, d] = street(x, z); let h = Math.max(0, raw(x, z)); if (d > 3) h = mix(h, Math.max(0, raw(X, Z)), sm((d - 3) / 9)); if (z > 184 && x > -40) h = Math.max(h, Math.max(0, raw(x, 184)) * sm((-6 - x) / 20 + 1)); if (d > 0) h *= 1 - sm((d - 50) / 50);
  h *= sm((z + 56) / 28) * (1 - sm((z - 216) / 50)) * (1 - sm((x - 22) / 14)); const [e] = off(EDGE, x, z); h *= sm((e + .5) / 7); return h;
};
export function plan() {
  const G = (i, j) => F[Math.min(NZ - 1, Math.max(0, j)) * NX + Math.min(NX - 1, Math.max(0, i))]; for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) F[j * NX + i] = make(X0 + i * S, Z0 + j * S);
  for (let k = 0; k < 3; k++) { const N = new Float32Array(F.length); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) N[j * NX + i] = (G(i, j) * 4 + (G(i - 1, j) + G(i + 1, j) + G(i, j - 1) + G(i, j + 1)) * 2 + G(i - 1, j - 1) + G(i + 1, j - 1) + G(i - 1, j + 1) + G(i + 1, j + 1)) / 16; F.set(N); }
  each((x, z, h) => { const [g, e] = off(GARDEN, x, z); if (z > 78 && x > -64) h *= g < -.1 ? sm((e - 2) / 16) : 1; return h; }); each(yard); // the garden wall holds the hill back, and so does the one at Vittangiplan
}
const each = f => { for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const x = X0 + i * S, z = Z0 + j * S, h = f(x, z, F[j * NX + i]); F[j * NX + i] = h < .02 ? 0 : h; } };
let up = false; // nothing is raised until the whole town stands
const field = (x, z) => { const s = shelf(x, z); if (s !== null) return s; const u = (x - X0) / S, v = (z - Z0) / S; if (u < 0 || v < 0 || u >= NX - 1 || v >= NZ - 1) return 0; const i = u | 0, j = v | 0, k = j * NX + i, a = F[k], b = F[k + 1], c = F[k + NX], d = F[k + NX + 1]; if (!a && !b && !c && !d) return 0; const p = u - i, q = v - j; return p > q ? a + (b - a) * p + (d - b) * q : a + (d - c) * p + (c - a) * q; }; // the same two triangles as are drawn
const flight = (x, z) => { if (x > -56 || x < -122 || z < -30 || z > 42) return null; for (const f of FLIGHTS) { const [s, n] = f.loc(x, z); if (s >= 0 && s <= f.l && Math.abs(n) <= f.w / 2) return f.at(s / f.l); } return null; };
export const hillY = (x, z) => up ? flight(x, z) ?? field(x, z) : 0;

// how high each house stands: at the level of its door, or on the lowest ground it touches
const LIFT = new Map(), inside = (x, z, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
const wallAt = (P, x, z) => { let m = 1e9; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], u = b[0] - a[0], v = b[1] - a[1], t = Math.min(1, Math.max(0, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v || 1))); m = Math.min(m, Math.hypot(a[0] + u * t - x, a[1] + v * t - z)); } return m; };
export const roofLift = id => LIFT.get(id)?.y || 0;
export function level(MAP, ROOMS) {
  for (const f of FLIGHTS) f.low = field(...f.a);
  for (const b of MAP.buildings) { const [x0, z0, x1, z1] = b.bb; if (x1 < X0 || x0 > 40 || z1 < Z0 || z0 > 270) continue; const g = b.p.flatMap((p, i) => { const q = b.p[(i + 1) % b.p.length], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 3); return Array.from({ length: n }, (_, k) => field(p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n)); }); if (Math.max(...g) < .05) continue;
    const R = ROOMS.filter(R => R.b === b.id), at = R.map(R => field(R.x + R.nx * 2, R.z + R.nz * 2)), zero = [TRAPPAN, FONTANEN, BANK].includes(b.id); LIFT.set(b.id, { b, y: zero ? 0 : at.length ? at.reduce((a, c) => a + c) / at.length : Math.min(...g), type: ['shop', 'shopflats', 'cinema', 'cream'].includes(b.s) }); R.forEach((R, i) => { if (zero && at[i] > 1) R.gone = true; /* the hill covers this door */ else R.y0 = b.id === LONG ? at[i] : LIFT.get(b.id).y; }); }
  // level ground in front of every door and under the room behind it
  for (const R of ROOMS) if (R.y0 !== undefined) each((x, z, h) => { const X = x - R.x, Z = z - R.z; if (X * X + Z * Z > 520) return h; const u = Math.abs(X * R.ux + Z * R.uz), v = X * R.nx + Z * R.nz, o = Math.hypot(Math.max(0, u - 4), Math.max(0, v - 4, -v - 7.5)); return mix(R.y0, h, sm(o / 10)); });
  each(yard);
  // under the long stairs by Fontänen, and where they come up
  each((x, z, h) => { if (x > -62 || x < -112 || z < -12 || z > 40) return h; const [u, n] = stairLocal(x, z); if (u < -1 || u > 48 || n < -3 || n > 9) return h; const o = Math.max(0, -.6 - n, n - 6.8, u - 41.5); return mix(stairHigh(Math.min(41, Math.max(3, u))) - (u < 40.5 ? .3 : 0), h, sm(o / 3)); });
  each((x, z, h) => { if (x > -14 || x < -46 || z < 106 || z > 132) return h; const [u, n] = KOL.S.from(x, z), o = Math.max(0, Math.abs(n) - 2.8, u - KOL.Z); return u < 0 ? h : mix(kolHigh(Math.min(u, KOL.Z)) - (u < KOL.Z - .5 ? .3 : 0), h, sm(o / 2.5)); });
  for (const f of FLIGHTS) each((x, z, h) => { if (Math.abs(x - f.a[0]) > 40 || Math.abs(z - f.a[1]) > 50) return h; const [s, n] = f.loc(x, z), o = Math.hypot(Math.max(0, -s, s - f.l), Math.max(0, Math.abs(n) - f.w / 2 - .4)); return mix(f.at(Math.min(1, Math.max(0, s / f.l))) - (s > .5 && s < f.l - .5 ? .22 : 0), h, sm(o / 3)); });
}
// the lift of a point: the house it belongs to, or the ground under it. free: grows out of the ground, however near the wall
const NEAR = new Map(); function houses(x, z) { const k = Math.floor(x / 6) * 1000 + Math.floor(z / 6); let l = NEAR.get(k); if (!l) { const a = Math.floor(x / 6) * 6, c = Math.floor(z / 6) * 6; NEAR.set(k, l = [...LIFT.values()].filter(({ b }) => a + 6 > b.bb[0] - 3 && a < b.bb[2] + 3 && c + 6 > b.bb[1] - 3 && c < b.bb[3] + 3)); } return l; }
const built = (x, z) => { if (x > -112 && x < -62 && z > -12 && z < 40) { const [u, n] = stairLocal(x, z); return u > 0 && u < 41.3 && n > -.5 && n < 7.2; } if (x > -46 && x < -14 && z > 106 && z < 132) { const [u, n] = KOL.S.from(x, z); return u > -.3 && u < KOL.Z + .1 && Math.abs(n) < 2.75; } return false; }; // the old stairs stand at their true height already
const lift = (x, y, z, free) => { if (x > 40 || z < Z0 || x < X0 || z > 300 || y < -.62 || built(x, z)) return 0; if (!free) for (const H of houses(x, z)) { const d = wallAt(H.b.p, x, z); if (d < (y > 2.45 ? H.type ? 2.75 : .75 : .3) || inside(x, z, H.b.p)) return H.b.id === LONG ? field(x, z) : H.y; } return field(x, z); };

export function raise(W, scene, { segs, lamps, ground, B, onStreet, MAP }) {
  // a foot of concrete under the houses where the ground falls away, and the steps of the two new stairs
  for (const { b, y } of LIFT.values()) if (b.id !== LONG) b.p.forEach((a, i) => { const q = b.p[(i + 1) % b.p.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]), n = Math.max(1, Math.ceil(l / 2)), N = [(q[1] - a[1]) / l, 0, -(q[0] - a[0]) / l]; for (let k = 0; k < n; k++) { const [p, r] = [k / n, (k + 1) / n].map(t => [a[0] + (q[0] - a[0]) * t, a[1] + (q[1] - a[1]) * t]), g = Math.min(field(...p), field(...r)); if (g < y - .03) foot.push([p, r, g - .2, y, N, k * 2 / 3]); } });
  const seen = new Set(), M = new THREE.Matrix4(), walk = o => { if (o.userData.rise) return void o.userData.rise(field); // written on a wall by somebody who stood on the ground
    if (o.isInstancedMesh) { const a = o.instanceMatrix.array, zero = !o.position.x && !o.position.z; if (zero) for (let i = 0; i < a.length; i += 16) { const x = a[i + 12], y = a[i + 13], z = a[i + 14], h = lift(x, y, z, o.geometry.type !== 'PlaneGeometry'); if (!h) continue; a[i + 13] += h; if (y < .12) { const gx = (field(x + 1, z) - field(x - 1, z)) / 2, gz = (field(x, z + 1) - field(x, z - 1)) / 2; a[i + 1] += gx * a[i] + gz * a[i + 2]; a[i + 9] += gx * a[i + 8] + gz * a[i + 10]; } /* what lies flat leans with the hill */ } o.instanceMatrix.needsUpdate = true; o.boundingSphere = null; o.computeBoundingSphere(); return; }
    if (o.position.x || o.position.z) { o.position.y += lift(o.position.x, o.position.y, o.position.z, false); if (!o.matrixAutoUpdate) o.updateMatrix(); return; }
    if (o.isMesh && !seen.has(o.geometry) && o !== ground) { seen.add(o.geometry); const p = o.geometry.attributes.position; if (p && !p.isInterleavedBufferAttribute) { const a = p.array, free = W.grows?.has(o.material); let any = false; for (let i = 0; i < a.length; i += 3) { const h = lift(a[i], a[i + 1], a[i + 2], free); if (h) { a[i + 1] += h; any = true; } } if (any) { p.needsUpdate = true; o.geometry.boundingBox = null; o.geometry.computeBoundingSphere(); } } }
    for (const c of o.children) walk(c); };
  for (const o of scene.children) walk(o);
  for (const s of segs) { const x = (s.ax + s.bx) / 2, z = (s.az + s.bz) / 2, h = lift(x, s.y0 > 2 ? 3 : 0, z, false), g = Math.max(field(s.ax, s.az), field(s.bx, s.bz)); if (!h && !g || s.y0 < -.62) continue; if (s.y0 > .2) s.y0 += h; s.y1 += s.y0 > 2 ? h : Math.max(h, s.y1 < 3 ? g : Math.min(g, h + 3)); }
  W.dens = W.dens.filter(D => field(D.x + D.n[0] * 1.5, D.z + D.n[1] * 1.5) < .6); // the hill covers these windows
  for (const l of lamps) l.y += lift(l.x, l.y, l.z, true);
  { const { put, mesh, wet } = W.paving, p = mesh.geometry.attributes.position; put.forEach((q, i) => { if (wet.includes(q.k) && Math.hypot(field(q.x + 1.5, q.z) - field(q.x - 1.5, q.z), field(q.x, q.z + 1.5) - field(q.x, q.z - 1.5)) > .1) for (let j = 0; j < 4; j++) p.setXYZ(i * 4 + j, q.x, -1, q.z); }); } // water does not stand on a slope
  // the ground itself, sunk a little under the streets so that they lie on top of it
  const T = new Map(), H = (i, j) => { const x = X0 + i * S, z = Z0 + j * S, h = F[j * NX + i]; return h - (h && onStreet(x, z) ? .1 : 0); }, nrm = (i, j) => { const a = F[j * NX + Math.max(0, i - 1)] - F[j * NX + Math.min(NX - 1, i + 1)], b = F[Math.max(0, j - 1) * NX + i] - F[Math.min(NZ - 1, j + 1) * NX + i], l = Math.hypot(a, 2 * S, b); return [a / l, 2 * S / l, b / l]; };
  for (let j = 0; j < NZ - 1; j++) for (let i = 0; i < NX - 1; i++) { const Q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]; if (Q.every(([a, b]) => !F[b * NX + a])) continue; const k = (i >> 5) * 100 + (j >> 5); let t = T.get(k); if (!t) T.set(k, t = { p: [], n: [] }); for (const q of [0, 2, 1, 0, 3, 2]) { const [a, b] = Q[q]; t.p.push(X0 + a * S, H(a, b), Z0 + b * S); t.n.push(...nrm(a, b)); } }
  for (const t of T.values()) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(t.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(t.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(t.p.length / 3 * 2), 2)); const m = new THREE.Mesh(g, ground.material); m.receiveShadow = true; m.matrixAutoUpdate = false; scene.add(m); }
  up = true;
}
const foot = [];
export function feet(Batch, mats, addSeg, scene) { // drawn last, at the height where they belong
  const C = new Batch(), I = new Batch(), ST = new Batch(); for (const [p, r, y0, y1, N, u] of foot) C.quad([r[0], y0, r[1]], [p[0], y0, p[1]], [p[0], y1, p[1]], [r[0], y1, r[1]], u, 0, u + .66, (y1 - y0) / 3, N, [.72, .7, .7]);
  for (const f of FLIGHTS) { const n = Math.round((f.top - f.low) / .145), a = -Math.atan2(f.d[1], f.d[0]), w = f.w, N = 90; let last = -9; const ys = Array.from({ length: N + 1 }, (_, i) => f.at(i / N)), st = [];
    for (let k = 0; k < n; k++) { const h = f.low + (f.top - f.low) * (k + 1) / n; let t = ys.findIndex(y => y >= h - .001) / N; if (t < 0) t = 1; st.push([t, h]); } let t0 = 0, h0 = f.low; for (const [t, h] of [...st, [1, f.top]]) { if (t > t0) { const [x, z] = f.to((t0 + t) / 2 * f.l, 0), c = h === last ? 1.2 : 1.32; last = h; ST.box(x, h - .17, z, (t - t0) * f.l + .03, .34, w, a, [c, c * .97, c * .93]); } t0 = t; h0 = h; }
    for (const s of [-1, 1]) for (let i = 0; i < Math.round(f.l); i++) { const p = i / Math.round(f.l), q = (i + 1) / Math.round(f.l), A = f.to(p * f.l, s * (w / 2 + .1)), D = f.to(q * f.l, s * (w / 2 + .1)), y = f.at(p), Y = f.at(q), L = f.l / Math.round(f.l); C.box((A[0] + D[0]) / 2, (y + Y) / 2 + .02, (A[1] + D[1]) / 2, Math.hypot(L, Y - y) + .03, .5, .24, a, [.95, .93, .9], 1, 0, Math.atan2(Y - y, L)); I.box((A[0] + D[0]) / 2, (y + Y) / 2 + 1.1, (A[1] + D[1]) / 2, Math.hypot(L, Y - y) + .03, .06, .06, a, [.45, .47, .55], 1, 0, Math.atan2(Y - y, L)); if (i % 2 === 0) I.box(A[0], y + .62, A[1], .05, 1, .05, a, [.45, .47, .55]); addSeg(...A, ...D, Math.min(y, Y) - .6, Math.max(y, Y) + 1.1, false); } }
  for (const [b, k] of [[C, 'concrete'], [I, 'dark'], [ST, 'stone']]) if (b.p.length) scene.add(b.mesh(mats[k]));
}
