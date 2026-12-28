// What he can do with something to hit with, for whoever learns it. Nothing of it is told on the screen, only in the pictures of the pause menu.
// Rhythm: strike again just as the last blow goes out, and every blow in the row is harder and quicker. Too early, as when you only hammer away, and it is gone.
// Left + V: up in the air with him, and left once more sends him flying into the others. Left, left + V: straight at him with the end of it, stops whoever is about to strike.
// Left, left, wait, left: all the way round. A roll and left: low, and the legs go from under them.
import { rayWalls } from './world.js';
import { sfx } from './audio.js';
import { G, P, enemies, hurtE, burst } from './game.js';
// T how long, at when it lands (0..1), r further, arc how wide, d damage, st breath, kb how they fly, stun how long they are out of it
export const MOVE = { stot: { T: .36, at: .3, r: .75, arc: .42, d: 2.4, st: .8, kb: .5, stun: .95 }, varv: { T: .86, at: .36, r: .3, arc: 3.2, d: 3.8, st: 1.5, kb: 1.8, stun: .6 }, lag: { T: .44, at: .34, r: .2, arc: 1.6, d: 1.6, st: .8, kb: .4, stun: 1.5 } };
export const LINK = .75, GOOD = .55, NEAT = .17, WAIT = .3; // how long a row stays open, from where in a blow the next may be asked for, how soon after it still counts as in time, and how long a wait is
// asked for while the last one is still under way: in time it comes the moment that is over, too early it only spoils the rhythm
export function early() { if (P.ask) return; if (P.hitDone && P.swing >= GOOD) P.ask = 1; else P.mash = 1; }
// was this one in time?
export function beat() { const good = !P.mash && (P.ask || P.ct > LINK - NEAT); P.rhy = good ? Math.min(3, (P.rhy || 0) + 1) : 0; P.ask = P.mash = 0; if (P.rhy) sfx('takt', 0, P.rhy); return P.rhy; }
export const force = () => 1 + .15 * (P.rhy || 0), haste = () => 1 + .07 * Math.max(P.rhy || 0, P.hl || 0);
export function calm() { P.move = P.look = null; P.n = P.rhy = P.ask = P.mash = P.lift = P.rolled = 0; }
// somebody he has just thrown up in the air, close enough to be hit before he comes down
export const airborne = r => enemies.find(e => (e.hop > .05 || e.hv > 0) && !(e.st === 'dead' && e.t > 1) && !e.frozen && Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z) < r + e.rad && Math.abs(e.p.y - P.p.y) < 1.5);
export function send(e, x, z) { e.fly = { x: x * 13, z: z * 13, t: .55, met: new Set([e]) }; e.hv = Math.max(e.hv || 0, 3.2); }
// through the air until something stops him: a wall, or his friends
export function updFly(dt) {
  if (!enemies.some(e => e.fly)) return;
  for (const e of [...enemies]) {
    const f = e.fly; if (!f) continue; f.t -= dt; if (f.t <= 0 || e.frozen) { e.fly = null; continue; } const x = e.p.x + f.x * dt, z = e.p.z + f.z * dt, l = Math.hypot(f.x, f.z) || 1;
    if (rayWalls(e.p.x, e.p.y + .9, e.p.z, x + f.x / l * e.rad, e.p.y + .9, z + f.z / l * e.rad) < 1) { e.fly = null; sfx('bang', e.p.distanceTo(P.p)); burst(e.p.clone().setY(e.p.y + 1), 12, '#8a7a68', 3, .1, 2, .6, 5); if (e.st !== 'dead') hurtE(e, 3, P.p, false, 'slide'); continue; }
    e.p.x = x; e.p.z = z; for (const o of [...enemies]) { if (f.met.has(o) || o.st === 'dead' || o.st === 'held' || o.kind === 'mas' || Math.abs(o.p.y - e.p.y) > 1.5 || Math.hypot(o.p.x - x, o.p.z - z) > .85 + o.rad) continue; f.met.add(o); sfx('thud', o.p.distanceTo(P.p)); hurtE(o, 2.5, e.p, false, 'slide'); if (o.st !== 'dead' && !o.boss && !o.mini && o.kind !== 'jatte') { o.st = 'stun'; o.t = 1.4; o.kb.x += f.x * .4; o.kb.z += f.z * .4; } f.x *= .75; f.z *= .75; }
  }
}
