// Loading with one hand, because the club is in the other. The old magazine is flicked out, the gun goes down on a fresh one in the belt, and the slide is pulled against the belt.
// The shotgun is knocked open, scoops two shells from the belt and shuts by itself when he swings it up. It takes exactly as long as it always did.
import * as THREE from 'three';
import { G, P, scene } from './game.js';
import { weapon } from './characters.js';
import { groundY } from './world.js';
import { sfx } from './audio.js';
const R = Math.random, V = (...a) => new THREE.Vector3(...a), S = t => t * t * (3 - 2 * t);
// when | upper arm x, y, z | forearm | the gun in his hand: pitch, roll | chest x, y | head x, y
const HANDGUN = [[0, -.35, 0, -.1, -.9, 0, 0, 0, 0, 0, 0], [.08, -.62, .1, 0, -1.45, 0, -.35, 0, .12, .1, -.1], [.14, -.5, -.1, -.42, -1.2, 0, 1.35, 0, -.2, .1, -.25], [.24, -.42, 0, -.3, -1.25, 0, 1, 0, -.12, .1, -.2], [.44, .3, .3, -.05, -2.1, 0, 0, .06, -.1, .4, -.4], [.54, .22, .38, 0, -2.3, 0, 0, .04, -.08, .42, -.42], [.6, .52, .38, 0, -1.92, 0, 0, .16, -.14, .42, -.42], [.68, .48, .38, 0, -1.97, 0, 0, .1, -.12, .4, -.4], [.77, .12, .3, 0, -1.72, .1, 0, .08, .04, .3, -.3], [.84, .3, .25, 0, -1.95, 0, 0, .04, -.08, .15, -.15], [.93, -.6, 0, -.08, -1.35, -.15, 0, 0, 0, 0, 0], [1, -.4, 0, -.1, -1, 0, 0, 0, 0, 0, 0]];
const KEYS = { revolver: HANDGUN,
  smg: [[0, -.35, 0, -.1, -.9, 0, 0, 0, 0, 0, 0], [.09, -.75, .1, 0, -1.4, -.2, 0, -.05, .08, .1, -.1], [.14, -.4, .1, -.1, -1.15, .15, .25, .08, -.05, .25, -.15], [.24, -.45, .1, -.1, -1.3, 0, .15, .04, -.05, .25, -.2], [.44, .5, .25, -.05, -2.2, 0, 0, .06, -.1, .4, -.4], [.54, .42, .3, 0, -2.42, 0, 0, .03, -.08, .42, -.42], [.6, .8, .3, 0, -2.08, 0, 0, .22, -.14, .42, -.42], [.7, .74, .3, 0, -2.15, 0, 0, .14, -.12, .4, -.4], [.8, .3, .2, 0, -1.6, .1, 0, .08, .05, .2, -.2], [.86, .45, .15, 0, -1.9, 0, 0, .04, -.06, .1, -.1], [.94, -.7, 0, -.08, -1.3, -.15, 0, -.04, 0, 0, 0], [1, -.4, 0, -.1, -1, 0, 0, 0, 0, 0, 0]],
  shotgun: [[0, -.3, 0, -.1, -.7, 0, 0, 0, 0, 0, 0], [.07, -.9, .05, -.05, -1.1, -.35, 0, -.08, .08, .05, 0], [.13, -.35, .05, -.15, -1.1, .3, -.3, .1, -.1, .25, -.15], [.26, -.3, .1, -.15, -1.2, .1, -.2, .06, -.08, .25, -.2], [.46, .45, .3, -.05, -1.75, 0, 0, .1, -.14, .42, -.4], [.54, .6, .34, -.05, -1.95, 0, 0, .08, -.16, .44, -.42], [.61, .2, .34, -.02, -1.45, .15, 0, .2, -.02, .42, -.42], [.72, .35, .2, -.1, -1.2, .1, 0, .14, -.16, .3, -.3], [.82, -1.25, .05, -.05, -1.05, -.45, 0, -.1, .14, -.05, 0], [.9, -.8, 0, -.08, -1.1, 0, 0, .04, .04, 0, 0], [1, -.4, 0, -.1, -.9, 0, 0, 0, 0, 0, 0]] };
