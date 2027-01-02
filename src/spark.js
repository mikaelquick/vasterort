// Anybody can take the electric scooter that the one on Ångermannagatan comes off, and ride it. Nothing in the game says so. W is the throttle, S the brake, A and D steer, F is a hop and E gets off. The mouse never steers: with it he looks about himself, and a moment after he has left it alone he looks at the road again. With the right button he aims.
// How it rides is here; what the scooter looks like, how one stands on it and the ones that lie about are in fler.js. P.spark is his while he rides: a where it points, v how fast, w how fast it turns
import * as THREE from 'three';
import { G, P, enemies, burst, hurtE, sfx_ as sfx, hold_ } from './game.js';
import { groundY } from './world.js';
import { losa, slapp, rida, nySpark, HEM3, rensat } from './fler.js';
import { rull } from './audio.js';
export const TOPP = 16; // nearly twice as fast as he runs
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), L = (a, b, t) => a + (b - a) * t, turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), DUST = '#8a7a68';
const QA = new THREE.Quaternion(), QF = new THREE.Quaternion(), QT = new THREE.Quaternion(), E = new THREE.Euler();
let m = null, lagda = null, nar = -1; // the one he stands on, and in which game, and after which clearing, the two were parked
export const fri = () => !G.hunt;
// two of them are always parked where he comes riding, in every game, and they are back whenever the street has been cleared (he died, rested or woke the town)
export function lagg() { const S = G.S; if (!fri() || (lagda === S && nar === rensat)) return; lagda = S; nar = rensat; for (let i = losa.length - 1; i >= 0; i--) if (losa[i].hem) { losa[i].m.removeFromParent(); losa.splice(i, 1); } HEM3.spark.forEach(([x, z], i) => { const y = groundY(x + 1.2, z, 0), q = slapp({ x: x + 1.2, y, z }, i * 2 + .7, 0, 0, 0, 1); q.hem = q.still = 1; q.m.rotation.set(0, q.a, .1); }); }
export const narSpark = () => { if (!fri()) return null; let b = null, d = 2.4; for (const q of losa) if (q.kind === 'spark' && q.lie >= 1 && Math.abs(q.p.y - P.p.y) < 1.2) { const l = Math.hypot(q.p.x - P.p.x, q.p.z - P.p.z); if (l < d) { d = l; b = q; } } return b && { label: 'Ta elsparkcykeln', fn: () => ta(b) }; };
export function ta(q) {
  const i = losa.indexOf(q); if (i < 0 || P.roof || P.room || P.jump || P.leap > 0) return; q.m.removeFromParent(); losa.splice(i, 1);
  P.spark = { a: P.yaw + Math.PI, v: 2, w: 0, lut: 0, k: 0, vy: 0, t: 0, n: 0, sikt: 0, hem: 0, vrid: 0, blick: 0 }; P.v.set(0, 0, 0); P.a = P.spark.a; P.crouch = false; P.slide = P.roll = P.eat = P.rel = P.swing = P.hard = 0; P.look = P.move = P.lock = P.next = null; G.aimT = false; sfx('klang', 5); sfx('swing');
}
// off it. how: 'av' he steps down, 'flyg' he goes over the handlebars, 'bort' it is simply gone (another game, or he woke up somewhere else)
export function av(how = 'av') {
  const s = P.spark; if (!s) return; P.spark = null; P.r.torso.rotation.order = 'XYZ'; P.hop = Math.max(0, P.hop || 0); m?.removeFromParent(); P.r.body.position.x = P.r.body.position.z = P.r.body.rotation.z = 0; if (how === 'bort') return;
  const x = Math.sin(s.a), z = Math.cos(s.a), y = P.p.y, fast = how === 'flyg';
  if (fast) { slapp({ x: P.p.x, y: y + .3, z: P.p.z }, s.a, -x * 2 + z * 2, 3, -z * 2 - x * 2, 0); if (!P.dead && !P.grab) { P.v.set(-x * 3.2, 0, -z * 3.2); P.jump = { k: 'jump', t: 0, max: 0, vy: 4.4, wt: 9, no: 9, kicks: 9, wall: 0, g: y + 3 /* he lands as from a height, and gets up out of his knees */ }; } sfx('bang', 4); sfx('skrap'); burst(P.p.clone().setY(y + .5), 12, DUST, 3, .12, 1.6, .6, 4); G.quake(.45); }
  else { slapp({ x: P.p.x + z * .5, y: y + .1, z: P.p.z - x * .5 }, s.a, x * s.v * .5, 0, z * s.v * .5, 0); P.v.set(x * s.v * .5, 0, z * s.v * .5); if (P.hop > 0 && !P.jump && !P.dead) P.jump = { k: 'jump', t: 0, max: 5, vy: s.vy, wt: 9, no: 9, kicks: 9, wall: 0 }; }
}
export const hoppa = () => { const s = P.spark; if (!(P.hop > 0) && s.v > 1) { s.vy = 5; P.hop = .01; sfx('swing'); } };
// one picture of the ride, before he is moved. m: whether he may steer
export function rulla(dt, act) {
  const s = P.spark, k = G.keys; if (dt < 1e-4) return;
  // how far did he get since the last picture? Straight into something and he flies, along something and it only costs speed
  if (s.px !== undefined && s.pv > 1) { const d = (P.p.x - s.px) * Math.sin(s.pa) + (P.p.z - s.pz) * Math.cos(s.pa), q = d / (s.pv * s.pd); if (q < .62) { if (++s.n > 1) { if (s.pv > 7) { P.hurt = .6; return av('flyg'); } s.v = Math.min(s.v, 1.5); } } else { s.n = 0; if (q < .97) { /* along it: the wheel follows the wall */ s.v *= Math.exp(-dt * 9 * (1 - q)); s.a += turn(s.a, Math.atan2(P.p.x - s.px, P.p.z - s.pz)) * Math.min(1, dt * 14); if (s.v > 4 && !(s.skr > G.t)) { s.skr = G.t + .3; sfx('skrap', 6); } } } }
  const gas = act && (k.KeyW || k.w8), stop = act && k.KeyS, side = act ? (k.KeyA ? 1 : 0) - (k.KeyD ? 1 : 0) : 0, air = P.hop > 0, W = L(3.1, 1.9, clamp(s.v / TOPP, 0, 1));
  /* the eyes are free and only A and D steer. They come along in the turns, and go back to the road afterwards: at once when he has aimed, and a moment after the mouse was still. The scooter never turns to where he looked */ if (G.aiming) s.hem = 1; else if (s.hem) { const d = turn(P.yaw + Math.PI, s.a); P.yaw += d * Math.min(1, dt * 9); if (Math.abs(d) < .02) s.hem = 0; }
  s.w = L(s.w, air ? 0 : side * W * clamp(Math.abs(s.v) / 2.5, .25, 1), Math.min(1, dt * 10)); s.a += s.w * dt; if (!G.aiming) { P.yaw += s.w * dt; if (!s.hem && Math.abs(s.v) > 1 && G.t - (P.sag ?? -9) > .7) P.yaw += turn(P.yaw + Math.PI, s.a) * Math.min(1, dt * 3.5); }
  if (!air) { if (stop) s.v = s.v > 0 ? Math.max(0, s.v - 17 * dt) : Math.max(-2, s.v - 4 * dt); else if (gas) s.v += 10 * (1 - Math.max(0, s.v) / (TOPP + .6)) * dt; else s.v -= Math.sign(s.v) * Math.min(Math.abs(s.v), 2 * dt); s.v -= Math.abs(s.w) * Math.max(0, s.v) * .1 * dt;
    if (stop && s.v > 7 && !(s.skr > G.t)) { s.skr = G.t + .3; sfx('skrap', 5); burst(P.p.clone().setY(P.p.y + .06), 3, DUST, 1.4, .1, 1, .5, 2); } }
  // stairs: it shakes, and nobody gets down them at full speed
  const x = Math.sin(s.a), z = Math.cos(s.a), up = Math.abs(groundY(P.p.x + x * .9, P.p.z + z * .9, P.p.y) - groundY(P.p.x, P.p.z, P.p.y)) / .9; if (up > .3 && !air && s.v > 7) { s.v = Math.max(7, s.v - 22 * dt); G.quake(.1); if (!(s.sk > G.t)) { s.sk = G.t + .11; sfx('step'); } }
  if (air) { s.vy -= 15 * dt; P.hop += s.vy * dt; if (P.hop <= 0) { P.hop = 0; s.vy = 0; P.dip = .5; sfx('klang', 9); sfx('step'); burst(P.p.clone().setY(P.p.y + .06), 5, DUST, 1.6, .08, 1, .5, 3); } }
  P.v.set(x * s.v, 0, z * s.v); P.a = s.a; s.px = P.p.x; s.pz = P.p.z; s.pv = s.v; s.pa = s.a; s.pd = dt; s.t += dt; rull(air ? 0 : clamp(Math.abs(s.v) / TOPP, 0, 1)); if (s.v > 5 && !(s.h > G.t)) { s.h = G.t + .5; G.noise(4); G.hear?.(P.p, 10, .3); }
  for (const e of enemies) { // who stands in the way
    if (s.v < 6 || e.st === 'dead' || e.st === 'held' || e.frozen || e.boss || e.mini || e.kind === 'mas' || e.pakord > G.t || Math.abs(e.p.y - P.p.y) > 1.3) continue; const X = e.p.x - P.p.x, Z = e.p.z - P.p.z; if (Math.hypot(X, Z) > e.rad + .75 || X * x + Z * z < 0) continue;
    e.pakord = G.t + .8; if (e.kind === 'jatte') { hurtE(e, 6, P.p, false, 'rush'); return av('flyg'); } // he does not move for a scooter
    hurtE(e, 3 + s.v * .45, P.p, false, 'rush'); const i = X * z - Z * x > 0 ? 1 : -1; e.kb.x += x * s.v * .7 + z * i * 4; e.kb.z += z * s.v * .7 - x * i * 4; if (e.st !== 'dead') { e.st = 'stun'; e.t = 1.3; e.hv = 4.5; } s.v *= .86; P.inv = Math.max(P.inv, .25); sfx('tung'); hold_(.045); G.quake(.22);
  }
}
// after he is drawn: how he stands
export function staPa(dt) {
  const s = P.spark, r = P.r; m ||= nySpark(); if (m.parent !== r.root) r.root.add(m); const f = Math.min(1, dt * 8); s.lut = L(s.lut, -s.w * clamp(s.v / 9, 0, 1.25) * .15, f); s.k = L(s.k, P.hop > 0 ? 1 : clamp((s.v - 4) / 14, 0, .7) + (P.dip || 0) * .5, f); m.position.y = -.15; m.rotation.z = s.lut; m.rotation.x = P.hop > 0 ? clamp(-s.vy * .05, -.2, .2) : 0;
  // the right hand lets go of the handlebars to aim and to load
  const on = G.aiming || P.kick > 0; s.sikt = clamp(s.sikt + (on ? dt : -dt) / .16, 0, 1); const w = s.sikt * s.sikt * (3 - 2 * s.sikt), to = turn(s.a, P.yaw + Math.PI), lad = P.rel > 0; s.vrid = L(s.vrid, clamp(to, -1.15, .7), w < .1 ? 1 : f * 1.6); s.blick = L(s.blick, clamp(to, -2, 2), w < .1 ? 1 : f * 1.6); /* straight behind him he turns from one shoulder to the other */ if (lad) { QA.copy(r.aR.quaternion); QF.copy(r.aR.f.quaternion); }
  rida(r, s.k * (1 - .5 * w), s.lut, s.vrid * w, s.blick * w);
  if (lad) { r.aR.quaternion.copy(QA); r.aR.f.quaternion.copy(QF); }
  else if (w > 0) { QT.copy(r.body.quaternion).multiply(r.torso.quaternion).invert().multiply(QA.setFromEuler(E.set(-Math.PI / 2 - P.pitch - P.kick * .25, to, 0, 'YXZ'))); r.aR.quaternion.slerp(QT, w); r.aR.f.quaternion.slerp(QF.identity(), w); }
}
