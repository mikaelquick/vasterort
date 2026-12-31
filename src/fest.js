// When the last boss is dead the town is glad. Everybody alive comes to the square: all who were in the shops, the four with guns, the guard, Korv-Göte and the women from the other lanterns. There they stand in a ring round a breakdance contest, or two and two, dancing or gossiping. Gunilla and Amina live right beside it and dance where they stand.
// They walk the same ways as the four who go between the shops. Far away nobody has a body, and only one at a time looks for a way.
import { sank } from './hojd.js';
import * as THREE from 'three';
import { human, figure, retire, animate, SKINS } from './characters.js';
import { roomWorld, ROOMS } from './rooms.js';
import { isFree, groundY, collide, shove } from './world.js';
import { folk, stroll, way } from './people.js';
import { walkers, make as armed, road, renewWalkers } from './walkers.js';
import { G, P, scene, enemies, manner } from './game.js';
const R = Math.random, L = (a, b, k) => a + (b - a) * k, TAU = Math.PI * 2, turn = (a, b) => { let q = (b - a) % TAU; if (q > Math.PI) q -= TAU; if (q < -Math.PI) q += TAU; return q; };
export const MITT = [-45, 19], RING = 4.7, PAIR = 8, OUT = 10.8, BEAT = 1.75 * Math.PI; const [CX, CZ] = MITT, spot = (a, r) => [CX + Math.sin(a) * r, CZ + Math.cos(a) * r];
export const fest = { guests: [], show: null, S: null }; const guests = fest.guests;
// ---- the dances. A pose is one row of numbers: height, body x y z, chest x y z, head x y z, then arm x z, forearm x z, right and left, then leg x z, knee, right and left
const N = 24, POSE = new Float32Array(N), rnd = n => { const v = Math.sin(n * 91.7) * 4375.5; return v - Math.floor(v); };
export const put = (...v) => { for (let i = 0; i < N; i++) POSE[i] = v[i] || 0; }, low = a => .95 - .84 * (1 - Math.cos(a));
export const STEPS = [
  b => { const s = Math.sin(b / 2), u = Math.max(0, s), v = Math.max(0, -s), k = .28 + .12 * Math.abs(Math.sin(b)); put(low(k), 0, 0, s * .07, .1, s * .3, -s * .1, .12 * Math.abs(Math.sin(b)), 0, s * .12, -1 - s * .5, -.25, -1.3, 0, -1 + s * .5, .25, -1.3, 0, -k - u * .7, -.08, k * 2 + u * .7, -k - v * .7, .08, k * 2 + v * .7); }, // two steps
  b => { const s = Math.sin(b / 2), k = .2 + .16 * Math.abs(Math.sin(b)); put(low(k), 0, 0, s * .1, -.08, 0, s * .12, -.15, 0, -s * .1, -2.75, -.3 + s * .3, -.35, 0, -2.75, .3 + s * .3, -.35, 0, -k, -.14, k * 2, -k, .14, k * 2); }, // both arms in the air
  b => { const s = Math.sin(b), k = .42; put(low(k), 0, s * .5, 0, .12, -s * .8, 0, 0, s * .3, 0, -.9 - s * .4, -.35, -1.35, 0, -.9 + s * .4, .35, -1.35, 0, -k, -.12, k * 2, -k, .12, k * 2); }, // the twist
  b => { const n = Math.floor(b / Math.PI), q = i => rnd(n * 7 + i); put(low(.15), 0, 0, 0, .05, (q(1) - .5) * .9, 0, 0, (q(2) - .5) * 1.2, 0, -q(3) * 1.6, -.2 - q(4) * 1.1, -1.5 * (q(5) > .4), 0, -q(6) * 1.6, .2 + q(7) * 1.1, -1.5 * (q(8) > .4), 0, -.15, -.08, .3, -.15, .08, .3); }, // the robot
  b => { const s = Math.sin(b / 2), u = Math.max(0, s), v = Math.max(0, -s); put(.93 - .05 * Math.abs(Math.cos(b / 2)), 0, 0, 0, -.12, s * .2, 0, 0, 0, 0, -1.9, -.7, -1.2, 0, -1.9, .7, -1.2, 0, -u * 1.15 - .05, 0, .12, -v * 1.15 - .05, 0, .12); }, // kicks
  b => { const c = Math.abs(Math.sin(b / 2)), k = .1 + .08 * c; put(low(k), 0, 0, Math.sin(b / 4) * .05, .06, 0, 0, .1 * c, 0, 0, -1.12, .02 + c * -.42, -.75, .62, -1.12, -.02 + c * .42, -.75, -.62, -k, -.06, k * 2, -k, .06, k * 2); }, // clapping
  b => { const c = Math.max(0, Math.sin(b)); put(.95 + c * .16, 0, 0, 0, -.12, 0, 0, -.2, 0, 0, -2.9, -.25 - c * .2, -.2, 0, -2.9, .25 + c * .2, -.2, 0, -.05 - c * .2, -.12, .1 + c * .5, -.05 - c * .2, .12, .1 + c * .5); } // hurrah
];
// the contest: how long each lasts, how fast he spins, and whether some part of him has to be on the ground
export const TURNS = {
  upp: { t: 2.6, f: b => { const s = Math.sin(b / 2), u = Math.max(0, s), v = Math.max(0, -s), k = .3; put(low(k), 0, s * .35, s * .1, .15, -s * .4, 0, 0, s * .3, 0, -.6 - u * .9, -.9 * v - .2, -1.1, 0, -.6 - v * .9, .9 * u + .2, -1.1, 0, -k - u * .95, u * .4, k * 2 - u * .3, -k - v * .95, -v * .4, k * 2 - v * .3); } },
  sex: { t: 3.2, spin: 4.4, down: 1, f: b => { const s = Math.sin(b), c = Math.cos(b); put(.4, -.95, 0, .25 * s, .35, 0, 0, .5, 0, 0, .95, -.5, -.1, 0, -.4 - s * .5, .7, -.5, 0, -1.25 + s * .55, -.35, .9 - s * .7, -1.25 - s * .55, .35 + .2 * c, .9 + s * .7); } },
  kvarn: { t: 3.4, roll: 7.4, down: 1, f: b => { const s = Math.sin(b); put(.4, 1.5, 0, 0, -.2, 0, 0, -.35, 0, 0, -1.1, .15, -1.7, 0, -1.1, -.15, -1.7, 0, -.35 + s * .3, -.85, .12, -.35 - s * .3, .85, .12); } },
  huvud: { t: 3.2, spin: 9.5, down: 1, f: b => { const s = Math.sin(b / 2) * .35; put(1, 3.12, 0, 0, 0, 0, 0, 0, 0, 0, -2.35, -.75, -.9, 0, -2.35, .75, -.9, 0, s, -.7, .35, -s, .7, .35); } },
  frys: { t: 1.9, down: 1, f: () => put(.8, 2.45, .35, .3, 0, 0, .15, .1, .2, 0, -2.2, -.4, -1, 0, -2.5, .5, -.7, 0, -1.35, -.2, 1.75, .35, .35, .9) }
};
const TIPS = [[r => r.aR.f, -.4, .05], [r => r.aL.f, -.4, .05], [r => r.lR.f, -.42, .1], [r => r.lL.f, -.42, .1], [r => r.lR, -.42, .1], [r => r.lL, -.42, .1], [r => r.head, .36, .1], [r => r.torso, .3, .2], [r => r.torso, 0, .2]], T = new THREE.Vector3();
// lays the pose over what the body does otherwise. d keeps how it was last, so that one goes over into the next
export function dance(r, f, on, dt, b, move) {
  const d = f.dans ||= { p: new Float32Array(N), w: 0, roll: 0 }; d.w = Math.max(0, Math.min(1, d.w + (on ? 3.2 : -4) * dt)); if (!d.w) { if (d.had) { d.had = 0; r.body.rotation.y = r.body.rotation.z = 0; } return; }
  if (on) { (move ? move.f : STEPS[on - 1])(b); const q = d.had ? Math.min(1, dt * (move ? 11 : 13)) : 1; for (let i = 0; i < N; i++) d.p[i] = L(d.p[i], POSE[i], q); if (move?.roll) d.roll += move.roll * dt; else d.roll = L(turn(0, d.roll), 0, Math.min(1, dt * 9)); } d.had = 1;
  const w = d.w, p = d.p; let i = 0; const v = a => L(a, p[i++], w), e = (o, z = true) => { o.rotation.x = v(o.rotation.x); if (z === 2) o.rotation.y = v(o.rotation.y); if (z) o.rotation.z = v(o.rotation.z); };
  r.body.position.y = v(r.body.position.y); e(r.body, 2); r.body.rotation.y += d.roll * w; e(r.torso, 2); e(r.head, 2); for (const a of [r.aR, r.aL]) { e(a); e(a.f); } for (const l of [r.lR, r.lL]) { e(l); e(l.f, false); }
  if (move?.down || d.low) { d.low = move?.down ? 1 : w > .05 && d.p[1] ** 2 > .02; r.root.updateMatrixWorld(true); let m = 9; for (const [o, y, rad] of TIPS) m = Math.min(m, T.set(0, y, 0).applyMatrix4(o(r).matrixWorld).y - rad); const up = r.root.position.y - m; r.body.position.y += up * w; } r.dirty = true;
}
// somebody glad who stands where he always stands: dances a while, rests a while
export function glad(f, r, dt, may, half = .5) { if (!festive()) { if (f.dans?.w) dance(r, f, 0, dt); return; } const n = f.i ?? f.ph ?? (f.ph = R() * 90), t = G.t + n * 7.3, on = may && (t % 17) / 17 < half ? 1 + (Math.floor(t / 17) + Math.floor(n)) % 5 : 0; dance(r, f, on, dt, G.t * BEAT); }
const won = () => !!G.S?.q.win && !G.S.q.igen; // woken again, they would dance among the dead
export const festive = () => won() && !G.hunt && !G.getBoss?.();
// ---- who comes, where he stands, and how he gets there
const slots = [...Array.from({ length: 12 }, (_, i) => ({ k: 'ring', a: i / 12 * TAU, r: RING })), ...[[0, 2, 4, 6, 8, 10, 12, 14, 1, 3, 5, 7, 9, 11, 13, 15].map(i => [i, PAIR]), [0, 3, 6, 9, 12, 15, 2, 5, 8, 11, 14, 1, 4, 7, 10, 13].map(i => [i, OUT])].flat().flatMap(([i, r], n) => [-1, 1].map(s => ({ k: 'par', n, a: (i + .5) / 16 * TAU + s * .8 / r, r })))]; // two and two halfway between the gates below, so that there is a way in between them all
// not in a tree, a bench or the two who live there. Both in a pair or neither
const good = s => isFree(...at(s), .42) && !(G.npcs || []).slice(0, 2).some(n => Math.hypot(n.x - at(s)[0], n.z - at(s)[1]) < 1.5), usable = () => { const bad = new Set(slots.filter(s => s.k === 'par' && !good(s)).map(s => s.n)); return slots.filter(s => s.k === 'ring' || !bad.has(s.n)); };
const taken = s => guests.some(g => g.fest.slot === s), at = s => spot(s.a, s.r), mate = f => guests.find(g => g !== f && g.fest.slot.k === 'par' && g.fest.slot.n === f.fest.slot.n);
const facing = f => { const s = f.fest.slot; if (s.k === 'par') { const m = mate(f); if (m?.fest.st === 'in') return Math.atan2(m.x - f.x, m.z - f.z); } return Math.atan2(CX - f.x, CZ - f.z); };
// round the ring and never over the dance floor
function round(a0, a1, r) { const d = turn(a0, a1), n = Math.ceil(Math.abs(d) / .3), l = [], w = r > PAIR ? 9.4 : 6.4; for (let i = 0; i <= n; i++) l.push(spot(a0 + d * i / n, w)); return l; }
const gates = Array.from({ length: 16 }, (_, i) => i / 16 * TAU);
const come = (f, slot, now) => { const F = f.fest = { st: 'wait', slot, style: 1 + (R() * 5 | 0), sw: 4 + R() * 9, t: 0 }; f.gab = null; if (f.c) f.c.lo = true; if (f.npc) out(f); if (f.walker) { if (f.at === 'out' && f.path && f.plan) { F.ute = f.path.slice(f.k, -2); f.R = f.plan; } /* out between two shops: on to the door he was going to and from there, not straight through the houses */ f.at = 'fest'; } else f.path = null; guests.push(f); if (now) { [f.x, f.z] = at(slot); F.st = 'in'; f.a = facing(f); f.at = 'fest'; f.y = groundY(f.x, f.z); } };
const leave = f => { const i = guests.indexOf(f); if (i >= 0) guests.splice(i, 1); f.gab = null; if (f.r) { if (f.dans) { f.dans.w = 0; f.dans.had = f.dans.low = 0; } f.r.body.rotation.y = f.r.body.rotation.z = 0; } if (fest.show && (fest.show.a === f || fest.show.b === f)) fest.show = null; };
const strip = f => { if (!f.r) return; if (f.npc) { f.r.root.visible = false; return; } /* there is only one of them */ f.r.body.rotation.y = f.r.body.rotation.z = 0; if (f.r.gun) f.r.gun.scale.setScalar(1); scene.remove(f.r.root); retire(f.r); f.r = null; f.dans = null; };
const may = f => !f.fest && !f.flag && !f.R.broken, shuffled = l => l.map(q => [R(), q]).sort((a, b) => a[0] - b[0]).map(q => q[1]);
// those with a post of their own: they leave it when nobody is standing there looking, and come out of the nearest shop
const posted = () => (G.npcs || []).slice(2).map((n, k) => { if (!n.npc) { n.npc = 1; n.i = 60 + k; n.ph = k * 1.3; n.stand = { x: n.x, z: n.z, y: n.y, a: n.a, r: n.use.r, ux: n.use.x, uz: n.use.z }; n.R = ROOMS.filter(R => folk.some(f => f.R === R)).sort((p, q) => Math.hypot(p.x - n.x, p.z - n.z) - Math.hypot(q.x - n.x, q.z - n.z))[0]; } return n; });
const out = n => { for (const c of [n.post, n.c]) if (c) c.lo = true; n.use.r = 1.9; }, back = n => { const h = n.stand; Object.assign(n, { x: h.x, z: h.z, y: h.y, a: h.a, fest: null }); Object.assign(n.use, { x: h.ux, z: h.uz, r: h.r }); for (const c of [n.post, n.c]) if (c) c.lo = false; if (n.dans) n.dans.w = 0; n.r.root.position.set(h.x, h.y, h.z); n.r.root.rotation.y = h.a; n.r.root.visible = true; };
const all = () => [...walkers.filter(w => !w.dead && !w.fest), ...[...posted(), ...folk].filter(may)];
function begin(now) {
  const l = shuffled(all()), u = usable(), free = shuffled(u.filter(s => s.k === 'ring')).concat(u.filter(s => s.k === 'par')); l.slice(0, free.length).forEach((f, i) => come(f, free[i], now)); fest.next = 8; fest.show = null; fest.pause = 3;
}
// everybody back to where he was: another game is played
function end() { for (const f of [...guests]) { leave(f); strip(f); f.fest = null; if (f.npc) { back(f); continue; } f.y = undefined; /* the height of the square is not that of his shop */ if (!f.walker) stroll(f, false, true); else f.home_ = 1; } fest.show = null; if (walkers.some(w => w.home_)) renewWalkers(); }
// from the shop to the square, or back. The street part is looked for once, one of them at a time
const roads = new Map(); // everybody in a shop goes the same way, so it is looked for once
// out from a table far in: between the furniture, in steps of 40 cm. Null if he stands behind something closed
const hits = (x, z) => { const p = { x, y: .03, z }; collide(p, .22); return Math.hypot(p.x - x, p.z - z) > .02; };
function between(f) {
  const S = .4, [ex, ez] = roomWorld(f.R, 0, 1.2), key = (i, j) => i * 1000 + j, from = new Map([[0, null]]), q = [[0, 0]]; for (let h = 0; h < q.length && h < 6000; h++) { const [i, j] = q[h], x = f.x + i * S, z = f.z + j * S;
    if (Math.hypot(x - ex, z - ez) < .45) { const l = []; for (let k = key(i, j); k !== null; k = from.get(k)) { const a = Math.round(k / 1000); l.unshift([f.x + a * S, f.z + (k - a * 1000) * S]); } return [...l, [ex, ez]]; }
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = key(i + a, j + b); if (from.has(k) || hits(x + a * S, z + b * S)) continue; from.set(k, key(i, j)); q.push([i + a, j + b]); } } return null;
}
function plan(f) { const F = f.fest; if (!F.goal) F.goal = gates.map(a => [a, ...spot(a, 8.9)]).filter(([, x, z]) => isFree(x, z, .5)).sort((p, q) => Math.hypot(p[1] - f.R.x, p[2] - f.R.z) - Math.hypot(q[1] - f.R.x, q[2] - f.R.z))[0]; let l = roads.get(f.R); if (!l) { l = road(f.R, F.goal[1], F.goal[2]); if (l === undefined) return; if (l) roads.set(f.R, l); }
  if (!l) { F.no = (F.no || 0) + 1; if (F.no > 2) { if (f.npc) { [f.x, f.z] = at(F.slot); F.st = 'in'; return; } leave(f); f.fest = null; if (f.walker) { f.home_ = 1; renewWalkers(); } else { f.y = undefined; stroll(f, false, true); } } return; }
  const inn = F.ute ? F.ute : f.walker || f.npc ? [[0, 1.2]].map(p => roomWorld(f.R, ...p)) : (f.pin && !f.vag && between(f)) || way(f).slice().reverse(), door = roomWorld(f.R, 0, -.9), s = f.fest.slot; F.path = [...inn, door, ...l, ...round(F.goal[0], s.a, s.r), at(s)]; F.k = 0; F.st = 'go'; if (f.npc) [f.x, f.z] = F.path[0]; }
