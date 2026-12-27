// Albert Aronssons torg, up behind Kulturhuset Trappan, after the picture from the air and Street View 2022: grass between the long stairs and the white houses, clipped lindens and benches along the church,
// the low dark band of windows in its brick wall, two leafy trees on the square and the way in to the dancing school.
// It has dice of its own, so that nothing else in the town moves. Drawn before the hill is raised: what stands near a wall is lifted with its house, the rest with the ground.
import * as THREE from 'three';
import { rng } from './textures.js';
import { roofLift } from './hojd.js';
const KYRKA = 69994, A = [-120.3, 1.3], U = [-.9782, -.2078], N = [-.2078, .9782]; // the wall of the church towards the path, from its eastern corner
const DORR = [-106.17, 16.45], D = [-.766, .642], ANG = -Math.atan2(-.642, -.766); // the back wall of the house at the top
export const aronssonGround = area => area('#ff0000', [[-107.9, -20], [-96.8, -16.5], [-95.4, -13.4], [-102.4, -9], [-100.8, -4.2], [-105.5, -1.2], [-103.3, 3], [-108.6, 5.3], [-114.2, 5.3]]);
export function buildAronsson(B, addCircle, sign) {
  const r = rng(2422), bark = [.62, .5, .42], m = new THREE.Matrix4(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1);
  const limb = (x, y, z, a, tilt, l, w) => { const d = new THREE.Vector3(Math.sin(tilt) * Math.cos(a), Math.cos(tilt), Math.sin(tilt) * Math.sin(a)); B('bark').geom(new THREE.CylinderGeometry(w * .6, w, l, 5, 1, true), m.compose(new THREE.Vector3(x, y, z).addScaledVector(d, l / 2), new THREE.Quaternion().setFromUnitVectors(up, d), one).clone(), bark); return [x + d.x * l, y + d.y * l, z + d.z * l]; };
  const tuft = (x, y, z, R, c) => B('leaves').geom(new THREE.IcosahedronGeometry(R, 1), new THREE.Matrix4().makeRotationY(r() * 6).scale(new THREE.Vector3(1, .72, 1)).setPosition(x, y, z), [c, c * 1.05, c * .75]);
  // clipped lindens: a thick trunk, arms straight out and a flat hat of leaves
  const lind = (x, z) => { addCircle(x, z, .25, 4); B('bark').cyl(x, 1.1, z, .16, .24, 2.4, 7, bark); for (let i = 0; i < 6; i++) { const e = limb(x, 2.2, z, i * 1.047 + r() * .3, 1.15 + r() * .15, 1.25 + r() * .3, .1); tuft(e[0], e[1] + .15, e[2], .55 + r() * .2, .8 + r() * .35); } tuft(x, 2.95, z, .75, .95); };
  const tree = (x, z, s) => { addCircle(x, z, .3 * s, 5); B('bark').cyl(x, 1.2 * s, z, .15 * s, .24 * s, 2.6 * s, 7, bark); for (let i = 0; i < 5; i++) { const e = limb(x, 2.3 * s, z, i * 1.257 + r() * .4, .5 + r() * .25, 1.9 * s, .1 * s); tuft(e[0], e[1] + .3 * s, e[2], (1.15 + r() * .35) * s, .75 + r() * .4); } tuft(x, 5.3 * s, z, 1.45 * s, 1); };
  const at = (t, d) => [A[0] + U[0] * t + N[0] * d, A[1] + U[1] * t + N[1] * d], wa = -Math.atan2(U[1], U[0]);
  for (const t of [4, 11, 18, 25, 32]) lind(...at(t, 3.1));
  const seat = (x, z, a) => { const q = (u, v) => [x + u * Math.cos(a) + v * Math.sin(a), z - u * Math.sin(a) + v * Math.cos(a)]; for (let i = 0; i < 4; i++) { const [X, Z] = q(0, -.2 + i * .13); B('planks').box(X, .46, Z, 2, .05, .1, a, [1.6, 1.3, 1]); } for (let i = 0; i < 3; i++) { const [X, Z] = q(0, -.3 - i * .04); B('planks').box(X, .62 + i * .14, Z, 2, .1, .04, a, [1.6, 1.3, 1]); } for (const s of [-.8, .8]) { const [X, Z] = q(s, 0); B('dark').box(X, .22, Z, .07, .44, .5, a); } for (const s of [-.6, 0, .6]) addCircle(...q(s, 0), .4, .8); };
  seat(...at(7.5, 3), -.21); seat(...at(21.5, 3), -.21);
  // the band of windows, level all the way as the path rises and falls below it
  { const y = 7.15 - roofLift(KYRKA), n = 22, w = 1.45, bx = (k, t, h, d, W, H, T, c) => { const [x, z] = at(t, d); B(k).box(x, h, z, W, H, T, wa, c); }; bx('dark', 2 + n * w / 2, y, .03, n * w + .1, 1.15, .06, [.28, .28, .34]); for (let i = 0; i < n; i++) bx('metal', 2 + (i + .5) * w, y, .06, w - .2, .92, .05, i % 5 === 3 ? [.75, .72, .62] : [.2, .25, .33]); bx('dark', 2 + n * w / 2, y - .6, .08, n * w + .2, .07, .16, [.5, .5, .55]); }
  tree(-115, 16, 1.05); tree(-95.8, 29.2, 1.15);
  // the way in at the back: a dark double door with glass, a small roof, a lamp-lit name and a blue bin
  { const g = 6.5, p = (u, d) => [DORR[0] + D[1] * u + D[0] * d, DORR[1] - D[0] * u + D[1] * d], a = -Math.atan2(-D[0], D[1]), bx = (k, u, y, d, W, H, T, c) => { const [x, z] = p(u, d); B(k).box(x, y, z, W, H, T, a, c); };
    bx('dark', 0, g + 1.1, .03, 2.1, 2.5, .08, [.45, .45, .5]); for (const s of [-.48, .48]) { bx('metal', s, g + 1.35, .08, .66, 1.6, .05, [.95, .8, .5]); bx('metal', s * .28, g + 1.05, .13, .05, .4, .06, [1, .85, .5]); } bx('rooftar', 0, g + 2.55, .3, 2.7, .14, .8, [.6, .58, .6]);
    const [x, z] = p(0, .14); sign(x, g + 3.1, z, Math.atan2(D[0], D[1]), 4.4, 'BALETT & DANS', { fg: '#26242c', font: '64px Spartan', em: .2 });
    const [X, Z] = p(3.6, .75); B('green').box(X, .62, Z, 1.2, 1.05, .8, a, [.12, .28, .8]); B('green').box(X, 1.2, Z, 1.28, .12, .88, a, [.09, .2, .62]); addCircle(X, Z, .6, 1.3); }
}
