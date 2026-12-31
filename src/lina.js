// The strings of bulbs over the square, from the corner of Åhlénshuset out to the canopies and to Fontänen: where they hang, how they are drawn, and how they give when somebody comes along one of them with his bat over it.
// Nothing is moved: they hang where they do in the real Vällingby. What he does up there is in game.js (updLina)
import * as THREE from 'three';
const TOP = [-33.2, 8.4, .6], ENDS = [[-52, 5.4, -30], [-66, 5.4, -22], [-64.6, 8.4, 4.4], [-57.4, 8.4, 12], [-30, 5.4, -28]];
export const HANG = 2.12; // from the string down to the soles of his feet
export const LINOR = ENDS.map(([x, y, z]) => { const l = Math.hypot(x - TOP[0], z - TOP[2]), n = Math.round(l / 1.15); return { x, y, z, l, n, dx: (x - TOP[0]) / l, dz: (z - TOP[2]) / l, at: 0, give: 0, v: 0, bb: [Math.min(x, TOP[0]) - 1, Math.min(z, TOP[2]) - 1, Math.max(x, TOP[0]) + 1, Math.max(z, TOP[2]) + 1] }; });
const still = (L, t) => TOP[1] + (L.y - TOP[1]) * t - Math.sin(t * Math.PI) * L.l * .045;
// how high it hangs s metres out from the corner; with his weight in it lowest just where he is
export const linaY = (L, s) => { const t = Math.min(1, Math.max(0, s / L.l)), p = Math.min(.97, Math.max(.03, L.at / L.l)); return still(L, t) - L.give * Math.min(t / p, (1 - t) / (1 - p)); };
export const onLina = (L, s) => ({ x: TOP[0] + L.dx * s, y: linaY(L, s), z: TOP[2] + L.dz * s, dy: (still(L, Math.min(1, (s + .2) / L.l)) - still(L, Math.max(0, (s - .2) / L.l))) / .4 });
// the string within reach of hands at height h
export function linaAt(x, z, h, near = .95) { let b = null, m = near; for (const L of LINOR) { if (x < L.bb[0] || x > L.bb[2] || z < L.bb[1] || z > L.bb[3]) continue; const X = x - TOP[0], Z = z - TOP[2], s = X * L.dx + Z * L.dz, o = Math.abs(X * L.dz - Z * L.dx); if (s < .9 || s > L.l - .9 || o > m) continue; const d = h - linaY(L, s); if (d < -.45 || d > .95) continue; m = o; b = { L, s }; } return b; }
export function hangLinor(W, scene) {
  const bulbs = LINOR.reduce((s, L) => s + L.n - 1, 0), bits = LINOR.reduce((s, L) => s + L.n, 0), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), A = new THREE.Vector3(), Z = new THREE.Vector3(), X = new THREE.Vector3(1, 0, 0), C = new THREE.Vector3();
  const cord = new THREE.InstancedMesh(new THREE.BoxGeometry(1, .025, .025), new THREE.MeshBasicMaterial({ color: 0x14121c }), bits), bulb = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.13, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.25, .6) }), bulbs); let i0 = 0, j0 = 0; for (const L of LINOR) { L.i = i0; L.j = j0; i0 += L.n; j0 += L.n - 1; }
  const lay = L => { let px, py, pz; for (let i = 0; i <= L.n; i++) { const s = L.l * i / L.n, x = TOP[0] + L.dx * s, y = linaY(L, s), z = TOP[2] + L.dz * s; if (i && i < L.n) bulb.setMatrixAt(L.j + i - 1, M.makeScale(.42, .42, .42).setPosition(x, y - .1, z)); if (i) { A.set(x - px, y - py, z - pz); const l = A.length(); Q.setFromUnitVectors(X, A.divideScalar(l)); cord.setMatrixAt(L.i + i - 1, M.compose(C.set((x + px) / 2, (y + py) / 2, (z + pz) / 2), Q, Z.set(l, 1, 1))); } px = x; py = y; pz = z; } cord.instanceMatrix.needsUpdate = bulb.instanceMatrix.needsUpdate = true; };
  LINOR.forEach(lay); for (const m of [cord, bulb]) { m.computeBoundingSphere(); m.boundingSphere.radius += 1; scene.add(m); }
  // his weight pulls it down (L.on), and when he has let go it swings a while before it hangs still. A string that hangs still costs nothing
  W.update.push(dt => { for (const L of LINOR) { if (!L.on && !L.give && !L.v) continue; dt = Math.min(dt, .033); L.v += ((L.on ? .34 : 0) - L.give) * 95 * dt; L.v *= Math.exp(-dt * (L.on ? 7 : 2.4)); L.give += L.v * dt; if (!L.on && Math.abs(L.give) < .003 && Math.abs(L.v) < .03) L.give = L.v = 0; lay(L); } });
}
