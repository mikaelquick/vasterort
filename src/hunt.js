// Boss hunt: the same town, but empty, and the bosses come to the square by the fountains. One you choose, again and again, or five in a row.
// Nothing of it is saved, so the real game is just as you left it.
import { G, P, enemies, spawn } from './game.js';
import { isFree, rayWalls } from './world.js';
import { chefHunt } from './chef.js';
import { announce } from './film.js';
import { sfx } from './audio.js';
import { hemBilar, lanaBilar } from './styrelsen.js';
import { uppifran } from './vildsvin.js';
import { updTraning, endTraning } from './traning.js';
export const BOSSES = ['polis', 'ra', 'chef', 'vagnvakt', 'styrelsen', 'grannfru', 'galt', 'stins'], REST = 4; const R = Math.random, seen = {};
const MID = [-36, 10], pickFive = () => { const l = []; while (l.length < 5) { const bag = [...BOSSES].sort(() => R() - .5); if (bag[0] === l.at(-1)) bag.reverse(); l.push(...bag); } return l.slice(0, 5); }; // everybody once before anybody comes back, and never the same twice running
export function startHunt(kind, safe = false) {
  endTraning(); G.hunt = { list: kind ? [kind] : pickFive(), loop: !!kind, i: 0, won: 0, wait: 1.5, e: null, safe, over: false }; G.begin(false); const S = G.S; Object.assign(S.q, { met: 1, smg: 1, gevar: 1, armborst: 1, spikpistol: 1, magnum: 1, studsare: 1, halvauto: 1, minigun: 1 }); fill(); G.ui.toast(kind ? 'bat f.' + kind : 'boss ×5', 3);
}
function fill() { const S = G.S; for (const k of [...BOSSES, 'ready', 'st2', 'boss', 'win']) delete S.q[k]; P.hp = S.hpMax; P.st = 100; for (const g in G.GUN) { const u = G.GUN[g]; S[u.clip] = u.max(); S[u.ammo] = Math.max(S[u.ammo], g === 'shotgun' || g === 'halvauto' ? 40 : g === 'armborst' || g === 'pilbage' ? 7 : g === 'magnum' ? 18 : g === 'studsare' ? 16 : 90); } S.korv = Math.max(S.korv, 4); }
// open ground, a good throw away, in sight and rather in front of you than behind
function ground() {
  let best = null, m = -1e9; for (let i = 0; i < 90; i++) { const a = i * 2.4, d = 12 + i % 6 * 1.4, x = P.p.x + Math.cos(a) * d, z = P.p.z + Math.sin(a) * d; if (![0, 1, 2, 3, 4, 5, 6, 7].every(n => isFree(x + Math.cos(n * .785) * 1.8, z + Math.sin(n * .785) * 1.8, .4)) || rayWalls(P.p.x, 1.6, P.p.z, x, 1.6, z) < 1) continue; const s = -Math.sin(P.yaw) * Math.cos(a) - Math.cos(P.yaw) * Math.sin(a) - Math.hypot(x - MID[0], z - MID[1]) * .02; if (s > m) { m = s; best = [x, z]; } } return best;
}
function come(h) {
  if (Math.hypot(P.p.x - MID[0], P.p.z - MID[1]) > 40 || P.p.y < -.5 || P.room || !ground()) G.toTotem(); const k = h.list[h.i]; if (seen[k]) G.S.q['f_' + k] = 1; seen[k] = 1; // his entrance once, not every time
  if (k === 'stins') { G.startBoss(); h.e = G.getBoss().e; return; }
  const [x, z] = ground() || [MID[0], MID[1]], e = h.e = k === 'chef' ? chefHunt(x, z) : spawn(k, x, z, { raw: 1 }); e.a = Math.atan2(P.p.x - x, P.p.z - z); e.st = 'chase'; e.det = 1; e.last = P.p.clone(); e.cd = 1; sfx('roar'); if (k === 'chef') announce(e); hemBilar(); if (k === 'styrelsen') lanaBilar(e); if (k === 'galt') uppifran(e);
}
export function huntWon() { const h = G.hunt; if (!h || !h.e) return; h.e = null; h.won++; for (const k of [...BOSSES, 'ready', 'st2']) delete G.S.q[k]; h.wait = REST; if (!h.loop && ++h.i >= h.list.length) { h.over = true; h.wait = 3.5; } sfx('secret'); }
export function updHunt(dt) {
  const h = G.hunt; if (!h || G.mode !== 'play') return; if (h.train) return updTraning(dt); if (h.safe && !P.dead) P.hp = G.S.hpMax; if (P.dead) { h.e = null; h.wait = 1.5; return; }
  if (h.e) { const st = h.list[h.i] === 'stins'; if (!st && h.e.st === 'dead') huntWon(); else if (st ? !G.getBoss() : !enemies.includes(h.e)) { h.e = null; h.wait = 1; } return; } // called off, for whatever reason: once more
  if (h.wait <= 0 || (h.wait -= dt) > 0) return; if (h.over) { G.huntDone?.(); return; } const st2 = G.S.q.st2; fill(); if (st2 && h.list[h.i] === 'stins') G.S.q.st2 = 1; /* he was half beaten: he goes on from there */ come(h);
}
