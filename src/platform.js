// The last fight: Stinsen on the platforms, and the train that never stops.
import * as THREE from 'three';
import { addSeg, Batch } from './world.js';
import { T, trenchLocal, trenchWorld as TW } from './metro.js';
import { sfx } from './audio.js';
import { G, scene, P, W, enemies, burst, hurtE, hurtPlayer, spawn, ui, quake } from './game.js';
const S0 = -1.75, LEN = 33, SPEED = 46, ang = Math.atan2(-T.ux, -T.uz); let segs, bars, train, rail, st = { on: false, t: 0, run: false, f: 0 };
export function buildRail() {
  const B = new Batch(), a = -Math.atan2(T.uz, T.ux); segs = [-1, 1].map(q => { const s = addSeg(...TW(10.4, 4.6 * q), ...TW(10.4, 7.8 * q), -7, -1.2, false); s.on = false; for (let i = 0; i <= 10; i++) { const [x, z] = TW(10.4, (4.7 + i * .3) * q); B.box(x, -3.1, z, .06, 3, .06, a, [.45, .12, .1]); } for (const y of [-4.3, -3, -1.8]) { const [x, z] = TW(10.4, 6.2 * q); B.box(x, y, z, .07, .08, 3.1, a, [.45, .12, .1]); } return s; }); bars = B.mesh(new THREE.MeshLambertMaterial({ vertexColors: true }), false); bars.visible = false; scene.add(bars);
  // blue C20-like cars; the front points along +z
  const b = new Batch(), gl = new Batch(), blue = [.05, .2, .52], grey = [.5, .52, .56]; for (let i = 0; i < 3; i++) { const z = -5.5 - i * 11; b.box(0, 1.95, z, 2.6, 2.5, 10.6, 0, blue); b.box(0, 3.3, z, 2.3, .25, 10.3, 0, grey); b.box(0, .5, z, 2.2, .5, 9.6, 0, [.07, .07, .08]); for (const s of [-1, 1]) { for (let k = -4; k <= 4; k++) gl.box(s * 1.31, 2.3, z + k * 1.12, .03, .9, .85, 0, k % 2 ? [1.5, 1.4, .95] : [1.1, 1, .7]); b.box(s * 1.31, 1.2, z, .03, .16, 10.6, 0, [.8, .8, .82]); } } b.box(0, 2.45, .02, 2.1, 1, .06, 0, [.03, .04, .06]); for (const s of [-.85, .85]) gl.box(s, 1.2, .05, .4, .3, .08, 0, [6, 5.6, 4.6]); gl.box(0, 3.08, .06, 1.2, .22, .05, 0, [2, .9, .1]);
  train = new THREE.Group(); train.add(b.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x0a1020 }), false), gl.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }), false)); train.rotation.y = ang; train.visible = false; scene.add(train);
  const mid = (T.stairs + T.len) / 2, L = T.len - T.stairs, [x, z] = TW(mid, S0); rail = new THREE.Mesh(new THREE.PlaneGeometry(2.7, L).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, .7, .15), transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); rail.position.set(x, -T.d - .9 + .3, z); rail.rotation.y = ang; rail.visible = false; scene.add(rail);
  // tunnel mouths in both end walls
  const D = new Batch(); for (const [t, d] of [[T.len - .2, 1], [T.stairs + .12, 1]]) for (const s of [S0]) { const [X, Z] = TW(t, s); D.box(X, -T.d - .9 + 1.85, Z, .1, 3.7, 3, a, [.005, .005, .01]); } scene.add(D.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }), false));
}
export function railOn(on) { if (!segs) return; for (const s of segs) s.on = on; bars.visible = on; W.dark = false; G.relight = 1; st = { on, t: 6, run: false, f: 0 }; train.visible = rail.visible = false; }
export function updRail(dt, e) {
  if (!st.on) return; st.t -= dt; rail.visible = st.run || st.t < 2.8; if (!st.run) { rail.material.opacity = .14 + .3 * Math.abs(Math.sin(st.t * 8)); if (st.t < 2.8 && !st.warn) { st.warn = true; sfx('train'); } if (st.t > 0) return; st.run = true; st.warn = false; st.f = T.len + 4; st.hit = new Set(); }
  st.f -= SPEED * dt; const [x, z] = TW(st.f, S0); train.position.set(x, -T.d - .9 + .1, z); train.visible = true; rail.material.opacity = .15; const over = (p, r) => { const [t, s] = trenchLocal(p.x, p.z); return p.y < -1.8 && Math.abs(s - S0) < 1.35 + r && t > st.f - .6 && t < st.f + LEN; };
  if (Math.abs(trenchLocal(P.p.x, P.p.z)[0] - st.f - LEN / 2) < 26) quake(.22);
  if (over(P.p, .3) && !st.hit.has(P)) { st.hit.add(P); const [t, s] = trenchLocal(P.p.x, P.p.z), [X, Z] = TW(t, s < S0 ? -4.3 : 1.4); hurtPlayer(5, P.p.clone().add(P.p.clone().sub(new THREE.Vector3(X, P.p.y, Z)))); if (s < S0) { P.p.x = X; P.p.z = Z; } }
  for (const q of [...enemies]) if (q.st !== 'dead' && !st.hit.has(q) && over(q.p, q.boss ? .75 : .2)) { st.hit.add(q); const from = q.p.clone(); burst(q.p.clone().setY(q.p.y + 1.6), 40, '#c9bd98', 9, .14, 5, 1, 10); sfx('burst'); quake(.9); if (!q.boss) { hurtE(q, 99, P.p, false, 'train'); continue; } const [t, s] = trenchLocal(q.p.x, q.p.z), [X, Z] = TW(t, s < S0 ? -5 : 1.2); q.p.x = X; q.p.z = Z; q.kneel = 4.2; if (G.getBoss()) G.getBoss().act = null; hurtE(q, 18, from, true, 'train'); }
  if (st.f < T.stairs - LEN - 6) { st.run = false; train.visible = false; st.t = 7.5 + Math.random() * 2; }
}
export const arrival = () => { const [t, s] = trenchLocal(P.p.x, P.p.z); return P.p.y < -4 && t > 13 && Math.abs(s) < 8.7; };
export function bossSpot() { const [t, s] = trenchLocal(P.p.x, P.p.z); return TW(Math.min(t + 20, 50), s > 0 ? 6.2 : -6.2); }
