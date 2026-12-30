// Which shop has which piece of wall, and how long it is: read off the map that Vällingby Centrum itself published in April 2026, and its list of shops in December 2026.
// Every wall of a block is given as two corners on their map (one number along the wall) and the same two corners in the world.
const wall = (a, A, b, B, list) => list.map(([k, p, q]) => { const at = v => [A[0] + (B[0] - A[0]) * (v - a) / (b - a), A[1] + (B[1] - A[1]) * (v - a) / (b - a)], s = at(p), e = at(q); return { k, a: s, b: e, x: (s[0] + e[0]) / 2, z: (s[1] + e[1]) / 2, w: Math.hypot(s[0] - e[0], s[1] - e[1]) }; });
export const UNITS = [
  // H, the block with Åhléns: Pajalagatan, Vällingbygången, the south side, the square
  ...wall(628, [19.5, -49.9], 1144, [81.7, 11], [['hakans', 628, 668], ['guldfynd', 668, 721], ['rituals', 721, 771], ['ahlens', 771, 889], ['carling', 889, 936], ['panduro', 936, 987], ['dressmann', 987, 1043], ['normal', 1043, 1144]]),
  ...wall(94, [81.7, 11], 538, [30.6, 63.3], [['', 166, 198], ['tele2', 198, 233], ['barnbol', 233, 321], ['elgiganten', 321, 359], ['hjartat', 359, 538]]),
  ...wall(1144, [30.6, 63.3], 628, [-31.6, 2.3], [['bvc', 1060, 1029], ['infinn', 1029, 958], ['munchie', 958, 882], ['', 882, 816]]),
  ...wall(94, [19.5, -49.9], 538, [-31.6, 2.3], [['meliva', 150, 194], ['interflora', 194, 251], ['ahlens', 251, 313]]),
  // I, between Vällingbygången and Vännäsgången
  ...wall(94, [87.1, 17], 589, [36.6, 68.9], [['lekia', 94, 139], ['', 139, 237], ['glamour', 237, 285], ['lindex', 285, 388], ['', 388, 438], ['ticket', 438, 510], ['palmen', 510, 589]]),
  ...wall(875, [87.1, 17], 1169, [117.8, 46.8], [['', 934, 990], ['twilfit', 990, 1042], ['klackenbergs', 1042, 1109], ['hallbergs', 1109, 1169]]),
  ...wall(94, [117.8, 46.8], 589, [67.3, 98.8], [['telia', 139, 198], ['mission', 198, 395], ['fsguld', 395, 443], ['khazz', 443, 493], ['mez', 493, 589]]),
  // E, with Systembolaget: Pajalagatan, the short side, Ångermannagatan. The corner by Solursgången is in arkaden.js
  ...wall(833, [24.9, -56.1], 1357, [87.3, 3.4], [['hemtex', 917, 1025], ['glitter', 1025, 1078], ['urpenn', 1078, 1128], ['jarmeus', 1128, 1204], ['kappahl', 1204, 1293], ['dinsko', 1293, 1357]]),
  ...wall(423, [87.3, 3.4], 207, [107.6, -16.9], [['skopunkten', 423, 331], ['synoptik', 331, 207]]),
  ...wall(858, [65.2, -81.4], 1334, [111.9, -30.3], [['fixmix', 858, 899], ['esuki', 899, 939], ['godis', 1128, 1204], ['svfoto', 1204, 1254], ['nordic', 1254, 1334]]),
  // G, the T-banehuset
  ...wall(186, [-36.2, -97.2], 417, [-7.9, -69.2], [['harstudio', 186, 245], ['espresso', 357, 417]]),
  ...wall(92, [-9.8, -67.3], 463, [-49.2, -27.4], [['', 182, 230], ['pressbyran', 317, 391], ['elite', 391, 426], ['yama', 426, 463]]),
  ...wall(417, [-49.2, -27.4], 186, [-77.5, -55.3], [['haratel', 350, 315], ['ria', 300, 245], ['svea', 245, 186]]),
  ...wall(463, [-77.5, -55.3], 92, [-36.2, -97.2], [['spel', 391, 348]]),
  // A, the long house over Solursgaraget: metres from the way out. Their signs are on the glass, in garage.js
  ...wall(0, [81.2, -99.4], 102.4, [150.83, -24.32], [['solexpress', 72, 83.4], ['sefina', 83.4, 88]])
];
export const GONE = ['bikbok', 'backmans', 'nilson', 'direkten', 'partyland', 'swedbank']; // no longer on the map
// new in town since the first version: [logo, x, z, how wide the sign is]; those in the blocks above get their place from there
export const NEW = [['barnbol', 4.6], ['infinn', 3.6], ['munchie', 4.4], ['glamour', 4], ['fsguld', 4], ['khazz', 4.6], ['mez', 2.6], ['jarmeus', 4], ['fixmix', 3], ['esuki', 3], ['godis', 4.4], ['nordic', 4.6], ['harstudio', 4], ['elite', 3], ['spel', 4], ['carling', 4.6], ['panduro', 4.6], ['meliva', 3.6], ['palmen', 3.8], ['ria', 3], ['svea', 3.4]].map(([k, w]) => { const u = UNITS.find(u => u.k === k); return [k, u.x, u.z, w]; }).concat([['babas', 11, 70, 3.8], ['shades', -46, 46, 3], ['hedlunds', 22, 110, 3.6], ['soderlings', 28, 115, 3.6], ['fastighet', 19.7, 104.4, 4.4], ['ceylon', 33.2, 117.3, 3], ['skomakare', 120.5, -3.5, 3.8]]);
// the unit that this point of a wall belongs to
export const unitAt = (x, z) => UNITS.find(u => { const dx = u.b[0] - u.a[0], dz = u.b[1] - u.a[1], l = u.w, t = ((x - u.a[0]) * dx + (z - u.a[1]) * dz) / l; return t >= 0 && t < l && Math.abs((x - u.a[0]) * dz - (z - u.a[1]) * dx) / l < 2.6; });
// ---- rooms as wide as the shop: [logo -> metres] for those whose block is not measured above, the door in the middle
const WIDE = { nostalgi: 11, handelsbanken: 11, clas: 13, stadium: 19, kicks: 15, gina: 11, tiger: 11, kjell: 7.5, synsam: 7.5, specsavers: 11 };
export function widen(ROOMS, byId, inPoly, world, local, ok) {
  for (const R of ROOMS) { if (!R.logo || R.lo || !['hjartat', 'lindex', 'normal', 'interflora', 'hemtex'].concat(Object.keys(WIDE)).includes(R.logo)) continue; const u = UNITS.find(u => u.k === R.logo), P = byId[R.b].p, a = P[R.i], q = P[(R.i + 1) % P.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]); let lo = -(WIDE[R.logo] || 0) / 2, hi = -lo;
    if (u) { const e = [u.a, u.b].map(p => (p[0] - R.x) * R.ux + (p[1] - R.z) * R.uz).sort((a, b) => a - b); lo = e[0]; hi = e[1]; }
    const free = s => { if (R.t + s < .4 || R.t + s > l - .4 || !ok(R, R.t + s)) return false; for (let v = .1; v <= R.d + .2; v += .5) { const p = world(R, s, v); if (!inPoly(...p, P)) return false; for (const o of ROOMS) if (o !== R) { const [U, V] = local(o, ...p); if (V > -.2 && V < o.d + .35 && U > (o.lo ?? -o.w / 2) - .4 && U < (o.hi ?? o.w / 2) + .4) return false; } } return true; };
    const grow = (k, to) => { let s = R.w / 2; while (s + .25 <= to && free(k * (s + .25))) s += .25; return s; }; const L = grow(-1, -lo), H = grow(1, hi); if (L + H < R.w + .6) continue; R.lo = -L; R.hi = H; R.wide = 1; R.far = Math.max(L, H) ** 2 + R.d ** 2 + 1; }
  // deeper too, where the house has room for it: the till stays where it is, and behind it there is somewhere to go
  for (const R of ROOMS) { if (!R.logo || ['olearys', 'baron', 'jmtobak', 'tegel'].includes(R.logo)) continue; const P = byId[R.b].p, lo = R.lo ?? -R.w / 2, hi = R.hi ?? R.w / 2, fits = d => { for (let u = lo - .15; u <= hi + .4; u += .5) for (const v of [d, d + .3]) { const p = world(R, Math.min(u, hi + .15), v); if (!inPoly(...p, P)) return false; for (const o of ROOMS) if (o !== R) { const [U, V] = local(o, ...p); if (V > -.2 && V < o.d + .35 && U > (o.lo ?? -o.w / 2) - .4 && U < (o.hi ?? o.w / 2) + .4) return false; } } return true; }; let d = R.d; while (d < 7.7 && fits(d + .25)) d += .25; R.d = d; R.far = Math.max(-lo, hi) ** 2 + d * d + 1; }
}
