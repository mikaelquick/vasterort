// The streets as they lie on the map: asphalt where cars drive, a kerb of granite and a pavement twelve centimetres higher beside it, zebra crossings where OpenStreetMap has them.
import * as THREE from 'three';
import MAP from '../data/map.json';
import { follow } from './hojd.js';
import { rng, tex, shade } from './textures.js';
import { quadOn } from './gangen.js';
import { hill as hill2, onHill, backLocal, HILL } from './backen.js';
import { areY, areCut, areEdge } from './arevagen.js';
import { onLan, lanY } from './langan.js';
import { kirY } from './bracke.js';
import { ostY } from './oster.js';
import { SKARV } from './bilvag.js';
import { yardRoad } from './solgrand.js';
import { setts, slabTex, kindOf } from './mark.js';
const hill = (x, z) => hill2(x, z) + areY(x, z) + lanY(x, z) + kirY(x, z) + ostY(x, z);
const CELL = .5, N = 1200, H = .12, WALK = 2.3, at = (x, z) => { const i = Math.floor(x / CELL) + N / 2, j = Math.floor(z / CELL) + N / 2; return i < 0 || j < 0 || i >= N || j >= N ? -1 : j * N + i; };
const walk = new Uint8Array(N * N), road = new Uint16Array(N * N);
// how high the pavement is here, and whether this is a street
export const walkY = (x, z) => { const k = at(x, z); return k >= 0 && walk[k] ? H : 0; }; export const onRoad = (x, z) => { const k = at(x, z); return k >= 0 && road[k] > 0; };
const CROSS = [[141.1, -10.9], [-161.1, -62.8], [-175.8, -54.5], [-19.6, -194.1], [-42.8, -216.3], [-123.3, -58.5], [101.3, -55.7], [-55.7, -154.7], [-53, -140.6], [-108.7, 68.7], [-56.5, 137.5], [-181.3, -70.7], [-211.4, -173.3], [-17.4, -176.5], [72, 121.5], [110, 158.8], [106.6, -60.2], [146.5, -14.2], [128.6, 160.6], [127.6, 176.3]];
// the island of pale setts between the lanes of Ångermannagatan, straight down the middle; it opens where people and cars cross
const MID = [[-2.9, -173.7], [66.8, -98.3], [103.9, -58], [143.4, -13.6]], midAt = (x, z) => { let d = 1e9; for (let i = 0; i + 1 < MID.length; i++) { const [a, b] = [MID[i], MID[i + 1]], u = b[0] - a[0], v = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v))), p = a[0] + u * t - x, q = a[1] + v * t - z; d = Math.min(d, p * p + q * q); } return Math.sqrt(d); };
// where two pavements meet at a corner there is asphalt, not a scrap of grass: only grass is painted over, and only close to where streets come together
export function corners(g, px, m) {
  const S = MAP.roads.filter(q => q.k === 'road' && !q.c && q.w > 5), n = new Map(); for (const q of S) q.p.forEach((p, i) => { const k = p.join(), o = n.get(k) || { p, w: 0, n: 0 }; o.n += i && i < q.p.length - 1 ? 2 : 1; o.w = Math.max(o.w, q.w); n.set(k, o); });
  for (const { p, w, n: arms } of n.values()) { if (arms < 3 || Math.abs(p[0]) > 300 || Math.abs(p[1]) > 300) continue; const R = (w / 2 + WALK) * 1.5 + 1.5, N = Math.ceil(R * 2 / m), x0 = Math.round(px(p[0] - R)), z0 = Math.round(px(p[1] - R)), I = g.getImageData(x0, z0, N, N), near = S.flatMap(q => q.p.slice(1).map((b, i) => [q.p[i], b, q.w / 2 + WALK + .1])).filter(([a, b]) => { const k = Math.max(0, Math.min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1))); return Math.hypot(a[0] + (b[0] - a[0]) * k - p[0], a[1] + (b[1] - a[1]) * k - p[1]) < R; }); let hit = 0;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = (j * N + i) * 4; if (I.data[o] < 60) continue; const x = p[0] - R + (i + .5) * m, z = p[1] - R + (j + .5) * m; if (Math.hypot(x - p[0], z - p[1]) > R) continue; let c = 0; for (const [a, b, h] of near) { const l = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1, k = Math.max(0, Math.min(1, ((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / l)); if (Math.hypot(a[0] + (b[0] - a[0]) * k - x, a[1] + (b[1] - a[1]) * k - z) < h) { c = 1; break; } } if (c) { I.data[o] = 0; I.data[o + 1] = 255; I.data[o + 2] = 0; hit = 1; } }
    if (hit) g.putImageData(I, x0, z0); }
}
const LINED = /Ångermanna|Årev|Bergslags|Vällingbyv/;

