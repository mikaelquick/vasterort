// Once in a long while one of the armed ones makes up his mind, or is seen first. If that was the only one it ends there. If others heard the shot they come, and then he runs for a door, turns, shoots and loads as well as he can.
// He is no better than you: the same gun, the same pause between shots, the same time to load, and as many blows as somebody who has found a heart or two. You mostly see it from far away. Never more than one at a time.
import { sank } from './hojd.js';
import { G, P, enemies, burst, muffle, decal, trace, alertE, GUN } from './game.js';
import { rayWalls } from './world.js';
import { sfx } from './audio.js';
const R = Math.random, PLAIN = ['gast', 'lopare', 'blind', 'hund', 'skrik'], turn = (a, b) => { let d = (b - a) % 6.2832; if (d > Math.PI) d -= 6.2832; if (d < -Math.PI) d += 6.2832; return d; }, far = o => Math.hypot(o.x - P.p.x, o.z - P.p.z);
const pause = () => 240 + R() * 60; export const duel = { w: null, wait: 120 + R() * 120, foes: [], mark: null, t: 0, last: null };
const gun = w => GUN[w.gun === 'shotgun' ? 'shotgun' : 'revolver'], full = w => w.gun === 'shotgun' ? 2 : 6, sees = (w, e) => rayWalls(w.x, w.y + 1.4, w.z, e.p.x, e.p.y + e.h * .7, e.p.z) === 1;
const ordinary = e => PLAIN.includes(e.kind) && !e.mini && !e.boss && !e.frozen && !e.zone && !e.rays && !e.room && e.st === 'idle' && !(e.det > .25) && Math.abs(e.p.y - P.p.y) < 6;
export const fresh = w => { w.max = 14 + 2 * (R() * 2 | 0); w.hp = w.max; w.clip = full(w); w.rel = w.cd = w.inv = 0; };
// ---- the dead: after him instead of you
function join(e) { if (duel.foes.length >= 7) return; Object.assign(e, { foe: duel.w, st: 'foe', act: null, t: 0, lag: 0, lost: 0 }); e.cd = Math.max(e.cd, .2); duel.foes.push(e); if (R() < .6) sfx('groan', far(e.p)); }
function let_go(e, where) { const i = duel.foes.indexOf(e); if (i >= 0) duel.foes.splice(i, 1); e.foe = null; e.act = null; if (e.st === 'foe') { e.st = 'idle'; e.det = 0; e.go = null; if (where) { e.sus = e.p.clone().set(where.x, 0, where.z); e.srch = 5 + R() * 5; } } }
// you hit one of them: now it is you he wants, and the one he was after has you to thank
export function mine(e) { const w = e.foe; let_go(e); if (w && !w.dead) w.saved = 1; }
function rouse(w, r) { for (const e of enemies) if (ordinary(e) && Math.hypot(e.p.x - w.x, e.p.z - w.z) < r * muffle(e, e.p.clone().set(w.x, w.y, w.z)) * (e.kind === 'blind' ? 1.5 : 1)) join(e); }
export function foeStep(e, dt, route, d) {
  const w = e.foe; if (!w || w.dead || duel.w !== w || w.at !== 'out') { let_go(e, w); return [0, 0, 0]; } const dx = w.x - e.p.x, dz = w.z - e.p.z, l = Math.hypot(dx, dz), to = Math.atan2(dx, dz);
  if (e.see && d < 7 && d < l) { let_go(e); alertE(e); return [0, 0, 0]; } if (e.lag > 0) { e.lag -= dt; return [0, 0, 0]; }
  if (e.act === 'wind') { e.t += dt; e.a += turn(e.a, to) * Math.min(1, dt * 4); const q = Math.min(1, e.t / e.wind); if (q >= 1) { e.act = 'swing'; e.t = 0; e.done = false; sfx('swing', d); } return [0, q, 0]; }
  if (e.act === 'swing') { e.t += dt; const q = Math.min(1, e.t / .38), quick = e.kind === 'hund' || e.kind === 'lopare'; if (q > .3 && !e.done && l < e.rng + .35 && Math.abs(turn(e.a, to)) < 1.15) { e.done = true; harm(w, e); } if (q >= 1) { e.act = null; e.cd = e.kind === 'hund' ? .9 + R() * .7 : .55 + R() * .7; } return [quick && l > 1.2 ? 11 : 0, 0, q]; }
  if ((e.lost = l > 36 ? e.lost + dt : 0) > 3) { let_go(e, w); return [0, 0, 0]; }
  const g0 = { x: w.x, y: w.y, z: w.z }, g = route(e, g0), a = Math.atan2(g.x - e.p.x, g.z - e.p.z); e.a += turn(e.a, e.stuck > 0 ? a + e.side : a) * Math.min(1, dt * 7); if (l < e.rng && e.cd <= 0 && duel.foes.filter(o => o.act).length < 3) { e.act = 'wind'; e.t = 0; }
  let v = g === g0 && l < Math.min(1.1, e.rng * .72) ? 0 : e.sp; if (e.kind === 'lopare' && (e.run = (e.run ?? 4.5) - dt) < 0) { v *= .3; if (e.run < -1.2) e.run = 3.5 + R() * 2; } return [v, 0, 0];
}
function struck(e, dmg, w, head) {
  e.hp -= dmg; e.fl = 1; e.lag = .38; e.act = null; const p = e.p.clone().setY(e.p.y + e.h * (head ? .9 : .6)), d = far(e.p); burst(p, head ? 18 : 10, '#8a0f0a', 5); sfx('hit', d); const x = e.p.x - w.x, z = e.p.z - w.z, l = Math.hypot(x, z) || 1; e.kb.x += x / l * 3.6; e.kb.z += z / l * 3.6;
  if (e.hp > 0) return; let_go(e); e.st = 'dead'; e.t = 0; e.died = G.stats.time; sfx('bones', d); if (e.spot) G.S.dead[e.spot.id] = [+e.p.x.toFixed(1), +e.p.z.toFixed(1), +e.a.toFixed(2), +e.p.y.toFixed(1), Math.round(e.died)]; decal(e.p.x, e.p.y, e.p.z, .5 + R() * .5); if (P.lock === e) P.lock = null; // nothing falls out of them: it was not you
}
// ---- the living one
function harm(w, e) {
  if (w.inv > 0 || w.dead) return; w.hp -= e.dmg; w.inv = .75; w.shook = .3; const p = e.p.clone().set(w.x, w.y + 1.2, w.z), d = far(w); burst(p, 12, '#8a0f0a', 4); sfx('hit', d); if (w.hp > 0) return;
  w.dead = .001; w.back = 480 + R() * 240; w.at = 'dead'; Object.assign(w, { R: null, to: null, plan: null, path: null, next: null, pal: null, re: null, asked: null, stop: false, fear: false, saved: 0 }); sfx('thump', d); decal(w.x, w.y, w.z, .8); done('dead');
}
function done(how) { const w = duel.w; if (!w) return; for (const e of [...duel.foes]) let_go(e, w); if (how) { duel.last = { how, name: w.name, t: +duel.t.toFixed(1), shots: duel.shots, kills: duel.kills }; duel.wait = pause(); } Object.assign(duel, { w: null, mark: null }); w.duel = null; w.wary = 0; w.stop = false; if (how === 'safe') fresh(w); }
export const endDuel = () => done();
function blast(w, e, l) {
  const two = w.gun === 'shotgun', d = far(w), fx = Math.sin(w.a), fz = Math.cos(w.a), m = e.p.clone().set(w.x + fx * .9 - fz * .3, w.y + 1.42, w.z + fz * .9 + fx * .3); w.clip--; w.cd = gun(w).cd; duel.shots++; sfx(two ? 'shotgun' : 'gun', Math.max(4, d)); burst(m, 6, '#ffb040', 2.5, .06, 1, .15, 0);
  let sum = 0, head = false; const luck = two ? Math.min(.9, 1.1 - l * .085) : Math.min(.9, 1 - l * .045) * (w.shook > 0 ? .6 : 1); for (let i = 0; i < (two ? 8 : 1); i++) { const hit = R() < Math.max(two ? .04 : .2, luck), s = hit ? .15 : 1.3, t = e.p.clone(); t.x += (R() - .5) * s; t.y += e.h * .65 + (R() - .5) * s; t.z += (R() - .5) * s; if (!hit) { const k = 1 + 6 / l, x = m.x + (t.x - m.x) * k, y = Math.max(w.y + .05, m.y + (t.y - m.y) * k), z = m.z + (t.z - m.z) * k, q = rayWalls(m.x, m.y, m.z, x, y, z); t.set(m.x + (x - m.x) * q, m.y + (y - m.y) * q, m.z + (z - m.z) * q); } else { const top = !two && R() < .12; head ||= top; sum += two ? 1.5 : top ? 7.2 : 3; } trace(m, t); }
  if (sum) { struck(e, sum, w, head); if (e.st === 'dead') duel.kills++; } rouse(w, two ? 32 : 26); if (e.st === 'idle' && ordinary(e)) join(e);
}
// one picture of it. stride moves him along his way and tells when he is in through the door; back turns him round to the door he came from
export function duelStep(w, dt, stride, back) {
  const D = duel; D.t += dt; w.cd -= dt; w.inv -= dt; w.shook -= dt; for (const e of [...D.foes]) if (e.st !== 'foe' || !enemies.includes(e)) let_go(e); if (w.rel > 0 && (w.rel -= dt) <= 0) w.clip = full(w); if (far(w) > 75) { done('away'); return 0; }
  if (D.mark && (D.mark.st === 'dead' || D.mark.foe || D.mark.st !== 'idle' || !enemies.includes(D.mark))) D.mark = null; let e = null, l = 1e9; for (const o of D.foes) { const d = Math.hypot(o.p.x - w.x, o.p.z - w.z); if (d < l) { l = d; e = o; } } if (!e && D.mark) { e = D.mark; l = Math.hypot(e.p.x - w.x, e.p.z - w.z); }
  if (!e) { if ((D.calm += dt) > 1.4) done('won'); return 0; } D.calm = 0; const n = D.foes.length;
  // is it time to run?
  if (!w.run && n && (l < 3.4 || (n > 2 && l < 5.5) || (w.rel > 0 && l < 8))) { w.run = .001; const [x, z] = w.path[w.k], ahead = (e.p.x - w.x) * (x - w.x) + (e.p.z - w.z) * (z - w.z) > 0; if (ahead) back(w); } else if (w.run && ((l > 7.5 && !(w.rel > 0)) || (w.run > 4 && l > 5.5) || !n)) w.run = 0;
  if (!w.clip && !(w.rel > 0)) { w.rel = gun(w).rel; sfx('click', far(w)); }
  if (w.run) { w.run += dt; w.aim = 0; if (l > 1.6 || w.rel > 0 || w.cd > 0) { if (stride(w, w.shook > 0 ? 3.2 : 5.1, dt)) { done('safe'); return 0; } return 5.1; } } // too close to run from: straight at him
  const a = Math.atan2(e.p.x - w.x, e.p.z - w.z); w.a += turn(w.a, a) * Math.min(1, dt * 10); w.aim = (w.aim || 0) + dt; const clear = sees(w, e); w.lost = clear ? 0 : (w.lost || 0) + dt; if (w.lost > 1.5) { w.lost = 0; if (n) w.run = .001; else { done('lost'); return 0; } } // behind something: he does not stand there and wait
  if (w.aim > (n ? .3 : 1) && w.clip > 0 && !(w.rel > 0) && w.cd <= 0 && l < 20 && Math.abs(turn(w.a, a)) < .2 && (n || !D.wait4) && clear) blast(w, e, l); if (!n && D.wait4 && D.t > .6) join(e); if (D.t > 90) done('won'); return 0;
}
// ---- when: seldom, only while you are out in the street with nothing better to do, and not right beside you
export function begin(w, e, seen) { Object.assign(duel, { w, mark: e, foes: [], t: 0, calm: 0, shots: 0, kills: 0, wait4: !!seen }); if (w.hp === undefined || w.hp < 1) fresh(w); w.clip = full(w); w.rel = w.cd = w.inv = w.shook = w.aim = w.run = w.lost = 0; w.duel = 1; w.re = null; w.stop = false; w.fear = false; }
export function updDuel(dt, l) {
  const D = duel; if (D.w || (G.manual && !G.duels) || G.mode !== 'play' || (D.wait -= dt) > 0) return; D.wait = 1; if (P.dead || P.p.y - sank(P.p.x, P.p.z) < -.8 || G.hot > .3 || G.zoneOf(P.p) !== 'out') return;
  for (const w of l) { const d = far(w); if (!w.r || w.flag || w.dead || d < 18 || d > 55 || [w.last, w.plan].some(q => q && Math.hypot(q.x - w.x, q.z - w.z) < 14)) continue; let b = null, m = 14; for (const e of enemies) if (ordinary(e)) { const k = Math.hypot(e.p.x - w.x, e.p.z - w.z); if (k > 3.5 && k < m && far(e.p) > 12 && sees(w, e)) { m = k; b = e; } } if (b) return begin(w, b, R() < .3); }
}
