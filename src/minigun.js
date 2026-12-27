// The minigun: what Stinsen leaves behind when it is all over. Six barrels that must get up to speed before anything comes out, twenty rounds a second, and never out of belts.
// Instead of loading it, you let it cool: the barrels glow, and when they are red hot it stops until they have steamed off. The din draws people from outside the fence, so there is somebody to use it on.
import * as THREE from 'three';
import { G, P, burst } from './game.js';
import { sfx } from './audio.js';
export const RUNDOR = 120; const UP = .42, DOWN = 1.3, V = new THREE.Vector3(); let spin = 0, tick = 0, rest = 0, glow = 0, steam = 0;
export const mine = () => P.gun === 'minigun' && P.eq === 'minigun';
export function updMini(dt, fire) {
  const S = G.S, m = P.w.minigun, held = P.gun === 'minigun'; if (!S.q.minigun) { spin = 0; return; } S.gband = 999;
  const on = held && G.aiming && (G.lmb || G.keys.KeyJ) && P.rel <= 0 && S.gclip > 0; spin = Math.max(0, Math.min(1, spin + (on ? dt / UP : -dt / DOWN))); P.varv = spin;
  if (held && spin > .04 && (tick -= dt) <= 0) { tick = .07; sfx('varv', spin); } m.pipor.rotation.z += spin * 30 * dt;
  if (on && spin >= 1) { rest = 0; if (P.cd <= 0) fire(true); } else if ((rest += dt) > .5 && P.rel <= 0 && S.gclip < RUNDOR) S.gclip = Math.min(RUNDOR, S.gclip + dt * 45); // it cools by itself as well
  const hot = P.rel > 0 && held ? P.rel / P.relT : 1 - S.gclip / RUNDOR; glow += (Math.max(0, hot - .3) / .7 - glow) * Math.min(1, dt * 6); m.pipor.glod.emissive.setRGB(1.5 * glow * glow, .32 * glow ** 3, .04 * glow ** 4);
  if (held && m.visible && glow > .45 && (steam -= dt) <= 0) { steam = P.rel > 0 ? .05 : .16; m.pipor.getWorldPosition(V); burst(V, P.rel > 0 ? 3 : 1, '#c8ccd4', 1.1, .09, 1.6, .7, -1.5); }
  m.rotation.set(1.5 - P.kick * .1 + (spin > .9 && on ? (Math.random() - .5) * .03 : 0), 0, 0);
}
