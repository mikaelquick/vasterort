// Every boss makes an entrance: three shots and a few seconds, once. No name and no words. Space skips it.
import * as THREE from 'three';
import { G, scene, P, W, enemies, burst } from './game.js';
import { groundY, rayWalls } from './world.js';
import { animate } from './characters.js';
import { sfx } from './audio.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), R = Math.random, L = (a, b, k) => a + (b - a) * k, sm = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const CUT = [0, 2, 3.3, 5], o = new THREE.Object3D(), M = new THREE.Matrix4(); let F = null, cue = null;
const WILD = ['polis', 'ra']; // they walk about in the open and may have heard you from far away
export const film = () => F;
// ask for one; it starts as soon as the player stands on his own feet. Checks run without them unless they set G.films
export function announce(e) { if ((G.manual && !G.films) || F || cue || G.S.q['f_' + e.kind]) return; cue = e; }
export const forget = () => { cue = F = null; if (G.mode === 'film') G.mode = 'play'; };
export function filmDue() { const e = cue; if (!e || G.mode !== 'play') return; if (e.st === 'dead' || !enemies.includes(e) || P.dead) { cue = null; return; } if (P.grab || P.hid || P.room || P.leap > 0 || P.roll > 0) return; cue = null; if (WILD.includes(e.kind) && (e.st === 'idle' || Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z) > 24 || rayWalls(P.p.x, P.p.y + 1.6, P.p.z, e.p.x, e.p.y + e.h * .8, e.p.z) < 1)) return; start(e); } // too far off or behind a house: it comes when you meet
function start(e) {
  G.S.q['f_' + e.kind] = 1; const to = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), y = e.p.y + 1; let back = 0; for (let d = 1; d <= 7; d++) { const x = e.p.x - Math.sin(to) * d, z = e.p.z - Math.cos(to) * d; if (rayWalls(e.p.x, y, e.p.z, x, y, z) < 1 || Math.abs(groundY(x, z, e.p.y) - e.p.y) > .4) break; back = d; }
  F = { e, t: 0, to, end: e.p.clone(), from: V(e.p.x - Math.sin(to) * back, e.p.y, e.p.z - Math.cos(to) * back), back, far: Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z), n: -1, step: 0, side: R() < .5 ? 1 : -1, yaw: to };
  F.near = F.far < 26 && rayWalls(P.p.x, P.p.y + 1.6, P.p.z, e.p.x, e.p.y + 1.6, e.p.z) === 1; // otherwise he is seen in the dark, wherever he is
  G.mode = 'film'; G.keys = {}; G.rmb = G.lmb = false; P.v.set(0, 0, 0); P.lock = null; P.swing = 0; if (F.near) { P.a = to + Math.PI; P.yaw = to; P.pitch = -.05; }
}
export function skipFilm() { if (F && F.t > .4) finish(); }
function finish() { const e = F.e; e.p.copy(F.end); e.a = F.to; e.cd = 1.2; e.st = e.boss ? 'chase' : e.st === 'idle' ? 'chase' : e.st; e.last ||= P.p.clone(); e.rush = e.leap = false; if (['wind', 'swing', 'rush'].includes(e.st)) e.st = 'chase'; const b = G.getBoss(); if (e.boss && b) { b.intro = .3; b.cd = 1.4; } P.inv = Math.max(P.inv, 1); F = null; G.mode = 'play'; G.cam.fov = 62; G.cam.updateProjectionMatrix(); }
const look = (from, at, roll = 0) => { o.position.copy(from); o.quaternion.setFromRotationMatrix(M.lookAt(from, at, THREE.Object3D.DEFAULT_UP)); o.rotateZ(roll); G.cam.position.copy(from); G.cam.quaternion.copy(o.quaternion); };
const clear = (a, b) => { const k = rayWalls(a.x, a.y, a.z, b.x, b.y, b.z, true); return k < 1 ? a.clone().lerp(b, Math.max(.15, k - .08)) : b; };
export function updFilm(dt) {
  const e = F.e, t = F.t += dt, n = t < CUT[1] ? 0 : t < CUT[2] ? 1 : 2, q = Math.min(1, (t - CUT[n]) / (CUT[n + 1] - CUT[n])), h = e.h, first = n !== F.n; F.n = n; if (t >= CUT[3]) return finish();
  animate(P.r, { speed: 0, dt, idle: 1 }); P.r.root.visible = true; P.r.root.rotation.y = P.a;
  let speed = 0, y = 0, wind = 0, kneel = false; const ra = e.kind === 'ra';
  if (n === 0) { // he comes: out of the trees from above, or step by heavy step
    if (ra) { y = t < .75 ? 9 * (1 - (t / .75) ** 2) : 0; kneel = t > .75 && t < 1.5; e.p.copy(F.end); if (t >= .75 && !F.land) { F.land = 1; F.shake = .5; sfx('thud'); sfx('bones'); burst(F.end.clone().setY(F.end.y + .1), 50, '#4a5a2a', 7, .13, 4, 1.4, 5); } }
    else { const k = Math.min(1, t / 1.9); e.p.lerpVectors(F.from, F.end, k); speed = F.back / 1.9; if ((F.step -= dt) < 0 && F.back) { F.step = .48; F.shake = .16; sfx('thud'); burst(V(e.p.x, F.end.y + .08, e.p.z), 8, e.boss ? '#d8d8e0' : '#8a8c94', 3, .12, 1.6, .8, 3); } }
  } else { e.p.copy(F.end); if (n === 1 && first) sfx(e.kind === 'polis' ? 'pant' : 'growl'); if (n === 2) { wind = sm(q * 3) * (1 - sm(q * 4 - 3)); if (first) { sfx('roar'); if (e.boss) sfx('bell'); } if (q < .75) F.shake = Math.max(F.shake || 0, .22); } }
  e.a = F.to; e.r.root.visible = true; e.r.root.position.set(e.p.x, e.p.y + y, e.p.z); e.r.root.rotation.y = e.a; animate(e.r, { speed, dt, wind, kneel, zombie: n === 0 && e.kind !== 'chef' && !e.boss, two: e.boss, combo: 3 }); if (n === 1) { e.r.head.rotation.z = Math.sin(t * 2.2) * .28; e.r.head.rotation.y = F.side * .25; }
  const at = (f, s, u) => V(F.end.x + Math.sin(F.to) * f + Math.cos(F.to) * s, F.end.y + u, F.end.z + Math.cos(F.to) * f - Math.sin(F.to) * s), mid = V(F.end.x, F.end.y + h * .5, F.end.z); let c, l, fov = 50, roll = 0;
  if (n === 0) { c = at(h * .75 + .7, F.side * h * .5, .35); l = V(e.p.x, F.end.y + (ra ? L(h * 1.1, h * .5, sm(t / .8)) : L(.4, h * .75, sm(q))), e.p.z); fov = 62; roll = F.side * .06; }
  else if (n === 1) { const d = L(h * .5 + 1, h * .38 + .8, q); c = at(d, F.side * d * .35, h * .95); l = at(0, 0, h * .93); fov = 40; roll = -F.side * .1; }
  else if (F.near) { const p = P.p, s = Math.sin(F.to), k = Math.cos(F.to); c = V(p.x + s * 4.4 + k * .9, p.y + 1.9, p.z + k * 4.4 - s * .9); const eye = V(p.x, p.y + 1.72, p.z); c = clear(eye, c); l = V(L(p.x, F.end.x, .75), L(p.y + 1.4, F.end.y + h * .55, .7), L(p.z, F.end.z, .75)); fov = L(54, 62, sm(q)); }
  else { c = at(L(h * 1.7, h * 1.45, q), F.side * -h * .7, h * .3); l = at(0, 0, h * .62); fov = 55; }
  if (n < 2 || !F.near) c = clear(mid, c); F.shake = Math.max(0, (F.shake || 0) - dt * 1.3); c.x += (R() - .5) * F.shake * .3; c.y = Math.max(c.y + (R() - .5) * F.shake * .3, groundY(c.x, c.z, F.end.y) + .2); look(c, l, roll); G.cam.fov = fov; G.cam.updateProjectionMatrix();
}
