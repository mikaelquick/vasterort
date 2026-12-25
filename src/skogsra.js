// How Skogsrået fights. Every blow is told by the body and by a small sound of its own, and always in the same way: the right arm is quick and comes from the side, the left is slow and comes from above,
// both together come from high up, and before a leap he goes down on his haunches. A dry twig snaps just before any of them falls. The rhythm is what changes.
import { sfx } from './audio.js';
export const BLOWS = { R: { hit: .28, all: .76, wind: .6, dmg: 2, reach: 3.7 }, L: { hit: .32, all: .88, wind: 1, dmg: 3, reach: 3.7 }, B: { hit: .36, all: 1, wind: 1.2, dmg: 4, reach: 3.9 }, J: { wind: 1.1, dmg: 3, reach: 2.7 }, P: { hit: .29, all: .8, wind: .65, reach: 3.65, near: 2.4 } }; // P: the policeman's truncheon, over his head and down into the ground
const CALM = ['R', 'L', 'RL', 'RL'], ANGRY = ['RL', 'LR', 'RRL', 'RLB'], NEXT = .74, SNAP = .26; export const JUMP = 16, JT = .6;
// the wind-up is short and the blow takes its time: the arm is seen all the way, and while it is coming is when you block it. A blow is hit seconds on its way and all seconds long, so that you see it come, pass and end. raStep: he puts his weight behind it and comes to where the arm really reaches you
export const raHit = e => BLOWS[blow(e)].hit, raAll = e => BLOWS[blow(e)].all, raStep = (e, d) => { const n = BLOWS[blow(e)].near || 2; return e.t < raHit(e) && d > n ? Math.min(e.kind === 'polis' ? 4 : 8, (d - n) / Math.max(.03, raHit(e) - e.t)) : 0; }, raGround = e => 'BP'.includes(blow(e));
// is it one of these blows, with an arm you see coming? Not a leap and not a charge
export const longArm = e => (e.kind === 'ra' && !e.leap) || (e.kind === 'polis' && !e.rush && e.st !== 'rush');
export const raCue = e => e.wind - e.t; // left of the wind-up
const blow = e => e.kind === 'polis' ? 'P' : e.mv?.[e.n] || 'R', load = (e, d) => { const k = blow(e); e.st = 'wind'; e.t = 0; e.done = e.snap = e.slam = false; e.leap = k === 'J'; e.wind = BLOWS[k].wind * (e.n && k === 'R' ? NEXT : 1); sfx('ra' + k, d * .4); };
export function raBegin(e, d, jump) { const l = (e.hp < e.max / 2 ? ANGRY : CALM).filter(q => q !== e.mv); e.mv = jump ? 'J' : l[Math.random() * l.length | 0]; e.n = 0; if (jump) e.lj = 6; load(e, d); }
// is there another blow in it? The one you got away from is over, so this one counts again
export function raNext(e, d, P) { if (!e.mv || e.n + 1 >= e.mv.length || d > 8) return false; e.n++; if (P.beat === e) P.beat = null; load(e, d); return true; }
export const raRest = e => e.leap ? 1.5 : e.mv?.length > 1 ? 1.3 + Math.random() * .5 : .7 + Math.random() * .5;
export const raDmg = e => BLOWS[blow(e)].dmg, raReach = e => BLOWS[blow(e)].reach;
// while he winds up: the twig, and a step closer if you back away. He stops turning when it snaps, so that a step aside is enough
export function raWind(e, d) { if (!e.snap && raCue(e) < SNAP) { e.snap = true; sfx('raSnap', d * .35); } return e.leap || d < 2.6 || e.snap ? 0 : e.n ? 2.6 : 1.2; }
export const raTurn = e => e.snap ? 0 : 1, raLift = e => e.leap && e.st === 'swing' ? Math.sin(Math.min(1, e.t / JT) * Math.PI) * 1.15 : 0;
// seconds before a leap reaches you
export const raFly = d => Math.max(.02, (d - 2.6) / JUMP);
// ---- poses: torso x y z, head x y, right arm x z elbow, left arm x z elbow, right leg and knee, left leg and knee, height
const UPR = { P: [-.32, -.55, 0, .15, .4, -2.95, -.2, -.7, -1.1, .3, -.5, .35, .25, -.4, .3, .98], R: [.12, -.95, -.12, -.05, .8, -1.45, -1.95, -.25, -.7, .25, -.9, .3, .2, -.45, .35, .9], L: [-.3, .5, .2, .15, -.35, -.55, -.35, -.9, -3.0, .35, -.55, -.3, .45, .35, .15, .97], B: [-.42, 0, 0, .3, 0, -3.0, -.35, -.35, -3.0, .35, -.35, .2, .15, -.2, .15, 1.0], J: [.85, 0, 0, -.75, 0, .95, -.55, -.35, .95, .55, -.35, -1.15, 1.85, -.95, 1.75, .58] };
// where it meets you: the arm straight out, his weight on the front foot. Then on through and out on the other side
const MEET = { P: [.5, .25, 0, -.35, -.2, -.95, .1, -.05, .3, .3, -.5, .45, .3, -.65, .5, .86], R: [.2, .3, 0, -.12, -.25, -1.5, -.2, -.04, .1, .5, -.7, .4, .15, -.75, .5, .84], L: [.5, -.35, -.05, -.32, .2, .3, -.4, -.7, -1.75, -.02, -.04, -.75, .55, .4, .2, .83], B: [.55, 0, 0, -.42, 0, -1.85, .08, -.04, -1.85, -.08, -.04, .4, .35, -.8, .8, .78], J: [.45, 0, 0, -.35, 0, -1.75, -.1, -.15, -1.75, .1, -.15, .55, .7, -.6, .9, .9] };
const HIT = { P: [.85, .55, .08, -.55, -.4, -.1, .5, -.1, .6, .4, -.4, .6, .5, -.85, .9, .74], R: [.32, 1.1, .14, -.2, -.85, -1.2, 1.2, -.35, .55, .5, -.6, .5, .15, -.85, .7, .78], L: [.98, -.7, -.1, -.65, .4, .5, -.45, -.6, -.55, -.45, -.12, -.95, .95, .5, .35, .7], B: [1.15, 0, 0, -.75, 0, -.75, .14, -.08, -.75, -.14, -.08, .5, .5, -1.0, 1.25, .6], J: [.95, 0, 0, -.6, 0, -.7, .1, -.1, -.7, -.1, -.1, .5, .6, -.95, 1.3, .62] };
// stopped by crossed arms: thrown back halfway to where it came from, the chest open
const BACK = Object.fromEntries(Object.keys(UPR).map(k => [k, MEET[k].map((v, i) => i === 0 ? -.28 : i === 3 ? .25 : v + (UPR[k][i] - v) * .55)]));
const L = (a, b, t) => a + (b - a) * t, sm = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t), J = r => [[r.torso.rotation, 'x'], [r.torso.rotation, 'y'], [r.torso.rotation, 'z'], [r.head.rotation, 'x'], [r.head.rotation, 'y'], [r.aR.rotation, 'x'], [r.aR.rotation, 'z'], [r.aR.f.rotation, 'x'], [r.aL.rotation, 'x'], [r.aL.rotation, 'z'], [r.aL.f.rotation, 'x'], [r.lR.rotation, 'x'], [r.lR.f.rotation, 'x'], [r.lL.rotation, 'x'], [r.lL.f.rotation, 'x'], [r.body.position, 'y']];
export function raPose(e, dt) {
  const r = e.r, on = (e.mv || e.kind === 'polis') && !e.rush && (e.st === 'wind' || e.st === 'swing') ? 1 : 0; r.mix = Math.max(0, Math.min(1, (r.mix || 0) + (on ? dt * 9 : -dt * 3.2))); if (!r.mix) { r.pose = null; return; } const j = J(r);
  r.pose ||= j.map(([o, k]) => o[k]); if (on) { const k = blow(e), a = UPR[k], b = HIT[k], M = MEET[k], w = e.st === 'wind', q = e.t / e.wind, still = w ? sm((q - .7) / .2) : 0, c = 1 - Math.exp(-dt * (5 + 6 * q)); // up in one long pull and held for a moment at the top
    if (w) { r.top = null; for (let i = 0; i < a.length; i++) r.pose[i] = L(r.pose[i], a[i] + (i === 5 || i === 8 ? Math.sin(e.t * 46) * .035 * still : 0), c); }
    else { // and then all the way: faster and faster until it meets you, on through, and he stands there a moment in the end of it
      r.top ||= [...r.pose]; const h = e.leap ? .42 : BLOWS[k].hit, on = Math.min(1, e.t / h) ** 1.5, by = 1 - (1 - Math.min(1, Math.max(0, (e.t - h) / .26))) ** 2; for (let i = 0; i < a.length; i++) r.pose[i] = L(L(r.top[i], M[i], on), (e.blk ? BACK[k] : b)[i], by); } }
  const m = sm(r.mix); j.forEach(([o, k], i) => o[k] = L(o[k], r.pose[i], m)); r.dirty = true;
}
