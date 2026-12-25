// Things that draw a crowd: firecrackers, the boombox and the alarms of parked cars.
import * as THREE from 'three';
import { sketch } from './textures.js';
import { addSeg, groundY, place, Batch } from './world.js';
import { sfx } from './audio.js';
import { G, scene, P, enemies, burst, muffle, outer, hurtE, hurtPlayer, noise } from './game.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), R = Math.random;
export const lures = [], cars = [];

// everyone who is not looking straight at you goes there and stays while it lasts
export function attract(p, r) {
  for (const e of enemies) {
    if (e.boss || e.frozen || !(e.st === 'idle' || (e.st === 'chase' && !e.see && e.lost > .6)) || e.p.distanceTo(p) > r * muffle(e, p) * (e.kind === 'blind' ? 1.5 : 1)) continue;
    e.st = 'idle'; e.det = Math.min(.9, Math.max(e.det, .3)); if (!(e.lure > 0)) { const a = R() * 6.28, l = 1.5 + R() * 2.4; e.go = outer(p).add(V(Math.cos(a) * l, 0, Math.sin(a) * l)); } e.lure = 1.4; e.sus = p.clone(); e.srch = Math.max(e.srch || 0, 4);
  }
}
const canM = new THREE.MeshLambertMaterial({ color: 0xc8202a, emissive: 0x301010 }), canG = new THREE.CylinderGeometry(.06, .06, .17, 8); export const canMesh = () => new THREE.Mesh(canG, canM);
let boxG; export const boxMesh = () => { if (!boxG) { const b = new Batch(); b.box(0, .22, 0, .86, .42, .24, 0, [.2, .21, .25]); for (const s of [-.27, .27]) { b.geom(new THREE.CylinderGeometry(.15, .15, .03, 12).rotateX(Math.PI / 2).translate(s, .2, .13), null, [.8, .82, .88]); b.geom(new THREE.CylinderGeometry(.09, .09, .05, 9).rotateX(Math.PI / 2).translate(s, .2, .13), null, [.1, .1, .12]); } b.box(0, .27, .13, .22, .13, .03, 0, [.85, .15, .15]); b.box(0, .54, 0, .7, .04, .05, 0, [.75, .77, .82]); for (const s of [-.34, .34]) b.box(s, .48, 0, .04, .13, .05, 0, [.75, .77, .82]); boxG = b; } return boxG.mesh(new THREE.MeshLambertMaterial({ vertexColors: true })); };
export const placed = () => lures.filter(l => l.kind === 'box').length;
export function putBox() {
  const x = P.p.x + Math.sin(P.a) * .9, z = P.p.z + Math.cos(P.a) * .9, m = boxMesh(), y = groundY(x, z, P.p.y); m.position.set(x, y, z); m.rotation.y = P.a; scene.add(m); sfx('click');
  const l = { kind: 'box', m, p: V(x, y + .3, z), t: 16, n: 1.6, i: 0, hit() { boom(l); } }; lures.push(l); l.use = { x, z, y, r: 1.7, label: 'Ta bergsprängaren', if: () => true, fn() { drop(l); sfx('pick'); } }; G.inter.push(l.use); return l;
}
export function crackle(m) { lures.push({ kind: 'bang', m, p: m.position.clone(), t: 2.6, n: .55, hurt: new Set() }); }
function drop(l) { scene.remove(l.m); const i = lures.indexOf(l); if (i >= 0) lures.splice(i, 1); if (l.use) G.inter.splice(G.inter.indexOf(l.use), 1); }
function boom(l) {
  drop(l); G.S.boom = Math.max(0, G.S.boom - 1); sfx('burst', l.p.distanceTo(P.p) * .3); burst(l.p, 40, '#ff9030', 9, .16, 7, .9, 9); burst(l.p, 24, '#30323a', 7, .12, 6, 1.2, 12); G.muzzle.position.copy(l.p); G.muzzle.intensity = 75;
  for (const e of [...enemies]) { const d = e.p.distanceTo(l.p); if (e.st !== 'dead' && d < 6) hurtE(e, 11 * (1 - d / 8), l.p, false, 'boom'); } if (P.p.distanceTo(l.p) < 3.6) hurtPlayer(3, l.p); noise(26);
}
export const clearLures = () => { for (const l of [...lures]) if (l.kind !== 'car') drop(l); else l.t = 0; };
export function updLures(dt) {
  for (const l of [...lures]) {
    l.t -= dt; l.n -= dt; const d = l.p.distanceTo(P.p);
    if (l.t < 0) { if (l.kind === 'bang') drop(l); else if (l.kind === 'car') { lures.splice(lures.indexOf(l), 1); l.car.glow.visible = false; } else l.m.scale.setScalar(1); continue; }
    if (l.kind === 'box') l.m.scale.y = 1 + Math.max(0, l.n) * .5; if (l.n > 0) continue;
    if (l.kind === 'bang') { l.n = .1 + R() * .22; sfx('crack', d * .5); burst(l.p, 9, '#ffd060', 5, .06, 3, .3, 6); G.muzzle.position.copy(l.p).setY(l.p.y + .4); G.muzzle.intensity = 24; attract(l.p, 32); for (const e of enemies) if (e.st !== 'dead' && !e.boss && !l.hurt.has(e) && e.p.distanceTo(l.p) < 3.2) { l.hurt.add(e); e.st = 'stun'; e.t = 1.5; e.det = Math.min(e.det, .5); } }
    if (l.kind === 'box') { l.n = .23; sfx('beat' + l.i++ % 8, d * .8); if (l.i % 3 === 0) attract(l.p, 45); }
    if (l.kind === 'car') { l.n = .42; l.car.glow.visible = !l.car.glow.visible; if (l.car.glow.visible) sfx('horn', d * .5); attract(l.p, 42); }
  }
}
// a car is hollow to the collision: only its sides stop anybody, so ask here before you put somebody down
export const inCar = (x, z, m = .43) => cars.some(c => { const X = x - c.x, Z = z - c.z, s = Math.sin(c.a), k = Math.cos(c.a); return Math.abs(X * k - Z * s) < .9 + m && Math.abs(X * s + Z * k) < 2.3 + m; });
export function alarm(x, z) { const c = cars.find(c => Math.hypot(c.x - x, c.z - z) < 2.7); if (!c || lures.some(l => l.car === c)) return false; lures.push({ kind: 'car', car: c, p: V(c.x, .8, c.z), t: 13, n: 0 }); return true; }

