// How the great ones move when they are not striking: each in his own way, so that you know who it is before the first blow.
// Skogsrået is big and heavy: a few steps round you, then he stands and gets his breath after what he has done. Hurt, he is gone in a cloud of leaves and comes out of the wood somewhere else. The manager is slippery, hops aside and away from your club and throws knives when you run.
// The policeman never gives way and does not go round anything; behind his back you get the back of his hand, and hurt, he charges again and again. The trolley man backs off to get room for his row. Stinsen walks slowly round you with the staff up.
import { OM } from './satsa.js';
import { G, P, burst, shoot, sfx_ as sfx } from './game.js';
import { raBegin, raAngry } from './skogsra.js';
import { weapon } from './characters.js';
import { gang } from './styrelsen.js';
const R = Math.random, ang = a => Math.atan2(Math.sin(a), Math.cos(a)), LEAF = ['#6f8f2e', '#b8742a', '#4e6b22', '#c89a3a'];
export const leaves = (p, n, sp = 5) => { for (let i = 0; i < n; i++) burst(p.clone().setY(p.y + .3 + R() * 2.6), 2, LEAF[i & 3], sp, .16, 2.4, 1.3, 2.4); };
const turn = (e, a, b) => { if ((e.sw = (e.sw || 0) - G.dtE) < 0 || e.stuck > 0) { e.sw = a + R() * b; e.dir = e.stuck > 0 ? -(e.dir || 1) : R() < .5 ? 1 : -1; e.stuck = Math.min(e.stuck, 0); } return e.dir; };
// gives how fast he goes forward, and puts in e.lat how fast he goes sideways. free(x, z, y): is there room for him
export function steg(e, d, to, speed, dt, free) {
  G.dtE = dt; e.lat = 0; if (e.andas > 0) return 0; /* out of breath after a row that went wide */ const k = e.kind, wild = raAngry(e), behind = Math.abs(ang(to - e.a)) > 1.9;
  if (e.only) return e.only === 'rush' ? d < 9 ? -4.5 : 0 : speed;
  if (k === 'ra') {
    if (e.gone > 0) { if ((e.gone -= dt) <= 0) { e.r.root.visible = true; leaves(e.p, 26, 6); e.a = to; e.lj = 0; if (d < 5) raBegin(e, d); else e.cd = .05; /* out of the leaves and straight at you, at a gallop */ } return 0; }
    if (wild && (e.hide = (e.hide ?? 4) - dt) < 0 && d < 12 && e.cd > .2) { const a = P.yaw + Math.PI, o = [1.5, -1.5, 2.2, -2.2, .9, -.9].sort(() => R() - .5).find(o => [2, 4.5, 7].every(l => free(P.p.x + Math.sin(a + o) * l, P.p.z + Math.cos(a + o) * l, P.p.y))); e.hide = 13 + R() * 5; if (o !== undefined) { leaves(e.p, 34, 6); sfx('raJ'); e.gone = .85; e.r.root.visible = false; e.p.set(P.p.x + Math.sin(a + o) * 7, P.p.y, P.p.z + Math.cos(a + o) * 7); setTimeout(() => sfx('raSnap', 3), 350); return 0; } }
    if (e.cd > .15 && d < 10) { if (e.cd > .55 && e.mv && !e.leap && d < 6) return 0; /* out of breath: your turn */ e.lat = turn(e, 1.2, 1.6) * (wild ? 3.2 : 2.4); return Math.max(-2.6, Math.min(3.2, (d - 5.2) * 1.6)); } return speed * (d < 8 ? 1.35 : 1);
  }
  if (k === 'chef') {
    if (e.hop_ > 0) { e.hop_ -= dt; e.lat = e.dir * e.hl; return e.hs; } e.slip = (e.slip || 0) - dt;
    if (P.swing > 0 && P.swing < .25 && d < 3.4 && e.cd > .1 && e.slip < 0 && !(e.open > 0)) { e.hop_ = .2; e.dir = R() < .5 ? 1 : -1; e.hl = 5; e.hs = -11; e.slip = 3.2; sfx('swing', 2); return 0; }
    if (e.cd > .2 && d < 5 && (e.sw = (e.sw || 0) - dt) < 0) { e.sw = .55 + R() * .5; e.hop_ = .17; e.dir = R() < .5 ? 1 : -1; e.hl = 9; e.hs = d > 2.6 ? 3 : -2; sfx('step', 2); }
    if (d > 4.6 && d < 14 && e.cd <= 0 && !(e.lj > 0)) { raBegin(e, d, 'Y'); e.lj = wild ? 2.6 : 4.5; return 0; } return speed;
  }
  if (k === 'polis') { if (behind && d < 4.6 && e.cd < 1.2 && !(e.lj > 0)) { /* round on his heel, all the way to you, and what kept you safe from the charge does not count any more */ raBegin(e, d, wild ? 'EaP' : 'E'); e.vand = true; e.wind = .62; e.lj = 2.4; if (P.beat === e) { P.beat = null; P.inv = Math.min(P.inv, .1); } } return speed; }
  if (k === 'vagnvakt') { if (e.cd > .5 && d < 6.5) { e.lat = turn(e, 1.4, 1.6) * 1.6; return -3.4; } return speed; }
  if (k === 'styrelsen') return gang(e, d, speed, dt);
  if (k === 'grannfru' && e.cd > .5 && d < 4.4) { e.lat = turn(e, 1.2, 1.4) * 1.5; return -2.2; } // the axe needs room
  if (k === 'galt' && e.cd > .25 && d < 7.5) { e.lat = turn(e, 1, 1.3) * (wild ? 3.6 : 2.6); return d < 4.4 ? -3 : d > 6 ? 1 : 0; } // round you, sideways, with his mouth towards you
  return speed;
}
// Stinsen: only between his blows, and only while he stands on his own legs
export const smyg = (e, d, dt) => { G.dtE = dt; e.lat = d < 8 && d > 2.4 ? turn(e, 1.8, 2) * 1.9 : 0; };
// the policeman has missed: hurt, he turns on his heel and comes again, three times at the most
export const again = (e, d) => { if ((e.kind !== 'polis' && e.kind !== 'galt') || !raAngry(e) || (e.runs = (e.runs || 0) + 1) > 2 || d > 24 || P.dead) { e.runs = 0; return false; } e.st = 'wind'; e.t = 0; e.snap = false; e.rush = true; e.mv = null; e.wind = e.kind === 'polis' ? OM : .62; e.skrap = 0; if (e.kind !== 'polis') sfx('stomp', d * .3); return true; };
export function knives(e) { const n = raAngry(e) ? [-.17, 0, .17] : [0], a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), d = Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z); const hit = P.blk?.e === e && P.blk.st === 'retur' && P.leap > 0; for (const o of n) { const m = weapon.kniv(); m.scale.setScalar(1.5); shoot(e, e.p.x + Math.sin(a + o) * d, P.p.y + 1.15, e.p.z + Math.cos(a + o) * d, { m, sp: 19, dmg: 2, retur: hit && !o }); } }
// what flies when you get the better of one of them
export const flavour = (e, p) => { if (e.kind === 'ra') leaves(e.p, 9, 4); else if (e.kind === 'polis') { burst(p, 22, [.4, 1, 4], 8, .035, 3, .5, 5); } else if (e.kind === 'chef') burst(p, 20, [2.6, 2.8, 3.2], 9, .025, 2, .4, 7); else if (e.kind === 'vagnvakt') { burst(p, 16, [3, 2.1, .4], 6, .075, 5, 1, 12); sfx('coin'); } else if (e.kind === 'styrelsen') burst(p, 22, [2.6, 2.6, 2.4], 6, .09, 4, 1.1, 4); else if (e.kind === 'grannfru') burst(p, 24, [4, 2.3, .6], 9, .035, 4, .6, 8); else if (e.kind === 'galt') { burst(p, 18, '#3a2a22', 6, .07, 3, .9, 6); burst(p, 8, [3, 2.8, 2.2], 7, .04, 4, .5, 9); } else if (e.kind === 'stins') burst(p, 24, [4, 1.3, .2], 9, .04, 4, .7, 6); };