// ways that meet end to end become one long street, so that the pavement follows round the bends
function chains(skip) {
  const key = p => p.join(), W = MAP.roads.filter(q => q.k === 'road' && !q.c && !skip(q)).map(q => ({ w: q.w, n: q.n || '', p: yardRoad(q).slice() })).filter(q => q.p.length > 1), ends = new Map(); for (const q of W) q.p.forEach(p => ends.set(key(p), (ends.get(key(p)) || 0) + 1));
  for (let i = 0; i < W.length; i++) for (let again = true; again;) { again = false; const a = W[i]; for (let j = i + 1; j < W.length; j++) { const b = W[j]; if (b.w !== a.w) continue; const A0 = key(a.p[0]), A1 = key(a.p.at(-1)), B0 = key(b.p[0]), B1 = key(b.p.at(-1)), one = k => ends.get(k) === 2; if (A1 === B0 && one(A1)) a.p.push(...b.p.slice(1)); else if (A1 === B1 && one(A1)) a.p.push(...b.p.reverse().slice(1)); else if (A0 === B1 && one(A0)) a.p.unshift(...b.p.slice(0, -1)); else if (A0 === B0 && one(A0)) a.p.unshift(...b.p.reverse().slice(0, -1)); else continue; a.n ||= b.n; W.splice(j, 1); again = true; break; } }
  return W;
}
const paving = () => { const r = rng(61), c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#56585a'; g.fillRect(0, 0, 512, 512); for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) { const x = i * 85.33 + (j % 2) * 42.6, col = shade('#a4a5a1', .86 + r() * .2); for (const X of [x, x - 512]) { g.fillStyle = col; g.fillRect(X + 1.5, j * 64 + 1.5, 82, 61); g.fillStyle = 'rgba(255,250,245,.16)'; g.fillRect(X + 1.5, j * 64 + 1.5, 82, 4); } } for (let i = 0; i < 500; i++) { g.fillStyle = r() < .5 ? 'rgba(50,44,58,.22)' : 'rgba(240,235,235,.2)'; g.fillRect(r() * 512, r() * 512, 1 + r() * 3, 1 + r() * 2); } g.strokeStyle = 'rgba(40,34,48,.8)'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { let x = r() * 480, y = r() * 480; g.beginPath(); g.moveTo(x, y); for (let q = 0; q < 5; q++) { x += (r() - .4) * 34; y += (r() - .4) * 34; g.lineTo(x, y); } g.stroke(); } return tex(c); };

// asphalt that was rolled out smooth once: stains, a patch and long cracks. It fits edge to edge
const tar = () => { const r = rng(62), S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), base = '#626567', wrap = (x, y, R, f) => { for (const X of [x, x - S, x + S]) for (const Y of [y, y - S, y + S]) if (X > -R && X < S + R && Y > -R && Y < S + R) f(X, Y); }; g.fillStyle = base; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 34; i++) { const R = 40 + r() * 90, a = Array.from({ length: 11 }, () => .7 + r() * .5), col = shade(base, .92 + r() * .16); wrap(r() * S, r() * S, R * 1.3, (x, y) => { g.fillStyle = col; g.beginPath(); a.forEach((k, j) => g.lineTo(x + Math.cos(j * .571) * R * k, y + Math.sin(j * .571) * R * k)); g.fill(); }); }
  for (let i = 0; i < 2600; i++) { g.fillStyle = shade(base, r() < .5 ? .78 : 1.2); g.fillRect(r() * S, r() * S, 1 + r() * 2.5, 1 + r() * 2); } g.strokeStyle = 'rgba(32,28,40,.8)'; g.lineWidth = 2.4; for (let i = 0; i < 9; i++) { const d = Array.from({ length: 8 }, () => [(r() - .35) * 46, (r() - .4) * 40]); wrap(r() * S, r() * S, 380, (x, y) => { g.beginPath(); g.moveTo(x, y); for (const [u, v] of d) g.lineTo(x += u, y += v); g.stroke(); }); }
  g.fillStyle = shade(base, .82); g.fillRect(600, 380, 170, 110); g.strokeRect(600, 380, 170, 110); return tex(c); };

