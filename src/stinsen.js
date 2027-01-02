// The second half of the last fight, up in the square like the first: Stinsen on his own with his staff, and now he meets your blows as you meet his.
// He stands on guard, staff across his chest. Strike at the guard and it rings, you slide back and his answer is already on its way. Meet that one and strike back, and he meets yours: back and forth, a little quicker each time,
// until he has been met three times (four towards the end). Then the guard breaks, he is down on his knees and everything bites half as hard again. When he gets up he clears the ground round him, and it begins again.
// What you can do all the time: hit him while he is still coming out of a blow that went wide. Bullets glance off the guard but bite when he strikes.
import { G, P, enemies, burst, drop, hold_, sfx_ as sfx } from './game.js';
import { raBegin, raGreedy, raHit, TAKT, WILD } from './skogsra.js';
import { wave, crack, spar, varsel } from './vagor.js';
const R = Math.random, DOWN = 3.2, RING = .3, STEEL = [2.2, 2.8, 3.6]; // seconds on his knees, seconds from his guard until the answer begins
export const need = () => 5; // the same as for all the others (TIRED in game.js)
export function rise(e, B, first) {
  const kvar = !first ? 0 : e.matt && e.kneel > 0 && !G.brutal?.() ? 4 : Math.min(4, e.miss || 0); // the marks over his life are what you have worked for, and they stay. Was he already on his knees for them, one more parry puts him there again
  Object.assign(B, { stage: 2, act: null, twice: 0, intro: 1.8, cd: .2, sum: 2, due: 0, thrown: 0 }); e.kneel = e.tired = e.open = e.miss = 0; e.ex = kvar; e.need = 5; e.hurry = 1; P.tire = null; e.lvl = 1; if (!first) return; tell(B, 'Då kör jag väl själv.'); const tyst = !G.manual || G.films; /* the scene (dags in galen.js) comes at once, and the bang and the roar are in it */ if (!tyst) { wave(e.p.x, e.p.y, e.p.z, 12, 0); G.cam.fov += 9; }
  for (const x of enemies) if (x.st !== 'dead' && !x.boss) { x.st = 'dead'; x.t = 0; } for (const k of ['korv', 'korv', 'ammo', 'ammo', 'ammo', 'ammo']) drop(k, e.p); if (tyst) return; const at = k => e.p.clone().setY(e.p.y + k); burst(at(2), 60, '#30323a', 7, .3, 4, 1.6, 1); burst(at(2), 40, '#ff5020', 7, .1, 6, 1, 6); burst(at(.2), 40, '#8a8c94', 9, .16, 1.5, .9, 3); sfx('roar'); sfx('bell'); G.quake(1);
}
// what is left of a hit on him, or nothing at all: then he has met it
export function meets(e, B, by) {
  if (e.kneel > 0) { if (by !== 'bat' || B.crit) return 1.5; /* the first one on his knees is the one you have worked for */ B.crit = 1; const s = e.p.clone().setY(e.p.y + 1.9); burst(s, 60, [4, 2.6, .6], 12, .05, 5, .9, 7); burst(s, 30, '#8a1010', 8, .12, 4, .9, 9); wave(e.p.x, e.p.y, e.p.z, 6, 0); sfx('klang'); sfx('mark', 0, 50); sfx('growl'); G.quake(.9); hold_(.2); G.cam.fov -= 12; return 3.5; } if (by !== 'bat') return by === 'gun' ? !B.act || B.act === 'guard' ? glance(e) : .5 : .5;
  if (e.andas > 0 && !B.act) return 3.5; /* you got away from the whole row, and he stands there laughing with his arms wide: short, but it bites */
  if (B.act === 'swing' && e.open > 0 && e.n + 1 < e.mv?.length) return 1; /* in the middle of a row: you get your blow in, and he goes on with his */
  if (B.act === 'guard') return 0; if (B.act && !(e.open > 0)) return B.act === 'cast' || (B.act === 'swing' && e.done) ? 1 : .5;
  const a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z); if (B.act === 'swing') e.slit = (e.slit || 0) + e.n + 1; /* those you got away from count, though he never came to the end of it (pusta in game.js) */ B.act = 'guard'; e.t = e.open = 0; e.a = a; if (P.beat === e) P.beat = null; P.inv = Math.min(P.inv, .1); P.evc = Math.min(P.evc, .15); P.ask = P.n = 0; // nothing of what kept you safe before is left
  P.v.x += Math.sin(a) * 6; P.v.z += Math.cos(a) * 6; const s = spot(e); burst(s, 22, STEEL, 8, .03, 3, .4, 7); burst(s, 6, [4, 4, 4], 3, .05, 1, .25, 2); sfx('klang'); G.quake(.25); hold_(.08); return 0;
}
const spot = e => { const a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z); return P.p.clone().set(e.p.x + Math.sin(a) * 1.1, e.p.y + 1.75, e.p.z + Math.cos(a) * 1.1); }, glance = e => { burst(spot(e), 5, STEEL, 6, .025, 2, .25, 7); return .25; };
// you met one of his. Enough of them and he has nothing left to hold it up with
export function met(e, B) {
  e.need = Math.max(e.need, need(e)); ++e.ex; { const s = spot(e), k = Math.min(3, 1 + (e.ex - 1) * 2 / Math.max(1, e.need - 1)); burst(s, 16 + k * 14, STEEL, 7 + k * 2, .035, 3, .5, 7); burst(s, 8 * k, [4, 1.6, .3], 5 + k, .05, 3, .8, 6); wave(e.p.x, e.p.y, e.p.z, 2 + k * 1.3, 0); sfx('klang'); G.quake(.2 + k * .14); if (e.ex === 2 || e.ex >= e.need) G.wide = 1; else G.cam.fov -= 2 + k * 2; } /* louder and brighter for every one, and at the second and the last you get to see the whole of it from further off */ if (e.ex < e.need) return; B.crit = 0; if (!B.sore) { B.sore = 1; tell(B, 'Aj. Det där anmäler jag.'); } e.ex = e.open = 0; e.need = need(e); e.kneel = DOWN; e.matt = G.t || 1; /* brutal.js */ B.act = null; B.cd = .6; B.due = 1; const s = spot(e); burst(s, 50, [4, 2.8, .8], 11, .045, 4, .8, 6); burst(e.p.clone().setY(e.p.y + .1), 26, '#8a8c94', 6, .13, 2, .9, 3); sfx('klang'); sfx('thud'); sfx('growl'); G.quake(.8); hold_(.16);
}
export const struck = e => { e.ex = Math.max(0, (e.ex || 0) - 1); };
// between his blows. cast: the stamp or the train
export function duelStep(e, dt, d, to, B, cast) {
  const last = e.hp < e.max * .25 || e.brutal > 2 /* blind, and out of his mind */, turn = k => { let q = (to - e.a) % 6.2832; q = q > Math.PI ? q - 6.2832 : q < -Math.PI ? q + 6.2832 : q; e.a += (q + (e.stuck > 0 ? e.side : 0)) * Math.min(1, dt * k); return Math.abs(q); };
  if (last && !B.wild && B.act !== 'guard') { B.wild = 1; B.act = 'roar'; e.t = .85; /* one shout while he comes for you: the scene is at half his life, and there is only that one */ e.lvl = 2; e.done = false; e.open = 0; tell(B, 'Sista tåget. Och du ska med.'); sfx('growl'); return [0, .3, 0]; }
  if (B.act === 'roar') { e.t += dt; turn(6); if (R() < dt * 40) burst(e.p.clone().setY(e.p.y + .2 + R() * 3), 2, [4, 1.2, .2], 2, .07, 4, .9, -2); if (e.t > .9 && !e.done) { e.done = true; sfx('roar'); sfx('bell'); G.quake(1); G.cam.fov += 10; wave(e.p.x, e.p.y, e.p.z, 14, 0); burst(e.p.clone().setY(e.p.y + 2), 70, [4, 1.4, .3], 13, .09, 6, 1.2, 5); if (d < 9) { P.v.x += Math.sin(to) * 11; P.v.z += Math.cos(to) * 11; } } if (e.t > 1.4) { B.act = null; B.cd = .1; } return [0, Math.min(1, e.t / .8), 0]; }
  if (B.act === 'guard') { e.t += dt; turn(8); if (e.t > RING - .03 * e.ex) { if (d > e.rng + 2.5 || P.dead) { B.act = null; B.cd = .4; } else { e.hurry = 1 + Math.min(2, e.ex * .7) + (last ? .5 : 0); const l = (last ? 'S*UY#N' : 'STU*#').replace(e.ans, ''); let k = e.ans = l[R() * l.length | 0]; if (B.rad = !B.rad) { /* every other answer is a whole row to a beat, never the same twice, or whoever strikes all the time would never get to hear them */ const w = WILD[e.lvl - 1].filter(q => TAKT[q] && q !== e.sist); k = e.sist = w[R() * w.length | 0]; } const lj = e.lj; raBegin(e, d, k); e.lj = lj; B.act = 'wind'; } } return [0, 0, 0]; }
  raGreedy(e, d, P, B); e.t0 ??= G.stats.time; B.cd -= dt; const off = turn(5); if (e.lj > 0) e.lj -= dt; if (B.gal > 1 && !B.train && B.tid < 0 && B.cd < .3 && d < 20) { B.tid = last ? 8 : 11; B.n = (B.varan = !B.varan) ? 2 : 0; return cast(); } /* the trains begin to run on their own timetable, near or far, and every other time it is the stamp instead */ if (B.due && B.cd <= 0 && d < 20) { B.due = 0; return cast(); }
  if (!B.due && B.cd < .3 && d > e.rng + .8 && d < 10 && !(e.lj > 0) && off < .5) { raBegin(e, d, (B.far = !B.far) ? 'H' : 'N'); B.act = 'wind'; return [0, 0, 0]; } if (!B.due && d < e.rng && B.cd < .3) { e.hurry = last ? 1.5 : 1; raBegin(e, d); B.act = 'wind'; return [0, 0, 0]; }
  if (B.cd <= 0 && d > 7 && d < 20) { B.cd = last ? 1.6 : 2.2; if (++B.thrown % 3 === 0) return cast(); } /* he never stands off and shoots: he comes for you */
  return [d > e.rng * .8 ? (e.sp + 1) * (d > 8 ? 1.7 : 1) : 0, 0, 0];
}
// what his blow does to the ground: a stamp sends a wave out from him, and when he is on his own the staff opens a crack and a leap ends in a small wave
export function ground(e, B) {
  const k = e.mv?.[e.n]; if (e.blk) return; if (k === 'M' && B.wild && P.beat !== e) B.twice = .75; /* towards the end there are two of them, one after the other */ if (k === 'M') return wave(e.p.x, e.p.y, e.p.z, B.stage === 2 ? 14 : 10, 2, P.beat === e); if (B.stage !== 2) return;
  if (k === 'Y') return spar(e.p.x + Math.sin(e.a) * 1.6, e.p.y, e.p.z + Math.cos(e.a) * 1.6, e.a, P.beat === e); if (k === 'T') crack(e.p.x + Math.sin(e.a) * 2.4, e.p.y, e.p.z + Math.cos(e.a) * 2.4, e.a); if (k === 'H' && B.wild) wave(e.p.x, e.p.y, e.p.z, 7, 2, P.beat === e);
}
// ... and it is told in time: a ring of fire on the ground that closes in on him. When it reaches his boots he stamps, and the wave comes back out the same way
export function warn(e, B) {
  if (B.twice > 0) return varsel(e.p, 1 - B.twice / .75, 14); if (e.kneel > 0 || e.done || (B.act !== 'wind' && B.act !== 'swing')) return; const k = e.mv?.[e.n]; if (k !== 'M' && !(k === 'H' && B.stage === 2 && B.wild)) return;
  varsel(e.p, (B.act === 'wind' ? e.t : e.wind + e.t) / (e.wind + raHit(e)), k === 'H' ? 7 : B.stage === 2 ? 14 : 10);
}
// a few words in the middle of it, one at a time, while the fight goes on. Only his voice: there is no time to read a bubble
const tell = (B, l) => { if (!G.manual || G.films) B.say = { l, t: 0, w: -1 }; };
export function talk(e, B, dt) { const q = B.say; if (!q) return; if (G.mode !== 'play' || P.dead) return hush(B); q.t += dt; const n = q.l.split(' ').length, i = Math.floor(q.t * 2.9); if (i < n && i !== q.w) { q.w = i; sfx(e.kind + (q.l.charCodeAt(i * 3 % q.l.length) & 3)); } if (q.t > n / 2.9 + 1.3) hush(B); }
export const hush = B => { if (B.say) { B.say = null; } };
// the staff shows how it goes for him: cold at first, hotter for each blow you meet, white just before the guard breaks, and at the end it never cools
export function hot(e, B, dt) {
  const w = e.r.staff; if (!w) return; const nu = B.act === 'wind' || B.act === 'swing' ? e.mv?.[e.n] : ''; if (nu === 'Y' && B.act === 'wind' && R() < dt * 90) burst(e.r.handL.getWorldPosition(P.p.clone()), 1, [4, 2.2, .5], 2.2, .09, 2.5, .5, 1); /* the lantern up: clear the line */ const want = nu === '*' ? 1 : B.stage !== 2 ? 0 : e.kneel > 0 ? .1 : Math.min(1, (B.wild ? .45 : .22) + (e.ex || 0) / need(e) * .75 + (B.act === 'wind' ? e.mv?.[e.n] === 'M' ? .5 : .4 * Math.min(1, e.t / e.wind) : 0)); e.heat = (e.heat || 0) + (want - (e.heat || 0)) * Math.min(1, dt * 7); const h = e.heat;
  if (!w.mats) { w.mats = []; w.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); w.mats.push(m.material); } }); } for (const m of w.mats) { m.color.setRGB(1 + h * 3.5, 1 + h * 1.2, 1); m.emissive?.setRGB(h * .5, h * h * .2, h ** 4 * .06); }
  if (e.kneel > 0 && !B.crit && R() < dt * 30) burst(e.p.clone().setY(e.p.y + 1.8), 1, [4, 2.8, .7], 2.5, .05, 2, .5, 1); if (B.wild && R() < dt * 16) burst(e.p.clone().setY(e.p.y + 1 + R() * 2.5), 1, [3.5, 1.1, .2], 1.4, .06, 2, .9, -1);
}