KEYS.magnum = HANDGUN.map(k => [...k]); KEYS.spikpistol = HANDGUN.map(k => [...k]); KEYS.gevar = KEYS.smg.map(k => [...k]); KEYS.armborst = KEYS.shotgun.map(k => [...k]); // drawn against the belt, an arrow laid on, and up again
// you see him from behind: so it happens at the side of the hip, and he turns that side towards you
for (const K of Object.values(KEYS)) for (const k of K) if (k[0] > .3 && k[0] < .87) { k[2] = k[2] * -.45 - .04; k[3] -= .2; k[7] = k[7] * 1.6 - .2; } else if (k[0] > .1 && k[0] < .3) { k[3] -= .15; k[7] -= .12; }
const out = []; const pose = (g, q) => { const K = KEYS[g]; let i = 1; while (i < K.length - 1 && q > K[i][0]) i++; const a = K[i - 1], b = K[i], t = S(Math.min(1, Math.max(0, (q - a[0]) / (b[0] - a[0])))); for (let n = 1; n < 11; n++) out[n - 1] = a[n] + (b[n] - a[n]) * t; return out; };
// ---- what he drops
const loose_ = m => { m.position.set(0, 0, 0); return m; }; export const loose = []; let kinds = null; const model = g => (kinds ||= { revolver: weapon.clip(), shotgun: weapon.shellpair(), magnum: weapon.grova(), armborst: weapon.pil(), spikpistol: loose_(weapon.spikpistol().mag), gevar: loose_(weapon.gevar().mag), smg: (m => { m.position.set(0, 0, 0); return m; })(weapon.smg().mag) })[g].clone();
function shed(g) { const m = model(g), side = g === 'revolver' ? 1.7 : g === 'shotgun' ? .5 : .3, c = Math.cos(P.a), s = Math.sin(P.a); P.w[g].getWorldPosition(m.position); P.w[g].getWorldQuaternion(m.quaternion); scene.add(m); loose.push({ m, v: V(-c * side + s * (g === 'shotgun' ? -1.6 : .4), g === 'shotgun' ? 2.6 : g === 'revolver' ? 1.5 : .3, s * side + c * (g === 'shotgun' ? -1.6 : .4)), t: 5, w: 6 + R() * 5 }); if (loose.length > 6) scene.remove(loose.shift().m); }
function fall(dt) { for (let i = loose.length - 1; i >= 0; i--) { const o = loose[i], p = o.m.position; o.t -= dt; if (o.t < 0) { scene.remove(o.m); loose.splice(i, 1); continue; } if (o.still) continue; o.v.y -= 13 * dt; p.addScaledVector(o.v, dt); o.m.rotation.x += o.w * dt; const y = groundY(p.x, p.z, p.y + .3) + .03; if (p.y < y) { p.y = y; if (o.v.y < -1.2) { sfx('click', 5); o.v.set(o.v.x * .4, -o.v.y * .25, o.v.z * .4); } else { o.still = true; o.m.rotation.set(Math.PI / 2, 0, o.m.rotation.z); } } } }
export function clearReload() { for (const o of loose) scene.remove(o.m); loose.length = 0; P.spin = 0; }
// ---- the belt
export function buildReload() { const at = { revolver: [-.32, .02, .13], shotgun: [-.32, .04, .13], smg: [-.33, -.05, .2], gevar: [-.33, -.05, .2], armborst: [-.32, .04, .13], spikpistol: [-.33, 0, .16], magnum: [-.32, .02, .13] }; for (const k in at) { P.r.torso.add(P.lh[k]); P.lh[k].position.set(...at[k]); } }
const cue = (q, n, at, f) => { if (q > at && P.relS < n) { P.relS = n; f(); } };
export function updReload(dt) {
  fall(dt); const g = P.gun, two = g === 'shotgun', q = P.rel > 0 ? 1 - P.rel / P.relT : 0, W = P.w, e = Math.min(1, dt * 40);
  if (q && KEYS[g]) {
    if (!P.relS) P.trick = false; cue(q, 1, .12, () => { if (g === 'armborst') return sfx('drag'); sfx('magout'); shed(g); }); cue(q, 2, .6, () => sfx('magin'));
    cue(q, 3, .84, () => { sfx('rack'); P.kick = Math.max(P.kick, .25); P.trick = g === 'revolver' && !(G.hot > .05) && !G.aiming && (G.twirl || R() < .1); });
  }
  // once in a while, when nobody is about, he cannot help himself
  if (P.trick && !q) { P.trick = false; P.spin = .55; } if (P.spin > 0) { P.spin -= dt; if (G.aiming || P.swing || P.roll || P.leap > 0 || P.jump || P.eat || P.kick > .3 || g !== 'revolver' || G.hot > .05) P.spin = 0; }
  P.rk = q && KEYS[g] ? pose(g, q) : null; for (const k in KEYS) { const base = 1.5 - (q ? .05 : P.kick * .4); W[k].rotation.set(base + (P.rk && k === g ? P.rk[4] : 0) - (k === 'revolver' && P.spin > 0 ? S(1 - P.spin / .55) * Math.PI * 4 : 0), 0, P.rk && k === g ? P.rk[5] : 0); }
  { const b = W.armborst, on = G.S.bclip > 0 || (g === 'armborst' && q > .6); b.mag.visible = on; b.string.scale.z += ((on || (g === 'armborst' && q > .12) ? 1 : .04) - b.string.scale.z) * e; b.string.position.z = .225 - .2 * b.string.scale.z; }
  { const m = W.magnum, on = g === 'magnum' && q > .08 && q < .82; m.arm.rotation.z += ((on ? 1.35 : 0) - m.arm.rotation.z) * Math.min(1, dt * 18); m.trumma.rotation.z += (-(6 - G.S.sexa) * Math.PI / 3 - m.trumma.rotation.z) * Math.min(1, dt * 16); } for (const k of ['revolver', 'shotgun', 'smg', 'gevar', 'armborst', 'spikpistol', 'magnum']) P.lh[k].visible = q > .28 && q < .6 && g === k; for (const k of ['revolver', 'smg', 'gevar', 'spikpistol']) W[k].mag.visible = !(q > .12 && q < .6 && g === k);
  W.revolver.slide.position.z += (.13 - (g === 'revolver' && q > .7 && q < .84 ? .09 * Math.min(1, (q - .7) / .06) : two ? 0 : P.kick * .08) - W.revolver.slide.position.z) * e; const open = two && q > .08 && q < .8 ? .85 : 0; W.shotgun.barrel.rotation.x += (open - W.shotgun.barrel.rotation.x) * Math.min(1, dt * (open ? 26 : 34));
}
