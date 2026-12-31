// The sheep of stone on Vällingby torg, after Street View 2016 and 2022 and the picture from the air: two that lie nose to nose under the tree by O'Learys, and five in a row across the way in from Vällingbyplan.
import * as THREE from 'three';
const ROW = [[18.9, 73.6], [21.4, 73.1], [23.9, 72.7], [26.4, 72.2], [28.9, 71.7]], TWO = [[-29, 28.4, Math.PI], [-29.2, 25.5, 0]];
// smooth and heavy, all in one block: [across, up, along, half sizes, tilt], with the nose towards +z
const BLOCK = [[0, .3, -.12, .4, .34, .82, 0], [0, .36, -.5, .37, .32, .42, 0], [0, .44, .42, .26, .34, .34, -.5], [0, .74, .66, .17, .19, .2, 0], [0, .69, .85, .115, .12, .2, .3], [.2, .76, .58, .12, .04, .07, 0], [-.2, .76, .58, .12, .04, .07, 0], [.27, .1, .42, .1, .1, .36, 0], [-.27, .1, .42, .1, .1, .36, 0], [.36, .12, -.45, .13, .13, .3, 0], [-.36, .12, -.45, .13, .13, .3, 0]];
export function buildFaren({ B, addCircle, losa }) {
  const row = ROW.map(([x, z]) => [x, z, Math.atan2(2.5, -.48)]);
  for (const [x, z, a] of [...TWO, ...row]) {
    const M = new THREE.Matrix4().makeRotationY(a).setPosition(x, 0, z);
    for (const [u, y, v, w, h, d, t] of BLOCK) B('stone').geom(new THREE.SphereGeometry(1, 10, 7).scale(w, h, d).rotateX(t).translate(u, y, v), M, [1.75, 1.72, 1.62]);
    for (const v of [-.5, .3]) addCircle(x + Math.sin(a) * v, z + Math.cos(a) * v, .36, .7);
    losa.push(['får', x, z, a]);
  }
}
