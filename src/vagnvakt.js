// The trolley man by Willys: nobody has to fight him, but he has a nail gun. He pushes his row of trolleys in front of him, and when he strikes he swings the whole of it.
// The blows are in skogsra.js. Here is what is his alone: the row in his hands or on the ground, the trolleys he kicks at you, what he does when you slip away or get behind him, and what changes when he is half beaten.
import * as THREE from 'three';
import { G, P, enemies, burst, hurtE, hurtPlayer, sfx_ as sfx } from './game.js';
import { collide, groundY } from './world.js';
import { vagn } from './characters.js';
import { talk } from './stinsen.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), R = Math.random, carts = [], SPEED = 14.5, OVER = .42; let next = 0;
export function buildVagnar(scene) { for (let i = 0; i < 5; i++) { const { root } = vagn(); root.visible = false; scene.add(root); carts.push({ m: root, p: V(), v: V(), a: 0, t: 0 }); } }
export const calmVagnar = () => { for (const c of carts) { c.t = 0; c.m.visible = false; } };
export const vagnar = () => carts.filter(c => c.t > 0);
// one trolley on its own wheels. home: it is only on its way to him
export function send(x, y, z, a, dmg, by, home = false) { const c = carts[next = (next + 1) % carts.length]; Object.assign(c, { a, dmg, by, home, t: home ? .9 : 2.6, w: 0, met: false, hit: new Set() }); c.p.set(x, groundY(x, z, y), z); c.v.set(Math.sin(a) * (home ? 7 : SPEED), 0, Math.cos(a) * (home ? 7 : SPEED)); c.m.visible = true; }
// his boot has met them: one straight at you, and three spread out when he is angry. If you got the better of the kick itself nothing comes
export function kick(e, angry) { sfx('vagn', 0, 1); if (e.done || e.blk || P.beat === e) return; for (const o of angry ? [-.3, 0, .3] : [0]) send(e.p.x + Math.sin(e.a + o) * 1.9, e.p.y, e.p.z + Math.cos(e.a + o) * 1.9, e.a + o, 3, e); }
export function updVagnar(dt) {
  for (const c of carts) { if (!(c.t > 0)) { c.m.visible = false; continue; } c.t -= dt; const v = c.v.length(); c.p.addScaledVector(c.v, dt); c.a += c.w * dt;
    if (c.home) { if (Math.hypot(c.by.p.x - c.p.x, c.by.p.z - c.p.z) < 1.3) { c.t = 0; sfx('vagn', 2, 1); burst(c.p.clone().setY(c.p.y + .7), 10, [3, 2.4, 1.4], 4, .035, 3, .4, 6); } }
    else if (collide(c.p, .4)) { if (v > 3) { sfx('vagn', c.p.distanceTo(P.p) * .4, 1); burst(c.p.clone().setY(c.p.y + .6), 14, [3, 2.4, 1.4], 6, .035, 3, .5, 7); } c.v.multiplyScalar(-.22); c.w = (R() - .5) * 9; c.met = true; c.t = Math.min(c.t, 1.1); }
    if (!c.home && v > 3) { const d = Math.hypot(P.p.x - c.p.x, P.p.z - c.p.z); if (!c.met && d < .85 && Math.abs(P.p.y - c.p.y) < 1) { if ((P.hop || 0) < OVER && !(P.roll > 0) && !(P.leap > 0) && P.inv <= 0) { c.met = true; hurtPlayer(c.dmg); P.v.addScaledVector(c.v, .5); c.v.multiplyScalar(.3); c.w = 6; sfx('vagn', 0, 1); } }
      for (const o of [...enemies]) if (o !== c.by && !c.hit.has(o) && o.st !== 'dead' && !o.mini && !o.boss && o.kind !== 'mas' && Math.abs(o.p.y - c.p.y) < 1 && Math.hypot(o.p.x - c.p.x, o.p.z - c.p.z) < .5 + o.rad) { c.hit.add(o); hurtE(o, 9, c.p, false, 'rush'); }
      if ((c.s = (c.s || 0) - dt) < 0) { c.s = .12; burst(c.p, 2, '#8a8c94', 1.5, .07, 1, .4, 3); sfx('vagn', d * .5); } }
    c.p.y += (groundY(c.p.x, c.p.z, c.p.y) - c.p.y) * Math.min(1, dt * 15); c.v.multiplyScalar(1 - Math.min(1, dt * (c.met ? 2.5 : .12))); c.m.position.copy(c.p); c.m.rotation.set(Math.sin(c.t * 60) * .02, c.a, Math.sin(c.t * 47) * .03); }
}
// the last blow in a row does not have to be the last. Behind him: he swings round. Out of reach: he comes after you with the row in front of him. Never when you have met or answered him, so there is always a time that is yours
export function more(e, d) { if (e.ext || e.open > 0 || P.beat === e || P.dead) return ''; const a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z) - e.a, b = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))), k = b > 1.5 && d < 4.4 ? 'W' : d > 4.4 && d < 9 ? e.kind === 'stins' ? 'N' : 'X' : ''; if (k) e.ext = 1; return k; }
const M = new THREE.Matrix4(), hp = V(), hq = new THREE.Quaternion(), hs = V(), tilt = new THREE.Quaternion().setFromEuler(new THREE.Euler(1.2, 0, 0)), flat = new THREE.Quaternion(), L = (a, b, t) => a + (b - a) * t, sm = t => t * t * (3 - 2 * t);
export const HALF = 'Nu tar jag hela raden!';
export function vakta(e, dt) {
  const r = e.r, st = e.st, now = st === 'wind' || st === 'swing' ? e.mv?.[e.n] : '', kick = now === 'Z', ram = now === 'X' && !e.rush, up = !e.rush && !kick && !ram && (st === 'wind' || st === 'swing'), low = e.kneel > 0 || st === 'held'; r.shove ||= 0; r.rk = Math.max(0, Math.min(1, (r.rk || 0) + (up ? dt * 5 : -dt * 3.4))); const k = sm(r.rk), w = low ? 0 : 1 - k;
  // half beaten: every trolley near him comes rolling and the row grows. Once, and he does nothing else meanwhile
  if (!e.fas && e.hp < e.max / 2 && st === 'chase') { e.fas = 1; e.cd = 1.5; e.lj = Math.max(e.lj || 0, 2); e.say = { l: HALF, t: 0 }; sfx('roar'); G.quake(.6); for (let i = 0; i < 4; i++) { const a = e.a + .8 + i * 1.57; send(e.p.x + Math.sin(a) * 6, e.p.y, e.p.z + Math.cos(a) * 6, a + Math.PI, 0, e, true); } }
  talk(e, e, dt); r.lng = (r.lng || 0) + ((e.fas ? 1 : 0) - (r.lng || 0)) * Math.min(1, dt * (e.fas ? 2.4 : 99)); for (const q of r.extra) q.scale.setScalar(Math.max(.001, r.lng) * .75);
  if (w > 0) { const ride = st === 'rush' ? 1 : 0; for (const [a, s] of [[r.aR, -1], [r.aL, 1]]) { a.rotation.set(L(a.rotation.x, -.85 - r.shove * 1.1, w), L(a.rotation.y, 0, w), L(a.rotation.z, s * -.12, w)); a.f.rotation.x = L(a.f.rotation.x, -.42 + r.shove * .9, w); } if (ride) { r.torso.rotation.x = .5; r.lR.rotation.x = -1.15; r.lR.f.rotation.x = 1.25; r.lL.rotation.x = .35; r.lL.f.rotation.x = .5; if ((r.vs = (r.vs || 0) - dt) < 0) { r.vs = .1; sfx('vagn', e.p.distanceTo(P.p) * .4); } } else if (!kick && !ram) r.torso.rotation.x = L(r.torso.rotation.x, .16, w); }
  const far = ram ? st === 'wind' ? -.34 * Math.min(1, e.t / e.wind * 1.6) : .42 * Math.min(1, e.t / .3) * (1 - Math.max(0, e.t - .7) * 2) : 0; r.shove = (r.shove || 0) + (far - (r.shove || 0)) * Math.min(1, dt * 14); r.dirty = true; r.root.updateWorldMatrix(true, true); M.copy(r.root.matrixWorld).invert().multiply(r.hand.matrixWorld).decompose(hp, hq, hs); hq.multiply(tilt); r.rad.position.set(L(0, hp.x, k), L(.79, hp.y, k), L(.66 + r.shove, hp.z, k)); r.rad.quaternion.slerpQuaternions(flat, hq, k); r.dirty = true;
}
