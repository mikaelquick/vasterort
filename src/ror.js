// The very first time anybody plays: how to walk and run, jump, slide and change weapon, shown in the same bubble as the parry (tips.js draws it and keeps the two women under it).
// One thing at a time: he runs along the square, the key lights up, and the first time round it goes slowly just then. Space brings the next one, and after the last the game begins.
// Once in this browser and never again, not for a new game either (G.set.ror).
import { groundY } from './world.js';
import { sfx } from './audio.js';
// at: where he starts, a: which way, flat stones all the way. act: how far he has come when the key goes down
export const BANA = { at: [-26, 15], a: Math.PI * 1.5 };
export const STEG = [
  { k: 'run', keys: 'k:W k:A k:S k:D k:Shift', act: 8, end: 23, say: ['GUNILLA', 'Så här går man: k:W k:A k:S k:D'], now: ['AMINA', 'Håll in k:Shift så springer du. Typ.'] },
  { k: 'jump', keys: 'k:Shift k:F m:4', act: 9, end: 23, say: ['GUNILLA', 'Hoppa med k:F eller m:4'], now: ['AMINA', 'Bara coola använder m:4 så du tar väl k:F'] },
  { k: 'slide', keys: 'k:Shift k:C', act: 9, end: 23, say: ['AMINA', 'Sedan glider man. Byxorna är ändå fula.'], now: ['AMINA', 'Tryck k:C när du springer.'] },
  { k: 'swap', keys: 'k:Tab', act: 9, end: 23, say: ['GUNILLA', 'Trött på slagträet? Byt vapen.'], now: ['AMINA', 'Håll in k:Tab och peka med musen. Släpp sen.'] } /* the weapon wheel is told of here and nowhere else in the game */
];
export const NASTA = ['GUNILLA', 'Fattat, sengångare? Tryck k:Space'], SIST = ['GUNILLA', 'Går du vilse: k:M är kartan. Tryck k:Space'] /* the map is told of here and nowhere else in the game */, FART = [4.6, 8.2], TUNG = 15, HOPP = 5.5, GLID = .8;
export const borja = (i = 0) => ({ i, n: 0, l: 0, v: FART[+(i > 0)], hop: 0, vy: 0, air: false, slide: 0, did: false, t: 0, dip: 0, ready: false });
// one picture further on. dt: real seconds. Gives how long it was for him, and what is to be said
export function vidare(R, dt) {
  const S = STEG[R.i], first = !R.n; R.t += dt; let k = 1, say = null; if (first && R.t < .1) say = S.say;
  const near = R.l > S.act - 1.6 && !R.did, busy = R.did && (S.k === 'run' || S.k === 'swap' ? R.l < S.act + 3 : R.air || R.slide > 0); if (first && (near || busy)) k = near ? .3 : S.k === 'run' ? 1 : .42; if (first && near) say = S.now;
  const d = dt * k; R.key = near ? 1 : busy ? 2 : 0;
  if (!R.did && R.l >= S.act) { R.did = true; if (S.k === 'jump') { R.air = true; R.vy = HOPP; sfx('swing'); } else if (S.k === 'slide') { R.slide = .001; sfx('slide'); } else sfx(S.k === 'swap' ? 'click' : 'step'); }
  if (R.air) { R.hop += R.vy * d; R.vy -= TUNG * d; if (R.hop <= 0) { R.hop = 0; R.air = false; R.dip = .6; sfx('step'); } } else R.dip = Math.max(0, R.dip - d * 3);
  if (R.slide > 0 && (R.slide += d / GLID) >= 1) R.slide = 0;
  const want = R.slide > 0 ? 12.6 - 4.2 * R.slide ** 1.6 : FART[+(S.k !== 'run' || R.did)]; R.v += (want - R.v) * Math.min(1, d * 11); R.l += R.v * d;
  if (R.l > S.end) { Object.assign(R, borja(R.i), { n: R.n + 1, ready: R.ready }); if (!R.ready) { R.ready = true; say = 'go'; } }
  return { d, say };
}
export const plats = R => { const x = BANA.at[0] + Math.sin(BANA.a) * R.l, z = BANA.at[1] + Math.cos(BANA.a) * R.l; return [x, groundY(x, z), z]; };
