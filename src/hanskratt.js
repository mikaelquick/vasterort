// A boss who has beaten you laughs at you. He finishes the blow, turns to where you lie, throws his head back and shakes, in his own voice (audio.js, 'ha' + kind), until you are fetched home.
import { G, P, enemies, sfx_ as sfx } from './game.js';
import { raRow } from './skogsra.js';
const WAIT = .5, BEAT = 6.4; let H = null; const sm = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t), ang = a => Math.atan2(Math.sin(a), Math.cos(a));
// who did it: the one who hit, or, when it was something he threw or set off, the one you were fighting
export function hana(by, from) {
  const near = e => e.st !== 'dead' && e.st !== 'idle' && !e.gom && e.p.distanceTo(P.p) < 16, e = by || enemies.find(q => q.p === from) || enemies.find(q => raRow(q) && near(q)); slut(); if (!e || !raRow(e) || e.st === 'dead' || e.dying) return false; H = { e, t: 0, own: e.own }; return true;
}
function slut() { if (!H) return; if (H.on) H.e.own = H.own; H = null; }
export function updHan(dt) {
  if (!H) return; const e = H.e; if (!P.dead || e.st === 'dead' || !enemies.includes(e)) return slut(); H.t += dt; P.yaw += ang(Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z) - P.yaw) * Math.min(1, dt * 3); /* so that he is in the picture */ if (H.on || H.t < WAIT || ((e.boss ? G.getBoss()?.act : e.st) === 'swing' && H.t < 1.3)) return;
  H.on = H.t; e.st = 'chase'; e.mv = null; e.rush = e.leap = false; e.cd = 9; if (e.boss && G.getBoss()) G.getBoss().act = null; e.own = (q, s) => { q.a += ang(Math.atan2(P.p.x - q.p.x, P.p.z - q.p.z) - q.a) * Math.min(1, s * 6); return [0, 0, 0]; }; sfx('ha' + e.kind, Math.min(6, e.p.distanceTo(P.p) * .3));
}
// how he looks. First the chest, before the hands find what he holds, and last the head and the jaw
export function hanar(e, last) {
  if (H?.e !== e || !H.on) return; const r = e.r, t = H.t - H.on, k = sm(t / .25), ha = Math.abs(Math.sin(t * BEAT * Math.PI / 2)), galt = e.kind === 'galt';
  if (!last) { r.root.position.y += ha * .035 * k; if (!galt) r.torso.rotation.x += (-.16 + ha * .1 - r.torso.rotation.x) * k; return; }
  r.head.rotation.x += ((galt ? -.25 : -.42) + ha * .16 - r.head.rotation.x) * k; r.head.rotation.z = Math.sin(t * 2.3) * .09 * k; if (e.kind === 'styrelsen') { for (const j of [r.jawR, r.jaw, r.jawL]) j.rotation.x = (.1 + ha * .5) * k; } else if (r.jaw) r.jaw.rotation.x = (.1 + ha * .5) * k; r.dirty = true;
}
export const hanState = () => H && { kind: H.e.kind, t: H.t, on: H.on };
