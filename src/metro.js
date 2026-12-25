// Vällingby station: T-banehuset between the centre and the buses, barriers in the middle, a stair down to each side platform.
// Local axes after OpenStreetMap: t runs from the centre towards Johannelund (0 = top of the stairs), s across the tracks.
import * as THREE from 'three';
import { sketch } from './textures.js';
import { signTexture } from './textures.js';
import { tiles } from './store.js';
import { ROOMS } from './rooms.js';
import { isFree } from './world.js';
const k = Math.hypot(.7056, .7085);
export const T = { x: -48.25, z: -71.7, ux: -.7056 / k, uz: -.7085 / k, stairs: 9.6, open: 112, len: 150, w: 8.7, d: 4.6, edge: 3.6, a: -30.2, b: 9.2, side: 9, st: 6.2 };
// the ways in through the short sides of the house, after OpenStreetMap: from t0 to t1, out to the walls w and e
export const SIDE = { t0: -12.4, t1: -8.4, w: -32.15, e: 26.6 };
export const trenchLocal = (x, z) => { const dx = x - T.x, dz = z - T.z; return [dx * T.ux + dz * T.uz, dx * -T.uz + dz * T.ux]; };
export const trenchWorld = (t, s) => [T.x + T.ux * t - T.uz * s, T.z + T.uz * t + T.ux * s];
// y tells the two levels apart: the buses stand on top of the platforms
export function metroY(x, z, y) {
  const [t, s] = trenchLocal(x, z), a = Math.abs(s), low = y < -1.8; if (t < 0 || t > T.len || a > 9) return 0;
  if (t < T.stairs) return Math.abs(a - T.st) <= 1.55 && (low || t < 8.8) ? -T.d * t / T.stairs : 0;
  if ((t < T.open && !low) || a > T.w) return 0; return a > T.edge ? -T.d : a > T.edge - .6 ? -T.d - (T.edge - a) / .6 * .9 : -T.d - .9;
}
export function metroZone(x, z, y = 0) { const [t, s] = trenchLocal(x, z), a = Math.abs(s); if (y > -1.8 && t > SIDE.t0 && t < SIDE.t1 && a >= 3.6 && s > SIDE.w && s < SIDE.e) return s > 0 ? 'mge' : 'mgw'; if (a > 9.1) return null; if (y < -1.8 && t > 0 && t < T.len + .5) return 'mlow'; return t > T.a && t < T.b + .1 ? a < 3.6 ? 'mhall' : s > 0 ? 'mr' : 'ml' : null; }
// where the ceiling is, or null under the open sky
export const metroCeil = (x, z, y) => { const q = metroZone(x, z, y), t = trenchLocal(x, z)[0]; return !q ? null : q !== 'mlow' ? 3.45 : t > T.open ? null : t > 9 ? -1.2 : 3.45; };
export const METRO = 63800, metroGaps = (i, len) => ({ 0: [[len - 3, len]], 1: [[0, 3]], 2: [[len - 2, len]], 3: [[0, 2]], 4: [[len - 3, len]], 5: [[0, 3]], 6: [[len - 3.9, len]] })[i] || [];
export const metroHoles = () => [...[-1, 1].map(q => [[0, 4.7 * q], [T.b, 4.7 * q], [T.b, 7.7 * q], [0, 7.7 * q]]), [[T.open, -T.w], [T.len, -T.w], [T.len, T.w], [T.open, T.w]]].map(h => h.map(p => trenchWorld(...p)));
export const GATES = [-6, -4.6, -3.2];

