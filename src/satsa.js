// The policeman's run-up. It used to look like any other blow, with the arm in the air, and then he ran. Now he takes a few steps back, goes down like a bull with the shoulder first, scrapes with his foot, leans back and is off; and he runs with his head down.
import { G, P, burst, sfx_ as sfx } from './game.js';
const L = (a, b, t) => a + (b - a) * t, sm = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t), R = Math.random, DUST = '#8a8290';
export const SATS = 1.15, OM = .85; // the first time, and when he turns round and comes again
const satsar = e => e.kind === 'polis' && e.rush && e.st === 'wind';
// backwards first, and one last bit just before he goes
export const satsSteg = e => { if (!satsar(e)) return 0; const q = e.t / e.wind; return q < .32 ? -3.2 * Math.sin(q / .32 * Math.PI) : q > .8 ? -1.1 : 0; };
//            torso x  y    z  head x y  aR x  z    f    aL x  z   f    lR x  f    lL x   f   body
const DOWN = [.82, .5, 0, -.62, -.4, .95, -.25, -.7, -.75, .5, -1.5, .62, .5, -.85, .95, .8], RUN = [.62, .42, 0, -.45, -.35, .8, -.3, -.9, -.95, .45, -1.7];
export function satsa(e, dt) {
  if (e.kind !== 'polis') return; const r = e.r, on = satsar(e), run = e.st === 'rush' && !e.done; r.sats = Math.max(0, Math.min(1, (r.sats || 0) + (on ? dt * 5 : -dt * 9))); r.rusa = Math.max(0, Math.min(1, (r.rusa || 0) + (run ? dt * 8 : -dt * 5))); if (!r.sats && !r.rusa) return;
  const J = [[r.torso.rotation, 'x'], [r.torso.rotation, 'y'], [r.torso.rotation, 'z'], [r.head.rotation, 'x'], [r.head.rotation, 'y'], [r.aR.rotation, 'x'], [r.aR.rotation, 'z'], [r.aR.f.rotation, 'x'], [r.aL.rotation, 'x'], [r.aL.rotation, 'z'], [r.aL.f.rotation, 'x'], [r.lR.rotation, 'x'], [r.lR.f.rotation, 'x'], [r.lL.rotation, 'x'], [r.lL.f.rotation, 'x'], [r.body.position, 'y']];
  if (r.rusa) J.forEach(([o, k], i) => { if (i < 11) o[k] = L(o[k], RUN[i], sm(r.rusa)); });
  if (r.sats) { const q = on ? e.t / e.wind : 1, m = sm(r.sats), s = q > .32 && q < .8 ? (q - .32) / .24 : 0, k = s ? Math.sin((s % 1) * Math.PI) : 0, back = sm((q - .8) / .15), T = DOWN.slice();
    T[11] += (s % 1 < .4 ? -.75 : .35) * k; T[12] += .5 * k; T[0] += .12 * back; T[15] -= .07 * back; T[5] += Math.sin(e.t * 44) * .04; T[2] = .06 * Math.sin(e.t * 9); const late = q < .32 && on ? 11 : 16; J.forEach(([o, n], i) => { o[n] = L(o[n], T[i], i < 11 ? m : late === 16 ? m : m * .35); });
    const n = s ? 1 + Math.floor(s) : 0; if (on && n && e.skrap !== n && s % 1 > .45) { e.skrap = n; const d = e.p.distanceTo(P.p); sfx('gaPaw', d * .4); G.quake?.(.12 / (1 + d * .1)); for (let i = 0; i < 12; i++) burst(e.p.clone().add({ x: -Math.sin(e.a) * (.4 + R() * .7), y: .1, z: -Math.cos(e.a) * (.4 + R() * .7) }), 1, DUST, 2.6, .12, 1.8, .7, 4); } }
  r.dirty = true;
}
