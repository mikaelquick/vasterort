// What he fights with is always in his left hand and the gun in his right. The club never jumps from one place to another: it is carried there.
// It leaves the hand only when the hand has something else to do: over the shoulder for the shotgun and to swallow a pill, in under the arm to hold somebody.
import * as THREE from 'three';
import { P, G } from './game.js';
import { gratis } from './sista.js';
import { TRA } from './parad.js';
const V = (...a) => new THREE.Vector3(...a), Q = (...a) => new THREE.Quaternion().setFromEuler(new THREE.Euler(...a)), S = t => (t = Math.min(1, Math.max(0, t))) * t * (3 - 2 * t);
// places as seen from r.back, between the shoulder blades
const BACK = [V(.2, .33, -.04), Q(1.66, -.36, 0)], ARM = [V(.27, -.06, -.02), Q(.22, -.1, 0)];
const M = new THREE.Matrix4(), p = V(), q = new THREE.Quaternion(), s = V(), tp = V(), tq = new THREE.Quaternion();
export const longGun = g => g === 'shotgun' || g === 'halvauto' || g === 'gevar' || g === 'armborst' || g === 'pilbage' || g === 'minigun'; // both hands. The elk rifle he holds in one: the other keeps the club
export const hold = { out: 0, back: 1, wait: 0, drew: false, over: 0 }; // out: how far it is from the hand, back: how much of that is the back and not the arm
const go = (a, b, d) => a < b ? Math.min(b, a + d) : Math.max(b, a - d);
export const putAway = () => { hold.out = hold.back = 1; hold.wait = .15; };
// before he is drawn: where should it be
export function updHands(dt) {
  const h = hold, hit = P.swing > 0, long = P.spark || longGun(P.gun) && (G.aiming || P.salva || (P.gun === 'pilbage' && P.rel > 0)); /* the bow takes two to load as well */ h.wait = long ? .45 : Math.max(0, h.wait - dt); if (!hit) h.drew = false; else if (h.out > .5 && h.back > .5) h.drew = true;
  const pill = P.eat > 0 && P.eat < .9, busy = !hit && (pill || !!P.grab), up = !hit && (h.wait > 0 || pill || (busy && h.out > .5 && h.back > .5)); if (h.out <= 0) h.back = up ? 1 : 0; else h.back = go(h.back, up ? 1 : busy ? 0 : h.back, dt / .16);
  h.out = go(h.out, up || busy ? 1 : 0, dt / (hit ? .07 : h.back > .5 ? .3 : .16)); h.over = hit ? 0 : Math.sin(h.out * Math.PI) * h.back;
}
// while he aims or loads with the other hand it rests on his shoulder like a batter's between two balls: the fist in front of the chest, the wood over the shoulder and up behind him
const ALONG = Q(0, 0, 0).setFromUnitVectors(V(0, 0, 1), V(0, -1, .22).normalize());
const REST = V(.12, .5, -1).normalize(), CROSS = V(-.62, .78, .12).normalize(), Z = V(0, 0, 1), C = V(), rq = new THREE.Quaternion(), tw = new THREE.Quaternion();
function lean() {
  if (P.jump?.k === 'lina') { /* across the string, from one hand to the other */ P.r.root.updateMatrixWorld(true); P.r.handL.getWorldQuaternion(q).invert(); P.r.hand.getWorldPosition(p).sub(P.r.handL.getWorldPosition(C)); if (G.aiming) p.set(-Math.cos(P.a), 0, Math.sin(P.a)); else p.y *= .3; P.w.bat.quaternion.setFromUnitVectors(Z, p.normalize()).premultiply(q); return; }
  const b = P.w.bat, w = P.guard?.c || 0, k = Math.max(S(P.prop || 0), w); b.rotation.set(-.15, 0, 0); if (P.look ? P.look !== 'haka' : P.move && P.move !== 'ivag') if (P.swing > 0) b.quaternion.slerp(ALONG, S(P.swing * 7) * (1 - S((P.swing - .74) * 4))); /* the wrist follows, so that the wood is a longer arm */ if (k <= 0) return; P.r.root.updateMatrixWorld(true); P.r.torso.getWorldQuaternion(tw); P.r.handL.getWorldQuaternion(q).invert(); rq.setFromUnitVectors(Z, p.copy(REST).lerp(P.guard && TRA(P.guard) ? C.set(...TRA(P.guard)) : CROSS, w).normalize()).premultiply(tw).premultiply(q); b.quaternion.slerp(rq, k);
}
// after he is drawn: carry it there
export function carry() {
  lean();
  const u = S(hold.out), b = P.back; P.w.bat.visible = u <= 0; b.visible = u > 0; if (u <= 0) return; const k = S(hold.back); tp.lerpVectors(ARM[0], BACK[0], k); tq.slerpQuaternions(ARM[1], BACK[1], k);
  if (u < 1) { P.r.root.updateMatrixWorld(true); M.copy(P.r.back.matrixWorld).invert().multiply(P.w.bat.matrixWorld).decompose(p, q, s); tp.lerpVectors(p, tp, u); tq.copy(q.slerp(tq, u)); tp.z -= Math.sin(u * Math.PI) * .16 * k; } /* round the shoulder, not through it */ b.position.copy(tp); b.quaternion.copy(tq);
}
// not a round left, neither in the gun nor in the pocket: red in the wheel
export const dry = g => !gratis(g) && !(G.S[G.GUN[g].clip] + G.S[G.GUN[g].ammo] > 0);