function walk(f, dt, v) { const F = f.fest; let left = v * dt; while (left > 0 && F.path) { const [x, z] = F.path[F.k], l = Math.hypot(x - f.x, z - f.z), s = Math.min(l, left); if (l > .01) { f.a = Math.atan2(x - f.x, z - f.z); f.x += (x - f.x) / l * s; f.z += (z - f.z) / l * s; } left -= s + .001; if (l - s < .03 && ++F.k >= F.path.length) F.path = null; } return !F.path; }
// ---- the contest: two from the ring, one after the other, and then everybody shouts for one of them
const ROW = ['sex', 'kvarn', 'huvud'], turnOf = () => { const l = shuffled(ROW); return ['upp', l[0], l[1], 'frys']; };
function contest(dt, busy) {
  const s = fest.show; if (!s) { if ((fest.pause -= dt) > 0) return; const l = shuffled(guests.filter(g => g.fest.st === 'in' && g.fest.slot.k === 'ring' && g.r && !busy(g))); if (l.length < 4) { fest.pause = 1; return; } fest.show = { a: l[0], b: l[1], n: 0, st: 'in', t: 0, row: turnOf(), i: 0 }; return; }
  const f = s.n ? s.b : s.a; if (busy(f)) return; s.t += dt; const go = (x, z, v) => { const l = Math.hypot(x - f.x, z - f.z), q = Math.min(l, v * dt); if (l > .02) { f.a = Math.atan2(x - f.x, z - f.z); f.x += (x - f.x) / l * q; f.z += (z - f.z) / l * q; } f.fest.v = l > .05 ? v : 0; return l - q < .03; };
  if (s.st === 'in') { if (go(CX, CZ, 2.4)) { s.st = 'dans'; s.t = 0; s.i = 0; f.fest.v = 0; } }
  else if (s.st === 'dans') { const m = TURNS[s.row[s.i]]; f.a += (m.spin || 0) * dt; if (s.t > m.t) { s.t = 0; if (++s.i >= s.row.length) { s.st = 'ut'; } } }
  else if (s.st === 'ut') { if (s.t > .45 && go(...at(f.fest.slot), 2.4)) { f.fest.v = 0; if (!s.n) { s.n = 1; s.st = 'in'; s.row = turnOf(); s.t = 0; } else { s.st = 'dom'; s.t = 0; s.win = R() < .5 ? s.a : s.b; } } }
  else if (s.t > 4) { fest.show = null; fest.pause = 7 + R() * 9; }
}
// ----
let n = 0, last = null;
export function updFest(dt, eye) {
  n++; if (G.S !== last) { last = G.S; if (guests.length) end(); roads.clear(); if (won() && (G.mode === 'play' || G.mode === 'title')) begin(true); } if (!won()) { if (guests.length) end(); return; } if (!festive()) { for (const f of guests) strip(f); return; } if (!guests.length) begin(false);
  const live = G.mode === 'play' || G.mode === 'title' || G.mode === 'end', off = Math.hypot(P.p.x - CX, P.p.z - CZ); if (fest.look === undefined || (fest.look -= dt) < 0) { fest.look = .4; fest.fear = enemies.some(e => e.st !== 'dead' && e.st !== 'idle' && e.kind !== 'mas' && Math.hypot(e.p.x - CX, e.p.z - CZ) < 13); }
  const talking = f => G.say && G.with === f, busy = f => talking(f) || f.flag || fest.fear;
  if (live) { if (Math.hypot(eye.x - CX, eye.z - CZ) < 55) contest(dt, busy); if ((fest.next -= dt) < 0) { fest.next = 4; const free = usable().find(s => !taken(s)), l = all().filter(f => !f.gab && !talking(f) && !f.duel); if (free && l.length) come(l[0], free); } } // whoever could not come at once
  for (const f of [...guests]) {
    const F = f.fest, S = fest.show, mine = S && (S.st !== 'dom' ? f === (S.n ? S.b : S.a) : false); let speed = 0;
    if (live && !busy(f)) {
      if (F.st === 'wait') { if (!f.npc || Math.hypot(P.p.x - f.x, P.p.z - f.z) > 62) plan(f); } else if (F.st === 'go') { speed = 2.8; if (walk(f, dt, speed)) { speed = 0; F.st = 'in'; f.a = facing(f); } else if (!f.walker && !f.npc && Math.hypot(f.x - f.R.x, f.z - f.R.z) < 1.8) f.R.pass = .5; f.at = 'fest'; }
      else { if (!mine) f.a = facing(f); else speed = F.v || 0; }
    }
    // the body
    const ex = eye.x - f.x, ez = eye.z - f.z, d = Math.hypot(ex, ez), seen = d < 62 && eye.y - sank(eye.x, eye.z) > -2; if (F.st === 'wait' && !f.walker && !f.npc) { /* he is still in there, and nobody has to see him leave through a wall */ if (d > 40) { if (f.r) strip(f); continue; } }
    if (!f.r) { if (!seen) continue; if (f.walker) armed(f); else { f.r = figure('folk:' + f.skin, () => human(SKINS[f.skin])); f.r.mesh.material.emissive.setRGB(.07, .065, .055); f.r.ph = f.ph; f.r.root.rotation.y = f.a; scene.add(f.r.root); } } else if (d > 70) { strip(f); continue; } if (f.r.gun) f.r.gun.scale.setScalar(.001); /* both hands are needed here */
    f.r.root.visible = seen; f.acc = (f.acc || 0) + dt; f.use.x = f.x; f.use.z = f.z; f.fear = fest.fear; if (!seen) continue; const dx = P.p.x - f.x, dz = P.p.z - f.z, near = Math.hypot(dx, dz); if (near < .62 && near > .01 && Math.abs(P.p.y - (f.y || 0)) < 1.5) { shove(P.p, dx / near * (.62 - near), dz / near * (.62 - near)); }
    if (!mine && !talking(f) && (n + (f.i || 0)) % (d < 16 ? 1 : d < 32 ? 2 : 4)) continue; const t = Math.min(.12, f.acc); f.acc = 0; f.y = groundY(f.x, f.z); if (f.r.mesh) f.r.mesh.castShadow = d < 26;
    // two who stand together talk for a while and dance for a while, the same dance
    if (F.st === 'in' && F.slot.k === 'par') { const m = mate(f), chat = m?.fest.st === 'in' && Math.floor((G.t + F.slot.n * 5) / 14) % 2 && !busy(f) && !busy(m); if (chat) { if (!f.gab || G.t > f.gab.t + f.gab.len + .4) { const q = f.gab?.who === f ? m : f, g = { who: q, to: q === f ? m : f, i: R() * 90 | 0, t: G.t, len: 1.4 + R() * 1.8 }; f.gab = m.gab = g; } } else f.gab = null; if (m) F.style = m.fest.style = Math.max(F.style, m.fest.style); }
    const role = talking(f) ? G.say.who !== 'DU' ? 'say' : 'gurn' : f.gab ? f.gab.who === f ? 'say' : 'gurn' : null, mn = manner(f, t, role); if (talking(f)) f.a = Math.atan2(G.cam.position.x - f.x, G.cam.position.z - f.z);
    if (mine && S.st === 'dans' && !busy(f)) f.r.root.rotation.y = f.a; else f.r.root.rotation.y += turn(f.r.root.rotation.y, f.a) * Math.min(1, t * 7); f.r.root.position.set(f.x, Math.max(.03, f.y), f.z); animate(f.r, { speed, dt: t, crouch: f.fear && !role, ...mn });
    let on = 0, move = null; if (F.st === 'in' && !role && !f.gab && !busy(f)) { if (mine) { if (S.st === 'dans') { move = TURNS[S.row[S.i]]; on = 1; } } else if (F.slot.k === 'par') on = mate(f) ? 1 + (F.style + Math.floor(G.t / 28)) % 5 : 5; else if (S?.st === 'dom') on = f === S.win ? 7 : f === S.a || f === S.b ? 6 : f.i % 3 ? 7 : 6; else if (S?.st === 'dans') on = S.row[S.i] === 'frys' && f.i % 2 ? 7 : (f.i + S.i + S.n) % 3 ? 6 : F.style; else on = (Math.floor(G.t / 11) + f.i) % 4 ? 1 + (F.style + Math.floor(G.t / 11)) % 5 : 6; }
    if (on || f.dans?.w) dance(f.r, f, on, t, G.t * BEAT + (on === 6 ? (f.i % 5) * .22 : 0), move);
  }
}
