// What the big ones leave behind: the submachine gun, the cones of the Skogsrå and surströmming. And the policeman's car.
import * as THREE from 'three';
import { sketch } from './textures.js';
import { Batch, addCircle, groundY, place } from './world.js';
import { storeWorld, DEEP } from './store.js';
import { sfx } from './audio.js';
import { G, P, W, scene, enemies, picks, burst, hurtE, ui } from './game.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), R = Math.random, FULL = 3, REFILL = 25;
const mats = {}, geo = {}, mesh = (k, f) => { if (!geo[k]) { const b = new Batch(); f(b); geo[k] = b; mats[k] = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x181410, flatShading: true, map: sketch() }); } return geo[k].mesh(mats[k]); };
export const kotteMesh = () => mesh('kotte', b => { for (let i = 0; i < 6; i++) { const r = [.05, .085, .1, .09, .065, .03][i]; b.cyl(0, i * .045 - .12, 0, r * .55, r, .06, 7, i % 2 ? [.62, .36, .16] : [.48, .26, .11], 0, i * .5); } b.cyl(0, -.17, 0, .015, .015, .06, 5, [.3, .5, .2]); });
export const surMesh = () => mesh('sur', b => { b.cyl(0, 0, 0, .15, .15, .1, 14, [.85, .12, .1]); b.cyl(0, .045, 0, .152, .165, .035, 14, [1.1, .85, .2]); b.cyl(0, .068, 0, .145, .152, .02, 14, [1, .95, .8]); b.cyl(0, 0, 0, .153, .153, .035, 14, [1.15, 1, .35]); });
// ---- found on the ground, where the boss fell
export const LOOTS = { smg: { name: 'K-PIST', from: 'polis' }, kotte: { name: 'KOTTAR', from: 'ra' }, armborst: { name: 'ARMBORST', from: 'ra' }, sur: { name: 'SURSTRÖMMING', from: 'chef' }, spikpistol: { name: 'SPIKPISTOL', from: 'vagnvakt' }, magnum: { name: 'REVOLVER', from: 'styrelsen' }, minigun: { name: 'MINIGUN', from: 'stins' } };
export function dropSpecial(k, p, make) {
  if (picks.some(q => q.k === k)) return; const g = new THREE.Group(), m = make(); m.scale.setScalar(k === 'minigun' ? 1.3 : k === 'smg' || k === 'armborst' ? 1.5 : k === 'spikpistol' || k === 'magnum' ? 2 : 2.4); g.add(m, new THREE.Mesh(new THREE.TorusGeometry(.62, .035, 6, 26).rotateX(Math.PI / 2).translate(0, -.25, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.7, .7) }))); g.position.copy(p); g.position.y += .9; if (k === 'armborst') { const [x, z] = place(p.x + 1.7, p.z + .6, .6); g.position.x = x; g.position.z = z; } /* beside the cones */ scene.add(g); picks.push({ k, m: g, v: V(0, 0, 0), t: 0, still: 1, special: 1 });
}
// a boss is dead but its weapon was never picked up (or the save is older than the weapon): put it back
export function owed(make) {
  const S = G.S, at = { smg: S.dead.polis, kotte: S.dead.ra, armborst: S.dead.ra, spikpistol: S.dead.vagnvakt, magnum: S.dead.styrelsen, minigun: S.q.win && place(-30, 14, 1.2), sur: S.q.chef && [...storeWorld(52.6, 39.6), 0, DEEP] }; for (const k in at) { const a = at[k]; if (!a || S.q[k]) continue; const y = a[3] ?? 0; dropSpecial(k, V(a[0], y, a[1]), () => make(k)); }
}
// pictures for the map: what is still out there, and where; held: a boss still has it
export function arms() { const S = G.S, c = G.chests.find(c => c.id === 'gun'), s = G.spots.find(s => s.id === 'polis'), [cx, cz] = storeWorld(5.8, 0), l = []; if (!S.q.shotgun) l.push({ k: 'shotgun', x: c.x, z: c.z }); if (!S.q.smg) l.push({ k: 'smg', x: s.x, z: s.z }); if (!S.q.kotte) l.push({ k: 'kotte', x: 112, z: -195 }); if (!S.q.armborst) l.push({ k: 'armborst', x: 114, z: -194 }); if (!S.q.sur) l.push({ k: 'sur', x: cx, z: cz }); { const v = G.spots.find(s => s.id === 'vagnvakt'); if (!S.q.spikpistol && v) l.push({ k: 'spikpistol', x: v.x, z: v.z }); } { const v = G.spots.find(s => s.id === 'styrelsen'); if (!S.q.magnum && v) l.push({ k: 'magnum', x: v.x, z: v.z }); } for (const a of l) { const q = picks.find(q => q.k === a.k); a.held = a.k !== 'shotgun' && !q; if (q) { a.x = q.m.position.x; a.z = q.m.position.z; } } return l; }
// ---- thrown
const zones = []; let rootG;
export function burstSpecial(k, p) {
  if (k === 'kotte') { sfx('thud'); sfx('bones'); burst(p, 26, '#5a3a1c', 5, .12, 5, 1, 9); const b = new Batch(); if (!rootG) { for (let i = 0; i < 16; i++) { const a = i * 2.4, d = .5 + (i % 5) * .85; b.geom(new THREE.ConeGeometry(.13, 1.1 + (i % 3) * .5, 5).translate(0, .5, 0), new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.cos(a) * .5, a, Math.sin(a) * .5)).setPosition(Math.cos(a) * d, 0, Math.sin(a) * d), [.42 + (i % 3) * .06, .27, .13]); } rootG = b; } const m = rootG.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true })); m.matrixAutoUpdate = true; m.position.copy(p); m.scale.y = .01; scene.add(m); zones.push({ k, p, m, t: 6, n: 0, hit: new Set() }); }
  else { sfx('burst', 6); sfx('can'); zones.push({ k, p, t: 6, n: 0 }); }
}
export function updSpecials(dt) {
  const S = G.S; for (const k of ['kotte', 'sur']) { const n = k + 'N'; if (S.q[k] && S[n] < FULL && (P['r' + k] = (P['r' + k] || 0) + dt) > REFILL) { P['r' + k] = 0; S[n]++; sfx('pick'); } }
  for (let i = zones.length - 1; i >= 0; i--) {
    const z = zones[i]; z.t -= dt; z.n -= dt; const near = r => enemies.filter(e => e.st !== 'dead' && !e.frozen && !e.boss && e.st !== 'held' && e.kind !== 'mas' && Math.abs(e.p.y - z.p.y) < 2 && Math.hypot(e.p.x - z.p.x, e.p.z - z.p.z) < r);
    if (z.k === 'kotte') { z.m.scale.y = Math.min(1, (6 - z.t) * 5, Math.max(.01, z.t * 3)); if (z.t > 1) for (const e of near(4.3)) if (!z.hit.has(e)) { z.hit.add(e); hurtE(e, 1, z.p, false, 'root'); if (e.st !== 'dead') { e.st = 'stun'; e.rush = e.leap = false; e.t = e.mini ? 2 : z.t; e.kb.set(0, 0, 0); } } }
    else if (z.n <= 0) { z.n = .5; for (let j = 0; j < 5; j++) burst(V(z.p.x + (R() - .5) * 6, z.p.y + .3, z.p.z + (R() - .5) * 6), 2, R() < .5 ? '#8a9a3a' : '#6a7a34', 1, .3, .9, 1.5, -.5); for (const e of near(4.3)) { hurtE(e, 1, z.p, false, 'smell'); if (e.st !== 'dead' && !e.mini) { e.st = 'stun'; e.t = .9; } } }
    if (z.t <= 0) { if (z.m) scene.remove(z.m); zones.splice(i, 1); }
  }
}
export const clearSpecials = () => { for (const z of zones) if (z.m) scene.remove(z.m); zones.length = 0; };
// ---- the car: its blue lights show the way to him
export function buildPolice(x, z) {
  [x, z] = place(x, z, 3); const a = .9, b = new Batch(), q = (dx, dz) => [x + dx * Math.cos(a) + dz * Math.sin(a), z - dx * Math.sin(a) + dz * Math.cos(a)], bx = (dx, y, dz, w, h, d, c) => { const [X, Z] = q(dx, dz); b.box(X, y, Z, w, h, d, a, c); }, white = [.95, .96, 1], blue = [.08, .2, .62], yel = [1.05, .85, .1], dk = [.05, .06, .08];
  bx(0, .64, 0, 1.8, .52, 4.7, white); for (const s of [-1, 1]) { for (let i = -4; i <= 4; i++) bx(s * .905, .66, i * .5, .02, .24, .5, i % 2 ? yel : blue); for (const t of [-1.45, 1.45]) { const [X, Z] = q(s * .84, t); b.geom(new THREE.CylinderGeometry(.33, .33, .2, 12).rotateZ(Math.PI / 2).rotateY(a).translate(X, .33, Z), null, dk); } bx(s * .62, .72, 2.36, .34, .2, .04, [1.1, 1.05, .9]); } bx(0, 1.16, -.35, 1.56, .54, 2.6, dk); bx(0, 1.45, -.35, 1.5, .07, 2.4, white); bx(0, 1.53, -.2, 1.3, .06, .3, dk); scene.add(b.mesh(new THREE.MeshLambertMaterial({ vertexColors: true })));
  for (const d of [-1.5, 0, 1.5]) addCircle(...q(0, d), 1.05, 1.5); const L = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.BoxGeometry(.5, .18, .26), new THREE.MeshBasicMaterial({ color: 0x0a1a60 })), [X, Z] = q(s * .38, -.2); m.position.set(X, 1.65, Z); m.rotation.y = a; scene.add(m); return m; }), l = { x, y: 2.6, z, c: 0x3060ff, i: 0, f: 0 }; W.lamps.push(l); let t = 0;
  for (const s of [-1, 1]) { const [X, Z] = q(s * .93, 0), g = W.sign(X, 1, Z, a + s * Math.PI / 2, 1.1, 'POLIS', { bg: '#f2f4f8', fg: '#14378c', font: 'bold 60px Arial', em: .3 }); g.renderOrder = 1; }
  W.update.push(dt => { t += dt; const on = !G.S?.dead.polis, k = (t * 2.4 | 0) % 2, f = (t * 9.6 | 0) % 2; L.forEach((m, i) => on && i === k && f ? m.material.color.setRGB(.4, 1, 5) : m.material.color.setHex(0x0a1a60)); l.i = on && f ? 46 : 0; }); return [x, z];
}