export function buildMetro(W, scene, Batch, addSeg, addCircle, bark, sign) {
  const S = new Batch(), F = new Batch(), G = new Batch(), C = new Batch(), A = -Math.atan2(T.uz, T.ux), P = trenchWorld, D = T.d, low = -D, bed = -D - .9;
  const bx = (t, y, s, w, h, d, col, B = S, rz = 0) => { const [x, z] = P(t, s); B.box(x, y, z, w, h, d, A, col, 1, 0, rz); }; // w along t, d along s
  const slab = (B, t0, s0, t1, s1, y, col, q = 2.4) => { const a = P(t0, s0), b = P(t1, s0), c = P(t1, s1), d = P(t0, s1); B.quad([a[0], y, a[1]], [d[0], y, d[1]], [c[0], y, c[1]], [b[0], y, b[1]], 0, 0, Math.abs(s1 - s0) / q, Math.abs(t1 - t0) / q, [0, 1, 0], col); };
  const seg = (t0, s0, t1, s1, y0, y1, cam = true) => addSeg(...P(t0, s0), ...P(t1, s1), y0, y1, cam), solid = (t0, s0, t1, s1, y0, y1) => { seg(t0, s0, t1, s0, y0, y1); seg(t1, s0, t1, s1, y0, y1); seg(t1, s1, t0, s1, y0, y1); seg(t0, s1, t0, s0, y0, y1); };
  const own = (t, y, s, face, w, text, o) => { const [x, z] = P(t, s), dir = { a: [-T.ux, -T.uz], b: [T.ux, T.uz], r: [-T.uz, T.ux], l: [T.uz, -T.ux] }[face]; return sign(x, y, z, Math.atan2(...dir), w, text, o); }; // a: read when walking towards the buses
  const white = [.9, .9, .88], dark = [.13, .13, .15], steel = [.6, .62, .65], navy = [.07, .11, .26], salmon = [.86, .5, .42], yellow = [.95, .75, .08];
  // ---- the hall
  slab(F, T.a, -9, 0, 9, .03); slab(F, 0, -4.7, T.b, 4.7, .03); for (const q of [-1, 1]) slab(F, 0, Math.min(7.7 * q, 9 * q), T.b, Math.max(7.7 * q, 9 * q), .03);
  bx((T.a + T.b) / 2, 3.55, 0, T.b - T.a, .1, 18, [.2, .2, .22]); for (let t = -28; t < 9; t += 3.1) bx(t, 3.38, 0, .2, .3, 18, [.07, .07, .09]);
  for (const q of [-1, 1]) {
    for (const [a, b] of [[T.a, SIDE.t0], [SIDE.t1, T.b]]) { bx((a + b) / 2, 1.75, 9 * q, b - a, 3.5, .14, white); seg(a, 8.95 * q, b, 8.95 * q, -.3, 4); } for (const t of [T.a + .12, T.b - .1]) { bx(t, 1.75, 6 * q, .14, 3.5, 6, white); bx(t, 1.25, 3 * q, .3, 2.5, .16, navy); }
    // outside, beside both doors: blue tiles below, lit glass above
    for (const t of [T.a + .02, T.b]) { bx(t, .45, 6 * q, .1, .9, 6, navy); bx(t, 3.3, 6 * q, .1, .5, 6, dark); for (let i = 0; i < 3; i++) { bx(t, 1.97, (4 + i * 2) * q, .1, 2.15, 1.9, [[.85, .72, .45], [.5, .62, .68], [.8, .7, .5]][i], G); bx(t, 1.97, (3.05 + i * 2) * q, .14, 2.2, .1, dark); } }
    // closed kiosks along the passage, then the barriers, then a glass wall beside the stairs
    for (const [a, b] of [[T.a, SIDE.t0], [SIDE.t1, -7]]) { const m = (a + b) / 2, w = b - a; bx(m, 1.75, 3.7 * q, w, 3.5, .16, [.72, .72, .7]); bx(m, .5, 3.6 * q, w, 1, .05, navy); seg(a, 3.6 * q, b, 3.6 * q, -.3, 4); } bx(-10.4, 3.02, 3.7 * q, 4, .96, .16, [.72, .72, .7]); for (let t = -30; t < -7.1; t += .3) bx(t, 3.05, 3.6 * q, .13, .84, .06, [.86, .86, .83]); bx(-18.6, 2.62, 3.58 * q, 23.2, .1, .1, [.07, .07, .09]); for (const t of [-23.2, -16.2, SIDE.t0, SIDE.t1, -7.1]) bx(t, 1.75, 3.52 * q, .2, 3.5, .2, [.07, .07, .09]);
    bx(-7, 1.75, 6.35 * q, .16, 3.5, 5.3, white); seg(-7, 3.6 * q, -7, 9 * q, -.3, 4);
    for (const t of [-6.7, -5.3, -3.9, -2.5, -1.5]) { bx(t, .52, 3.6 * q, .28, 1.04, 1.5, steel); bx(t, 1.06, 3.6 * q, .3, .05, 1.54, dark); bx(t, 1.1, 3.05 * q, .16, .05, .2, [.1, 1.1, .3], G); solid(t - .14, 2.85 * q, t + .14, 4.35 * q, -.3, 1.05); }
    bx(3.8, .5, 3.6 * q, 10.6, 1, .05, [.75, .9, .92], C); bx(3.8, 1.04, 3.6 * q, 10.6, .07, .09, steel); for (let t = -1.4; t < 9.2; t += 2.1) bx(t, .52, 3.6 * q, .08, 1.04, .08, steel); seg(-1.5, 3.6 * q, T.b, 3.6 * q, -.3, 1.05, false); bx(-4.1, 2.75, 3.6 * q, 5.8, .5, .2, navy); bx(-4.1, 2.48, 3.6 * q, 5.8, .05, .22, yellow); for (const t of [-7, -1.2]) bx(t, 1.4, 3.6 * q, .18, 2.8, .18, [.07, .07, .09]);
    own(-4.1, 2.75, 3.6 * q - q * .13, q > 0 ? 'l' : 'r', 3.4, q > 0 ? 'Hässelby strand   Aldrig' : 'Farsta strand   Aldrig', { bg: '#0b0c10', fg: '#ff9a20', font: 'bold 44px Arial', em: 1 });
    // stairs
    for (let i = 0; i < 24; i++) bx((i + .5) * .4, -D * (i + 1) / 24 - .25, T.st * q, .42, .6, 3, i % 2 ? [.5, .5, .5] : [.44, .44, .45]); for (const s of [4.7, 7.7]) { bx(T.stairs / 2, -D / 2 - .4, s * q, T.stairs, D + .8, .12, white); bx(T.b / 2, .5, s * q, T.b, .95, .04, [.75, .9, .92], C); bx(T.b / 2, 1.02, s * q, T.b, .07, .08, steel); bx(T.stairs / 2, -D / 2 + .95, (s + (s < 6 ? .12 : -.12)) * q, Math.hypot(T.stairs, D), .07, .07, dark, S, 0); seg(0, s * q, T.stairs, s * q, -7, 1.05, false); }
    bx(T.b + .1, -.6, T.st * q, .2, 1.2, 3.1, white); own(-.3, 2.6, T.st * q, 'a', 2.6, q > 0 ? 'Mot Hässelby strand' : 'Mot Farsta strand', { bg: '#101c3a', fg: '#ffffff', font: 'bold 44px Arial', em: .7 });
    bx(-.3, 3.1, T.st * q, .05, .7, .05, dark);
  }
  // Pressbyrån and the flowers still have light on, the kiosk after them is shuttered, then the ticket window
  for (const q of [-1, 1]) {
    bx(-26.6, 1.8, 3.6 * q, 4.6, 1.5, .05, q < 0 ? [.8, .68, .42] : [.5, .56, .42], G); for (let y = 0; y < 3; y++) { bx(-26.6, 1.25 + y * .45, 3.52 * q, 4.5, .04, .16, [.3, .28, .26]); for (let i = 0; i < 17; i++) { const n = (i * 7 + y * 5) % 11, h = .16 + n % 4 * .04; if (n !== 3 && n !== 8) bx(-28.6 + i * .25, 1.27 + y * .45 + h / 2, 3.52 * q, .15, h, .1, q < 0 ? [[.85, .2, .15], [.95, .75, .1], [.15, .3, .65], [.9, .9, .85]][n % 4] : [[.85, .25, .4], [.95, .8, .3], [.6, .35, .75], [.25, .5, .25]][n % 4]); } }
    if (q < 0) bx(-26.6, 1.12, 3.46 * q, 4.6, .24, .03, yellow); for (const t of [-28.9, -26.6, -24.3]) bx(t, 1.8, 3.46 * q, .07, 1.6, .07, steel);
    for (let y = 1.1; y < 2.55; y += .12) bx(-20, y, 3.56 * q, 4.8, .09, .07, [.5, .5, .52]); bx(-14.3, 1.8, 3.58 * q, 3, 1.4, .05, q < 0 ? [.62, .58, .46] : [.2, .22, .26], q < 0 ? G : S); bx(-14.3, 1.8, 3.5 * q, .07, 1.4, .07, steel); bx(-14.3, 1.08, 3.5 * q, 3, .07, .24, steel);
  }
  own(-26, 2.95, -3.55, 'r', 3.6, '', { logo: 'pressbyran', bg: 1, em: .5 }); own(-26, 2.95, 3.55, 'l', 3.4, 'BLOMMOR', { bg: '#1d6b3a', fg: '#ffffff', em: .5 }); own(-14.3, 2.95, -3.55, 'r', 2.8, 'BILJETTER', { bg: '#101c3a', fg: '#ffffff', font: 'bold 60px Arial', em: .6 });
  for (const t of [-23, -17]) for (const q of [-1, 1]) { bx(t, .8, 3.3 * q, .7, 1.6, .5, q > 0 ? navy : [.1, .2, .5]); bx(t, 1.25, 3.04 * q, .45, .35, .03, [.4, .9, 1.1], G); solid(t - .35, 3.04 * q, t + .35, 3.6 * q, -.3, 1.6); }
  own(3, 2.75, 0, 'a', 3.6, 'Bussar  Kirunaplan', { bg: '#101c3a', fg: '#ffffff', font: 'bold 44px Arial', em: .7 }); own(-24, 2.75, 0, 'b', 3.6, 'Vällingby centrum', { bg: '#101c3a', fg: '#ffffff', font: 'bold 44px Arial', em: .7 });
  for (let t = -27; t < 9; t += 5) for (const s of [-1.7, 1.7]) { const [x, z] = P(t, s); S.cyl(x, 2.98, z, .07, .38, .34, 12, [.34, .35, .37]); G.cyl(x, 2.8, z, .32, .32, .03, 12, [1.6, 1.4, 1]); bx(t, 3.3, s, .03, .5, .03, dark); }
  for (const [t, s] of [[-24, 0], [-13, 0], [-3, 0], [6, 0], [-3, 6], [-3, -6]]) { const [x, z] = P(t, s); W.lamps.push({ x, y: 2.7, z, c: 0xffe8c4, i: 9, lum: .9, f: t, flick: t === 6 }); }
  // the entrances after photos: steel doors with a blue band, one pair always open, the blue board with the yellow line above, lit glass beside, concrete pillars and the round T on an arm
  const FACE = { a: [-1, 0], b: [1, 0], r: [0, 1], l: [0, -1] }, BACK = { a: 'b', b: 'a', r: 'l', l: 'r' }, round = (t, s, f) => { // the lit T, readable from both sides
    const [dt, ds] = FACE[f], [x, z] = P(t, s), [x1, z1] = P(t + dt, s + ds), ball = new THREE.Mesh(new THREE.SphereGeometry(.78, 20, 14), new THREE.MeshLambertMaterial({ color: 0xe8e6de, emissive: 0x6a6860 })); ball.scale.z = .42; ball.position.set(x, 5, z); ball.rotation.y = Math.atan2(x1 - x, z1 - z); scene.add(ball); for (const [d, g] of [[.35, f], [-.35, BACK[f]]]) own(t + dt * d, 5, s + ds * d, g, 1.3, '', { logo: 't', em: .6 }).material.side = 0; };
  const board = '#1a2150', concrete = [.62, .6, .56];
  for (const [t, f, q, front] of [[T.a, 'a', -1, true], [T.b, 'b', 1, false]]) {
    const o = d => t + q * (d + (front ? .25 : 0)); // out from the wall
    bx(o(.22), 2.72, 0, .2, .5, 9.4, navy); bx(o(.24), 2.45, 0, .22, .06, 9.4, yellow); own(o(.35), 2.74, 0, f, 3, 'VÄLLINGBY', { bg: board, fg: '#ffffff', font: 'bold 70px Arial', em: .9 }); own(o(.36), 2.74, -1.85 * (front ? 1 : -1), f, .46, '', { logo: 't', em: .8 });
    bx(o(.12), 3.32, 0, .05, .7, 9.4, [.42, .5, .56], G); for (let s = -4.7; s <= 4.71; s += 1.175) bx(o(.18), 3.3, s, .1, .76, .07, steel); bx(o(.18), 3.68, 0, .16, .08, 9.5, steel);
    for (const e of [-1, 1]) {
      // the leaves that no longer move, and the glass beside them
      for (const [s, w] of [[2.55, .84]]) { bx(o(.1), 1.25, s * e, .05, 2.3, w, [.75, .9, .92], C); for (const d of [-w / 2, w / 2]) bx(o(.1), 1.25, s * e + d, .1, 2.42, .08, steel); bx(o(.1), .16, s * e, .09, .3, w, steel); bx(o(.1), 1.18, s * e, .08, .17, w, navy); bx(o(.1), 2.42, s * e, .1, .09, w, steel); bx(o(.17), 1.05, (s - .3) * e, .05, .5, .05, dark); }
      seg(o(.1), 2.1 * e, o(.1), 3.05 * e, -.3, 2.5, false);
      bx(o(.16), .3, 3.95 * e, .16, .6, 1.7, navy); for (let n = 0; n < 5; n++) bx(o(.245), .3, (3.25 + n * .35) * e, .01, .6, .02, [.2, .26, .5]); const shop = front && e < 0;
      bx(o(.16), 1.5, 3.95 * e, .1, 1.85, 1.62, shop ? [.95, .8, .5] : [.55, .56, .5], G); if (shop) { bx(o(.22), 1, 3.95 * e, .04, .8, 1.62, [.95, .8, .1], G); bx(o(.25), 1.05, 4.1 * e, .02, .36, .3, [.9, .92, .9]); } for (const s of [3.1, 4.75]) bx(o(.2), 1.55, s * e, .14, 1.9, .08, steel);
      if (front) { const [x, z] = P(o(3.6), 5.2 * e); S.cyl(x, 1.88, z, .19, .19, 3.76, 12, concrete); addCircle(x, z, .22, 3.7); }
    }
    // the round T
    round(o(4.7), front ? -4.2 : 3.6, f); bx(o(4.3), 3.98, front ? -4.2 : 3.6, 1, .1, .1, dark); bx(o(4.7), 4.12, front ? -4.2 : 3.6, .09, .36, .09, dark);
    if (front) { // tube letters standing on the edge of the roof, seen from the whole square
      bx(o(4.05), 3.86, 0, .16, .2, 11.4, steel); own(o(4.12), 4.48, .6, f, 6.6, 'TUNNELBANA', { font: 'bold 120px Arial', fg: '#17323c', edge: '#d8f6ff', pad: 30, neon: '#ffffff' }).material.color.set(1.35, 1.5, 1.55); for (let s = -2.4; s <= 3.7; s += 1.2) bx(o(4.02), 4.1, s, .05, .4, .05, dark);
      const [x, z] = P(o(.9), 3.7); S.cyl(x, .5, z, .24, .24, 1, 10, [.1, .16, .15]); S.cyl(x, 1.03, z, .27, .27, .08, 10, [.12, .4, .3]); addCircle(x, z, .28, 1.1);
    }
    own(o(.35), 9.3, -14, f, 9, 'vällingby c', { fg: '#ff3a34', font: 'italic bold 80px Arial', neon: '#ffffff' }).material.side = 0;
  }
  // through the short sides: a tiled passage each way, with a door of its own under the canopy
  for (const [S1, q, f, name] of [[SIDE.w, -1, 'l', 'Trappan'], [SIDE.e, 1, 'r', 'Pajalagatan']]) {
    const m = (S1 + 3.6 * q) / 2, len = Math.abs(S1) - 3.6, o = d => S1 + q * d, C0 = -10.4; slab(F, SIDE.t0, Math.min(S1, 9 * q), SIDE.t1, Math.max(S1, 9 * q), .03); bx(C0, 3.5, (S1 + 9 * q) / 2, 4.1, .1, Math.abs(S1) - 9, [.3, .3, .32]);
    for (const [t, e] of [[SIDE.t0, 1], [SIDE.t1, -1]]) { bx(t - e * .07, 1.75, m, .14, 3.5, len, white); bx(t + e * .02, .5, m, .06, 1, len, navy); bx(t + e * .03, 1.03, m, .07, .06, len, yellow); seg(t, 3.6 * q, t, S1, -.3, 4); for (let s = 6; s < Math.abs(S1); s += 4.5) bx(t + e * .04, 1.75, s * q, .1, 3.5, .16, [.07, .07, .09]);
      for (let s = 8.25, n = 0; s < Math.abs(S1) - 1.5; s += 4.5, n++) if ((n + (e > 0 ? 0 : 1)) % 2 === 0) { bx(t + e * .04, 1.95, s * q, .06, 1.5, 1.1, dark); bx(t + e * .06, 1.95, s * q, .05, 1.36, .96, [[.75, .3, .26], [.28, .42, .68], [.8, .68, .3]][n % 3], n % 4 ? S : G); bx(t + e * .09, 1.75, s * q, .02, .5, .5, [.86, .84, .78]); } }
    for (let s = 6; s < Math.abs(S1); s += 4.5) bx(C0, 3.4, s * q, 4, .16, .2, [.07, .07, .09]); for (const s of [8, 15, 22]) if (s < Math.abs(S1) - 1) { const [x, z] = P(C0, s * q), out = s === 15; bx(C0, 3.38, s * q, .22, .07, 1.5, out ? [.4, .4, .38] : [1.5, 1.45, 1.3], out ? S : G); W.lamps.push({ x, y: 2.8, z, c: 0xffe8c4, i: out ? 4 : 8, lum: out ? .4 : .8, f: s, flick: out }); }
    own(C0, 3, 3.4 * q, BACK[f], 2.6, name, { bg: '#101c3a', fg: '#ffffff', font: 'bold 44px Arial', em: .7 }); own(C0, 2.85, o(-1.2), BACK[f], 2.6, name, { bg: '#101c3a', fg: '#ffffff', font: 'bold 44px Arial', em: .7 }); own(C0, 2.98, 9 * q, f, 2.6, 'Tunnelbana', { bg: '#101c3a', fg: '#ffffff', font: 'bold 44px Arial', em: .7 });
    // the door
    bx(C0, 2.72, o(.4), 5, .46, .2, navy); bx(C0, 2.47, o(.42), 5, .06, .22, yellow); own(C0 + .15 * q, 2.73, o(.52), f, 2.2, 'VÄLLINGBY', { bg: board, fg: '#ffffff', font: 'bold 70px Arial', em: .9 }); own(C0 - 1.35 * q, 2.73, o(.53), f, .42, '', { logo: 't', em: .8 }); bx(C0, 3.3, o(.3), 5, .7, .05, [.42, .5, .56], G); for (let t = -2.5; t <= 2.51; t += 1.25) bx(C0 + t, 3.3, o(.36), .07, .76, .1, steel);
    for (const e of [-1, 1]) { const t = C0 + 1.65 * e; bx(t, 1.25, o(.3), .6, 2.3, .05, [.75, .9, .92], C); for (const d of [-.3, .3]) bx(t + d, 1.25, o(.3), .08, 2.42, .1, steel); bx(t, .16, o(.3), .6, .3, .09, steel); bx(t, 1.18, o(.3), .6, .17, .08, navy); bx(t, 2.42, o(.3), .6, .09, .1, steel); bx(C0 + 2.25 * e, 1.25, o(.32), .5, 2.5, .3, navy); seg(C0 + 1.33 * e, o(.3), C0 + 2.5 * e, o(.3), -.3, 2.5, false); }
    round(C0 - 3.4, o(4.7), f); bx(C0 - 3.4, 3.98, o(4.3), .1, .1, 1, dark); bx(C0 - 3.4, 4.12, o(4.7), .09, .36, .09, dark); const [lx, lz] = P(C0, o(1.6)); W.lamps.push({ x: lx, y: 3.1, z: lz, c: 0xffe8c4, i: 9, lum: .8, f: 3 });
  }
  // concrete pillars all the way round, under the edge of the roof, but never in front of a door
  for (const [t0, s0, t1, s1, dt, ds] of [[T.a, -30, T.a, 20, -1, 0], [T.b, -30, T.b, 25, 1, 0], [-28, SIDE.w, 7, SIDE.w, 0, -1], [-28, SIDE.e, 7, SIDE.e, 0, 1]]) { const l = Math.hypot(t1 - t0, s1 - s0), n = Math.round(l / 6.6); for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n + dt * 3.4, s = s0 + (s1 - s0) * i / n + ds * 3.4, [x, z] = P(t, s); if ((ds ? Math.abs(t + 10.4) < 2.6 || Math.abs(t + 13.8) < 1.4 : Math.abs(s) < (dt < 0 ? 7.5 : 4)) || ROOMS.some(R => Math.hypot(R.x + R.nx * 3.4 - x, R.z + R.nz * 3.4 - z) < 2.4) || !isFree(x, z, .6)) continue; S.cyl(x, 1.88, z, .19, .19, 3.76, 12, concrete); addCircle(x, z, .22, 3.7); } }
  // benches under the roof by the buses, where people used to wait
  for (const s of [-6.9, 6.9]) { for (let i = 0; i < 4; i++) { bx(T.b + .62 + i * .12, .46, s, .1, .05, 2.6, [.16, .24, .2]); if (i < 3) bx(T.b + .5, .62 + i * .14, s, .05, .1, 2.6, [.16, .24, .2]); } for (const d of [-1.1, 1.1]) bx(T.b + .76, .22, s + d, .5, .44, .08, dark); solid(T.b + .4, s - 1.3, T.b + 1.05, s + 1.3, -.3, .5); }
  // ---- platforms, under the bus square and out into the open
  const L = T.len, O = T.open, t0 = T.stairs, mid = (t0 + L) / 2, len = L - t0;
  slab(S, 9, -3.7, L, 3.7, bed, [.17, .16, .16]);
  for (const q of [-1, 1]) {
    const lo = Math.min(T.edge * q, T.w * q), hi = Math.max(T.edge * q, T.w * q); slab(F, t0, lo, L, hi, low, [.78, .78, .8]); slab(S, t0, Math.min(3.95 * q, 4.2 * q), L, Math.max(3.95 * q, 4.2 * q), low + .012, [1, .92, .55]); bx(mid, low - .45, T.edge * q, len, .9, .1, [.5, .5, .5]); bx(mid, low + .02, (T.edge + .08) * q, len, .05, .26, white);
    bx((t0 + O) / 2, -3.35, T.w * q, O - t0, 4.3, .14, [.82, .84, .86]); bx((t0 + O) / 2, -3.5, (T.w - .08) * q, O - t0, .5, .03, [.2, .32, .62]); bx((L + O) / 2, -2.2, T.w * q, L - O, 6.6, .3, [.34, .33, .34]); seg(t0, T.w * q, O, T.w * q, -7, -1.2); seg(O, T.w * q, L, T.w * q, -7, 1.05);
    bx(t0, -3.3, 8.2 * q, .14, 4.4, 1, white); seg(t0, 7.7 * q, t0, T.w * q, -7, -1.2);
    for (let t = 15; t < 110; t += 8) { const [x, z] = P(t, 5.2 * q); S.cyl(x, -2.9, z, .2, .2, 3.5, 12, salmon); addCircle(x, z, .22, 2, true); bx(t + 3, -1.28, 6.2 * q, 4.4, .07, .22, (t * 3 + q) % 5 < 3 ? [1.5, 1.5, 1.35] : [.35, .35, .35], (t * 3 + q) % 5 < 3 ? G : S); }
    for (const t of [26, 50, 74, 98]) { const [x, z] = P(t + q * 2, 7.1 * q); bark.cyl(x, -2.9, z, .5, .62, 3.5, 9, [2.6, 1.9, 1.3]); bark.cyl(x, -4.3, z, .62, .85, .6, 9, [2.2, 1.6, 1.1]); addCircle(x, z, .7, 2, true); }
    for (const t of [20, 42, 66, 90]) { own(t, -2.15, (T.w - .12) * q, q > 0 ? 'l' : 'r', 4, 'VÄLLINGBY', { bg: '#0c0d10', fg: '#ffffff', font: 'bold 54px Arial', em: .7 }); for (let i = 0; i < 4; i++) bx(t + 5, low + .46, (8.1 + i * .12) * q, 2.2, .05, .1, [.5, .3, .15]); for (const a of [-.9, .9]) bx(t + 5 + a, low + .23, 8.3 * q, .08, .46, .4, dark); solid(t + 3.9, 8 * q, t + 6.1, 8.6 * q, -7, low + .5); }
    for (const t of [34, 82]) { bx(t, -1.75, 5.2 * q, 3, .55, .18, [.03, .03, .04]); own(t - .02, -1.75, 5.2 * q - q * .1, q > 0 ? 'l' : 'r', 2.8, q > 0 ? '19  Hässelby strand  Aldrig' : '19  Farsta strand  Aldrig', { bg: '#0b0c10', fg: '#ff9a20', font: 'bold 44px Arial', em: 1 }); }
    for (const r of [-.72, .72]) bx(mid, bed + .16, 1.75 * q + r, len, .13, .08, [.5, .42, .36]);
  }
  for (let t = 11; t < L; t += 1.4) for (const s of [-1.75, 1.75]) bx(t, bed + .05, s, .28, .1, 2.3, [.3, .25, .2]);
  bx(t0, -3.3, 0, .14, 4.6, 9.4, [.3, .3, .32]); seg(t0, -4.7, t0, 4.7, -7, -1.2); bx((9.1 + O) / 2, -1.12, 0, O - 9.1, .1, 17.6, [.55, .56, .58]); for (let t = 14; t < O; t += 6) bx(t, -1.25, 0, .3, .2, 17.4, [.45, .46, .48]);
  bx(O, -.1, 0, .3, 2.2, 17.6, [.34, .33, .34]); seg(O, -T.w, O, T.w, -1.2, 1.05); bx(L, -2.2, 0, .3, 6.6, 17.6, [.34, .33, .34]); seg(L, -T.w, L, T.w, -7, 1.05);
  // a green car that never left
  for (const t of [64, 81.4]) { bx(t, -3.55, 1.8, 17, 2.4, 2.6, [.1, .34, .2]); bx(t, -2.25, 1.8, 16.6, .3, 2.2, [.4, .42, .42]); bx(t, -4.95, 1.8, 15, .5, 2.2, dark); for (const s of [.47, 3.13]) { bx(t, -4.45, s, 17, .12, .04, [.8, .7, .3]); for (let i = -3; i <= 3; i++) { const d = i % 2 !== 0; bx(t + i * 2.3, d ? -3.55 : -3.1, s, d ? 1.3 : 1.6, d ? 2 : .9, .05, d ? [.16, .42, .26] : (i + t | 0) % 3 ? [.05, .07, .08] : [.9, .8, .45], !d && !((i + t | 0) % 3) ? G : S); } } solid(t - 8.5, .5, t + 8.5, 3.1, -7, -1.6); }
  for (let t = 16; t < L; t += 11) { const [x, z] = P(t, t % 2 ? 6 : -6); W.lamps.push({ x, y: -1.75, z, c: t < O ? 0xe4f0ff : 0xffc080, i: 11, lum: .8, f: t, flick: t % 3 === 0 }); }
  const M = (o = {}) => new THREE.MeshLambertMaterial({ vertexColors: true, ...o }); scene.add(S.mesh(M({ side: 2, map: sketch() })), F.mesh(M({ map: tiles([186, 176, 156], 'rgba(70,70,70,.5)', 4, 12) })), G.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }), false)); const c = C.mesh(M({ transparent: true, opacity: .3, depthWrite: false }), false); c.renderOrder = 4; scene.add(c);
}
export const metroSpots = [[18, 6], [27, 5], [36, -6], [45, 6.5], [54, -6], [62, 6], [71, -6.5], [84, 6], [95, -5.5], [104, 6], [124, 6], [132, -6]];
