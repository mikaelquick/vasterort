// Stinsen goes mad, a step at a time, and it shows. 0: on time and in order. 1, a quarter of his life gone: the cap is askew, something black runs out of his eyes and his head twitches. 2, half of it: he cracks, and it burns inside. 3, hardly anything left: his chest has burst open as well, it gets dark round him, and he laughs.
// The looks are made in characters.js (stins) and hidden; here they are brought out. He is never used twice, so nothing has to be put back on him, only the light (slut).
import { G, P, burst, hold_, sfx_ as sfx } from './game.js';
import { animate } from './characters.js';
import { clear, lens, look, spela } from './film.js';
import { ogon } from './chef.js';
import { groundY } from './world.js';
import { ui } from './ui.js';
const R = Math.random, S = q => (q = Math.max(0, Math.min(1, q))) * q * (3 - 2 * q), L = (a, b, q) => a + (b - a) * q, MORK = .86, SKYM = .38, OGA = [.001, .085, .105, .13];
export const PAUS = [1, .85, .7, .55]; // how long he waits between two rows, for each step
const steg = (e, B) => e.only ? 0 : B.wild ? 3 : B.stage === 2 ? 2 : e.hp < e.max * .75 ? 1 : 0;
export const galen = B => B?.gal || 0;
function syns(e, g) { const r = e.r; for (const [o, n] of [[r.rinn, 1], [r.sprickor, 2], [r.brost, 3]]) o?.scale.setScalar(g >= n ? 1 : .001); if (r.mossa.scale.x > .5) r.mossa.rotation.set(-Math.PI / 2 + .1 * Math.min(1, g), .13 * g, 0); r.dirty = true; }
// every picture: has he got worse, and how bright are his eyes
export function galna(e, B, dt) {
  if (!e.ogon) ogon(e); const g = steg(e, B), w = B.act === 'wind' ? Math.min(1, e.t / e.wind) : B.act === 'swing' || B.act === 'roar' ? .8 : 0, k = OGA[g] * (1 + .6 * w + R() * .12), blind = e.brutal > 2; if (!blind) for (const s of e.ogon) s.scale.setScalar(k); else { if (!B.blind) { B.blind = 1; sfx('roar'); G.quake(.6); if (!G.manual || G.films) B.say = { l: 'Jag hör dig.', t: 0, w: -1 }; } if (R() < dt * (26 + 40 * w)) { const s = R() < .5 ? -1 : 1, p = e.r.head.localToWorld(P.p.clone().set(s * .06, .165, .16)); burst(p, 1, [4, 1.3, .25], .7, .075, 2.6, .55, -2.5); } } /* torn out (brutal.js): what is in there burns out through the holes */
  if (g !== (B.gal || 0)) { B.gal = g; syns(e, g); if (g === 1) { sfx('bell'); sfx('growl'); G.quake(.5); burst(huvud(e), 24, '#0d0a0c', 4, .07, 7, .9, 3); if (!G.manual || G.films) B.say = { l: 'Du är sen. Alla är sena.', t: 0, w: -1 }; } }
  if (g > 1) B.tid = (B.tid ?? 12) - dt; // until the next train
  G.svart = L(G.svart || 0, g > 2 ? SKYM : 0, Math.min(1, dt * 1.5)); if (G.svart < .004) G.svart = 0;
  if (g > 1 && R() < dt * 9 * g) burst(huvud(e), 1, [3.5, 1.1, .2], 1.2, .05, 2, .9, -1.5); /* he smokes */
  if (g && !B.act && !(e.kneel > 0) && R() < dt * 14 * g) { const a = e.a - .5; burst(P.p.clone().set(e.p.x + Math.sin(a) * 1.9, e.p.y + .08, e.p.z + Math.cos(a) * 1.9), 2, [4, 2.4, .7], 3, .03, 4, .35, 5); } /* between the rows the staff drags over the paving */
}
const huvud = e => e.r.head.getWorldPosition(P.p.clone()).setY(e.p.y + 3.9);
// on top of what he is doing: the head jerks, the more the worse it is, and the jaw never quite shuts
export function ryck(e, B, dt) {
  const g = galen(B), r = e.r; if (!g || e.kneel > 0) return; e.ryT = (e.ryT ?? 1) - dt; if (e.ryT < 0) { e.ryT = (.5 + R() * 1.6) / g; e.ry = [(R() - .5) * .5, (R() - .5) * .8, (R() < .5 ? -1 : 1) * (.2 + R() * .3)]; e.ryK = 1; }
  e.ryK = Math.max(0, (e.ryK || 0) - dt * 5); const k = e.ryK * (.5 + g * .2); if (k) { r.head.rotation.x += e.ry[0] * k; r.head.rotation.y += e.ry[1] * k; r.head.rotation.z += e.ry[2] * k; } if (r.jaw) r.jaw.rotation.x = Math.max(r.jaw.rotation.x, .07 * g + .1 * k); r.dirty = true;
}
// he never just stands there. Whenever no blow is on its way (he has arrived, he waves for the train, he has got up, you are out of his reach) he laughs at you, shakes his fists or calls you to him, each in turn. And he strains when he lifts the staff to stamp
export function hets(e, B, dt) {
  if (G.mode !== 'play' || P.grab) { e.hetW = 0; return; } /* the films have him to themselves */
  const r = e.r, near = Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z) < e.rng + 1, M = B.act === 'wind' && e.mv?.[e.n] === 'M', on = !P.dead && !e.only && !e.dying && !(e.kneel > 0) && (e.andas > 0 || B.intro > 0 || B.act === 'cast' || B.act === 'roar' || (!B.act && !(B.stage === 2 && near && B.cd < .5))); // his guard is not hidden: it tells you that he will meet your blow
  if (on && !(e.hetW > 0)) { e.hetT = 0; e.hetN = B.act === 'cast' ? 1 : e.andas > 0 ? 0 : ((e.hetN ?? -1) + 1) % 3; } e.hetW = Math.max(0, Math.min(1, (e.hetW || 0) + (on ? dt : -dt * 1.6) / .16)); e.hetT = (e.hetT || 0) + dt;
  if (on && e.hetT > .3 && !(e.hetS > G.t)) { e.hetS = G.t + 5; sfx(e.hetN === 1 ? 'growl' : 'hastins', 3); }
  if (M) { const q = Math.min(1, e.t / e.wind); r.head.rotation.x -= .3 * q; r.head.rotation.z += Math.sin(G.t * 47) * .06 * q; if (r.jaw) r.jaw.rotation.x = Math.max(r.jaw.rotation.x, .6 * q); r.dirty = true; }
  const w = S(e.hetW); if (!w || (B.act && B.act !== 'cast' && B.act !== 'roar')) return; const t = e.hetT, n = B.act === 'roar' || B.intro > 1.2 ? 1 : e.hetN, ha = Math.abs(Math.sin(t * 9)), v = Math.sin(t * 11), arm = (a, x, z, f) => { a.rotation.set(L(a.rotation.x, x, w), L(a.rotation.y, 0, w), L(a.rotation.z, z, w)); a.f.rotation.set(L(a.f.rotation.x, f, w), L(a.f.rotation.y, 0, w), L(a.f.rotation.z, 0, w)); };
  const [tx, hx, jaw] = n === 0 ? [-.24 + .12 * ha, -.35 + .16 * ha, .15 + .5 * ha] : n === 1 ? [.12 + .1 * v, -.2, .7] : [.22, -.15 + .1 * ha, .2 + .25 * ha];
  if (n === 0) { arm(r.aR, -.45 - .12 * ha, -.95, -.5); arm(r.aL, -.45 - .12 * ha, .95, -.5); } else if (n === 1) { arm(r.aR, -2.5 + .45 * v, -.35, -.6); arm(r.aL, -2.5 - .45 * v, .35, -.6); } else { arm(r.aR, -.4, -.7, -.4); arm(r.aL, -1.45, .15, -.3 - 1.3 * ha); }
  r.torso.rotation.x = L(r.torso.rotation.x, tx, w); r.torso.rotation.y += .12 * Math.sin(t * 5) * w; r.head.rotation.x = L(r.head.rotation.x, hx, w); r.head.rotation.z += .12 * Math.sin(t * 7) * w; if (r.jaw) r.jaw.rotation.x = L(r.jaw.rotation.x, jaw, w); r.dirty = true;
}
// ---- the two times it happens in front of you. n 2: every light in the square goes out, and there are only two eyes, until he has cracked. n 3: he laughs, and does not stop
const T = { 2: [.7, 1.8, 3.3], 3: [0, 0, 2.7] };
export function dags(e, B) {
  const n = B.film; if (!n) return; if (G.manual && !G.films) { B.film = 0; return; }
  if (G.mode !== 'play' || P.dead || P.leap > 0 || P.swing > 0 || P.hop > 0 || P.tire || P.grab || e.dying || e.kneel > 0 || (B.act && B.act !== 'roar')) return;
  B.film = 0; ui.bubble(null); const [A, C, END] = T[n], at = P.p.clone(), c = P.p.clone(); sfx('growl'); if (n === 2) syns(e, 1);
  spela(e, (F, dt) => {
    const t = F.t += dt, r = e.r, one = k => F[k] ? false : (F[k] = 1), q = S((t - C) / .4), to = e.a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), fx = Math.sin(to), fz = Math.cos(to), svag = t < C;
    if (t < A) G.svart = t > .3 && Math.sin(t * 60) > -.2 ? MORK : 0; else if (svag) { if (one('ut')) sfx('door', 3); G.svart = MORK; } else if (one('in')) { syns(e, n); sfx('roar'); sfx('bell'); if (n === 3) sfx('hastins'); F.shake = 1; burst(huvud(e), 50, [4, 1.3, .25], 8, .08, 5, 1.1, 4); burst(P.p.clone().set(e.p.x, e.p.y + 2.6, e.p.z), 40, '#14100f', 7, .12, 5, 1.2, 6); }
    if (!svag) G.svart = n === 3 ? SKYM : .25 * (1 - q);
    P.a = to + Math.PI; P.r.root.rotation.y = P.a; animate(P.r, { speed: 0, dt, idle: 1 }); P.r.root.visible = false; /* the camera stands where you do */
    r.root.visible = true; r.root.position.copy(e.p); r.root.rotation.y = e.a; const ha = n === 3 ? Math.max(0, Math.sin(t * 17)) : 0; animate(r, { speed: 0, dt, jaw: svag ? .1 : n === 3 ? .25 + .4 * ha : .75 * (1 - S((t - C - .9) / .5)), combo: 3 });
    const ner = svag ? S(t / .7) : 1 - q, hack = Math.floor(t * 9), sl = Math.sin(hack * 12.9) * .5; r.torso.rotation.x = .42 * ner - .22 * (1 - ner); r.head.rotation.x = -.5 * ner - .3 * (1 - ner) + .14 * ha; r.head.rotation.z = sl * (svag ? .9 : n === 3 ? .7 : .2); r.head.rotation.y = svag ? Math.sin(hack * 7.3) * .3 : 0; /* not smoothly: in jerks, like a clock with something in it */ if (svag && hack !== F.h) { F.h = hack; if (hack % 3 === 0) sfx('klang', 6); }
    const k = OGA[svag ? 1 : n] * (svag ? 1 + .9 * S((t - A) / (C - A || 1)) : 1.2) * (1 + R() * .1); if (!(e.brutal > 2)) for (const s of e.ogon) s.scale.setScalar(k); r.dirty = true; r.root.updateMatrixWorld(true); r.head.getWorldPosition(at); if (!svag && R() < dt * 40) burst(at, 1, [4, 1.3, .25], 2.5, .07, 3, .9, -1);
    F.shake = Math.max(0, (F.shake || 0) - dt * 1.2); const j = () => (R() - .5) * F.shake * .4, u = (t - C) / (END - C), d = t < A ? 4.6 : svag ? L(3.2, 2.5, (t - A) / (C - A)) : n === 3 ? L(3, 4.6, S(u)) : L(4.2, 5.4, S(u)), sx = fz * F.side, sz = -fx * F.side, s = svag ? .5 : 1.5;
    c.set(at.x + fx * d + sx * s, at.y - (svag ? .75 : 1.7), at.z + fz * d + sz * s); at.y += svag ? .3 : -.1; const o = clear(at, c); o.x += j(); o.y = Math.max(o.y + j(), groundY(o.x, o.z, e.p.y) + .25); look(o, at, F.side * (svag ? .03 : .1)); lens(svag ? 40 : 52); return t < END;
  }, () => { syns(e, n); P.r.root.visible = true; P.inv = Math.max(P.inv, 1); lens(62); hold_(.05); if (n === 3) { B.act = 'roar'; e.t = .85; e.done = false; e.lvl = 2; } else { B.act = null; B.intro = .05; B.cd = .1; } }, .5);
}
export const slut = () => { G.svart = 0; };
