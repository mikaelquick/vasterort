// A phone that rings in the pocket of somebody you have just put down on the square. Everyone near walks towards the sound, and you stand beside it. E answers.
import * as THREE from 'three';
import { G, P, scene, inter, ui, enemies } from './game.js';
import { attract } from './lures.js';
import { sfx } from './audio.js';
const R = Math.random, HERE = [-35, -5, 52], TALK = [['Hallå? Nej, han kan inte prata.', 'Han har lite ont i huvudet.', 'Vilket huvud? Bra fråga.'], ['Nej, vi vill inte byta elavtal.', 'Jo, jag är säker. Han är död.', 'Nej, inte på fredag heller.'], ['Hej mamma. Nej, det är inte Kjell.', 'Kjell ligger ner just nu.', 'Jag hälsar. Han hör inte så bra.']];
let X = null, n = 0, rest = 0, m = null, spot = null, said = R() * 3 | 0;
export const phone_ = () => X; export const phoneTalk = TALK;
let held = null; const lift = on => { G.handset = on; if (!held) { if (!on) return; held = mesh(); held.halo.visible = false; P.r.handL.add(held); held.scale.setScalar(.85); held.position.set(0, -.03, .02); } held.visible = on; };
export function clearPhone() { lift(false); X = null; n = 0; rest = 0; if (m) m.visible = false; }
function mesh() { const g = new THREE.Group(), b = (w, h, d, c, y, z) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: c })); q.position.set(0, y, z); g.add(q); return q; }; b(.11, .03, .2, new THREE.Color(.03, .035, .07), 0, 0); g.lit = b(.09, .01, .16, new THREE.Color(.5, 1.6, 2.6), .021, 0); g.halo = new THREE.Mesh(new THREE.RingGeometry(.9, 1, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(.5, 1.5, 2.4), transparent: true, depthWrite: false })); g.add(g.halo); scene.add(g); return g; }
export function ringAt(p) { m ||= mesh(); if (!spot) { spot = { x: 0, y: 0, z: 0, r: 2.6, label: 'Svara i telefonen', if: () => !!X && X.t > 0, fn: answer }; inter.push(spot); } X = { t: -2.2, k: 0, p: p.clone().setY(p.y + .34) }; Object.assign(spot, { x: p.x, y: p.y, z: p.z }); m.position.copy(X.p); m.rotation.y = R() * 6; m.visible = false; }
// the second one you put down on the square always has one, after that it is seldom and never close together
export function fell(e) { if (X || rest > 0 || G.hunt || G.boss || e.kind !== 'gast' || e.p.y < -1 || (G.manual && !G.scenes) || Math.hypot(e.p.x - HERE[0], e.p.z - HERE[1]) > HERE[2]) return; if (++n < 2 || (G.S.q.mobil && R() > .07)) return; ringAt(e.p); }
function answer() { X = null; m.visible = false; rest = 300; G.S.q.mobil = 1; G.save(); sfx('blip'); for (const e of enemies) e.lure = 0; ui.talk('DU', TALK[said++ % TALK.length], () => { lift(false); sfx('blop'); }); lift(true); }
export function updPhone(dt) {
  if (rest > 0) rest -= dt; if (!X) return; const x = X; x.t += dt; if (x.t < 0) return; if (x.t > 24 || G.boss) { X = null; m.visible = false; rest = 300; G.S.q.mobil = 1; return; }
  const c = x.t % 2.6, on = c < 1.7; m.visible = true; m.lit.visible = on; m.position.set(x.p.x + (on ? (R() - .5) * .025 : 0), x.p.y + (on ? R() * .02 : 0), x.p.z); m.halo.visible = on; const k = c % .85 / .85; m.halo.scale.setScalar(.2 + k * 1.5); m.halo.material.opacity = .75 * (1 - k);
  if (x.t > x.k * 2.6) { x.k++; sfx('mobil', x.p.distanceTo(P.p) * .5); } if ((x.a = (x.a || 0) - dt) < 0) { x.a = .5; attract(x.p, 58); }
}