// boxy cars from the early nineties
export function buildCars() {
  const B = new Batch(), cols = [[.62, .1, .1], [.16, .24, .4], [.72, .72, .68], [.2, .32, .22], [.5, .42, .3], [.12, .12, .14], [.75, .6, .2]], glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.3, .2) });
  [[96, 214, .4], [104, 232, .4], [134, 214, .4], [118, 246, .4], [-14, 100, .78], [-2, 112, .78], [10, 124, .78], [30, 116, .78], [-112, 74, 2.3], [-78, 104, 2.3], [-92, -34, .78], [150, -36, 0], [160, 60, 1.2], [70, 66, .8], [90, -140, .3], [-130, 60, 2.3]].forEach(([x, z, a], i) => {
    [x, z] = place(x, z, 2.5); const c = cols[i % 7], q = (dx, dz) => [x + dx * Math.cos(a) + dz * Math.sin(a), z - dx * Math.sin(a) + dz * Math.cos(a)], bx = (dx, y, dz, w, h, d, k) => { const [X, Z] = q(dx, dz); B.box(X, y, Z, w, h, d, a, k); }, dk = [.06, .07, .09];
    bx(0, .62, 0, 1.72, .5, 4.5, c); bx(0, 1.12, -.25, 1.5, .52, 2.5, dk); bx(0, 1.4, -.25, 1.46, .07, 2.3, c); for (const s of [-1, 1]) { for (const t of [-1.48, .98, -.2]) bx(s * .73, 1.12, t, .07, .54, .09, c); bx(s * .6, .7, 2.26, .32, .18, .04, [.95, .92, .8]); bx(s * .62, .7, -2.26, .3, .2, .04, [.7, .08, .06]); for (const t of [-1.4, 1.4]) { const [X, Z] = q(s * .8, t); B.geom(new THREE.CylinderGeometry(.32, .32, .2, 12).rotateZ(Math.PI / 2).rotateY(a).translate(X, .32, Z), null, dk); } } bx(0, .45, 2.27, 1.74, .14, .1, dk); bx(0, .45, -2.27, 1.74, .14, .1, dk); bx(0, .66, 2.26, .7, .16, .03, [.3, .3, .32]);
    const C = [[-.9, -2.3], [.9, -2.3], [.9, 2.3], [-.9, 2.3]].map(p => q(...p)); C.forEach((p, j) => addSeg(...p, ...C[(j + 1) % 4], -.3, 1.35, false));
    const g = new THREE.Group(); for (const s of [-1, 1]) for (const t of [-2.29, 2.29]) { const m = new THREE.Mesh(new THREE.BoxGeometry(.3, .16, .06), glow), [X, Z] = q(s * .62, t); m.position.set(X, .72, Z); m.rotation.y = a; g.add(m); } g.visible = false; scene.add(g); cars.push({ x, z, a, glow: g });
  });
  scene.add(B.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, map: sketch() })));
}
