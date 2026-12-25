// The ticket hall after a photo from 2018 and OpenStreetMap 1505607578 to 1505607584: a high room with black steel, walls of white corrugated sheet and big bell lamps. The barriers stand in front of you: to the left straight ahead for Hässelby, to the right at an angle for town, the way to the buses between them. Behind them the stairs go on down in the same direction.
import { T } from './metro.js';
import { kit } from './perrong.js';
export const HIGH = -12.6; const LINE = -6, I = [-2.6, 3.55], U = [-.665, .748], N = [.748, .665], TOP = 6.5;
// where enemies and you go through: the middle of a lane and the way it leads
export const LANES = { ml: [LINE, -5.7, 1, 0], mr: [I[0] + U[0] * 2.1, I[1] + U[1] * 2.1, ...N] };
export const paid = (t, s) => s < 0 ? s < -3.6 && t > LINE : s > 3.6 && (t - I[0]) * N[0] + (s - I[1]) * N[1] > 0;
export function buildHall(W, scene, Batch, addSeg, addCircle) {
  const K = kit(W, Batch, addSeg), { S, G, C, CH, bx, cy, seg, pic, tiled, lamp } = K, black = [.07, .07, .09], steel = [.6, .62, .65], navy = [.09, .11, .34], yellow = [.95, .75, .08], sheet = [.86, .87, .84];
  // ---- a barrier: long steel box, lit stripe, glass wings that stand open, a sign on a post
  const gate = (t, s, [dt, ds], no, last) => { const a = -Math.atan2(ds, dt), at = (f, r) => [t + dt * f - ds * r, s + ds * f + dt * r], b = (f, y, r, w, h, d, c, B = S) => { const [u, v] = at(f, r); bx(u, y, v, w, h, d, c, B, 0, a); }; b(0, .52, 0, 1.7, 1.04, .3, steel); b(0, 1.06, 0, 1.74, .05, .34, [.42, .44, .47]); b(0, .36, 0, 1.5, .05, .32, [.2, .2, .22]); b(0, .7, 0, 1.5, .05, .32, [.2, .2, .22]);
    for (const e of [-1, 1]) { b(e * .86, .52, 0, .14, 1.04, .26, steel); b(e * .94, .6, 0, .02, .5, .05, no ? [1.8, .2, .15] : [.2, 1.6, .6], G); } const c = [[-.95, -.15], [.95, -.15], [.95, .15], [-.95, .15]].map(q => at(...q)); c.forEach((q, i) => seg(...q, ...c[(i + 1) % 4], -.3, 1.05)); if (last) return;
    b(.2, 1.3, .1, .7, .8, .03, [.8, .95, .95], C); b(0, 1.4, .24, .05, .7, .03, steel); for (const e of [-1, 1]) { const [u, v] = at(e * .035, .26); pic(no ? 'no' : 'ok', u, 1.72, v, [dt * e, ds * e], .26, .36); } };
  const rail = (t0, s0, t1, s1) => { const l = Math.hypot(t1 - t0, s1 - s0), a = -Math.atan2(s1 - s0, t1 - t0), n = Math.round(l / .2); for (let i = 0; i <= n; i++) bx(t0 + (t1 - t0) * i / n, .6, s0 + (s1 - s0) * i / n, .025, 1.05, .025, steel); for (const y of [.12, 1.14]) bx((t0 + t1) / 2, y, (s0 + s1) / 2, l, .05, .05, steel, S, 0, a); for (const [t, s] of [[t0, s0], [t1, s1]]) bx(t, .85, s, .07, 1.7, .07, steel); seg(t0, s0, t1, s1, -.3, 1.2, false); };
  [-3.6, -5, -6.4, -7.8].forEach((s, i) => gate(LINE, s, [1, 0], false, i === 0)); rail(LINE, -8, LINE, -9); rail(LINE + .9, -3.6, -1.5, -3.6);
  for (let i = 0; i < 5; i++) gate(I[0] + U[0] * i * 1.4, I[1] + U[1] * i * 1.4, N, i === 3, i === 4); rail(I[0] + U[0] * 5.75, I[1] + U[1] * 5.75, I[0] + U[0] * 7.28, 9); rail(-1.95, 4, -1.5, 3.6);
  // ---- blue boards over the ways down and the way to the buses, with the lines on tall signs beside
  for (const [k, t, s, w] of [['hass', -4.7, -6.3, 5], ['buss', -2.2, 0, 5], ['hag', -.9, 6.3, 5]]) { bx(t, 2.98, s, .32, .66, w + .1, navy); bx(t, 2.63, s, .34, .05, w + .12, yellow); pic(k, t - .17, 2.98, s, 'a', w, .6); for (const e of [-2.1, 2.1]) bx(t, 3.7, s + e, .05, .9, .05, black); }
  for (const [t, s] of [[-6.25, -8.5], [-7.35, 8.55]]) { bx(t, 1.15, s, .1, 1.98, .52, navy); pic('line', t - .06, 1.15, s, 'a', .48, 1.9); }
  // a lift that has stopped, on the right behind the barriers
  bx(1.6, 1.25, 8.35, 1.6, 2.5, 1.2, [.5, .52, .55]); bx(.78, 1.12, 8.35, .04, 2.1, .95, [.75, .78, .8]); bx(.755, 1.12, 8.35, .02, 2.1, .02, black); bx(.76, 2.33, 8.35, .03, .16, .4, [1.6, .3, .2], G); seg(.8, 7.75, .8, 9, -.3, 2.5); seg(.8, 7.75, 2.4, 7.75, -.3, 2.5); seg(2.4, 7.75, 2.4, 9, -.3, 2.5);
  // ---- the walls: checked tiles below, a black beam, white corrugated sheet up to the roof
  for (const q of [-1, 1]) { const f = q > 0 ? 'l' : 'r'; for (const [a, b] of [[-8.4, T.b]]) tiled(CH, (a + b) / 2, 1.72, 8.91 * q, f, b - a, 3.44, 1.2); tiled(CH, T.b - .19, 1.72, 6.05 * q, 'a', 5.9, 3.44, 1.2); bx((HIGH + T.b) / 2, 3.52, 8.9 * q, T.b - HIGH, .3, .24, black); for (let t = HIGH + .15, i = 0; t < T.b; t += .3, i++) bx(t, (3.6 + TOP) / 2, (8.95 - i % 2 * .05) * q, .3, TOP - 3.6, .08, i % 2 ? sheet : sheet.map(v => v * .84));
    // the sides of the stairs, down to the platforms
    for (const [s, g] of [[4.77, q > 0 ? 'r' : 'l'], [7.63, q > 0 ? 'l' : 'r']]) tiled(CH, T.stairs / 2, -T.d / 2 - .05, s * q, g, T.stairs, T.d + .1, 1.2); }
  for (const [t, k] of [[HIGH, 1], [T.b - .12, -1]]) { bx(t + k * .05, 3.52, 0, .24, .3, 18, black); for (let s = -8.85, i = 0; s < 9; s += .3, i++) bx(t + k * i % 2 * .05, (3.6 + TOP) / 2, s, .08, TOP - 3.6, .3, i % 2 ? sheet : sheet.map(v => v * .84)); }
  for (const y of [4.55, 5.5]) for (const q of [-1, 1]) bx((HIGH + T.b) / 2, y, 8.86 * q, T.b - HIGH, .025, .05, [.5, .5, .5]);
  // ---- the roof: dark sheet on black girders carried by black columns, ducts of tin, and a strip of sky
  bx((HIGH + T.b) / 2, TOP + .06, 0, T.b - HIGH, .1, 18, [.24, .23, .23]); for (let s = -8.6; s < 9; s += .55) bx((HIGH + T.b) / 2, TOP - .01, s, T.b - HIGH, .05, .1, [.17, .17, .18]); for (const s of [-3.35, 3.35]) bx((HIGH + T.b) / 2, 5.95, s, T.b - HIGH, .42, .22, black); for (const t of [-10.6, -4.6, 1.4, 7.4]) bx(t, 6.2, 0, .22, .4, 17.8, black);
  for (const [t, s] of [[-10.6, -3.35], [-4.6, -3.35], [-10.6, 3.35], [1.4, -3.35], [1.4, 3.35]]) { if (t > -9) { bx(t, 3.1, s, .22, 6.2, .22, black); bx(t, 3.1, s, .28, 6.2, .06, black); if (t < 0) addCircle(...K.at(t, s), .2, 3); } else bx(t, 4.9, s, .22, 2.6, .22, black); } for (const q of [-1, 1]) for (const t of [-4.6, 1.4, 7.4]) bx(t, 3.1, 8.8 * q, .22, 6.2, .2, black);
  for (const s of [4.4, 4.85]) { cy(8.7, 4.6, s, .16, .16, 2.6, [.66, .68, .7]); bx(7.9, 5.85, s, 1.8, .3, .3, [.62, .64, .66]); } bx(6.4, 5.7, 6.2, 2.6, .7, 3.4, [.55, .57, .6]); bx(-1.6, TOP - .06, 6.2, 5.4, .06, 2.4, [.9, .62, .74], G); for (const t of [-3.4, -1.6, .2]) bx(t, TOP - .1, 6.2, .08, .08, 2.5, black);
  // ---- bell lamps
  for (const [t, s, on] of [[-9.6, -5.6, 1], [-9.6, 0, 1], [-9.6, 5.6, 1], [-3, -5.6, 1], [-3.2, .2, 1], [-3, 5.6, 0], [3.4, -5.6, 1], [3.4, 0, 0], [3.4, 5.6, 1]]) { const y = 4.25; bx(t, (y + TOP) / 2 + .3, s, .02, TOP - y - .5, .02, black); cy(t, y + .42, s, .1, .1, .42, black, S, 10); cy(t, y + .12, s, .14, .3, .22, steel); cy(t, y - .09, s, .3, .4, .2, steel); cy(t, y - .185, s, .36, .36, .02, on ? [1.9, 1.75, 1.3] : [.3, .3, .3], on ? G : S); }
  for (const [t, s] of [[-9.6, 0], [2, 0]]) lamp(t, 4.6, s, 13, 0xfff0d4); for (const s of [-6, 6]) lamp(-1, 3.6, s, 10, 0xfff0d4);
  // a brass line in the floor leads everybody the right way
  for (const [t, s, u, v] of [[-22, 0, -9, 0], [-9, 0, -7, -5.6], [-9, 0, -5.2, 4], [-9, 0, 7, 0]]) bx((t + u) / 2, .036, (s + v) / 2, Math.hypot(u - t, v - s), .012, .05, [.8, .62, .22], S, 0, -Math.atan2(v - s, u - t));
  scene.add(K.done());
}
