// The trolley man by Willys: nobody has to fight him, but he has a nail gun. He drags his row of trolleys after him and strikes with nothing else. When it is in front of him he means to run you over, and then it hurts; it never does otherwise.
// The blows are in skogsra.js. Here is what is his alone: the row in his hands or on the ground, the trolleys he slings at you, what he does when you slip away or get behind him, and what changes when he is half beaten.
import * as THREE from 'three';
import { G, P, enemies, burst, hurtE, hurtPlayer, sfx_ as sfx } from './game.js';
import { collide, groundY } from './world.js';
import { vagn, reach } from './characters.js';
import { BLOWS } from './skogsra.js';
import { talk } from './stinsen.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), R = Math.random, carts = [], SPEED = 14.5, OVER = .42; let next = 0;
export function buildVagnar(scene) { for (let i = 0; i < 5; i++) { const { root } = vagn(); root.visible = false; scene.add(root); carts.push({ m: root, p: V(), v: V(), a: 0, t: 0 }); } }
export const calmVagnar = () => { for (const c of carts) { c.t = 0; c.m.visible = false; } };
export const vagnar = () => carts.filter(c => c.t > 0);
// one trolley on its own wheels. home: it is only on its way to him
export function send(x, y, z, a, dmg, by, home = false) { const c = carts[next = (next + 1) % carts.length]; Object.assign(c, { a, dmg, by, home, t: home ? .9 : 2.6, w: 0, met: false, hit: new Set() }); c.p.set(x, groundY(x, z, y), z); c.v.set(Math.sin(a) * (home ? 7 : SPEED), 0, Math.cos(a) * (home ? 7 : SPEED)); c.m.visible = true; }
// the last of the row lets go in the sweep: one straight at you, and three spread out when he is angry. If you got the better of him it goes past you all the same
export function kick(e, angry) { sfx('vagn', 0, 1); sling(e); if (e.done && P.beat !== e) return; for (const o of angry ? [-.3, 0, .3] : [0]) send(e.p.x + Math.sin(e.a + o) * 1.9, e.p.y, e.p.z + Math.cos(e.a + o) * 1.9, e.a + o, 3, e); }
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
export const HALF = 'Nu tar jag hela raden!';
// Where the row is, seen from him: [which way it points, how steeply up, how high the handle is, how far out from him]. It is the row that strikes, so it has a way of its own through every blow and his hands follow it. u: drawn back, m: when it meets you, b: gone past.
// It points at you in front of him only when he means to run you over. Otherwise he drags it behind him
const L = (a, b, t) => a + (b - a) * t, PI = Math.PI, INV = new THREE.Matrix4(), C = V(), T = V(), AT = V(), Q = new THREE.Quaternion(), QP = new THREE.Quaternion(), UP = V(0, 1, 0), SIDE = V(1, 0, 0), S = q => (q = Math.max(0, Math.min(1, q))) * q * (3 - 2 * q);
const ROW = {
  7: { u: [-1.15, .12, .95, .3], m: [-.1, 0, .84, .54], b: [.8, .04, .88, .4] }, 8: { u: [1.15, .12, .95, .3], m: [.1, 0, .84, .54], b: [-.8, .08, .9, .4] },
  F: { u: [-1.8, .2, 1.05, .34], m: [-.12, -.02, .86, .5], b: [1.75, .06, .95, .36] }, I: { u: [1.8, .2, 1.05, .34], m: [.12, 0, .86, .5], b: [-1.75, .3, 1.1, .36] }, O: { u: [0, 2.15, 1.75, .02], m: [0, -.14, .98, .52], b: [0, -.17, .95, .54] }, H: { u: [0, 2.4, 1.7, 0], m: [0, -.14, .98, .52], b: [0, -.17, .95, .54] },
  9: { u: [-1.25, -.1, .7, .3], m: [-.1, .12, .84, .58], b: [.55, 1.35, 1.35, .42] }, W: { u: [-1.95, .02, .84, .4], m: [0, 0, .8, .54], b: [1.5, .02, .84, .4] }, Z: { u: [-2, 0, .82, .4], m: [0, .02, .82, .54], b: [1.35, .12, .92, .38] } };
