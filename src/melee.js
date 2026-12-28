// What you hit with. You carry one at a time: the others lie about the town, and you choose whether to change.
// The slot is called 'bat' everywhere, whatever is in it. The one you leave stays where you took the new one.
import * as THREE from 'three';
import { weapon } from './characters.js';
import { ROOMS, roomWorld } from './rooms.js';
import { groundY, place } from './world.js';
import { sfx } from './audio.js';
import { G, P, W, scene, inter } from './game.js';
import { equip, pic } from './wheel.js';
import { put } from './icons.js';
// d damage, s how long a blow takes, r reach, arc how wide, kb how far they fly, st what it costs, sneak on somebody who has not seen you; show: power, speed and reach for the card
export const MELEE = {
  bat: { d: 1, s: 1, r: 0, arc: 0, kb: 1, st: 11, sneak: 4, show: [3, 3, 3] },
  klubba: { d: .75, s: .8, r: .55, arc: .15, kb: 2.1, st: 9, sneak: 4, show: [2, 4, 5] },
  kniv: { d: .7, s: .6, r: -.35, arc: -.2, kb: .3, st: 6, sneak: 9, show: [2, 5, 1] },
  yxa: { d: 1.9, s: 1.45, r: .1, arc: 0, kb: 1.2, st: 17, sneak: 4, show: [5, 1, 3] },
  skyffel: { d: 1.3, s: 1.25, r: .6, arc: .35, kb: 1.5, st: 14, sneak: 4, show: [4, 2, 5] }
};
const KINDS = Object.keys(MELEE), held = () => MELEE[G.S.q.mele] ? G.S.q.mele : 'bat';
export const mele = () => MELEE[held()], meleeKind = held;
// all of them in one group, only the one you have is seen
export function meleeMesh() { const g = new THREE.Group(); g.kinds = {}; for (const k of KINDS) g.add(g.kinds[k] = weapon[k]()); return g; }
export const dress = (...l) => { const k = held(); for (const g of l) for (const q of KINDS) g.kinds[q].visible = q === k; };
// ---- lying about
const spots = [], shop = (logo, v) => { const R = ROOMS.find(R => R.logo === logo); return R && roomWorld(R, 2.2, v); };
const lies = o => { const k = G.S.q.lay?.[o.id]; return MELEE[k] ? k : o.id; };
function lay(o) { const k = lies(o); if (o.k === k) return; if (o.m) o.g.remove(o.m); o.k = k; o.m = weapon[k](); o.m.rotation.set(-.5, 0, 0); o.m.position.set(0, .75, -.4); o.m.scale.setScalar(k === 'kniv' ? 1.9 : 1.25); o.g.add(o.m); }
export const layAll = () => spots.forEach(lay);
export function buildMelee() {
  for (const [id, at] of [['klubba', shop('stadium', -2.6)], ['kniv', shop('clas', -2.6)], ['yxa', [45.6, 242]], ['skyffel', [-106, -34]]]) {
    if (!at) continue; const [x, z] = place(...at, 1), y = groundY(x, z), g = new THREE.Group(), o = { id, x, z, y, g };
    g.position.set(x, y, z); g.add(new THREE.Mesh(new THREE.TorusGeometry(.62, .035, 6, 26).rotateX(Math.PI / 2).translate(0, .08, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.7, .7) }))); scene.add(g); spots.push(o);
    inter.push({ x, z, y, r: 2, label: 'Byt tillhygge', mele: o, fn: () => swap(o) });
  }
  W.update.push(dt => { for (const o of spots) if (Math.abs(o.x - P.p.x) + Math.abs(o.z - P.p.z) < 90) o.g.rotation.y += dt * .8; });
}
function swap(o) { const q = G.S.q, old = held(), k = o.k; q.lay = { ...q.lay, [o.id]: old }; q.mele = k; lay(o); P.swing = 0; equip('bat'); sfx('pick'); G.save(); }
// ---- the choice: yours, theirs, and what differs
export function drawSwap(cx, W, H, o) {
  const w = 236, h = 176, y = H - h - 34, at = [[W / 2 - w - 34, held()], [W / 2 + 34, o.k]], mine = MELEE[held()].show; cx.save();
  at.forEach(([x, k], side) => {
    cx.fillStyle = 'rgba(10,14,26,.9)'; cx.beginPath(); cx.roundRect(x, y, w, h, 14); cx.fill(); cx.lineWidth = 3; cx.strokeStyle = side ? '#ffc940' : '#6e7ea8'; cx.stroke(); cx.drawImage(pic('m.' + k).img, x + w / 2 - 74, y + 4, 148, 148 * 260 / 420);
    ['hit', 'next', 'arrow'].forEach((n, j) => { const v = MELEE[k].show[j], Y = y + 107 + j * 25; put(cx, n, x + 34, Y, 20); for (let i = 0; i < 5; i++) { cx.fillStyle = i >= v ? 'rgba(255,255,255,.16)' : side && i >= mine[j] ? '#35d07a' : '#f4f4f0'; cx.fillRect(x + 62 + i * 31, Y - 6, 26, 12); } if (side && v < mine[j]) { cx.fillStyle = 'rgba(227,34,43,.75)'; for (let i = v; i < mine[j]; i++) cx.fillRect(x + 62 + i * 31, Y - 6, 26, 12); } });
  });
  put(cx, 'swap', W / 2, y + h / 2 - 22, 40); put(cx, 'k:E', W / 2, y + h / 2 + 26, 42); cx.restore();
}
export const meleeSpots = spots;
