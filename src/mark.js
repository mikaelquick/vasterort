// The ground of the town, street by street as it lies there, after Street View: smooth slabs in Pajalagatan and Vännäsgången, small stones laid in arcs on the squares, and pale bands that swing through Vällingbygången.
// The stones on the squares lie in circles round the same points as the paving circles, so the rows meet the rings. The streets are strips over the ground from wall to wall; the houses stand on their edges.
import * as THREE from 'three';
import { rng, tex, penOf, shade, stone, moss, wear, TONES } from './textures.js';
const C = Math.SQRT1_2, INK = '#322b3c', TAU = Math.PI * 2;
// p along Pajalagatan, q across it (towards Ångermannagatan)
export const pq = (x, z) => [(x + z) * C, (x - z) * C], xzOf = (p, q) => [(p + q) * C, (p - q) * C];
// strips: [kind, from p, to p, from q, to q, runs along p?, how wide the picture is, how long before it repeats]
const PAJ = 10.6, VAN = 9.4, VBG = 8.8, STEP = 10, SWING = 17;
export const STRIPS = [['paj', -22.5, 116.6, 49, 49 + PAJ, 1, PAJ, STEP], ['van', 116.6, 116.6 + VAN, -29, 60, 0, VAN, STEP], ['vbg', 65.6, 65.6 + VBG, -23, 49, 0, VBG, SWING], ['vbg', 74.4, 117.4, -30, -22.2, 1, VBG, SWING]];
export const markAt = (x, z) => { const [p, q] = pq(x, z), s = STRIPS.find(s => p > s[1] && p < s[2] && q > s[3] && q < s[4]); return s ? s[0] : null; };
// what lies on the ground round the squares, after Street View 2022 to 2026: smooth slabs in rust and grey along the shops in Ångermannagatan and round the corner to Vittangigatan, dark setts with pale arcs along the wall at Vittangiplan, asphalt where cars and bins stand, and lawns with a clean edge everywhere else
const hit = (x, z, P) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
export const SLABS = [[[31, -116], [113, -27], [103, -16], [125, 8], [140, 35], [160, 90], [108, 143], [118, 155], [150, 128], [183, 98], [172, 55], [162, 19], [148, -10], [106, -60], [51, -116], [40, -127]], [xzOf(-40, 117), xzOf(-40, 131), xzOf(62, 131), xzOf(70, 117)]];
const YARDS = [[[-72, 62], [-30, 45], [-28, 60], [6, 92], [-10, 108], [26, 146], [8, 148], [-34, 102], [-60, 92]], [[-120, 28], [-100, 22], [-64, 62], [-72, 92], [-81, 91.5], [-88, 84.5], [-104, 70], [-116, 50]], [[-137, -56], [-112, -43], [-92, -42], [-98, -20], [-112, 0], [-118, 0], [-112, -38], [-150, -46]], /* where the pavement bends at Vittangiplan */ [[-98.5, 82.6], [-93.5, 87.6], [-97.5, 91.5], [-102.5, 86.5]]];
const VIT = [[-47, 91], [-36, 84], [16, 136], [8, 150]], LANE = [[-152, 29], [-133.1, 41.9], [-106.4, 66.1], [-104, 63], [-120.4, 49.6], [-106.5, 34.6], [-112.6, 29.2], [-123.5, 43.4], [-147.8, 24.9]]; // LANE: between the library and Tegelhögen, and the pavement in front of them
export const inSlabs = (x, z) => SLABS.some(P => hit(x, z, P)), kindOf = (x, z) => inSlabs(x, z) ? 1 : hit(x, z, VIT) || hit(x, z, LANE) ? 2 : 0;
export const slabbed = (x, z) => ['paj', 'van'].includes(markAt(x, z)) || inSlabs(x, z);
// the picture that tells the ground what to be: red grass, green asphalt, blue small stones, green and blue together slabs. before: the lawns and the foot of every house. after: over the streets
export const under = (fill, line, houses, town) => { fill('#ff0000', town); for (const P of houses) line('#00ff00', P, 5); for (const P of YARDS) fill('#00ff00', P); };
export const over = fill => { for (const P of SLABS) fill('#00ffff', P); fill('#0000ff', VIT); fill('#0000ff', LANE); };
const page = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
// ---- small stones in circles round the given points. One period in y, and in x too if wrap; pale(R) says where the light band goes
function arcs(at, w, h, k, seed, wrap, pale) {
  const [c, g] = page(Math.round(w * k), Math.round(h * k)), r = rng(seed), p = penOf(g, r, .8), s = .172, far = Math.hypot(w, h), all = []; g.fillStyle = '#36363c'; g.fillRect(0, 0, c.width, c.height);
  for (const [i, [x, y]] of at.entries()) for (const a of wrap ? [-1, 0, 1] : [0]) for (const b of [-1, 0, 1]) all.push([x + a * w, y + b * h, i, a, b]);
  for (const [i, [cx, cy]] of at.entries()) for (let n = 0; n * s < far; n++) { const R = n * s, m = Math.max(1, Math.round(TAU * R / .185)), hue = pale && pale(R); for (let j = 0; j < m; j++) {
    const a = (j + (n % 2) * .5) / m * TAU, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; if (y < -.2 && !wrap && (x < -.3 || x > w + .3)) continue; let near = 1; for (const q of all) if ((q[2] !== i || q[3] || q[4]) && Math.hypot(q[0] - x, q[1] - y) < R - .06) { near = 0; break; } if (!near) continue; if (!wrap && (x < -.2 || x > w + .2)) continue;
    const X = wrap ? (x % w + w) % w : x, Y = (y % h + h) % h, o = r(), sd = r() * 1e6, base = shade(hue ? ['#d9cfbd', '#e0d7c6', '#cfc4b2'][r() * 3 | 0] : o < .02 ? '#9a9890' : TONES[r() * 6 | 0], (hue ? .92 : .88) + r() * .2), W = (m > 1 ? TAU * R / m : .19) - .02;
    for (const dx of wrap && X < .25 ? [0, w] : wrap && X > w - .25 ? [0, -w] : [0]) for (const dy of Y < .25 ? [0, h] : Y > h - .25 ? [0, -h] : [0]) { const z = rng(sd), px = (X + dx) * k, py = (Y + dy) * k; stone(g, z, px, py, W * k, (s - .021) * k, base, a + Math.PI / 2 + (o > .96 ? (z() - .5) * .3 : 0), 1.2); wear(g, p, z, px, py, .16 * k, base); if (z() < .035) moss(p, z, px + .1 * k, py + .1 * k, 8); }
  } }
  return c;
}
// ---- slabs. f(x, y) gives colour and size of the slab at a place across the street: rows are [from, to, length, colours]
function slabs(w, k, seed, rows, cross) {
  const [c, g] = page(Math.round(w * k), STEP * k), r = rng(seed), p = penOf(g, r, 1); g.fillStyle = '#383a40'; g.fillRect(0, 0, c.width, c.height);
  const one = (x, y, a, b, col) => { const t = shade(col, .9 + r() * .19), o = r(); for (const dy of y + b > STEP ? [0, -STEP] : [0]) { const X = x * k + 1.2, Y = (y + dy) * k + 1.2, A = a * k - 2.4, B = b * k - 2.4; g.fillStyle = t; g.fillRect(X, Y, A, B); g.fillStyle = shade(col, 1.16); g.fillRect(X, Y, A, 2.5); g.fillRect(X, Y, 2.5, B); g.fillStyle = shade(col, .74); g.fillRect(X, Y + B - 3, A, 3); g.fillRect(X + A - 3, Y, 3, B); }
    if (y + b > STEP) return; const X = x * k, Y = y * k, A = a * k, B = b * k; p.box(X + 1, Y + 1, A - 2, B - 2, 1.1, 'rgba(38,31,46,.75)', 0); for (let i = 0; i < 5; i++) p.dot(X + r() * A, Y + r() * B, .7 + r() * .9, shade(col, r() < .5 ? .72 : 1.25));
    if (o < .05) p.crack(X + A * .5, Y + B * .5, Math.min(A, B) * .7, INK); else if (o < .1) p.hatch(X + A * .55, Y + B * .3, A * .4, B * .6, 7, 1, INK, .35); else if (o < .15) { g.fillStyle = '#3a323f'; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + 13 + r() * 14, Y); g.lineTo(X, Y + 13 + r() * 14); g.fill(); moss(p, r, X + 8, Y + 8, 14); } if (r() < .16) moss(p, r, X + (r() < .5 ? 0 : A), Y + B * r(), 11); };
  for (const [a, b, wide, len, cols, lie] of rows) { const n = Math.max(1, Math.round((b - a) / wide)), wd = (b - a) / n; for (let i = 0; i < n; i++) { const m = Math.round(STEP / len), l = STEP / m, off = lie ? 0 : (i % 2) * l / 2; for (let j = 0; j < m; j++) { const y = j * l + off, q = cross && cross(a + (i + .5) * wd, (y + l / 2) % STEP); one(a + i * wd, y, wd, l, q || cols[r() * cols.length | 0]); } } }
  // where water has run and nobody has scrubbed
  for (let i = 0; i < 9; i++) { g.globalAlpha = .07; g.fillStyle = '#1c1624'; const x = r() * c.width, y = c.height * (.2 + r() * .6), R = k * (.4 + r() * .5); g.beginPath(); g.ellipse(x, y, R, R * 1.6, r(), 0, TAU); g.fill(); } g.globalAlpha = 1; return c;
}
const DARK = ['#5c6468', '#565e62', '#646b6e'], RUST = ['#84685e', '#8c6f64', '#7c6159'], PALE = ['#9a9f9d', '#a3a7a4', '#929795'], EDGE = ['#aeb1aa', '#a5a9a3'];
const pajala = () => slabs(PAJ, 190, 311, [[0, 2.4, .4, .4, DARK, 1], [2.4, 3.1, .35, .5, RUST, 1], [3.1, 3.8, .7, .5, DARK, 1], [3.8, 4.15, .35, 1, EDGE, 1], [4.15, 6.55, .4, 1.25, PALE], [6.55, 6.9, .35, 1, EDGE, 1], [6.9, 7.6, .7, .5, DARK, 1], [7.6, 8.3, .35, .5, RUST, 1], [8.3, PAJ, .383, .4, DARK, 1]], (x, y) => y < .5 && x > 3.1 && x < 7.6 ? EDGE[0] : y >= 5 && y < 5.5 && (x < 2.4 || x > 8.3) ? RUST[0] : null);
const vannas = () => slabs(VAN, 190, 322, [[0, 2.5, .625, .625, ['#50565b', '#4a5055', '#585d61']], [2.5, 3.1, .6, .625, ['#979b99', '#a0a4a1'], 1], [3.1, 6.1, .6, .625, ['#7b6a68', '#82706c', '#746362']], [6.1, 6.7, .6, .625, ['#979b99', '#a0a4a1'], 1], [6.7, VAN, .675, .625, ['#50565b', '#4a5055', '#585d61']]], (x, y) => y < .6 && x > 3.1 && x < 6.1 ? '#9b9f9c' : null);
// ten metres before it repeats, both ways: fields of rust between bands of grey
let slab; export const slabTex = () => slab ||= tex(slabs(STEP, 128, 355, [[0, 1, .5, .5, PALE, 1], [1, 5, .5, .5, RUST, 1], [5, 6, .5, .5, DARK, 1], [6, STEP, .5, .5, RUST, 1]], (x, y) => y < 1 ? PALE[(x * 7 | 0) % 3] : y > 5 && y < 6 && x > 1 ? DARK[(x * 5 | 0) % 3] : null));
export const LAT = [10.9, 19.4]; // the grid of the paving circles, see world.js
export const arcTex = () => tex(arcs([[0, 0], [5.45, 9.7]], ...LAT, 188, 333, true));
const swing = () => arcs([[-1.4, 0], [VBG + 1.4, SWING / 2]], VBG, SWING, 188, 344, false, R => (R > 5.9 && R < 6.85) || (R > 2.2 && R < 2.75));
export function buildMark(W, scene) {
  const map = { paj: pajala(), van: vannas(), vbg: swing() }, geo = {};
  for (const [k, p0, p1, q0, q1, along, w, l] of STRIPS) { const G = geo[k] ||= { p: [], u: [], n: [], i: [] }, b = G.p.length / 3; for (const [p, q] of [[p0, q0], [p1, q0], [p1, q1], [p0, q1]]) { const [x, z] = xzOf(p, q); G.p.push(x, .01, z); G.n.push(0, 1, 0); G.u.push((along ? q - q0 : p - p0) / w, (along ? p : q) / l); } G.i.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  for (const k in geo) { const G = geo[k], g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(G.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(G.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(G.u, 2)); g.setIndex(G.i); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex(map[k]), polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })); m.receiveShadow = true; m.name = 'mark-' + k; scene.add(m); }
}
// ---- pale setts in straight rows, 2.56 metres before they repeat: the island in the middle of Ångermannagatan and the light bands
let pale; export function setts() {
  if (pale) return pale; const S = 512, n = 14, k = S / n, [c, g] = page(S, S), r = rng(377), p = penOf(g, r, .8); g.fillStyle = '#5b5360'; g.fillRect(0, 0, S, S);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + (j % 2) * .5) * k, y = (j + .5) * k, base = shade(['#cfc5b4', '#d8cebc', '#c4baac', '#cabfb0'][r() * 4 | 0], .9 + r() * .16), sd = r() * 1e6; for (const X of x < k ? [x, x + S] : [x]) { const z = rng(sd); stone(g, z, X, y, k - 5, k - 5, base, 0, 1.3); wear(g, p, z, X, y, k, base); if (z() < .05) moss(p, z, X + k / 2, y + k / 2, 8); } }
  return pale = tex(c);
}
// pale bands that swing over the setts by the ramp in Solursgången and over the pavement along the T-banehuset: [x, z, inner radius, outer radius]
const along = (a, b, side, from, step) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], out = []; for (let t = from, i = 0; t < l; t += step, i++) { const s = i % 2 ? side : -side; out.push([a[0] + d[0] * t - d[1] * s, a[1] + d[1] * t + d[0] * s, 6, 6.9]); } return out; };
const BANDS = { sol: along([13, -51], [58, -93], 6.4, 1, 8), vit: along([-40, 92], [9, 141], 1.2, 3, 8.5).map(([x, z]) => [x, z, 2.1, 2.9]), kir: Array.from({ length: 7 }, (_, i) => [...xzOf(-93.2, -31 + i * 10), 3.9, 4.8]) };
export function buildBands(scene, { groundY, free }) {
  const p = [], u = [], n = [], ix = []; for (const k in BANDS) for (const [x, z, a, b] of BANDS[k]) { const m = Math.ceil(TAU * b / .16), at = (i, R) => { const t = i / m * TAU, X = x + Math.cos(t) * R, Z = z + Math.sin(t) * R; return [X, groundY(X, Z), Z]; };
    for (let i = 0; i < m; i++) for (let j = 0; j < 3; j++) { const R0 = a + (b - a) * j / 3, R1 = a + (b - a) * (j + 1) / 3, q = [at(i, R0), at(i + 1, R0), at(i + 1, R1), at(i, R1)], ys = q.map(v => v[1]); if (Math.max(...ys) - Math.min(...ys) > .12 || !q.every(v => free(k, v[0], v[2]))) continue; const o = p.length / 3; q.forEach((v, e) => { p.push(v[0], v[1] + .017, v[2]); n.push(0, 1, 0); u.push((i + (e === 1 || e === 2 ? 1 : 0)) * .16 / 2.56, (e > 1 ? R1 : R0) / 2.56); }); ix.push(o, o + 1, o + 2, o, o + 2, o + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix);
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: setts(), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); m.receiveShadow = true; m.name = 'mark-bands'; scene.add(m); return ix.length / 6;
}
// the long kerb of granite in front of Lindex, level with the stones on both sides, and the three smooth boulders in the middle of Vännäsgången
const EGGS = [[121.3, 30.6, .42, .3], [121.9, 29.7, .3, 1.1], [121.1, 27.4, .36, -.4]];
export function buildCurb(B, addCircle) { for (const [p, q, R, a] of EGGS) { const [x, z] = xzOf(p, q); B('concrete').geom(new THREE.SphereGeometry(1, 16, 10), new THREE.Matrix4().compose(new THREE.Vector3(x, R * .52, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, a, .12)), new THREE.Vector3(R * 1.35, R * .85, R)), [1.05, 1.03, 1.06], 1); addCircle(x, z, R * 1.05, R * 1.3); }
  for (let p = 75; p < 116; p += 1.2) { const [x, z] = xzOf(p + .58, -26.6); B('stone').box(x, .02, z, 1.16, .07, .34, -Math.PI / 4, [1.2 + (p * 7 % 3) * .05, 1.18, 1.14]); } }
