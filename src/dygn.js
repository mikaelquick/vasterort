// Night and day: ten minutes each. The sun comes up behind the cloud of the bomb, the sky turns pale, and then it goes down there again. It starts at night.
import { G } from './game.js';
export const HALF = 600, DAWN = 616, MORN = 60, EDGE = 90, ss = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
// how far the sun is up: first the glow (dawn), then the daylight (day)
export const lightOf = t => { t = (t % (2 * HALF) + 2 * HALF) % (2 * HALF); const up = t > HALF / 2 && t < 1.5 * HALF ? (t - HALF + EDGE / 2) / EDGE : 1 - ((t > HALF ? t - 2 * HALF : t) + EDGE / 2) / EDGE; return { dawn: ss(up * 2), day: ss(up * 2 - 1) }; };
// the checks run in the dark as before, unless they set G.days
export function updDay(dt) {
  const S = G.S, still = G.manual && !G.days, L = still || G.mode === 'title' ? { dawn: G.dawnT || 0, day: 0 } : lightOf(S.clock ??= MORN); if (!still && G.mode === 'play') S.clock = (S.clock + dt) % (2 * HALF);
  const k = 1 - Math.exp(-dt * .9); G.dawn = (G.dawn || 0) + (L.dawn - (G.dawn || 0)) * k; G.day = (G.day || 0) + (L.day - (G.day || 0)) * k;
}
