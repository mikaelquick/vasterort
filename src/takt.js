// Keeps the game smooth on whatever computer it runs. Every second or so it looks at how long the pictures have taken: too long, and the picture gets coarser, several steps at once if it is bad; well for a long time, and it tries one step back up.
// Where it ended up is remembered, so that next time it begins there. It is measured already on the start page, before anybody is after him.
import { G } from './game.js';
// [how much is drawn, the most lines in the picture]
const STEPS = [[3, 9999], [3, 780], [2, 9999], [2, 720], [1, 720], [1, 600], [1, 480]], OWN = [9999, 780, 720, 600, 480]; // the first step only takes lines, a quarter of the work, and everything else is still at its best. OWN: he has chosen how much is drawn himself, then only the lines are ours
let sum = 0, n = 0, late = 0, worst = 0, rest = 1, good = 0, wait = 45, tried = -1, from = null, still = false; const fell = {};
const own = () => !!G.set.gfx, last = () => (own() ? OWN : STEPS).length - 1, lines = i => own() ? OWN[i] : STEPS[i][1];
function put(i) { G.set.steg = i; if (!own()) G.set.auto = STEPS[i][0]; G.cap = lines(i); G.setLevel(); G.resize(); }
// from the start, and when he has chosen something himself
export function begin(anew) { if (anew) { G.set.steg = 0; G.set.auto = 3; for (const k in fell) delete fell[k]; still = false; } else if (G.set.steg < 0) G.set.steg = own() ? 0 : [0, 4, 2, 0][G.set.auto] || 0; /* saved before there were steps */ sum = n = late = worst = good = 0; rest = 1; wait = 45; tried = -1; from = null; put(Math.min(last(), Math.max(0, G.set.steg | 0))); }
export function pace(dt, calm = true) {
  if (dt > 1.5) { sum = n = late = worst = 0; rest = .6; return; } // the window was hidden
  if (G.waiting?.()) { sum = n = late = worst = 0; return; } /* the level he was given is still being made (nivaer.js) */ if (rest > 0) { rest -= dt; return; } sum += dt; n++; worst = Math.max(worst, dt); if (dt > .021) late++; if (sum < 1.2 || n < 6) return;
  const ms = (sum - worst) / (n - 1) * 1000, bad = late / n > .16 && ms > 17.6, i = G.set.steg, len = sum; sum = n = late = worst = 0; if (still) return;
  if (bad) { good = 0; if (tried >= 0 && i <= tried) { fell[i] = (fell[i] || 0) + 1; wait *= 2; } tried = -1;
    if (from && i - from.i >= 2 && ms < 40 && ms > from.ms * .92) { still = true; put(from.i); from = null; return G.keep?.(); } // coarser made nothing better, so it is something else that holds it back: a screen that shows thirty pictures a second, or a battery being saved
    if (i >= last()) return; from ||= { i, ms }; const j = Math.min(last(), i + (ms > 45 ? 4 : ms > 36 ? 2 : 1)); /* a screen with 60 pictures a second shows 30 as soon as it is the least bit late, so 33 ms may be close to good enough: one step at a time */ put(j); rest = .5; return G.keep?.(); }
  from = null; good += len; if (good < wait || i <= 0 || fell[i - 1] > 1) return; if (!own() && STEPS[i - 1][0] !== STEPS[i][0] && !calm) return; /* more lamps give a jolt: not while somebody is after him */ good = 0; tried = i - 1; put(i - 1); rest = .6; G.keep?.();
}
