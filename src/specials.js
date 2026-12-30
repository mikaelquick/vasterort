// What the big ones leave behind: the guns. And the policeman's car.
import * as THREE from 'three';
import { Batch, addCircle, groundY, place } from './world.js';
import { storeWorld, DEEP } from './store.js';
import { G, W, scene, picks } from './game.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// ---- found on the ground, where the boss fell
export const LOOTS = { smg: { name: 'K-PIST', from: 'polis' }, armborst: { name: 'ARMBORST', from: 'ra' }, gevar: { name: 'M16', from: 'chef' }, spikpistol: { name: 'SPIKPISTOL', from: 'vagnvakt' }, magnum: { name: 'REVOLVER', from: 'styrelsen' }, studsare: { name: 'ÄLGSTUDSARE', from: 'grannfru' }, halvauto: { name: 'HALVAUTOMAT', from: 'galt' }, minigun: { name: 'MINIGUN', from: 'stins' } };
const made = {};
export function dropSpecial(k, p, make) {
  if (picks.some(q => q.k === k)) return; if (!made[k]) { const g = made[k] = new THREE.Group(), m = make(); m.scale.setScalar(k === 'minigun' ? 1.3 : k === 'smg' || k === 'armborst' || k === 'gevar' || k === 'studsare' || k === 'halvauto' ? 1.5 : 2); g.add(m, new THREE.Mesh(new THREE.TorusGeometry(.62, .035, 6, 26).rotateX(Math.PI / 2).translate(0, -.25, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.7, .7) }))); } const g = made[k].clone(); /* the shape is built once */ g.position.copy(p); g.position.y += .9; scene.add(g); picks.push({ k, m: g, v: V(0, 0, 0), t: 0, still: 1, special: 1 });
}
// a boss is dead but its weapon was never picked up (or the save is older than the weapon): put it back
export function owed(make) {
  const S = G.S, at = { smg: S.dead.polis, armborst: S.dead.ra, spikpistol: S.dead.vagnvakt, magnum: S.dead.styrelsen, studsare: S.dead.grannfru, halvauto: S.dead.galt, minigun: S.q.win && place(-30, 14, 1.2), gevar: S.q.chef && [...storeWorld(52.6, 39.6), 0, DEEP] }; for (const k in at) { const a = at[k]; if (!a || S.q[k]) continue; const y = a[3] ?? 0; dropSpecial(k, V(a[0], y, a[1]), () => make(k)); }
}
// pictures for the map: what is still out there, and where; held: a boss still has it
export function arms() { const S = G.S, c = G.chests.find(c => c.id === 'gun'), s = G.spots.find(s => s.id === 'polis'), [cx, cz] = storeWorld(5.8, 0), l = []; if (!S.q.shotgun) l.push({ k: 'shotgun', x: c.x, z: c.z }); if (!S.q.smg) l.push({ k: 'smg', x: s.x, z: s.z }); if (!S.q.armborst) l.push({ k: 'armborst', x: 112, z: -195 }); if (!S.q.gevar) l.push({ k: 'gevar', x: cx, z: cz }); { const v = G.spots.find(s => s.id === 'vagnvakt'); if (!S.q.spikpistol && v) l.push({ k: 'spikpistol', x: v.x, z: v.z }); } { const v = G.spots.find(s => s.id === 'styrelsen'); if (!S.q.magnum && v) l.push({ k: 'magnum', x: v.x, z: v.z }); } { const v = G.spots.find(s => s.id === 'grannfru'); if (!S.q.studsare && v) l.push({ k: 'studsare', x: v.x, z: v.z }); } for (const a of l) { const q = picks.find(q => q.k === a.k); a.held = a.k !== 'shotgun' && !q; if (q) { a.x = q.m.position.x; a.z = q.m.position.z; } } return l; }
// ---- the car: its blue lights show the way to him
export function buildPolice(x, z) {
  [x, z] = place(x, z, 3); const a = .9, b = new Batch(), q = (dx, dz) => [x + dx * Math.cos(a) + dz * Math.sin(a), z - dx * Math.sin(a) + dz * Math.cos(a)], bx = (dx, y, dz, w, h, d, c) => { const [X, Z] = q(dx, dz); b.box(X, y, Z, w, h, d, a, c); }, white = [.95, .96, 1], blue = [.08, .2, .62], yel = [1.05, .85, .1], dk = [.05, .06, .08];
  bx(0, .64, 0, 1.8, .52, 4.7, white); for (const s of [-1, 1]) { for (let i = -4; i <= 4; i++) bx(s * .905, .66, i * .5, .02, .24, .5, i % 2 ? yel : blue); for (const t of [-1.45, 1.45]) { const [X, Z] = q(s * .84, t); b.geom(new THREE.CylinderGeometry(.33, .33, .2, 12).rotateZ(Math.PI / 2).rotateY(a).translate(X, .33, Z), null, dk); } bx(s * .62, .72, 2.36, .34, .2, .04, [1.1, 1.05, .9]); } bx(0, 1.16, -.35, 1.56, .54, 2.6, dk); bx(0, 1.45, -.35, 1.5, .07, 2.4, white); bx(0, 1.53, -.2, 1.3, .06, .3, dk); scene.add(b.mesh(new THREE.MeshLambertMaterial({ vertexColors: true })));
  for (const d of [-1.5, 0, 1.5]) addCircle(...q(0, d), 1.05, 1.5); const L = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.BoxGeometry(.5, .18, .26), new THREE.MeshBasicMaterial({ color: 0x0a1a60 })), [X, Z] = q(s * .38, -.2); m.position.set(X, 1.65, Z); m.rotation.y = a; scene.add(m); return m; }), l = { x, y: 2.6, z, c: 0x3060ff, i: 0, f: 0 }; W.lamps.push(l); let t = 0;
  for (const s of [-1, 1]) { const [X, Z] = q(s * .93, 0), g = W.sign(X, 1, Z, a + s * Math.PI / 2, 1.1, 'POLIS', { bg: '#f2f4f8', fg: '#14378c', font: 'bold 60px Arial', em: .3 }); g.renderOrder = 1; }
  W.update.push(dt => { t += dt; const on = !G.S?.dead.polis, k = (t * 2.4 | 0) % 2, f = (t * 9.6 | 0) % 2; L.forEach((m, i) => on && i === k && f ? m.material.color.setRGB(.4, 1, 5) : m.material.color.setHex(0x0a1a60)); l.i = on && f ? 46 : 0; }); return [x, z];
}
