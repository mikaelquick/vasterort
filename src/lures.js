// Things that draw a crowd: firecrackers and the alarms of parked cars.
import { PARKED as VITTP, MOVED as VITT } from './vittangi.js';
import { hillY } from './hojd.js';
import { SOLP } from './solhojd.js';
import { PARKED } from './solgard.js';
import * as THREE from 'three';
import { sketch } from './textures.js';
import { addSeg, place, Batch } from './world.js';
import { sfx } from './audio.js';
import { G, scene, P, enemies, burst, muffle, outer, } from './game.js';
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
export function crackle(m) { lures.push({ kind: 'bang', m, p: m.position.clone(), t: 2.6, n: .55, hurt: new Set() }); }
function drop(l) { scene.remove(l.m); const i = lures.indexOf(l); if (i >= 0) lures.splice(i, 1); }
export const clearLures = () => { for (const l of [...lures]) if (l.kind !== 'car') drop(l); else l.t = 0; };
export function updLures(dt) {
  for (const l of [...lures]) {
    l.t -= dt; l.n -= dt; if (l.car?.lyft && l.car.lyft.s !== 'hem') l.t = -1; const d = l.p.distanceTo(P.p);
    if (l.t < 0) { if (l.kind === 'bang') drop(l); else if (l.kind === 'car') { lures.splice(lures.indexOf(l), 1); l.car.glow.visible = false; } continue; }
    if (l.n > 0) continue;
    if (l.kind === 'bang') { l.n = .1 + R() * .22; sfx('crack', d * .5); burst(l.p, 9, '#ffd060', 5, .06, 3, .3, 6); G.muzzle.position.copy(l.p).setY(l.p.y + .4); G.muzzle.intensity = 24; attract(l.p, 32); for (const e of enemies) if (e.st !== 'dead' && !e.boss && !l.hurt.has(e) && e.p.distanceTo(l.p) < 3.2) { l.hurt.add(e); e.st = 'stun'; e.t = 1.5; e.det = Math.min(e.det, .5); } }
    if (l.kind === 'car') { l.n = .42; l.car.glow.visible = !l.car.glow.visible; if (l.car.glow.visible) sfx('horn', d * .5); attract(l.p, 42); }
  }
}
// a car is hollow to the collision: only its sides stop anybody, so ask here before you put somebody down
export const inCar = (x, z, m = .43) => cars.some(c => { const X = x - c.x, Z = z - c.z, s = Math.sin(c.a), k = Math.cos(c.a); return Math.abs(X * k - Z * s) < .9 + m && Math.abs(X * s + Z * k) < 2.3 + m; });
export function alarm(x, z) { const c = cars.find(c => Math.hypot(c.x - x, c.z - z) < 2.7); if (!c || (c.lyft && c.lyft.s !== 'hem') || lures.some(l => l.car === c)) return false; /* what the board has thrown howls no more */ lures.push({ kind: 'car', car: c, p: V(c.x, .8, c.z), t: 13, n: 0 }); return true; }

// boxy cars from the early nineties
export function buildCars() {
  const LYFT = [VITT.a, VITT.b, ...VITTP] /* those the board can lift: styrelsen.js */, town = new Batch(), cols = [[.62, .1, .1], [.16, .24, .4], [.72, .72, .68], [.2, .32, .22], [.5, .42, .3], [.12, .12, .14], [.75, .6, .2]], glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.3, .2) }), paint = new THREE.MeshLambertMaterial({ vertexColors: true, map: sketch() });
  [[96, 214, .4], [104, 232, .4], [134, 214, .4], [118, 246, .4], [-14, 100, .78], [-2, 112, .78], [10, 124, .78], [30, 116, .78], VITT.b, [-78, 104, 2.3], [-92, -34, .78], [150, -36, 0], [160, 60, 1.2], [70, 66, .8], [90, -140, .3], VITT.a, [33.4, 93.6, 2.36], [43.4, 103.8, 2.36], [24.6, 95.6, -.78], [36.6, 107.4, -.78], ...PARKED, ...VITTP, ...SOLP].forEach((car, i) => {
    let [x, z, a, there, tint] = car; const lyft = LYFT.includes(car), B = lyft ? new Batch() : town;
    if (!there) [x, z] = place(x, z, 2.5); const from = B.p.length, up = hillY(x, z), c = tint || cols[i % 7], at = (dx, dz) => [x + dx * Math.cos(a) + dz * Math.sin(a), z - dx * Math.sin(a) + dz * Math.cos(a)], q = lyft ? (dx, dz) => [dx, dz] : at, f = lyft ? 0 : a, bx = (dx, y, dz, w, h, d, k) => { const [X, Z] = q(dx, dz); B.box(X, y, Z, w, h, d, f, k); }, dk = [.06, .07, .09];
    bx(0, .62, 0, 1.72, .5, 4.5, c); bx(0, 1.12, -.25, 1.5, .52, 2.5, dk); bx(0, 1.4, -.25, 1.46, .07, 2.3, c); for (const s of [-1, 1]) { for (const t of [-1.48, .98, -.2]) bx(s * .73, 1.12, t, .07, .54, .09, c); bx(s * .6, .7, 2.26, .32, .18, .04, [.95, .92, .8]); bx(s * .62, .7, -2.26, .3, .2, .04, [.7, .08, .06]); for (const t of [-1.4, 1.4]) { const [X, Z] = q(s * .8, t); B.geom(new THREE.CylinderGeometry(.32, .32, .2, 12).rotateZ(Math.PI / 2).rotateY(f).translate(X, .32, Z), null, dk); } } bx(0, .45, 2.27, 1.74, .14, .1, dk); bx(0, .45, -2.27, 1.74, .14, .1, dk); bx(0, .66, 2.26, .7, .16, .03, [.3, .3, .32]);
    const C = [[-.9, -2.3], [.9, -2.3], [.9, 2.3], [-.9, 2.3]].map(p => at(...p)), segs = C.map((p, j) => addSeg(...p, ...C[(j + 1) % 4], up - .5, up + 1.45, false)); if (up && !lyft) for (let v = from; v < B.p.length; v += 3) B.p[v + 1] += hillY(B.p[v], B.p[v + 2]);
    const g = new THREE.Group(); for (const s of [-1, 1]) for (const t of [-2.29, 2.29]) { const m = new THREE.Mesh(new THREE.BoxGeometry(.3, .16, .06), glow), [X, Z] = q(s * .62, t); m.position.set(X, .72 + (lyft ? 0 : hillY(X, Z)), Z); m.rotation.y = f; g.add(m); } g.visible = false; const it = { x, z, a, glow: g }; if (lyft) { const m = new THREE.Group(); m.add(B.mesh(paint), g); m.position.set(x, up, z); m.rotation.y = a; scene.add(m); it.lyft = { m, segs, home: [x, z, a], s: 'hem' }; } else scene.add(g); cars.push(it);
  });
  scene.add(town.mesh(paint));
}
