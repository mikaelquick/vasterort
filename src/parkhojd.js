// Solursparken lies lower than the square, after Lantmäteriet's own heights (data/parken.json): the square is at 29.4 m, the mouth of Solursgången at 24.5 and Soluret at 22.6. So it is uphill all the way from Soluret to Vällingby.
// The heights are put on a grid of flat triangles, and all that lies on the ground is cut along the edges of them (skar), so that everything follows it exactly. hojd.js lifts the town by it, or lowers it.
import DATA from '../data/parken.json';
import { gangLocal, E, bank, kant } from './gangen.js';
const X0 = -24, Z0 = -333, S = 3, NX = 109, NZ = 95, F = new Float32Array(NX * NZ), SEA = 29.4, X1 = X0 + (NX - 1) * S, Z1 = Z0 + (NZ - 1) * S;
const sm = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
const raw = (x, z) => { const R = DATA.rows, u = Math.min(R[0].length - 1.001, Math.max(0, (x - DATA.x0) / DATA.step)), v = Math.min(R.length - 1.001, Math.max(0, (z - DATA.z0) / DATA.step)), i = u | 0, j = v | 0, a = u - i, b = v - j; return mix(mix(R[j][i], R[j][i + 1], a), mix(R[j + 1][i], R[j + 1][i + 1], a), b) - SEA; };
// where it is as flat as it was built: x, z, how far out, how far until it is as it was
const PLAN = [[157, -231.9, 17, 26], [109.7, -163.6, 5.5, 10], [92, -215, 8, 12]];
const make = (x, z) => {
  const [t, s] = gangLocal(x, z), u = s - 10.9, v = t - 65.9; let h = Math.min(6, raw(x, z));
  for (const [a, b, r, q] of PLAN) { const d = Math.hypot(x - a, z - b); if (d < q) h = mix(Math.min(6, raw(a, b)), h, sm((d - r) / (q - r))); }
  if (u > -1) { const w = sm((u - 80) / 25); h *= sm((v - 14 - 45 * w) / (26 + 4 * w)); if (u < 3) h = mix(t < E ? kant(t) : h, h, sm((t - E) / 6)); } // behind the long house: down to the park behind the yard, but Solursgränd stays where it is
  else { const g = s < .9 ? bank(t) : kant(t), o = Math.max(0, -s - 6) / 8; h = mix(g, h * sm((t - 79) / 14), Math.max(sm(o), sm((t - E) / 8))); }
  return h * sm((s + 135) / 35) * sm((X1 - 3 - x) / 36) * sm((z - Z0 - 3) / 36) * sm((x - X0 - 3) / 12) * sm((Z1 - 3 - z) / 6);
};
for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const h = make(X0 + i * S, Z0 + j * S); F[j * NX + i] = Math.abs(h) < .015 ? 0 : h; }
export const inNord = (x, z) => x > X0 && x < X1 && z > Z0 && z < Z1;
export const nord = (x, z) => { if (!inNord(x, z)) return 0; const u = (x - X0) / S, v = (z - Z0) / S, i = u | 0, j = v | 0, k = j * NX + i, a = F[k], b = F[k + 1], c = F[k + NX], d = F[k + NX + 1], p = u - i, q = v - j; return p > q ? a + (b - a) * p + (d - b) * q : a + (d - c) * p + (c - a) * q; };
// level ground in front of a door, under the room behind it and a bit out to the sides. Answers how high it lies
export function jamna(R) { const y = nord(R.x + R.nx * 2, R.z + R.nz * 2); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const X = X0 + i * S - R.x, Z = Z0 + j * S - R.z; if (X * X + Z * Z > 700) continue; const u = Math.abs(X * R.ux + Z * R.uz), v = X * R.nx + Z * R.nz, o = Math.hypot(Math.max(0, u - 6), Math.max(0, v - 7, -v - 10)), k = j * NX + i; if (o < 10) F[k] = mix(y, F[k], sm(o / 10)); } return y; }
const lut = (x, z) => { const a = nord(x - S, z) - nord(x + S, z), b = nord(x, z - S) - nord(x, z + S), l = Math.hypot(a, 2 * S, b); return [a / l, 2 * S / l, b / l]; }; // which way the ground faces
// b: lists of corners as in a Batch, from: only what comes after this corner. Every triangle is cut along the edges of the grid. up: move it too, and turn it with the ground
export function skar(b, from = 0, up = false) {
  const T = { p: b.p.splice(from * 3), n: b.n.splice(from * 3), u: b.u.splice(from * 2), c: b.c.splice(from * 3) }, N = T.p.length / 3, get = i => [T.p[i * 3], T.p[i * 3 + 2], T.p[i * 3 + 1], T.n[i * 3], T.n[i * 3 + 1], T.n[i * 3 + 2], T.u[i * 2], T.u[i * 2 + 1], T.c[i * 3], T.c[i * 3 + 1], T.c[i * 3 + 2]];
  const half = (P, a, c, d, keep) => { const O = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], e = (p[0] * a + p[1] * c - d) * keep, f = (q[0] * a + q[1] * c - d) * keep; if (e >= -1e-9) O.push(p); if ((e > 1e-9 && f < -1e-9) || (e < -1e-9 && f > 1e-9)) { const t = e / (e - f); O.push(p.map((v, k) => v + (q[k] - v) * t)); } } return O.length > 2 ? O : null; };
  const out = (P, on) => { if (!P) return; for (let i = 1; i + 1 < P.length; i++) { const A = [P[0], P[i], P[i + 1]]; if (Math.abs((A[1][0] - A[0][0]) * (A[2][1] - A[0][1]) - (A[1][1] - A[0][1]) * (A[2][0] - A[0][0])) < 1e-7) continue; for (const v of A) { const m = on && up ? lut(v[0], v[1]) : null; b.p.push(v[0], v[2] + (m ? nord(v[0], v[1]) : 0), v[1]); if (m) b.n.push(...m); else b.n.push(v[3], v[4], v[5]); b.u.push(v[6], v[7]); b.c.push(v[8], v[9], v[10]); } } };
  for (let i = 0; i < N; i += 3) { let P = [get(i), get(i + 1), get(i + 2)]; for (const [a, c, d, k] of [[1, 0, X0, 1], [1, 0, X1, -1], [0, 1, Z0, 1], [0, 1, Z1, -1]]) { if (!P) break; out(half(P, a, c, d, -k), false); P = half(P, a, c, d, k); } if (!P) continue;
    const xs = P.map(p => p[0]), i0 = Math.max(0, Math.floor((Math.min(...xs) - X0) / S)), i1 = Math.min(NX - 2, Math.floor((Math.max(...xs) - X0) / S - 1e-9));
    for (let q = i0; q <= i1; q++) { let C = half(P, 1, 0, X0 + q * S, 1); C = C && half(C, 1, 0, X0 + (q + 1) * S, -1); if (!C) continue; const zs = C.map(p => p[1]), j0 = Math.max(0, Math.floor((Math.min(...zs) - Z0) / S)), j1 = Math.min(NZ - 2, Math.floor((Math.max(...zs) - Z0) / S - 1e-9));
      for (let j = j0; j <= j1; j++) { let D = half(C, 0, 1, Z0 + j * S, 1); D = D && half(D, 0, 1, Z0 + (j + 1) * S, -1); if (!D) continue; const k = j * NX + q; if (!F[k] && !F[k + 1] && !F[k + NX] && !F[k + NX + 1]) { out(D, true); continue; } const e = X0 + q * S - Z0 - j * S; out(half(D, 1, -1, e, 1), true); out(half(D, 1, -1, e, -1), true); } } }
  return b;
}
// a big flat thing on the ground in the park: draw it as before, and what was added is cut
export const ligg = (b, draw) => { const from = b.p.length / 3; draw(b); return skar(b, from); };
export function sankMark(ground, THREE) { const g = ground.geometry, I = g.index.array, P = g.attributes.position.array, b = { p: [], n: [], u: [], c: [] }; for (const i of I) { b.p.push(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); b.n.push(0, 1, 0); b.u.push(0, 0); b.c.push(1, 1, 1); } skar(b, 0, true); const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); q.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); g.dispose(); ground.geometry = q; }
