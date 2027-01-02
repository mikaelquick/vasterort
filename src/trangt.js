// Where it is narrow on a rail: a wall close beside it, or something low over it. Measured against what is drawn by RACKTABELL() in tools/check206.js and kept here, so nothing is looked for while he slides. How he gets through is in trick.js (vaggPose) and updGrind in game.js
import { TRANGT } from '../data/trangt.js';
// rails that go through things: there he is stopped as by any fence, but cannot slide. The lorry on its side, the slats of two signs, the brick posts of a fence. x, z in the middle of it
const BORT = [[-239.6, -92.9], [91, -114.7], [96, -119.3], [-150.5, -106], [150, -135]];
// fences where only the middle bar was found, since the top one lies higher than a rail is looked for
const HOJ = [[100, -202, .42], [153, -214, .42], [180, -164, .42]];
const mid = p => { let l = 0; for (let i = 1; i < p.length; i++) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][2] - p[i - 1][2]); let s = l / 2; for (let i = 1; i < p.length; i++) { const a = p[i - 1], b = p[i], w = Math.hypot(b[0] - a[0], b[2] - a[2]); if (s <= w) return [a[0] + (b[0] - a[0]) * s / w, a[2] + (b[2] - a[2]) * s / w]; s -= w; } return [p[0][0], p[0][2]]; };
const at = (L, p, r = 1.6) => { const [x, z] = mid(p); return L.find(q => Math.hypot(q[0] - x, q[1] - z) < r); };
export const hoj = p => { const q = at(HOJ, p); if (q) for (const a of p) a[1] += q[2]; return p; };
export const nyckel = R => { const a = R.p[0]; return [a[0].toFixed(0), a[2].toFixed(0), R.l.toFixed(0)].join(); };
// the table is written for the one of the two ways that is not back
export function laggTrangt(rails) { for (const R of rails) if (!R.back) { if (at(BORT, R.p)) { R.no = 1; if (R.rev) R.rev.no = 1; } R.hoj = at(HOJ, R.p)?.[2]; const t = TRANGT[nyckel(R)]; if (!t) continue; R.tr = t; if (R.rev) R.rev.tr = { v: t.v.map(([a, b, s, d]) => [R.l - b, R.l - a, -s, d]), l: t.l.map(([a, b, h]) => [R.l - b, R.l - a, h]) }; } }
const ut = { o: 0, d: 1, h: 9 };
// at s on R, and a little before and after it: o: which side the wall is on (1 left, -1 right, 0 none), d: how far off it is, h: how high it is over the rail, as far ahead as he gets in the time he needs to duck
export function smalt(R, s, v = 0) { ut.o = 0; ut.d = 1; ut.h = 9; if (!R.tr) return ut; for (const q of R.tr.v) if (s > q[0] - .25 - v * .16 && s < q[1] + .25 && q[3] < ut.d) { ut.o = q[2]; ut.d = q[3]; } for (const q of R.tr.l) if (s > q[0] - .3 - v * .22 && s < q[1] + .3) ut.h = Math.min(ut.h, q[2]); return ut; }
// the lowest place he passes on the next m metres
export const lagst = (R, s, m) => { let h = 9; if (R.tr) for (const q of R.tr.l) if (q[1] > s - .3 && q[0] < s + m + .3) h = Math.min(h, q[2]); return h; };
