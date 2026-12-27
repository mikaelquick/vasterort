// The parking under the buses, after Street View 2022 and OpenStreetMap 19801203: the walk from the stairs comes out here, and on the other side of a white fence lie the platforms. You see each other through it, but nobody gets across.
import * as THREE from 'three';
import { T, trenchLocal, trenchWorld as P } from './metro.js';
import { onPit } from './bracke.js';
export const DECK = { t0: 62, t1: 104, s0: -37, s1: -10.9, floor: -4, top: -.85 };
export const inDeck = (t, s) => t > DECK.t0 && t < DECK.t1 && s >= DECK.s0 && s < DECK.s1;
// up in the street: the shortest way round the hole with the stairs, corner by corner, for those who would only bounce along its wall
const HOLE = [-6.7, 9.6, -46.5, -36.4], CORNERS = [[-8.4, -47.8], [-8.4, -35], [11, -47.6], [11, -35]], gap = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const cuts = (a, b, r) => { let lo = 0, hi = 1; for (const i of [0, 1]) { const d = b[i] - a[i], u = r[i * 2], v = r[i * 2 + 1]; if (Math.abs(d) < 1e-6) { if (a[i] <= u || a[i] >= v) return false; continue; } const p = (u - a[i]) / d, q = (v - a[i]) / d; lo = Math.max(lo, Math.min(p, q)); hi = Math.min(hi, Math.max(p, q)); } return lo < hi; }, within = ([t, s], r) => t > r[0] && t < r[1] && s > r[2] && s < r[3];
const step = (a, b) => cuts(a, b, HOLE) ? 1e9 : gap(a, b), NET = CORNERS.map(a => CORNERS.map(b => step(a, b)));
function stairWay(p, g) {
  const a = trenchLocal(p.x, p.z), b = trenchLocal(g.x, g.z); if (within(a, HOLE)) return null; if (within(b, HOLE) || (g.y < -.6 && b[1] < DECK.s1)) { b[0] = HOLE[0] - .1; b[1] = (HOLE[2] + HOLE[3]) / 2; } if (!cuts(a, b, HOLE)) return null;
  const D = CORNERS.map(c => step(c, b)); for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) D[i] = Math.min(D[i], NET[i][j] + D[j]);
  let best = 1e8, to = -1; CORNERS.forEach((c, i) => { const l = step(a, c); if (l > .7 && l + D[i] < best) { best = l + D[i]; to = i; } }); if (to < 0) return null; const [x, z] = P(...CORNERS[to]); return { x, z };
}
// the railing along Kirunagatan has three ways through, and nobody walks over the hole where Bräckegatan lies
const RAIL = 60.9, GAPS = [-29.2, -12, 7.5], OPEN = [61.2, 150.6, -50.7, -36.7], TURN = [58.6, -52.4];
function deckWay(p, g) {
  if (p.x > -60 || p.x < -205 || p.z > -40 || p.z < -205) return null; const a = trenchLocal(p.x, p.z); let b = trenchLocal(g.x, g.z), to = null; if (cuts(a, b, OPEN) && gap(a, TURN) > .8) to = b = TURN;
  if (a[0] > RAIL !== b[0] > RAIL) { const s = a[1] + (b[1] - a[1]) * (RAIL - a[0]) / (b[0] - a[0]); if (s > -50 && s < 5.2 && !GAPS.some(q => Math.abs(q - s) < .8 && Math.abs(q - a[1]) < 6)) { const k = a[0] > RAIL ? 1 : -1, q = GAPS.reduce((m, q) => gap(a, [RAIL, q]) + gap([RAIL, q], b) < gap(a, [RAIL, m]) + gap([RAIL, m], b) ? q : m); to = [RAIL + (Math.abs(a[1] - q) > .7 ? k * 1.4 : -k * 1.8), q]; } }
  if (!to) return null; const [x, z] = P(...to); return { x, z };
}
// between the walk and the cars you have to go round the corner of the wall
export function korWay(p, g) {
  if (p.y > -.6) { const w = Math.abs(p.x + 90) < 60 && Math.abs(p.z + 60) < 60 ? stairWay(p, g) : null; return (w || g.y > -.6) && deckWay(p, w || g) || w; }
  if (p.y > -1.8 || g.y > -1.8) return null; const [t, s] = trenchLocal(p.x, p.z), [u, v] = trenchLocal(g.x, g.z), a = inDeck(t, s), b = inDeck(u, v), hall = (t, s) => t > -7 && s < DECK.s0 && (t < DECK.t0 ? s > -46 : onPit(...P(t, s)));
  if (a === b || !(a || hall(t, s)) || !(b || hall(u, v)) || (a ? u : t) > DECK.t0 + 1.2) return null; const [x, z] = P(DECK.t0 + 1.8, a ? DECK.s0 - 1.5 : DECK.s0 - 1); return { x, z };
}
export function buildDeck(K, addCircle) {
  const { S, G, bx, cy, slab, seg, solid, pic, lamp } = K, { t0, t1, s0, s1, floor: f, top } = DECK, m = (t0 + t1) / 2, len = t1 - t0, sm = (s0 + s1) / 2, wd = s1 - s0, conc = [.5, .49, .46], dark = [.13, .13, .15], pale = [.8, .81, .8], tube = [1.5, 1.35, .95], wall = -T.w;
  slab(t0, s0, t1, s1, f, [.33, .33, .35], S); bx(m, top + .1, sm - .2, len, .2, wd + .8, [.46, .44, .41]); for (let t = t0 + 1.6; t < t1; t += 3) bx(t, top - .16, sm, .34, .34, wd, [.38, .37, .35]);
  bx(m, (f - 5.5) / 2, wall - .15, len, f + 5.5, .3, [.5, .5, .49]); for (const [t, k] of [[t0, -1], [t1, 1]]) { if (k < 0) bx(t + k * .1, (f + top) / 2, (s0 + wall) / 2, .2, top - f + .2, wall - s0, conc); seg(t, s0, t, wall, -7, top + .3); }
  bx(t0 - .1, (f + top) / 2, s0 + .1, .5, top - f, .5, conc);
  // the white fence towards the track, tall enough, and two pieces of lace in steel in front of it
  for (let t = t0 + .1; t < t1; t += .19) bx(t, f + .85, s1, .03, 1.6, .03, pale); for (const y of [.12, 1.5]) bx(m, f + y, s1, len, .06, .05, pale); for (let t = t0 + 3; t < t1; t += 6) bx(t, f + .85, s1, .08, 1.7, .08, pale); seg(t0, s1, t1, s1, -7, f + 1.7, false); for (const t of [68, 91]) pic('lace', t, f + 1.45, s1 - .25, 'r', 1.9, 2.75);
  // round pillars two and two, bent stands for bicycles along the walk, white lines and the cars that were left
  for (let t = t0 + 5.5; t < t1; t += 9) for (const s of [s0 + .6, -28, -19.4]) for (const e of s < -30 ? [0] : [0, 1.1]) { const [x, z] = P(t + e, s); cy(t + e, (f + top) / 2, s, .3, .3, top - f, [.62, .61, .59]); cy(t + e, f + .5, s, .31, .31, .05, [.4, .4, .4]); addCircle(x, z, .34, 3, true); }
  for (let t = t0 + 2.4; t < t1 - 8; t += 1.5) if (Math.abs((t - t0 - 5.5) % 9) > .8) { for (const e of [-.3, .3]) bx(t, f + .42, s0 + 1.6 + e, .06, .84, .06, dark); bx(t, f + .86, s0 + 1.6, .06, .06, .66, dark); }
  for (const s of [-31, -16.4]) for (let t = t0 + 2; t < t1 - 6; t += 2.6) bx(t, f + .012, s, .1, .015, 4.8, [.85, .85, .82]);
  for (const s of [-43.6, -39.2, -30.2, -19]) { bx(97.98, f + .98, s, .07, 1.96, .07, dark); bx(97.93, f + 1.95, s, .03, 1.04, 1.04, dark); pic('rad', 97.9, f + 1.95, s, 'a', 1, 1); }
  const [ox, oz] = P(0, 0), [ex, ez] = P(1, 0), yaw = -Math.atan2(ez - oz, ex - ox), wheel = (t, s, R, w, n, col) => { const [x, z] = P(t, s); S.geom(new THREE.CylinderGeometry(R, R, w, n).rotateZ(Math.PI / 2).rotateY(yaw), new THREE.Matrix4().setPosition(x, f + .31, z), col); };
  const car = (t, s, q, c, flat) => { const lit = c.map(v => v * 1.25); bx(t, f + .55, s, 1.76, .52, 4.3, c); bx(t, f + .84, s, 1.7, .1, 4.1, lit); bx(t, f + 1.12, s - q * .2, 1.5, .52, 2.2, [.09, .12, .17]); bx(t, f + 1.4, s - q * .2, 1.44, .07, 1.9, c); for (const e of [-.74, .74]) bx(t + e, f + 1.12, s - q * .2, .06, .52, .12, c); for (const e of [-.86, .86]) for (const d of [-1.35, 1.35]) { wheel(t + e, s + d, .31, .2, 10, dark); wheel(t + e * 1.12, s + d, .16, .03, 7, [.6, .6, .62]); } for (const e of [-.62, .62]) { bx(t + e, f + .62, s + q * 2.16, .34, .16, .04, flat ? [.5, .5, .45] : [1.7, 1.6, 1.2], flat ? S : G); bx(t + e, f + .64, s - q * 2.16, .34, .14, .04, [.6, .06, .06]); } bx(t, f + .38, s + q * 2.17, 1.7, .16, .06, [.3, .3, .32]); solid(t - .95, s - 2.2, t + .95, s + 2.2, -7, f + 1.2); };
  car(70.5, -31, 1, [.72, .73, .74], 1); car(80.9, -31.2, -1, [.14, .2, .34], 1); car(65.4, -16.6, -1, [.62, .14, .12], 0); car(78.3, -16.2, 1, [.2, .22, .22], 1); car(88.7, -16.8, -1, [.7, .66, .5], 1);
  for (let t = t0 + 3.4, i = 0; t < t1; t += 6, i++) for (const s of [-33.5, -23.7, -14]) { const on = (i * 7 + Math.round(-s)) % 5 > 0; bx(t, top - .39, s, 1.5, .08, .16, on ? tube : [.4, .4, .36], on ? G : S); }
  for (const [t, s, fl] of [[67, -14, 0], [82, -14, 1], [96, -14, 0], [70, -26, 0], [88, -26, 0], [76, -34, 0]]) lamp(t, -1.7, s, 9, 0xffe0a8, !!fl);
}
