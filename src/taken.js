// What stands on the flat roofs of the centre, after the picture from above (2026): the tar in its own colour on each house, the lantern in the middle of the station, the dome and the sun panels on Åhléns,
// skylights, fans and pipes. Whatever is higher than a knee is solid, and he can get up on it.
import { addTop } from './rorelse.js';
const A = Math.PI / 4, C = Math.SQRT1_2; // the whole centre lies at half a right angle to the map. w runs north-east, d south-east
export const TAR = { 63795: [2.5, 2.45, 2.35], 63800: [1.95, 1.98, 2.05], 77704: [1.7, 1.85, 2.05], 77705: [2.3, 2.3, 2.35], 77712: [1.15, 1.3, 1.55], 63794: [1.9, 1.9, 1.9], 77711: [1.05, 1.15, 1.35], 77713: [1.05, 1.15, 1.35], 68149: [1.2, 1.25, 1.35], 68190: [1.1, 1.2, 1.4] };
const TIN = { 63795: [1.05, 1.03, 1], 63800: [.85, .87, .92], 77704: [.8, .84, .92], 77705: [1.15, .22, .16], 77712: [.5, .55, .64], 63794: [.8, .8, .82], 77711: [.5, .54, .62], 77713: [.5, .54, .62] };
export const rim = id => TIN[id] || [.42, .38, .35];
export function buildTaken(B, byId, addSeg) {
  let Y = 0; const on = id => { Y = byId[id].h - .3; }, q = (x, z, a, b) => [x + (a + b) * C, z + (b - a) * C];
  const solid = (P, h) => { P.forEach((a, i) => addSeg(...a, ...P[(i + 1) % P.length], Y - .5, Y + h - .06)); addTop('lada', P, Y + h, true); };
  const four = (x, z, w, d) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => q(x, z, a * w / 2, b * d / 2));
  const box = (x, z, w, d, h, c = [.95, .95, 1], k = 'metal') => { B(k).box(x, Y + h / 2, z, w, h, d, A, c); if (h > .55) { B('concrete').box(x, Y + h - .04, z, w + .16, .1, d + .16, A, c.map(v => v * .7)); solid(four(x, z, w, d), h); } };
  // a pane in a frame, with n by m bars
  const pane = (x, z, w, d, h, n, m, c = [.34, .62, .62], rx = 0) => { B('concrete').box(x, Y + h / 2, z, w + .3, h, d + .3, A, [.9, .9, .92]); B('teal').box(x, Y + h + .02, z, w, .06, d, A, c); for (let i = 1; i < n; i++) { const p = q(x, z, (i / n - .5) * w, 0); B('concrete').box(p[0], Y + h + .06, p[1], .09, .06, d, A, [1.2, 1.2, 1.2]); } for (let i = 1; i < m; i++) { const p = q(x, z, 0, (i / m - .5) * d); B('concrete').box(p[0], Y + h + .06, p[1], w, .06, .09, A, [1.2, 1.2, 1.2]); } if (h > .55) solid(four(x, z, w + .3, d + .3), h + .08); };
  // a block of fans, n by m of them
  const fans = (x, z, n, m, s = 1.5, h = 1.5) => { box(x, z, n * s, m * s, h, [.62, .66, .74]); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const p = q(x, z, (i - (n - 1) / 2) * s, (j - (m - 1) / 2) * s); B('dark').cyl(p[0], Y + h + .06, p[1], s * .4, s * .4, .12, 10, [.8, .8, .9]); B('metal').box(p[0], Y + h + .13, p[1], s * .74, .03, .12, A + i + j, [1.1, 1.1, 1.1]); B('metal').box(p[0], Y + h + .13, p[1], .12, .03, s * .74, A + i + j, [1.1, 1.1, 1.1]); } };
  const hatch = (x, z, s = 1) => { B('concrete').box(x, Y + .16, z, s + .24, .32, s + .24, A, [.7, .7, .74]); B('teal').box(x, Y + .35, z, s, .1, s, A, [.8, .85, .85]); };
  const pipe = (x, z, l, along, h = .3) => B('metal').box(x, Y + h, z, along ? l : .28, .28, along ? .28 : l, A, [.8, .84, .9]);
  const hood = (x, z, r = .5, h = 1) => { B('metal').cyl(x, Y + h / 2, z, r * .7, r * .7, h, 9, [.7, .72, .78]); B('metal').cyl(x, Y + h + .1, z, r * .5, r * 1.15, .3, 9, [.55, .57, .62]); };

  on(63800); { const x = -41.7, z = -61.4, dia = (r, R, h, y, k, c) => B(k).cyl(x, Y + y + h / 2, z, r, R, h, 4, c); // the station: the waiting hall looks up out of the middle of the roof
    dia(16.6, 16.6, .04, .01, 'concrete', [.36, .36, .34]); dia(10.7, 12.2, 2, 0, 'cream', [.86, .92, .74]); dia(10.8, 10.8, .1, 2, 'concrete', [.75, .77, .82]); dia(.2, 10.4, .5, 2.02, 'metal', [.95, .97, 1.05]);
    solid([[x, z - 11.3], [x + 11.3, z], [x, z + 11.3], [x - 11.3, z]], 2.12);
    for (let i = 0; i < 4; i++) for (let j = 1; j < 9; j++) { const t = j / 9, P = [[0, -1], [1, 0], [0, 1], [-1, 0]], a = P[i], b = P[(i + 1) % 4], u = a[0] + (b[0] - a[0]) * t, v = a[1] + (b[1] - a[1]) * t; B('concrete').box(x + u * 11.5, Y + 1, z + v * 11.5, .12, 1.95, .12, A, [.62, .66, .52]); }
    fans(-23.8, -77.2, 3, 2); box(-28.4, -80, 2.6, 1.6, 1.1); box(-20, -72.6, 1.8, 1.8, .9); box(-27, -74.2, 1.2, 2.6, .8); hood(-30.5, -84); hood(-32.6, -85.6); hood(-21, -68.8, .4); pipe(-25.9, -83, 5, true); for (let i = 0; i < 6; i++) hatch(-57.6 + i * 2.7, -46.6 + i * 2.7, .8); for (let i = 0; i < 4; i++) hatch(-54 + i * 3, -69.6 - i * 3, .8); }

  on(63795); { const x = 16.6, z = -2.4; B('concrete').cyl(x, Y + .5, z, 7.2, 7.4, 1, 28, [1.15, 1.13, 1.1]); B('teal').cyl(x, Y + 1.55, z, 3.4, 6.5, 1.1, 28, [.24, .46, .44]); B('teal').cyl(x, Y + 2.3, z, .3, 3.4, .4, 28, [.28, .52, .5]); // the round window over the department store
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI, u = Math.sin(a), v = Math.cos(a); for (const s of [1, -1]) B('concrete').box(x + u * 4.95 * s, Y + 1.6, z + v * 4.95 * s, .09, .09, 3.35, a + (s < 0 ? Math.PI : 0), [1.2, 1.2, 1.2], 1, .34); } B('concrete').cyl(x, Y + 2.14, z, 3.5, 3.5, .09, 28, [1.2, 1.2, 1.2]);
    const ring = r => Array.from({ length: 12 }, (_, i) => [x + Math.sin(i * Math.PI / 6) * r, z - Math.cos(i * Math.PI / 6) * r]); solid(ring(7.2), 1); solid(ring(3.6), 2.18);
    pane(-1.7, -16.7, 14, 5, .5, 10, 4, [.2, .5, .46]); for (let i = 0; i < 11; i++) { const p = q(-2.7, 11, 0, (i - 5) * 1.65); B('dark').box(p[0], Y + .5, p[1], 3.1, .06, 1.5, A, [1.1, 2.4, 5.2], 1, 0, .16); B('metal').box(p[0], Y + .25, p[1], 2.4, .4, .1, A, [.9, .9, .9]); } // the sun panels
    pane(26.3, 3.3, 3.4, 3.4, .4, 2, 2, [.2, .22, .24]); box(19.3, -16.4, 10, 2.8, 1.7, [.6, .62, .7]); box(58.6, 5.6, 5, 5, 2.2, [1.2, 1.18, 1.14], 'concrete'); fans(27.2, 20.6, 2, 1, 1.3, 1); fans(41.8, 4.2, 2, 1, 1.3, 1); fans(26.8, -8.4, 2, 1, 1.3, 1); box(20.4, -11, 1.8, 1.8, 1); box(39.4, 6.2, 1.4, 1.8, .9); box(36.8, 21, 1.6, 2.2, 1); box(23.4, 34.4, 2.2, 1.6, 1.1); box(29.4, 34.8, 2.2, 2.2, 1.2); pane(14.8, 17.6, 1.4, 6.6, .8, 1, 5, [.22, .4, .4]); for (const [x, z] of [[33, 11], [44, 14], [50, -2], [30, 44], [34, 38]]) hood(x, z); }

  on(77704); fans(-3.6, -131.2, 2, 4, 1.5, 1.6); fans(-20.4, -149, 1, 3, 1.4, 1.3); { const x = -10.6, z = -142.5; B('concrete').box(x, Y + .03, z, 11.4, .06, 11.4, A, [1.5, 1.42, 1.15]); for (const [a, b, w, d] of [[0, -5.8, 12, .4], [0, 5.8, 12, .4], [-5.8, 0, .4, 11.2], [5.8, 0, .4, 11.2]]) { const p = q(x, z, a, b); box(...p, w, d, .8, [.8, .84, .92], 'concrete'); } for (const [a, b] of [[-2, 1.4], [1.8, -1.8], [2, 2.4]]) { const p = q(x, z, a, b); B('planks').box(p[0], Y + .3, p[1], 2.2, .5, .7, A, [1.1, .95, .8]); } } // the yard up on Kirunahuset, with its benches
  for (const [x, z] of [[1.4, -147], [5, -143.4], [-17, -136], [-13.4, -132.4], [9.6, -138.6], [-21.4, -140.4]]) hatch(x, z, 1.1); box(12.1, -134.3, 3, 3.4, 1.4, [.5, .54, .62]); pipe(20, -112, 16, false); pipe(26, -98, 12, true); for (const [x, z] of [[24, -118], [30, -106], [36, -92], [12, -84], [2, -92]]) hood(x, z);

  on(77705); { const x = -50, z = -181.6; box(x, z, 13, 18, .8, [1.35, 1.35, 1.38], 'concrete'); Y += .8; pane(-53.2, -184.6, 5.4, 6.6, .3, 4, 5, [.36, .6, .84]); pane(-43.4, -183.4, 2, 3, .3, 1, 2, [.36, .6, .84]); hood(-47, -176, .4, .8); hood(-55, -178, .4, .8); Y -= .8; fans(-39.6, -176, 2, 1, 1.3, 1); for (const [x, z] of [[-62, -181], [-52, -194], [-37, -183], [-50, -166]]) hatch(x, z, .8); }

  on(77712); fans(59.8, -48.4, 4, 3, 1.7, 1.9); for (let i = 0; i < 6; i++) pipe(...q(53.6, -54.4, -2.5 + i, 0), 6.4, false, .5); for (const [x, z] of [[62.5, -64.4], [95, -29]]) { const p = q(x, z, 0, .4); B('dark').cyl(p[0], Y + .9, p[1], 1.1, 1.3, 1.8, 14, [1.2, 1.3, 1.6]); const P = Array.from({ length: 8 }, (_, i) => [p[0] + Math.sin(i * A) * 1.25, p[1] - Math.cos(i * A) * 1.25]); solid(P, 1.82); }
  pane(77.5, -47.2, 4.4, 3.4, 1, 3, 2, [.8, .84, .86]); box(88.4, -34, 4.4, 8, 2.3, [.62, .68, .8]); pane(82.6, -33, 3, 2, .4, 2, 1, [.3, .36, .4]); hatch(45.8, -56, 1.3); for (const [x, z] of [[72, -58], [80, -50.6], [70, -42], [76, -30], [86, -16], [62, -36]]) hood(x, z); pipe(72, -36, 14, false);

  on(63794); box(72.2, 38.6, 11, 5.6, 1.5, [1.3, 1.3, 1.3], 'concrete'); box(47.4, 68.4, 4.4, 3.6, 1.3, [.9, .92, .96]); hood(59, 53); hood(63, 57); fans(83, 27.4, 2, 1, 1.3, 1);
  on(77711); box(9.4, 107.4, 2, 6, 1.2, [1.25, 1.25, 1.25], 'concrete'); box(18.4, 113.4, 5, 9, .9, [.5, .54, .62]); for (const [x, z] of [[2, 101], [24, 126], [27, 120]]) hood(x, z); hatch(12, 118, 1);
  on(77713); for (let i = 0; i < 6; i++) hatch(-17.4 + i * 4.2, 57.4 + i * 4.2, 1.1); fans(-4.4, 71.6, 2, 1, 1.4, 1.1); pipe(-9, 64, 9, false); pipe(2.6, 78, 6, false); hood(-1, 63); box(5, 77, 2.4, 3, 1.3, [.6, .64, .72]);
  on(68149); fans(-76, 14, 2, 2, 1.4, 1.2); hood(-83, 20); hood(-69, 8); hatch(-73, 22, 1.1);
  on(68190); fans(118, 14, 2, 2, 1.4, 1.2); box(128, 22, 3, 5, 1.4, [.6, .64, .74]); hood(108, 8); hood(112, 16); hatch(134, 14, 1.1); hatch(121, 28, 1.1);
}