// the last trolleys of the row have left it: gone for a while, and then he has picked up new ones
export function sling(e) { e.slung = G.t + 1.7; e.nsl = e.fas ? 3 : 1; }
// while something is done to him (brutal.js) the row rolls round behind him, where nobody stands
export function undan(e, dt) { const r = e.r, row = r.row ||= [-PI, 0, .79, .66], to = [row[0] > 0 ? 2.75 : -2.75, 0, .79, .8], k = 1 - Math.exp(-dt * 16); for (let i = 0; i < 4; i++) row[i] += (to[i] - row[i]) * k; r.rad.position.set(Math.sin(row[0]) * row[3], row[2], Math.cos(row[0]) * row[3]); r.rad.quaternion.setFromAxisAngle(UP, row[0]); r.dirty = true; }
export function vakta(e, dt) {
  const r = e.r, st = e.st, now = st === 'wind' || st === 'swing' ? e.mv?.[e.n] : '', ram = (now === 'X' || !!e.rush) && st !== 'chase', under = G.t < (e.ridden || 0) /* somebody walks on him */, front = ram || under || st === 'rush', B = front ? null : ROW[now], low = e.kneel > 0 || st === 'held' || st === 'dead', row = r.row ||= [-PI, 0, .79, .66];
  // half beaten: every trolley near him comes rolling and the row grows. Once, and he does nothing else meanwhile
  if (!e.fas && e.hp < e.max / 2 && st === 'chase') { e.fas = 1; e.cd = 1.2; e.lj = Math.max(e.lj || 0, 2); e.say = { l: HALF, t: 0 }; sfx('roar'); G.quake(.6); for (let i = 0; i < 4; i++) { const a = e.a + .8 + i * 1.57; send(e.p.x + Math.sin(a) * 6, e.p.y, e.p.z + Math.cos(a) * 6, a + PI, 0, e, true); } }
  talk(e, e, dt); r.lng = (r.lng || 0) + ((e.fas ? 1 : 0) - (r.lng || 0)) * Math.min(1, dt * (e.fas ? 2.4 : 99)); for (const q of r.extra) q.scale.setScalar(Math.max(.001, r.lng) * .75);
  { const away = G.t < (e.slung || 0), l = r.rad.children, n = e.fas ? 5 : 3; if (e.offs && !away) { sfx('vagn', e.p.distanceTo(P.p) * .4, 1); } e.offs = away; for (let i = 0; i < l.length; i++) l[i].visible = !(away && i < n && i >= n - e.nsl); }
  const far = now === 'X' && !e.rush ? st === 'wind' ? -.34 * Math.min(1, e.t / e.wind * 1.6) : .5 * Math.min(1, e.t / .28) * (1 - Math.max(0, e.t - .62) * 2) : 0; r.shove = (r.shove || 0) + (far - (r.shove || 0)) * Math.min(1, dt * 14);
  const key = B ? st + e.n + e.mv : ''; if (key !== r.rowk) { r.rowk = key; r.row0 = [...row]; }
  if (B && st === 'swing') { const h = BLOWS[now].hit, z = Math.min(1, e.t / h), on = now === 'O' || now === 'H' ? Math.max(0, z * 1.7 - .7) ** 1.5 : z ** 1.7, by = 1 - (1 - S((e.t - h) / .3)) ** 1.4, end = e.blk ? B.m.map((v, i) => v + (B.u[i] - v) * [.4, 1, .5, .4][i]) : B.b; for (let i = 0; i < 4; i++) row[i] = L(L(r.row0[i], B.m[i], on), end[i], by); }
  else { const to = B ? [...B.u] : low ? [row[0], 0, .79, .66] : front ? [0, 0, .79, .66 + r.shove] : [row[0] > 0 ? PI : -PI, 0, .79, .72]; if (Math.abs(to[0]) > .1 && Math.abs(row[0]) > PI - .5 && to[0] * row[0] < 0) row[0] += row[0] > 0 ? -PI * 2 : PI * 2; /* the shorter way round, behind his back */ const c = 1 - Math.exp(-dt * (B ? 5 + 7 * Math.min(1, e.t / e.wind) : front ? 13 : 8)); for (let i = 0; i < 4; i++) row[i] += (to[i] - row[i]) * c; if (B && st === 'wind' && e.snap) row[1] += Math.sin(e.t * 46) * .012; }
  // both hands on the handle, but only the right one while he drags it
  r.both = Math.max(0, Math.min(1, (r.both || 0) + (B || front ? dt * 8 : -dt * 4))); const both = S(r.both), hold = low ? 0 : 1, a = row[0], cp = Math.cos(row[1]); r.stomp = (r.stomp || 0) * Math.exp(-dt * 5); if (e.stomp) { r.stomp = 1; e.stomp = 0; }
  if (front && !low) { if (st === 'rush') { r.torso.rotation.x = .5; r.lR.rotation.x = -1.15; r.lR.f.rotation.x = 1.25; r.lL.rotation.x = .35; r.lL.f.rotation.x = .5; if ((r.vs = (r.vs || 0) - dt) < 0) { r.vs = .1; sfx('vagn', e.p.distanceTo(P.p) * .4); } } else if (under) { r.torso.rotation.x = .42 + r.stomp * .7; r.torso.rotation.y = 0; r.head.rotation.x = r.stomp * .6; r.lR.rotation.x = -.55; r.lR.f.rotation.x = .7; r.lL.rotation.x = .35; r.lL.f.rotation.x = .3; } } else if (!B && !low) r.torso.rotation.x = L(r.torso.rotation.x, .24, .8);
  C.set(Math.sin(a) * row[3] * Math.max(.2, cp) - .16 * (1 - both), row[2], Math.cos(a) * row[3] * Math.max(.2, cp)); r.rad.position.copy(C); r.rad.quaternion.setFromAxisAngle(UP, a).multiply(QP.setFromAxisAngle(SIDE, -row[1])); if (e.blk) r.rad.position.y += Math.sin(G.t * 70) * .012;
  if (hold) { r.root.updateWorldMatrix(true, true); INV.copy(r.torso.matrixWorld).invert(); const w = [1, both]; [[r.aR, -1], [r.aL, 1]].forEach(([arm, s], i) => { if (w[i] < .01) return; AT.set(s * (i || both > .5 ? .17 : .06), .01, 0).applyQuaternion(r.rad.quaternion).add(C); T.copy(AT).applyMatrix4(r.root.matrixWorld).applyMatrix4(INV); reach(arm, T, s, w[i]); }); }
  r.dirty = true;
}
