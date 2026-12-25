// How Skogsrået fights. Every blow is told by the body and by a small sound of its own, and always in the same way: the right arm is quick and comes from the side, the left is slow and comes from above,
// both together come from high up, and before a leap he goes down on his haunches. A dry twig snaps just before any of them falls. The rhythm is what changes.
import { sfx } from './audio.js';
export const BLOWS = { R: { wind: .72, dmg: 2, reach: 3.7 }, L: { wind: 1.18, dmg: 3, reach: 3.7 }, B: { wind: 1.4, dmg: 4, reach: 3.9 }, J: { wind: 1.1, dmg: 3, reach: 2.7 } };
const CALM = ['R', 'L', 'RL', 'RL'], ANGRY = ['RL', 'LR', 'RRL', 'RLB'], NEXT = .74, SNAP = .4; export const JUMP = 16, JT = .6;
export const raCue = e => e.wind - e.t; // left of the wind-up
const blow = e => e.mv?.[e.n] || 'R', load = (e, d) => { const k = blow(e); e.st = 'wind'; e.t = 0; e.done = e.snap = e.slam = false; e.leap = k === 'J'; e.wind = BLOWS[k].wind * (e.n && k === 'R' ? NEXT : 1); sfx('ra' + k, d * .4); };
export function raBegin(e, d, jump) { const l = (e.hp < e.max / 2 ? ANGRY : CALM).filter(q => q !== e.mv); e.mv = jump ? 'J' : l[Math.random() * l.length | 0]; e.n = 0; if (jump) e.lj = 6; load(e, d); }
// is there another blow in it? The one you got away from is over, so this one counts again
export function raNext(e, d, P) { if (!e.mv || e.n + 1 >= e.mv.length || d > 8) return false; e.n++; if (P.beat === e) P.beat = null; load(e, d); return true; }
export const raRest = e => e.leap ? 1.5 : e.mv?.length > 1 ? 1.5 + Math.random() * .5 : .9 + Math.random() * .5;
export const raDmg = e => BLOWS[blow(e)].dmg, raReach = e => BLOWS[blow(e)].reach;
// while he winds up: the twig, and a step closer if you back away. He stops turning when it snaps, so that a step aside is enough
export function raWind(e, d) { if (!e.snap && raCue(e) < SNAP) { e.snap = true; sfx('raSnap', d * .35); } return e.leap || d < 2.6 || e.snap ? 0 : e.n ? 2.6 : 1.2; }
export const raTurn = e => e.snap ? 0 : 1, raLift = e => e.leap && e.st === 'swing' ? Math.sin(Math.min(1, e.t / JT) * Math.PI) * 1.15 : 0;
// seconds before a leap reaches you
export const raFly = d => Math.max(.02, (d - 2.6) / JUMP);
// ---- poses: torso x y z, head x y, right arm x z elbow, left arm x z elbow, right leg and knee, left leg and knee, height
const UPR = { R: [.12, -.95, -.12, -.05, .8, -1.45, -1.95, -.25, -.7, .25, -.9, .3, .2, -.45, .35, .9], L: [-.3, .5, .2, .15, -.35, -.55, -.35, -.9, -3.0, .35, -.55, -.3, .45, .35, .15, .97], B: [-.42, 0, 0, .3, 0, -3.0, -.35, -.35, -3.0, .35, -.35, .2, .15, -.2, .15, 1.0], J: [.85, 0, 0, -.75, 0, .95, -.55, -.35, .95, .55, -.35, -1.15, 1.85, -.95, 1.75, .58] };
const HIT = { R: [.25, .85, .1, -.15, -.6, -1.35, 1.0, -.1, -.3, .5, -.6, .45, .1, -.6, .5, .84], L: [.75, -.5, -.1, -.5, .35, .1, -.4, -.7, -1.55, -.25, -.08, .4, .2, -.7, .75, .76], B: [.95, 0, 0, -.6, 0, -1.75, .1, -.08, -1.75, -.1, -.08, .45, .45, -.75, 1.0, .68], J: [.45, 0, 0, -.35, 0, -1.75, -.1, -.15, -1.75, .1, -.15, .55, .7, -.6, .9, .9] };
const L = (a, b, t) => a + (b - a) * t, sm = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t), J = r => [[r.torso.rotation, 'x'], [r.torso.rotation, 'y'], [r.torso.rotation, 'z'], [r.head.rotation, 'x'], [r.head.rotation, 'y'], [r.aR.rotation, 'x'], [r.aR.rotation, 'z'], [r.aR.f.rotation, 'x'], [r.aL.rotation, 'x'], [r.aL.rotation, 'z'], [r.aL.f.rotation, 'x'], [r.lR.rotation, 'x'], [r.lR.f.rotation, 'x'], [r.lL.rotation, 'x'], [r.lL.f.rotation, 'x'], [r.body.position, 'y']];
export function raPose(e, dt) {
  const r = e.r, on = e.mv && (e.st === 'wind' || e.st === 'swing') ? 1 : 0; r.mix = Math.max(0, Math.min(1, (r.mix || 0) + (on ? dt * 9 : -dt * 5))); if (!r.mix) { r.pose = null; return; } const j = J(r);
  r.pose ||= j.map(([o, k]) => o[k]); if (on) { const k = blow(e), a = UPR[k], b = HIT[k], w = e.st === 'wind', q = w ? e.t / e.wind : e.t / (e.leap ? JT : .38), still = w ? sm((q - .7) / .2) : 0, c = 1 - Math.exp(-dt * (w ? 5 + 6 * q : 26)); // up in one long pull, held for a moment at the top, and then down fast
    for (let i = 0; i < a.length; i++) r.pose[i] = L(r.pose[i], w ? a[i] + (i === 5 || i === 8 ? Math.sin(e.t * 46) * .035 * still : 0) : b[i], c); }
  const m = sm(r.mix); j.forEach(([o, k], i) => o[k] = L(o[k], r.pose[i], m)); r.dirty = true;
}