// keep: no street here at all; clear: no pavement here
export function buildGator(W, scene, B, Batch, { isles, skip, keep: shut, clear: free, sett }) {
  const clear = (x, z) => free(x, z) || areEdge(x, z) || onLan(x, z, .3);
  const keep = (x, z, m) => shut(x, z, m) || areCut(x, z) || (onHill(x, z, 7) && backLocal(x, z)[0] > HILL.end - 1); // the street breaks off behind what blocks it at the foot of the hill
  const quad = quadOn((x, y, z) => [x, y + hill(x, z), z], [1, 0], [0, 1]), UP = [0, 1, 0], roadB = new Batch(), walkB = new Batch(), top = [new Batch(), new Batch(), new Batch()], L = 330, far = p => Math.abs(p[0]) > L || Math.abs(p[1]) > L;
  const fill = (g, a, b, c, d, v) => { const n = Math.ceil(Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), Math.hypot(c[0] - d[0], c[1] - d[1])) / .24), m = Math.ceil(Math.max(Math.hypot(d[0] - a[0], d[1] - a[1]), Math.hypot(c[0] - b[0], c[1] - b[1])) / .24); for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const s = i / n, t = j / m, x = (a[0] + (b[0] - a[0]) * s) * (1 - t) + (d[0] + (c[0] - d[0]) * s) * t, z = (a[1] + (b[1] - a[1]) * s) * (1 - t) + (d[1] + (c[1] - d[1]) * s) * t, k = at(x, z); if (k >= 0) g[k] = !g[k] || g === walk || g[k] === v ? v : 65535; } };
  const list = chains(skip).map((q, id) => {
    const P = []; q.p.forEach((a, i) => { const b = q.p[i + 1]; if (!b) return P.push(a); const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.4)); for (let k = 0; k < n; k++) P.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); });
    const nrm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const M = P.map((p, i) => { const u = nrm(P[Math.max(0, i - 1)], P[Math.max(1, i)]), v = nrm(P[Math.min(P.length - 2, i)], P[Math.min(P.length - 1, i + 1)]), k = Math.max(.6, 1 + u[0] * v[0] + u[1] * v[1]); return [(u[0] + v[0]) / k, (u[1] + v[1]) / k]; });
    return { ...q, id: id + 1, P, off: (i, d) => [P[i][0] + M[i][0] * d, P[i][1] + M[i][1] * d], M };
  });
  // the asphalt. Every street has the same pattern in the same place, so crossings show no seam
  const uv = l => l.map(p => [p[0] / 12, p[1] / 12]), flat = (l, y, c) => quad(roadB, l.map(p => [p[0], y, p[1]]), UP, uv(l), c), tint = [1, 1, 1];
  for (const q of list) { const h = q.w / 2; for (let i = 0; i + 1 < q.P.length; i++) { if (far(q.P[i]) || keep(...q.P[i], h) || keep(...q.P[i + 1], h)) continue; const l = [q.off(i, -h), q.off(i + 1, -h), q.off(i + 1, h), q.off(i, h)]; flat(l, .006, tint); fill(road, ...l, q.id); }
    for (const e of [q.P[0], q.P.at(-1)]) if (!far(e) && !keep(...e, h)) for (let a = 0; a < 8; a++) { const p = k => [e[0] + Math.cos(k * Math.PI / 4) * h, e[1] + Math.sin(k * Math.PI / 4) * h], m = (a + .5) * Math.PI / 4; if (list.filter(o => o.p.some(v => v[0] === e[0] && v[1] === e[1])).length > 1) flat([e, p(a), [e[0] + Math.cos(m) * h, e[1] + Math.sin(m) * h], p(a + 1)], .006, tint); } }
  // kerb and pavement on both sides, broken off where another street comes in, at walls and at stairs down
  let n = 0; const stone = [1.12, 1.1, 1.06], line = (a, b, y0, y1, f, c) => quad(walkB, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], f, [[.02, .02], [.1, .02], [.1, .04], [.02, .04]], c);
  for (const q of list) for (const s of [-1, 1]) {
    const h = q.w / 2, wide = q.w > 5 ? WALK : 0, y = H + (q.id % 5) * .0015; if (!wide) continue; let run = 0;
    const ok = i => { if (i < 0 || i + 1 >= q.P.length || far(q.P[i])) return false; for (const d of [.55, wide * .5, wide]) for (const j of [i, i + 1]) { const p = q.off(j, s * (h + d)), k = at(...p); if (k < 0 || road[k] || keep(...p, 0) || clear(...p)) return false; } const a = q.off(i, s * (h + wide)), b = q.off(i + 1, s * (h + wide)); return (b[0] - a[0]) * (q.P[i + 1][0] - q.P[i][0]) + (b[1] - a[1]) * (q.P[i + 1][1] - q.P[i][1]) > 0; };
    for (let i = 0; i + 1 < q.P.length; i++) {
      const l = Math.hypot(q.P[i + 1][0] - q.P[i][0], q.P[i + 1][1] - q.P[i][1]); if (!ok(i)) { run += l; continue; } n++;
      const e = d => [q.off(i, s * (h + d)), q.off(i + 1, s * (h + d))], [a, b] = e(0), [c, d] = e(.22), [f, g] = e(wide), m = q.M[i], out = [m[0] * s, 0, m[1] * s], back = out.map(v => -v);
      line(a, b, 0, y + .015, back, stone.map(v => v * .8)); quad(walkB, [[a[0], y + .015, a[1]], [b[0], y + .015, b[1]], [d[0], y + .015, d[1]], [c[0], y + .015, c[1]]], UP, [[.02, .02], [.1, .02], [.1, .04], [.02, .04]], stone.map(v => v * (n % 2 ? 1.12 : 1.2)));
      { const P = [c, d, g, f], k = kindOf((c[0] + g[0]) / 2, (c[1] + g[1]) / 2); quad(top[k], P.map(p => [p[0], y, p[1]]), UP, P.map(p => k === 1 ? [(p[0] - p[1]) * .070711, (p[0] + p[1]) * .070711] : k ? [p[0] / 6.4, p[1] / 6.4] : [p[0] / 12, p[1] / 12]), k ? [1, 1, 1] : [1.16, 1.15, 1.13]); } line(f, g, 0, y, out, [.8, .78, .78]);
      const t = [(q.P[i + 1][0] - q.P[i][0]) / l, 0, (q.P[i + 1][1] - q.P[i][1]) / l]; if (!ok(i - 1)) line(a, f, 0, y, t.map(v => -v), stone); if (!ok(i + 1)) line(b, g, 0, y, t, stone); fill(walk, a, b, g, f, 1); run += l;
    } }
  for (let k = 0; k < walk.length; k++) if (road[k]) walk[k] = 0;
  for (const P of isles) quad(walkB, P.map(p => [p[0], .03, p[1]]), UP, P.map(p => [(p[0] + p[1]) * .2526, (p[0] - p[1]) * .2526]), [1, 1, 1]); // between the lanes outside the garage
  // a dashed line down the middle of the bigger streets
  const box = (x, z, dx, dz, l, w, c = [.95, .95, .9]) => { const k = Math.hypot(dx, dz), up = hill(x + dx / k * .5, z + dz / k * .5) - hill(x - dx / k * .5, z - dz / k * .5); B('canvas').box(x, .016 + hill(x, z), z, l, .012, w, -Math.atan2(dz, dx), c, 1, 0, Math.atan(up)); }, zebra = CROSS.map(([x, z]) => { let best = [9, null]; for (const q of list) if (q.w > 4) q.P.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - z); if (i + 1 < q.P.length && d < best[0]) best = [d, q, i]; }); return best[1] && { x, z, q: best[1], i: best[2] }; }).filter(Boolean);
  let pil = 0; for (const q of list) if (LINED.test(q.n) && q.w > 5) { let u = 0; for (let i = 0; i + 1 < q.P.length; i++) { const a = q.P[i], b = q.P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2; if (x > 134 && /Årev/.test(q.n) && !far(a) && road[at(x, z)] > 0) { for (const k of [-.14, .14]) box(x - (b[1] - a[1]) / l * k, z + (b[0] - a[0]) / l * k, b[0] - a[0], b[1] - a[1], l, .1); /* on the side of Kfem two lanes with a dashed line between, and white arrows */ const w = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l], s = w[0] + w[1] < 0 ? 1 : -1, d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; if (!zebra.some(e => Math.hypot(e.x - x, e.z - z) < 7)) { if ((pil++) % 3 === 0) box(x + w[0] * s * 2.9, z + w[1] * s * 2.9, ...d, Math.min(l, 1.9), .1); if (pil % 9 === 4) for (const o of [1.6, 4.2]) { const c = [x + w[0] * s * o, z + w[1] * s * o], P = (t, v) => [c[0] + d[0] * t * s + w[0] * v, .024 + hill(c[0], c[1]), c[1] + d[1] * t * s + w[1] * v]; box(c[0], c[1], ...d, 2.4, .16); for (const T of [[P(2.2, 0), P(1.1, .42), P(1.1, -.42)], [P(1.1, .42), P(2.2, 0), P(1.1, -.42)]]) { const up = (T[1][2] - T[0][2]) * (T[2][0] - T[0][0]) - (T[1][0] - T[0][0]) * (T[2][2] - T[0][2]); if (up > 0) B('canvas').tri(...T, [0, 0], [1, 0], [0, 1], [0, 1, 0], [.95, .95, .9]); } } } continue; } if ((u++) % 3 === 0 && !(Math.abs(z - SKARV) < 3 && x > 66 && x < 99) && !far(a) && !keep(x, z, 3) && road[at(x, z)] === q.id && midAt(x, z) > 5 && !zebra.some(e => Math.hypot(e.x - x, e.z - z) < 4)) box(x, z, b[0] - a[0], b[1] - a[1], Math.min(l, 2.2), .13); } }
  for (const { x, z, q, i } of zebra) { const a = q.P[i], b = q.P[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / l, dz = (b[1] - a[1]) / l; if (keep(x, z, 3)) continue; for (let s = -q.w / 2 + .5; s < q.w / 2; s += 1) box(x - dz * s, z + dx * s, dx, dz, 3, .5); }
  { const midB = new Batch(), S = .8, F = []; for (let i = 0; i + 1 < MID.length; i++) { const a = MID[i], b = MID[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.round(l / S); for (let k = 0; k < m; k++) F.push([a[0] + (b[0] - a[0]) * k / m, a[1] + (b[1] - a[1]) * k / m, (b[0] - a[0]) / l, (b[1] - a[1]) / l]); }
    const open = F.map(([x, z]) => zebra.some(e => Math.hypot(e.x - x, e.z - z) < 5.2) || list.some(q => q.P.some((p, i) => i + 1 < q.P.length && midAt(...p) < 2.4 && Math.hypot(p[0] - x, p[1] - z) < q.w / 2 + 2)) || keep(x, z, 1)), gap = F.map((_, i) => { let d = 9; for (let k = -4; k <= 4; k++) if (open[i + k] !== false) d = Math.min(d, Math.abs(k)); return d; }), wide = i => Math.min(1.35, .3 + gap[i] * .38), top = .1, C = [1.12, 1.1, 1.06];
    for (let i = 0; i + 1 < F.length; i++) if (gap[i] && gap[i + 1]) { const e = (k, s, d) => { const [x, z, u, v] = F[k], w = (wide(k) - d) * s; return [x - v * w, z + u * w]; }, uvm = p => [(p[0] * F[i][2] + p[1] * F[i][3]) / 2.56, (p[1] * F[i][2] - p[0] * F[i][3]) / 2.56], put = (B, l, y, c, t) => quad(B, l.map((p, k) => [p[0], y[k], p[1]]), UP, t || l.map(uvm), c), st = [[.02, .02], [.1, .02], [.1, .04], [.02, .04]];
      put(midB, [e(i, -1, .16), e(i + 1, -1, .16), e(i + 1, 1, .16), e(i, 1, .16)], [top, top, top, top], [1, 1, 1]); for (const s of [-1, 1]) { const a = e(i, s, 0), b = e(i + 1, s, 0), t = F[i], out = [-t[3] * s, 0, t[2] * s]; put(walkB, [a, b, e(i + 1, s, .17), e(i, s, .17)], [top, top, top, top].map(y => y + .012), C, st); line(a, b, 0, top + .012, out, C.map(v => v * .8)); }
      for (const [k, o] of [[i, i - 1], [i + 1, i + 2]]) if (!gap[o]) line(e(k, -1, 0), e(k, 1, 0), 0, top + .012, [F[k][2] * (o < k ? -1 : 1), 0, F[k][3] * (o < k ? -1 : 1)], C); fill(walk, e(i, -1, 0), e(i + 1, -1, 0), e(i + 1, 1, 0), e(i, 1, 0), 1); }
    for (let k = 0; k < walk.length; k++) if (walk[k]) road[k] = 0;
    scene.add(...midB.tiles(new THREE.MeshLambertMaterial({ map: setts(), vertexColors: true }), false)); }
  // where the hollow of Årevägen begins, one half of a piece knows how deep it lies and the other is let down later: once it is cut small, every corner is put right by itself
  const skarv = (b, y) => { const p = b.p; for (let i = 0; i < p.length; i += 3) if (Math.abs(p[i + 2] - SKARV) < 4 && p[i] > 66 && p[i] < 99) p[i + 1] = y + hill(p[i], p[i + 2]); return b; };
  const asphalt = tar(); [asphalt, slabTex(), sett].forEach((map, i) => scene.add(...skarv(follow(top[i]), H + .003).tiles(new THREE.MeshLambertMaterial({ map, vertexColors: true }), false)));
  scene.add(...skarv(follow(roadB), .006).tiles(new THREE.MeshLambertMaterial({ map: asphalt, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), false), ...walkB.tiles(new THREE.MeshLambertMaterial({ map: paving(), vertexColors: true }), false)); return n;
}
