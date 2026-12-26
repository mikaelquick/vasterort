// Shoot at one of the living, or just past them, and they give up: a white flag comes out of the pocket and is waved, quite calmly,
// while they tell you what they think of you with the rest of the body. Nobody is hurt.
import * as THREE from 'three';
import { G, P } from './game.js';
import { folk } from './people.js';
import { hush } from './gab.js';
import { sfx } from './audio.js';
import { rayWalls } from './world.js';
import { ARGA, SLAG } from './prat.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = 8, all = new Set(), pole = new THREE.CylinderGeometry(.013, .013, .8, 6).translate(0, .3, 0), POCKET = V(-.27, .02, .16), wood = new THREE.MeshLambertMaterial({ color: '#b98a52' }), white = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: '#6c6c74', side: 2 });
const sm = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }, c = V(), A = new THREE.Quaternion(), E = new THREE.Euler();
function make() { const g = new THREE.Group(), cloth = new THREE.Mesh(new THREE.PlaneGeometry(.56, .36, 7, 1).translate(-.28, .51, 0), white); g.add(new THREE.Mesh(pole, wood), cloth); g.cloth = cloth.geometry; g.visible = false; return g; }
export function yieldNow(q, how = 'shot') {
  if (q.duel || q.dead) return; // no time for that
  q.sore = { t: G.t, how, S: G.S };
  if (q.flag) { q.flag.end = Math.max(q.flag.end, q.flag.t + UP); return; } hush(q); q.flag = { t: 0, end: UP, m: make(), r: q.r, w: 0, T: V(0, 0, 0), i: Math.random() * 90 | 0, left: !!q.walker }; if (q.flag.left) q.flag.m.children[1].scale.x = -1; /* those with a gun have it in the right hand and wave with the left */ (q.flag.left ? q.r.handL : q.r.hand).add(q.flag.m); all.add(q); sfx('swing', 6);
}
// a shot from o along d that gets as far as best: who is in the way, or so near that they feel the wind of it. Gives how far it goes
export function shotAt(o, d, best, min = P.dist * .6) {
  let end = best; for (const q of [...folk, ...(G.walkers || []), ...(G.npcs || [])]) {
    if (!q.r?.root.visible) continue; const t = c.set(q.x, (q.y || 0) + 1.1, q.z).sub(o).dot(d), glass = q.R && q.at === 'in' ? 6 : 0; if (t < min || t > best + glass) continue; let m = 9; for (const h of [.5, 1.1, 1.6]) { c.set(q.x, (q.y || 0) + h, q.z).sub(o); const k = c.dot(d); m = Math.min(m, Math.sqrt(Math.max(0, c.lengthSq() - k * k))); }
    if (m < 1) yieldNow(q); if (m < .32 && t < end) end = t;
  } return end;
}
// the club lands on one of them: the same flag. He pulls the blow at the last moment, they are not hurt, only offended
export function hitLiving(r, arc) {
  let n = 0; for (const q of [...folk, ...(G.walkers || []), ...(G.npcs || [])]) { if (!q.r?.root.visible || Math.abs((q.y || 0) - P.p.y) > 1.6) continue; const x = q.x - P.p.x, z = q.z - P.p.z, l = Math.hypot(x, z), a = Math.atan2(x, z) - P.a; if (l > r || (l > .9 && Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) > arc) || rayWalls(P.p.x, P.p.y + 1, P.p.z, q.x, P.p.y + 1, q.z) < 1) continue; if (!q.flag) n++; yieldNow(q, 'club'); } if (n) sfx('thump'); return n;
}
const drop = q => { q.flag.m.removeFromParent(); q.flag.m.cloth.dispose(); if (q.gab === q.flag.gab) q.gab = null; q.flag = null; all.delete(q); };
export function updFlags(dt) {
  for (const q of all) {
    const f = q.flag; if (q.r !== f.r || !q.r) { drop(q); continue; } f.t += dt; if (G.mode === 'talk') f.end = G.with === q ? Math.max(f.end, f.t + .3) : Math.min(f.end, f.t); /* it stays up while he tells you off */ const u = Math.min(f.t, f.end + 1.15 - f.t); if (u <= 0 && f.t > .1) { drop(q); continue; }
    const up = sm((u - .35) / .75), s = Math.sin(f.t * 3) * up; f.w = sm(u / .3); f.T.set(-.44 + s * .1, .8, .3).lerp(POCKET, 1 - up); const L = f.left, arm = L ? q.r.aL : q.r.aR; if (L) f.T.x *= -1; f.m.visible = u > .3; f.m.scale.setScalar(.25 + .75 * up);
    // upright whatever the arm does, swung slowly from side to side
    A.copy(arm.quaternion).multiply(arm.f.quaternion).multiply((L ? q.r.handL : q.r.hand).quaternion).invert(); f.m.quaternion.setFromEuler(E.set(.2, 0, (.12 - s * .42) * (L ? -1 : 1))).premultiply(A);
    const a = f.m.cloth.attributes.position; for (let i = 0; i < a.count; i++) { const x = -a.getX(i); a.setZ(i, Math.sin(x * 11 - f.t * 6.5) * .11 * x - Math.cos(f.t * 3) * .22 * x * x * up); } a.needsUpdate = true; f.m.cloth.computeVertexNormals();
    if (f.t < f.end) { if (!q.gab || G.t > q.gab.t + q.gab.len + .5) q.gab = f.gab = { who: q, to: P.p, i: f.i++, t: G.t, len: 1.5 + Math.random() * 1.6 }; } else if (q.gab === f.gab) q.gab = null;
  }
}
// ---- whoever you have shot at has something to say about it. You can always go up to him, whatever he was doing, and for a good while after; then he is himself again.
// The lines are dealt like cards, so nobody says what somebody else has just said
const decks = {}, deal = k => { const d = decks[k] ||= { l: k === 'club' ? SLAG : ARGA, i: 0, o: [] }; if (d.i >= d.o.length) { const last = d.o.at(-1); d.o = d.l.map((_, i) => i).sort(() => Math.random() - .5); if (d.o[0] === last) d.o.push(d.o.shift()); d.i = 0; } return d.l[d.o[d.i++]]; }, SORE = 90;
const near = { label: 'Prata', q: null, fn: () => { const q = near.q, l = deal(q.sore.how); q.sore = null; hush(q); q.a0 = q.a; G.with = q; G.ui.talk(q.who || q.name || (q.staff ? 'BITRÄDET' : 'FOLK'), l); } };
export function sore() {
  let best = 3.1; near.q = null; for (const q of [...folk, ...(G.walkers || []), ...(G.npcs || [])]) { const s = q.sore; if (!s || !q.r?.root.visible || q.dead || q.duel) continue; if (s.S !== G.S || G.t - s.t > SORE) { q.sore = null; continue; } if (Math.abs((q.y || 0) - P.p.y) > 2) continue; const d = Math.hypot(q.x - P.p.x, q.z - P.p.z); if (d < best) { best = d; near.q = q; } }
  return near.q && near;
}
export const angry = { ARGA, SLAG };
