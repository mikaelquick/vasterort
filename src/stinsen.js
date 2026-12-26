// The second half of the last fight, up in the square like the first: Stinsen on his own with his staff, and now he meets your blows as you meet his.
// He stands on guard, staff across his chest. Strike at the guard and it rings, you slide back and his answer is already on its way. Meet that one and strike back, and he meets yours: back and forth, a little quicker each time,
// until he has been met three times (four towards the end). Then the guard breaks, he is down on his knees and everything bites half as hard again. When he gets up he clears the ground round him, and it begins again.
// What you can do all the time: hit him while he is still coming out of a blow that went wide. Bullets glance off the guard but bite when he strikes.
import { G, P, enemies, burst, drop, shoot, hold_, sfx_ as sfx } from './game.js';
import { raBegin, raGreedy } from './skogsra.js';
const R = Math.random, DOWN = 3.2, RING = .3, STEEL = [2.2, 2.8, 3.6]; // seconds on his knees, seconds from his guard until the answer begins
export const need = e => e.hp < e.max * .25 ? 4 : 3;
export function rise(e, B, first) {
  Object.assign(B, { stage: 2, act: null, intro: 2.2, cd: .8, sum: 2, due: 0, thrown: 0 }); e.kneel = e.tired = e.open = e.miss = e.ex = 0; e.need = 3; e.hurry = 1; P.strike = P.tire = null; if (!first) return;
  for (const x of enemies) if (x.st !== 'dead' && !x.boss) { x.st = 'dead'; x.t = 0; } const at = k => e.p.clone().setY(e.p.y + k); burst(at(2), 60, '#30323a', 7, .3, 4, 1.6, 1); burst(at(2), 40, '#ff5020', 7, .1, 6, 1, 6); burst(at(.2), 40, '#8a8c94', 9, .16, 1.5, .9, 3); sfx('roar'); sfx('bell'); G.quake(1); for (const k of ['korv', 'korv', 'ammo', 'ammo', 'ammo', 'ammo']) drop(k, e.p);
}
// what is left of a hit on him, or nothing at all: then he has met it
export function meets(e, B, by) {
  if (e.kneel > 0) return 1.5; if (by !== 'bat') return by === 'gun' ? !B.act || B.act === 'guard' ? glance(e) : .5 : .5;
  if (B.act === 'guard') return 0; if (B.act && !(e.open > 0)) return B.act === 'cast' || B.act === 'throw' || (B.act === 'swing' && e.done) ? 1 : .5;
  const a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z); B.act = 'guard'; e.t = e.open = 0; e.a = a; if (P.beat === e) P.beat = null; P.inv = Math.min(P.inv, .1); P.evc = Math.min(P.evc, .15); P.ask = P.n = 0; // nothing of what kept you safe before is left
  P.v.x += Math.sin(a) * 6; P.v.z += Math.cos(a) * 6; const s = spot(e); burst(s, 22, STEEL, 8, .03, 3, .4, 7); burst(s, 6, [4, 4, 4], 3, .05, 1, .25, 2); sfx('klang'); G.quake(.25); hold_(.08); return 0;
}
const spot = e => { const a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z); return P.p.clone().set(e.p.x + Math.sin(a) * 1.1, e.p.y + 1.75, e.p.z + Math.cos(a) * 1.1); }, glance = e => { burst(spot(e), 5, STEEL, 6, .025, 2, .25, 7); return .25; };
// you met one of his. Enough of them and he has nothing left to hold it up with
export function met(e, B) {
  e.need = Math.max(e.need, need(e)); if (++e.ex < e.need) return; e.ex = e.open = 0; e.need = need(e); e.kneel = DOWN; B.act = null; B.cd = .6; B.due = 1; const s = spot(e); burst(s, 50, [4, 2.8, .8], 11, .045, 4, .8, 6); burst(e.p.clone().setY(e.p.y + .1), 26, '#8a8c94', 6, .13, 2, .9, 3); sfx('klang'); sfx('thud'); sfx('growl'); G.quake(.8); hold_(.16);
}
export const struck = e => { e.ex = Math.max(0, (e.ex || 0) - 1); };
// between his blows. cast: the ground or the train
export function duelStep(e, dt, d, to, B, cast) {
  const last = need(e) > 3, turn = k => { let q = (to - e.a) % 6.2832; q = q > Math.PI ? q - 6.2832 : q < -Math.PI ? q + 6.2832 : q; e.a += (q + (e.stuck > 0 ? e.side : 0)) * Math.min(1, dt * k); return Math.abs(q); };
  if (B.act === 'guard') { e.t += dt; turn(8); if (e.t > RING - .03 * e.ex) { if (d > e.rng + 2.5 || P.dead) { B.act = null; B.cd = .4; } else { e.hurry = 1 + Math.min(2, e.ex * .7) + (last ? .5 : 0); const l = (last ? 'STUW' : 'STU').replace(e.ans, ''); e.ans = l[R() * l.length | 0]; const lj = e.lj; raBegin(e, d, e.ans); e.lj = lj; B.act = 'wind'; } } return [0, 0, 0]; }
  if (B.act === 'throw') { e.t += dt; turn(6); if (e.t > .8 && !e.done) { e.done = true; for (const k of last ? [-.3, -.15, 0, .15, .3] : [-.16, 0, .16]) shoot(e, e.p.x + Math.sin(to + k) * d, P.p.y + 1.1, e.p.z + Math.cos(to + k) * d); } if (e.t > 1.3) { B.act = null; B.cd = last ? 1.4 : 2; } return [0, Math.min(1, e.t / .7), 0]; }
  raGreedy(e, d, P, B); e.t0 ??= G.stats.time; B.cd -= dt; const off = turn(5); if (e.lj > 0) e.lj -= dt; if (B.due && B.cd <= 0 && d < 20) { B.due = 0; return cast(); }
  if (!B.due && B.cd < .3 && d > e.rng + .8 && d < 10 && !(e.lj > 0) && off < .5) { raBegin(e, d, 'H'); B.act = 'wind'; return [0, 0, 0]; } if (!B.due && d < e.rng && B.cd < .3) { e.hurry = last ? 1.5 : 1; raBegin(e, d); B.act = 'wind'; return [0, 0, 0]; }
  if (B.cd <= 0 && d > 7 && d < 40) { if (++B.thrown % 3 === 0 && d < 20) return cast(); B.act = 'throw'; e.t = 0; e.done = false; sfx('alert'); return [0, 0, 0]; }
  return [d > e.rng * .8 ? (e.sp + 1) * (d > 12 ? 1.7 : 1) : 0, 0, 0];
}
