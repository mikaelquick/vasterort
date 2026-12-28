// The bow he has from the start: the quiet way. Aim, hold to draw, let go. The arrow is a thing that flies: it takes its time, drops a little the further it goes, and stays where it hits until you fetch it.
// It hangs in his right hand while the club is in the left. To shoot, the club goes on his back and the bow over to the left hand (hands.js), the same way back.
import * as THREE from 'three';
import { G, P, enemies, scene, burst, noise, sfx_ as sfx, ray, hurtE, hear } from './game.js';
import { weapon } from './characters.js';
import { hold } from './hands.js';
import { inside } from './stangsel.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), R = Math.random, S = t => (t = Math.min(1, Math.max(0, t))) * t * (3 - 2 * t), flying = [], stuck = [];
export const DRAW = .75, SLOW = 24, FAST = 52, FALL = 7, FULL = 3.4, LINE = .035, MANY = 8; const LEAST = .2;
let hand, quiver, twang = 0;
export function buildBow() { hand = weapon.arrow(); hand.visible = false; hand.position.set(0, -.02, -.3); P.r.hand.add(hand); quiver = weapon.quiver(); quiver.position.set(-.13, .02, -.05); quiver.rotation.set(-.1, 0, .32); P.r.back.add(quiver); }
export const clearBow = () => { for (const a of [...flying, ...stuck]) a.m.removeFromParent(); flying.length = stuck.length = 0; P.draw = 0; };
export const arrows = () => ({ flying, stuck });
// every step while you play: the string, and letting go of it
export function updBow(dt) {
  fly(dt); if (P.gun !== 'pilbage' || !G.aiming) { P.draw = 0; P.taut = false; return; }
  const held = G.lmb || G.keys.KeyJ, ready = G.S.pclip > 0 && P.rel <= 0 && P.cd <= 0 && hold.out > .9;
  if (held && ready) { if (!P.taut) { P.taut = true; P.draw = 0; sfx('spann'); } P.draw = Math.min(1, P.draw + dt / DRAW); } else if (P.taut) { P.taut = false; const d = P.draw; P.draw = 0; if (d >= LEAST && ready) loosen(d); }
}
function loosen(d) {
  G.S.pclip = 0; P.dry = P.gun; P.cd = .22; P.kick = .3; twang = 1; sfx('bow'); noise(3); const o = G.cam.position.clone(), c = G.cam.getWorldDirection(V()), from = P.w.pilbage.getWorldPosition(V()), hit = ray(o, c, 75, P.dist * .6, false).best, to = o.addScaledVector(c, hit > 74 ? 45 : Math.max(hit, P.dist + 2)), v = to.sub(from).normalize(), m = weapon.arrow();
  scene.add(m); m.position.copy(from); flying.push({ m, p: from, v: v.multiplyScalar(SLOW + (FAST - SLOW) * d), d, t: 5 }); burst(from, 3, [1.6, 1.6, 1.7], 1.2, .02, .5, .12, 0);
}
const NOSE = .86, look = V();
function fly(dt) {
  for (let i = flying.length - 1; i >= 0; i--) { const a = flying[i]; a.t -= dt; a.v.y -= FALL * dt; const L = a.v.length() * dt, d = a.v.clone().normalize(), h = ray(a.p, d, L, 0, true, a.p.y); a.p.addScaledVector(d, h.best); a.m.position.copy(a.p).addScaledVector(d, -NOSE * .7); a.m.lookAt(look.copy(a.m.position).add(d));
    if (!h.hit && h.best >= L) { if (a.t < 0) { a.m.removeFromParent(); flying.splice(i, 1); } continue; } flying.splice(i, 1); land(a, d, h); }
  for (let i = stuck.length - 1; i >= 0; i--) { const a = stuck[i]; a.t += dt; if (a.shake > 0) { a.shake -= dt * 3; a.m.rotation.z += Math.sin(a.t * 90) * a.shake * .04; } if (a.e) { const dead = a.e.st === 'dead'; if (dead && (a.down = (a.down || 0) + dt) > .6 || !enemies.includes(a.e)) { if (dead) G.drop('pil', a.e.p); a.m.removeFromParent(); stuck.splice(i, 1); } continue; } // as many as he had in him lie by him when he is dead
    if (a.t < .4 || P.dead || G.S.pilar >= MANY) continue; const p = a.m.getWorldPosition(look); if (Math.hypot(p.x - P.p.x, p.z - P.p.z) < 1.5 && Math.abs(p.y - P.p.y - 1) < 2.6) { G.S.pilar++; sfx('pick'); a.m.removeFromParent(); stuck.splice(i, 1); } }
}
function land(a, d, h) {
  const e = h.hit, far = a.p.distanceTo(P.p) * .4; if (e?.hit) { e.hit(FULL * (.35 + .65 * a.d) * (h.head ? 2.4 : 1)); G.hitm = 1; return rest(a, d); }
  if (!e) { if (h.living) { a.m.removeFromParent(); G.drop('pil', a.p); return; } burst(a.p, 6, '#8a8c94', 2, .05, 1, .4, 5); sfx('traff', far); hear(a.p, 7, .35); return rest(a, d); } // it is heard where it lands: a way to make somebody look the other way
  const calm = e.st === 'idle' && e.det < 1 && !e.boss; sfx('traff', far); hurtE(e, FULL * (.35 + .65 * a.d) * (h.head ? 2.4 : calm ? 1.5 : 1), P.p, h.head, 'gun');
  if (e.r?.root && enemies.includes(e)) { const at = (h.head && e.r.head) || e.r.torso || e.r.body || e.r.root; e.r.root.updateWorldMatrix(true, true); a.m.position.addScaledVector(d, .12); at.attach(a.m); e.r.dirty = true; stuck.push({ m: a.m, e, t: 0, shake: 1 }); } else { a.m.removeFromParent(); G.drop('pil', a.p); }
}
function rest(a, d) { if (!inside(a.p.x, a.p.z)) { a.m.removeFromParent(); G.drop('pil', a.p); return; } a.m.position.addScaledVector(d, .06); stuck.push({ m: a.m, t: 0, shake: 1 }); if (stuck.length > 14) stuck.shift().m.removeFromParent(); }
// ---- how he holds it. w: how far the bow has come over to the left hand
const pivot = V(-.13, .62, .02), dir = V(), grip = V(), nock = V(), back = V(-.24, .86, -.2);
export function stance() {
  if (P.gun !== 'pilbage' || P.swing > 0) return null; const w = S(hold.out) * S(hold.back); if (w <= 0) return null; const p = P.pitch + .05, q = P.rel > 0 ? 1 - P.rel / P.relT : 0; dir.set(0, Math.sin(p), Math.cos(p)); grip.copy(pivot).addScaledVector(dir, .87); nock.copy(grip).addScaledVector(dir, -.16 - .58 * S(P.draw || 0)); nock.y += LINE; if (q) nock.lerp(back, q < .4 ? S(q / .4) : 1 - S((q - .4) / .42)); return { w, grip, nock, p, d: P.draw || 0 };
}
const M = new THREE.Matrix4(), A = new THREE.Matrix4(), p = V(), q = new THREE.Quaternion(), s = V(), rq = new THREE.Quaternion(), CARRY = [V(0, -.05, .03), new THREE.Quaternion().setFromEuler(new THREE.Euler(1.3, 0, .12))], E = new THREE.Euler();
export function showBow(dt, st) {
  const b = P.w.pilbage, on = b.visible, rel = P.rel > 0 && P.gun === 'pilbage' ? 1 - P.rel / P.relT : 0; quiver.visible = P.gun === 'pilbage'; hand.visible = on && rel > .36 && rel < .8; twang = Math.max(0, twang - dt * 3.5); if (!on) return; if (quiver.n !== G.S.pilar) { quiver.n = G.S.pilar; quiver.fill(Math.min(MANY, G.S.pilar)); }
  if (rel > .36 && P.relS < 1) { P.relS = 1; sfx('step', 6); } if (rel > .8 && P.relS < 2) { P.relS = 2; sfx('click', 5); } b.arrow.visible = !!st && (rel ? rel >= .8 : G.S.pclip > 0); b.pull(S(P.draw || 0), Math.sin(twang * 40) * twang * twang * .05); b.position.copy(CARRY[0]); b.quaternion.copy(CARRY[1]); if (!st) return;
  P.r.root.updateMatrixWorld(true); M.copy(P.r.hand.matrixWorld).invert(); rq.setFromEuler(E.set(-st.p, 0, -.1)); P.r.root.getWorldQuaternion(q).multiply(rq); A.compose(P.r.handL.getWorldPosition(p), q, P.r.root.getWorldScale(s)); M.multiply(A).decompose(p, q, s); b.position.lerp(p, st.w); b.quaternion.slerp(q, st.w);
}
