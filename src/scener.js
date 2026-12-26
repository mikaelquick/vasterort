// Things that seem to happen by chance but are planned: something you do sets them off, and they wait for the right moment.
// Coop: when the manager is dead you hear them gather upstairs. As you come out towards the escalator, ten of them walk down it to meet you.
import { G, P, enemies, spawn } from './game.js';
import { storeWorld, storeLocal } from './store.js';
import { DEAD } from './characters.js';
import { sfx } from './audio.js';
import { clearTrain, updTrain } from './taget.js';
import { clearDolls, updDolls } from './dockor.js';
import { clearPhone, updPhone } from './mobil.js';
const R = Math.random, STAFF = ['coop2', 'hemkop', 'tant', 'kontor', 'bygg', 'gubbe', 'sjal', 'mamma', 'ung', 'coop'], TOP = [[12.6, 7.4], [17.2, 7], [14.6, 6.4], [13.2, 5], [16.6, 5], [11, 6], [19, 5.4], [14.8, 3.6], [12, 3.4], [17.8, 3.2]];
let S = null; // the scene that is going on: step 0 they gather, 1 they come
export const scene_ = () => S;
export function clearScene() { S = null; clearTrain(); clearDolls(); clearPhone(); }
export function coopScene() { if (!G.hunt) S = { k: 'coop', step: 0, t: 0, list: [], n: 0 }; }
export function updScene(dt) {
  if (G.mode === 'play') { updTrain(dt); updDolls(dt); updPhone(dt); }
  if (!S || G.mode !== 'play') return; if (P.dead) { S = null; return; } const s = S; s.t += dt;
  // one at a time, so that nothing stutters: he is far below and cannot see them come
  if (s.n < TOP.length && s.t > 1.6 + s.n * .22) { const i = s.n++, [x, z] = storeWorld(...TOP[i]), k = DEAD.indexOf(STAFF[i]), e = spawn('gast', x, z, { raw: 1, y: 0, ...(k < 0 ? {} : { skin: k + 3 }) }), [a, b] = storeWorld(15, 9); e.a = Math.atan2(a - x, b - z); e.t = 99; e.sp = 3.1 + i % 3 * .35; e.waits = 1; s.list.push(e); if (i % 3 === 0) sfx('groan', 9); }
  const [u, v] = storeLocal(P.p.x, P.p.z), alive = s.list.filter(e => e.st !== 'dead' && enemies.includes(e)); if (s.n >= TOP.length && !alive.length) { S = null; return; }
  if (!s.step) { for (const e of alive) if (e.st !== 'idle') s.hit = 1; else { e.det = 0; e.srch = 0; e.go = null; } if ((s.n >= TOP.length && (s.hit || u < 31 || P.p.y > -3)) || s.t > 45) { s.step = 1; s.t = 0; s.list.forEach((e, i) => e.wait = i * .3); sfx('groan', 5); setTimeout(() => sfx('groan', 7), 350); } return; }
  for (const e of alive) { if (e.wait > 0) { if ((e.wait -= dt) > 0) continue; } if (e.st === 'idle') e.st = 'chase'; if (e.st === 'chase' && s.t < 25) { e.lost = 0; e.last = P.p.clone(); } } // they know where he is until they are down
  if (s.t > 25) S = null;
}
