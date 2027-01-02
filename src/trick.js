// The tricks: what he does in the air between two rails, off a lamp post and off a wall, how he stands on a rail, and how he looks when he swings round a post or goes over a car. How far and how fast he flies is in game.js, here is only which trick, how long it takes, and the pose. Nothing here can fail: there is never begun a trick that he has no time to finish.
import * as THREE from 'three';
import { G, P, sfx_ as sfx } from './game.js';
import { reach } from './characters.js';
const TAU = Math.PI * 2, L = (a, b, k) => a + (b - a) * k, S = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t);
// snurr: once round standing up, volt: head over heels, grepp: knees up and a hand on the shoe, varv: the bat round over his head
const TID = { snurr: .46, volt: .5, grepp: .42, varv: .44 }, MINST = .3;
// how long he has left in the air
const ut = (v, h) => (v + Math.sqrt(Math.max(0, v * v + 30 * h))) / 15; export const hangtid = j => !j ? 0 : j.k === 'grind' ? j.in ? j.in - j.t : j.lift !== undefined ? ut(j.vu - Math.min(0, (j.dy || 0) * j.v * .7), j.lift) : 0 : j.k === 'jump' ? ut(j.vy, P.hop) : 0;
// begins one, or puts it after the one he is doing. d: which way round, 1 is left or forwards. told: who wants to know when it is done. True if there was time for it
export function gor(k, told, d) {
  const j = P.jump, T = P.trix; if (!j || G.aiming || P.swing > 0 || P.rel > 0 || P.eat || j.smash || j.wall || j.upp || T?.nasta) return false;
  const left = hangtid(j) - .05 - (T ? T.T - T.t : 0); if (left < MINST) return false;
  const K = G.keys, q = { k, t: 0, T: Math.min(TID[k], left), told, d: d || (k === 'volt' ? K.KeyS ? -1 : 1 : K.KeyA ? 1 : K.KeyD ? -1 : P.sida || 1) };
  if (T) T.nasta = q; else { P.trix = q; sfx('swing'); } return true;
}
// a whole turn on the rail itself
export function piruett(told) { if (!P.trix) { P.trix = { k: 'snurr', t: 0, T: .5, told, d: G.keys.KeyA ? 1 : -1, pa: 1 }; sfx('swing'); } return true; }
export function updTrix(dt) {
  const T = P.trix; if (!T) return; const k = P.jump?.k;
  if (P.dead || P.grab || P.swing > 0 || P.roll > 0 || P.leap > 0 || P.slide > 0 || P.jump?.smash || P.jump?.wall || (k && k !== 'jump' && k !== 'grind')) { P.trix = null; return; }
  T.t += dt * (P.jump ? 1 : 3); if (T.t < T.T) return; P.trn = (P.trn || 0) + 1; P.trix = T.nasta || null; if (P.trix) sfx('swing'); T.told?.(T.k);
}
// ---- the poses. They come after all the others in animate() and lie on top of them
const A = new THREE.Vector3(), M = new THREE.Matrix4(), M2 = new THREE.Matrix4();
const bend = (o, x, z, f, w) => { o.rotation.x = L(o.rotation.x, x, w); if (z !== null) o.rotation.z = L(o.rotation.z, z, w); o.f.rotation.x = L(o.f.rotation.x, f, w); }, arm = (o, x, z, f, w) => { o.rotation.set(L(o.rotation.x, x, w), L(o.rotation.y, 0, w), L(o.rotation.z, z, w)); o.f.rotation.x = L(o.f.rotation.x, f, w); };
// how far the body is turned in under him by a trick, a rail or a car: begun from nothing in every picture, or what is left of it makes him run backwards
export const rak = r => { if (r.vriden || r.spun) { r.vriden = r.spun = 0; r.body.rotation.y = 0; } };
export function trixPose(r, s) {
  const T = s.trix; if (!T) { if (r.trixed) { r.trixed = 0; r.aR.f.rotation.y = 0; r.torso.rotation.z = 0; } return; } r.trixed = 1;
  const q = Math.min(1, T.t / T.T), e = S(q), w = S(q / .24) * S((1 - q) / .26), B = r.body;
  if (T.k === 'volt') { B.rotation.x += T.d * TAU * e; B.position.y += .14 * w; r.torso.rotation.x = L(r.torso.rotation.x, .7, w); r.head.rotation.x = L(r.head.rotation.x, .5, w); for (const l of [r.lR, r.lL]) bend(l, -1.95, 0, 2.15, w); arm(r.aR, -1.15, .12, -1.25, w); arm(r.aL, -1.15, -.12, -1.25, w); }
  else if (T.k === 'snurr') { B.rotation.y += T.d * TAU * e; r.vriden = 1; B.position.y += .05 * w; r.torso.rotation.x = L(r.torso.rotation.x, .05, w); r.torso.rotation.z = -T.d * .12 * w; r.head.rotation.y = L(r.head.rotation.y, T.d * .7, w); if (!T.pa) { bend(r.lR, -.55, -.04, .95, w); bend(r.lL, -.3, .04, .75, w); } arm(r.aR, -1, .5, -1.5, w); arm(r.aL, -1, -.5, -1.5, w); }
  else if (T.k === 'grepp') { const m = T.d; B.rotation.z += m * .3 * w; B.position.y += .1 * w; r.torso.rotation.x = L(r.torso.rotation.x, .62, w); bend(r.lR, -1.75, -.2, 1.95, w); bend(r.lL, -1.75, .2, 1.95, w); const [a, b] = m > 0 ? [r.aL, r.aR] : [r.aR, r.aL]; arm(a, -.75, m * .3, -.1, w); arm(b, -.4, -m * 2.3, -.15, w); }
  else { r.torso.rotation.z = Math.sin(q * TAU) * .16 * w; bend(r.lR, -1.05, -.14, 1.35, w); bend(r.lL, -.5, .14, 1.1, w); arm(r.aR, -2.85, -.1, -.12, w); r.aR.f.rotation.y = T.d * TAU * 2 * e; arm(r.aL, -.3, 1.25, -.3, w); r.head.rotation.x = L(r.head.rotation.x, -.25, w); }
}
// round a lamp post: both hands on the post itself, the one on the inside highest, the feet flung out and behind. It comes and goes softly, also when he has let go
export function stolpPose(r, s) {
  const on = s.air?.k === 'pole', w = r.pw = L(r.pw || 0, on ? 1 : 0, Math.min(1, s.dt * (on ? 20 : 11))); if (on) r.pol = s.air;
  if (w < .02) { if (r.poled) { r.poled = r.pw = 0; for (const o of [r.torso, r.head, r.lR, r.lL, r.body]) o.rotation.z = 0; r.head.rotation.y = r.body.rotation.y = 0; } return; }
  r.poled = 1; const a = r.pol, m = a.s, B = r.body, T = r.torso, far = S(a.t / .2), side = m > 0 ? [r.aL, r.aR, r.lL, r.lR] : [r.aR, r.aL, r.lR, r.lL];
  B.rotation.set(L(B.rotation.x, .16, w), 0, L(r.air > .01 ? (r.al || 0) * r.air : 0, -m * (.4 + .42 * far), w)); B.position.y = L(B.position.y, 1.05, w); T.rotation.set(L(T.rotation.x, .1, w), L(T.rotation.y, m * .4, w), -m * .1 * w); r.head.rotation.set(L(r.head.rotation.x, 0, w), -m * .1 * w, m * .5 * w);
  bend(side[2], -.5 + .35 * far, -m * .1, .75, w); bend(side[3], .05 + .3 * far, -m * .2, .5 + .25 * far, w);
  if (!on) return; B.updateMatrix(); T.updateMatrix(); M.multiplyMatrices(B.matrix, T.matrix); M2.copy(M).invert(); const k = r.root.scale.x || 1;
  for (const [u, y] of [[side[0], 1.92], [side[1], 1.55]]) reach(u, A.set(m * a.r / k, y, .02).applyMatrix4(M2), u === r.aR ? -1 : 1, w);
}
// by a wall he faces the way he goes, one foot before the other, and hangs out from it: the hips out over the free side, both soles still on the rail
function vaggben(r, E, dy, sd, w, H, K) {
  for (const [l, m] of [[r.lR, 1], [r.lL, -1]]) { const x = -(r.body.position.x + l.position.x), z = .2 * m * sd, y = -(E - dy * z), D = Math.min((H + K) * .995, Math.hypot(x, y, z)), k = Math.PI - Math.acos(Math.max(-1, Math.min(1, (H * H + K * K - D * D) / (2 * H * K)))), a = H + K * Math.cos(k), q = Math.asin(Math.max(-1, Math.min(1, x / a))), f = Math.atan2(z, y) - Math.atan2(-K * Math.sin(k), -a * Math.cos(q)); bend(l, Math.atan2(Math.sin(f), Math.cos(f)), q, k, w); }
}
// on a rail: side on and low, arms out, the knees taking up the landing. He can turn round on it (sida) and go down on his haunches with a hand behind him (lag)
export function rallPose(r, s) {
  const a = s.air, on = a?.k === 'grind' && !a.in, up = a?.ral, w = r.gw = L(r.gw || 0, on ? 1 : 0, Math.min(1, s.dt * 15)), y = r.gy = L(r.gy || 0, on || up ? 1 : 0, Math.min(1, s.dt * 13)), sd = r.gs = L(r.gs || 1, P?.sida || 1, Math.min(1, s.dt * 13));
  if (y < .02 && w < .02) { if (r.railed) { r.railed = r.gw = r.gy = 0; r.gs = P?.sida || 1; r.lR.rotation.z = r.lL.rotation.z = r.head.rotation.y = r.body.rotation.z = r.body.rotation.y = r.body.position.x = r.gv = 0; } return; }
  r.railed = 1; const J = P?.jump?.k === 'grind' ? P.jump : null, tr = r.gv = L(r.gv || 0, J?.vo && !J.in ? 1 : 0, Math.min(1, s.dt * 12)), B = r.body, b = Math.sin(s.t * 7.3) * .07 + Math.sin(s.t * 11.9) * .04; B.rotation.y = 1.15 * sd * y; r.vriden = 1; r.head.rotation.y = -.95 * sd * y; if (J?.vo) { r.vo = J.vo; r.vd = J.vd; r.go = L(tr < .1 ? 0 : r.go || 0, -J.vo * (Math.max(.1, Math.min(.52, .58 - J.vd)) + (J.lift !== undefined ? .26 : 0)) /* further out when he hops: the edge of a roof may stick out up there */, Math.min(1, s.dt * 12)); } B.position.x = tr > .01 ? r.go * tr : 0; if (tr > .01) { B.rotation.y *= 1 - tr; r.head.rotation.y = L(r.head.rotation.y, -r.vo * .25, tr); } if (w < .02) return;
  B.rotation.x = L(B.rotation.x, 0, w); B.rotation.z = b * .5 * w; if (on) r.gl = L(r.gl || 0, Math.max(a.lag ? 1 : 0, J?.tak < 2.05 ? Math.min(1.45, .5 + (2.05 - J.tak) * 1.5) : 0) /* under something low he ducks by himself */, Math.min(1, s.dt * 13)); const low = r.gl || 0, dip = Math.sin(Math.min(1, s.dip || 0) * Math.PI * .8);
  // both soles on top of the rail: how far each leg reaches down decides how much it bends, the front one further where it slopes
  const H = -r.lR.f.position.y, K = .5, E = (H + K) * (.8 - .24 * low - .17 * dip), dy = r.dy = on ? L(r.dy ?? 0, a.dy ?? 0, Math.min(1, s.dt * 32)) : r.dy ?? 0; /* eased, so that the whole leg follows where the rail bends */ B.position.y = L(B.position.y, E - r.lR.position.y, w);
  for (const [l, z, m] of [[r.lR, -.34, 1], [r.lL, .34, -1]]) { const e = Math.min((H + K) * .995, Math.max(.4, (E - dy * m * sd * .4) / .94)), x = Math.acos(Math.min(1, Math.max(-1, (H * H + e * e - K * K) / (2 * H * e)))), k = Math.PI - Math.acos(Math.min(1, Math.max(-1, (H * H + K * K - e * e) / (2 * H * K)))); bend(l, -x, z, k, w); }
  if (tr > .01) { /* as low as both legs need to reach the rail from out there */ const q = Math.abs(B.position.x) + Math.abs(r.lR.position.x), e = Math.min(E, Math.sqrt(Math.max(.1, ((H + K) * .985) ** 2 - q * q - .04)) - Math.abs(dy) * .2); B.position.y = L(B.position.y, e - r.lR.position.y, tr * w); vaggben(r, e, dy, sd, tr * w, H, K); }
  r.torso.rotation.x = L(r.torso.rotation.x, .32 + .3 * low + .2 * dip, w); if (s.aim || s.swing) return;
  const [f, h] = sd > 0 ? [r.aR, r.aL] : [r.aL, r.aR], n = sd > 0 ? -1 : 1; arm(f, L(-.2, -1.1, low), n * (L(1.35, .75, low) - b * 2 * n), -.3, w); arm(h, L(-.2, .25, low), -n * (L(1.35, .5, low) + b * 2 * n), L(-.3, -.05, low), w);
  if (tr > .01) { /* one hand along the wall, the other one out */ const [n, u] = r.vo > 0 ? [r.aL, r.aR] : [r.aR, r.aL]; r.torso.rotation.y = 0; arm(u, .15, -r.vo * 1.2, -.3, tr * w); B.updateMatrix(); r.torso.updateMatrix(); M.multiplyMatrices(B.matrix, r.torso.matrix); M2.copy(M).invert(); reach(n, A.set(r.vo * (r.vd - .13), B.position.y + .36, .46).applyMatrix4(M2), -r.vo, tr * w); }
}
// no arm, leg or head gets from one place to another faster than it could in life: what is left of the way is done in the pictures after. Only while he gets about and for a moment after, never in a fight. Last of all in animate()
const TAK = { aR: 21, aL: 21, lR: 21, lL: 21, torso: 13, head: 14 }, D = new THREE.Quaternion();
export function mjuk(r, s) {
  if (!P || r !== P.r) return; const on = (s.air && s.air.k !== 'lunge' && !s.air.smash) || s.slide; r.mj = on ? .4 : Math.max(0, (r.mj || 0) - s.dt); const go = r.mj > 0 && !(s.swing || s.aim || s.ev || s.dive || s.rel || s.rk || s.bow || s.eat || s.dead), m = r.mq ||= {};
  for (const n in TAK) for (const [o, i] of r[n].f ? [[r[n], n], [r[n].f, n + 'f']] : [[r[n], n]]) { const q = m[i]; if (!q) { m[i] = o.quaternion.clone(); continue; } if (go) { const c = Math.min(1, Math.abs(q.dot(o.quaternion))), a = 2 * Math.acos(c), x = TAK[n] * s.dt; if (a > x) { D.copy(q).slerp(o.quaternion, x / a); o.quaternion.copy(D); } } q.copy(o.quaternion); }
}
// over a car or a bench: every other time with both hands on it and the legs through between them (kong), and when he steers to the side once round on the way (varv). Otherwise one hand, as it was made in characters.js
let gang = 0; export const over = v => G.keys.KeyA || G.keys.KeyD ? 'varv' : v < 5.6 ? 'hand' : gang++ % 2 ? 'hand' : 'kong';
export function valvPose(r, s) {
  const a = s.air?.k === 'vault' ? s.air : null, w = r.vw = L(r.vw || 0, a ? 1 : 0, Math.min(1, s.dt * 16)); if (a) { r.va = a.st; r.vq = Math.min(1, a.t / a.T); }
  if (w < .02 || !r.va || r.va === 'hand') { if (r.valved) { r.valved = r.vw = 0; r.body.rotation.y = 0; } return; } r.valved = 1; const q = r.vq, B = r.body;
  if (r.va === 'varv') { r.vriden = 1; B.rotation.y = a ? TAU * S(q) * (s.air.d || 1) : 0; return; }
  const hand = S(q / .22) * (1 - S((q - .5) / .2)), out = S((q - .5) / .35), c = S(q / .3); B.rotation.z *= 1 - w; B.rotation.x = L(B.rotation.x, L(.45 * c, -.12, out), w); r.torso.rotation.x = L(r.torso.rotation.x, L(.75 * c, .12, out), w); r.head.rotation.x = L(r.head.rotation.x, L(-.7 * c, 0, out), w);
  for (const [l, z] of [[r.lR, -.05], [r.lL, .05]]) bend(l, L(L(.35, -2, S((q - .12) / .35)), -.85, out), z, L(L(.7, 2.25, S((q - .1) / .3)), .3, out), w); if (s.aim || s.swing) return;
  for (const [u, k] of [[r.aR, -1], [r.aL, 1]]) arm(u, L(L(-1.9, -1.15, S(q / .45)), .45, 1 - hand), k * L(.35, .08, hand), L(-.5, -.05, hand), w);
}
