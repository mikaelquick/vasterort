// Small talk nobody asked for: now and then one of the living near you says something to you in passing, or to a friend who answers.
// Only gestures and faces, no text. One conversation at a time and only close by, so everybody else stands as before and costs nothing.
import { G, P } from './game.js';
import { folk } from './people.js';
import { rayWalls } from './world.js';
import { tipsar } from './bosstips.js';
const NEAR = 10, FAR = 14; let wait = 4, cur = null, last = null;
const off = q => Math.hypot(q.x - P.p.x, q.z - P.p.z), ok = q => q.r && q !== tipsar()?.n && !q.fest && !q.liv && !q.rant && !q.flag && !q.path && !q.fear && q.r.root.visible, same = (a, b) => a !== b && (a.R ? a.R === b.R && a.at === b.at : !b.R) && Math.hypot(a.x - b.x, a.z - b.z) < 5;
const speak = (who, to) => { const g = { who, to, i: Math.random() * 90 | 0, t: G.t, len: 1.4 + Math.random() * 1.8 }; cur.end = G.t + g.len + .5; for (const q of cur.all) q.gab = g; };
const stop = () => { if (cur) for (const q of cur.all) q.gab = null; cur = null; wait = 9 + Math.random() * 14; };
export const hush = q => { if (cur?.all.includes(q)) stop(); };
export const gabbing = () => cur;
export function updGab(dt) {
  if (G.hunt?.train) return cur && stop(); // in the dojo they have a job to do
  if (cur) { if (G.mode !== 'play' || !cur.all.every(ok) || off(cur.all[0]) > FAR) return stop(); if (G.t < cur.end) return; if (--cur.turns <= 0) return stop(); const g = cur.all[0].gab; if (!g) return stop(); /* one of them is gone */ return speak(g.to, g.who); }
  if (G.mode !== 'play' || G.boss || Math.abs(P.p.y) > 1.5 || (wait -= dt) > 0) return; wait = 1; if (G.walkers?.some(w => w.g)) { wait = 8 + Math.random() * 11; return; }
  const l = [...folk, ...(G.npcs || [])].filter(q => off(q) < NEAR && ok(q)); if (!l.length) return; const a = l.filter(q => q !== last)[Math.random() * l.length | 0] || l[0], pals = l.filter(q => same(a, q)), b = pals[Math.random() * pals.length | 0];
  if (b && Math.random() < .5) { cur = { all: [a, b], turns: 2 + (Math.random() * 2 | 0) }; speak(a, b); } else if (off(a) < 8 && rayWalls(a.x, 1.6, a.z, P.p.x, P.p.y + 1.5, P.p.z, true) > .95) { cur = { all: [a], turns: 1 }; speak(a, P.p); } else return; last = a;
}
