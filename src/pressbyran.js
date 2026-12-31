// Pressbyrån in the T-banehuset, after photographs from 2018 and 2022: you go in from the passage of the tunnelbana, through glass doors with the lit name above and a red mat inside.
// Towards the square there is no door, only windows: yellow film up to the waist, clear glass above it, a rolled-up blue awning and the name over that.
import { T, trenchLocal, trenchWorld, METRO } from './metro.js';
import { roomWorld } from './rooms.js';
// u runs along the passage towards the square, v away from the passage
const S0 = -3.6, MID = -27.1, V0 = 1.3, V1 = 7.7; export const PRESS = { t0: -30.2, t1: -24, w: 6.2, high: 3.2 };
export function planPress(b) {
  const [x, z] = trenchWorld(MID, S0), a = b.p[1], q = b.p[2], l = Math.hypot(q[0] - a[0], q[1] - a[1]), along = v => { const [X, Z] = trenchWorld(T.a, S0 - v); return ((X - a[0]) * (q[0] - a[0]) + (Z - a[1]) * (q[1] - a[1])) / l; }; // where the windows are in the wall towards the square
  return { b: METRO, i: -1, t: 0, w: PRESS.w, d: 5.8, ux: -T.ux, uz: -T.uz, nx: -T.uz, nz: T.ux, x, z, also: [1, along(V0), along(V1)] };
}
// inside the shop, for those who ask which part of the station they are in
export const inPress = (t, s) => t > PRESS.t0 && t < PRESS.t1 && s <= S0 && s > S0 - 7.9;
export function buildPress(R, W, { bx, solid, GL, G }) {
  const w = R.w / 2, len = V1 - V0, m = (V0 + V1) / 2, tile = [.1, .1, .13], steel = [.5, .52, .56], yellow = [1, .82, .08], blue = [.09, .2, .5], out = w + .32;
  // towards the passage: dark above the doors, as high as the ceiling out there, black tiles on both sides
  bx(0, 3.34, -.03, R.w + .1, .36, .12, [.13, .125, .15]); for (const k of [-1, 1]) bx(k * (w + .02), 1.6, -.04, .2, 3.2, .2, tile);
  // the windows: a frame as deep as the wall, film, glass and bars
  bx(w + .2, .14, m, .5, .28, len, tile); bx(w + .2, 3.36, m, .5, .9, len, [.13, .125, .15]); for (const v of [V0 + .06, V1 - .06]) bx(w + .2, 1.6, v, .5, 3.2, .12, steel); bx(w + .02, 1.2, m, .3, .05, len, steel);
  bx(out, .74, m, .04, .92, len, yellow, G); bx(out, 2.05, m, .02, 1.7, len, [.62, .74, .78], GL); for (let i = 1; i < 3; i++) bx(out, 1.6, V0 + len * i / 3, .1, 2.7, .08, steel); for (const y of [1.22, 2.42]) bx(out, y, m, .09, .06, len, steel);
  bx(out + .2, 2.98, m, .24, .22, len, blue); bx(out + .33, 2.9, m, .03, .1, len, [.9, .9, .88]);
  // the wall on both sides of them
  bx(w + .04, 1.6, V0 / 2, .1, 3.2, V0, [.9, .86, .7]); bx(w + .04, 1.6, (V1 + R.d) / 2, .1, 3.2, Math.max(.05, R.d - V1), [.9, .86, .7]);
  // the red mat, and a round stand with fruit
  bx(0, .04, 1.05, 2.2, .02, 1.7, [.72, .1, .1]); for (const [y, r] of [[.35, .3], [.8, .26], [1.2, .2]]) { bx(-2.4, y, 1.15, r * 2, .05, r * 2, yellow); for (let i = 0; i < 6; i++) bx(-2.4 + Math.cos(i) * r * .65, y + .08, 1.15 + Math.sin(i) * r * .65, .14, .12, .1, i % 3 ? [1, .8, .12] : [.9, .4, .1]); } bx(-2.4, .6, 1.15, .06, 1.2, .06, yellow); solid(-2.7, .85, -2.1, 1.45, 1.3);
  const [x, z] = roomWorld(R, w + .47, m); W.signs.push({ k: R.logo, x, z, nx: R.ux, nz: R.uz, w: 5, room: len, out: 4, side: -1 });
}
// the openings that wall used to have. The windows in town are drawn by lot as if the door were still there, or every other one would be another
const WAS = [[0, 3], [14.2, 16.6]]; export const lotGaps = F => F.id === METRO && F.i === 1 ? WAS : F.id === 68149 ? [] /* the same */ : F.gaps, cutBy = (l, a, b) => l.some(([g, k]) => k > a && g < b);
// is the point by the door the shop once had towards the square? What was laid out there keeps clear of it still
export const oldFront = (x, z) => Math.hypot(-37.4174 + .71175 * 1.8 - x, -39.339 + .70243 * 1.8 - z) < 2.1;
