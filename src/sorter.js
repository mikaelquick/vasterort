// Five more of the dead, each one at home somewhere and each one a thing of its own to learn.
// plank: he has never paid for the metro. Over the barriers, over cars and benches, and feet first at you. kassa: she works in Coop and throws what is on the shelves, always on the move. krypa: he lies under a car, and all you see of him is a hand; he takes your leg if you walk close by.
// mossa: he went out for chanterelles long ago. A bush, until you are close. skold: a guard with a shield. Nothing gets through from the front; go round him, slide in under it, meet his blow, or beat on it until it gives way.
import * as THREE from 'three';
import { G, P, burst, hurtPlayer, alertE, shoot, sfx_ as sfx } from './game.js';
import { collide, groundY, rayWalls } from './world.js';
import { human, part, weapon, animate, SKINS } from './characters.js';
import { cars } from './lures.js';
import { LANES } from './sparrhall.js';
import { trenchWorld } from './metro.js';
import { FLER, HEM3, MAKE3, born3, fell3, gone3, basket, step3, dress3 } from './fler.js';
const R = Math.random, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), L = (a, b, t) => a + (b - a) * t, S = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t), turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), DUST = '#8a7a68', LEAF = ['#4f6b2c', '#6a7f36', '#3c5526', '#8a7a30'];
export const SORTER = {
  plank: { hp: 5, sp: 6.4, rad: .38, h: 1.74, rng: 2.1, dmg: 2, wind: .42, view: 27 }, kassa: { hp: 5, sp: 3, rad: .42, h: 1.72, rng: 13, dmg: 1, wind: .6, view: 22, gun: 1, kast: 1 }, krypa: { hp: 8, sp: 3.4, rad: .42, h: 1.75, rng: 1.8, dmg: 2, wind: .5, view: 20 },
  mossa: { hp: 10, sp: 3.6, rad: .5, h: 1.85, rng: 2.5, dmg: 3, wind: .6, view: 20 }, skold: { hp: 16, sp: 2.7, rad: .55, h: 2, rng: 2.2, dmg: 3, wind: .7, view: 24 }, ...FLER };
const ico = (b, x, y, z, r, c, k = 1) => b.geom(new THREE.IcosahedronGeometry(r, 1).scale(1, k, 1).translate(x, y, z), null, c), rgb = h => { const q = new THREE.Color(h); return [q.r, q.g, q.b]; };
const SKOLD = b => { const f = rgb('#a9bccb'), k = rgb('#20242c'); b.box(0, .1, .07, .74, 1.12, .035, 0, f); for (const s of [-1, 1]) { b.box(s * .37, .1, .07, .045, 1.16, .06, 0, k); b.box(0, .1 + s * .57, .07, .78, .045, .06, 0, k); } b.box(0, .12, .095, .6, .2, .02, 0, k); b.box(0, .12, .108, .5, .045, .012, 0, rgb('#ffd23a')); b.box(0, .46, .092, .5, .13, .014, 0, rgb('#dfeaf2')); b.box(0, .1, .03, .06, .3, .06, 0, k); };
export const MAKE = { ...MAKE3,
  plank: () => { const r = human(SKINS.plank); part(r.back, 0, 0, 0, b => { b.box(0, -.05, -.08, .36, .44, .2, 0, rgb('#c42030')); b.box(0, -.1, -.2, .26, .22, .06, 0, rgb('#7a1420')); }); return r; },
  kassa: () => { const r = human(SKINS.kassa); part(r.hand, 0, 0, .04, b => { b.cyl(0, 0, 0, .06, .06, .15, 10, rgb('#d8342a')); b.cyl(0, 0, 0, .062, .062, .06, 10, rgb('#f0e8d0')); }); return r; },
  krypa: () => { const r = human(SKINS.krypa), g = weapon.kofot?.(); if (g) { g.rotation.x = 1.2; r.hand.add(g); } return r; },
  mossa: () => { const r = human(SKINS.mossa); let n = 5; const h = () => (n = n * 16807 % 2147483647) / 2147483647; part(r.torso, 0, 0, 0, b => { for (let i = 0; i < 11; i++) { const a = h() * 6.28, y = .1 + h() * .5; ico(b, Math.sin(a) * .27, y, Math.cos(a) * .2, .07 + h() * .07, rgb(LEAF[i & 3]), .7); } }); part(r.head, 0, 0, 0, b => { ico(b, 0, .3, -.03, .17, rgb(LEAF[0]), .6); ico(b, .1, .32, .04, .09, rgb(LEAF[1]), .8); });
    part(r.handL, 0, -.12, .05, b => { b.cyl(0, 0, 0, .15, .11, .15, 9, rgb('#8a5c30')); b.geom(new THREE.TorusGeometry(.14, .012, 5, 12, Math.PI), null, rgb('#6a4422')); for (let i = 0; i < 5; i++) ico(b, Math.sin(i * 1.3) * .07, .09, Math.cos(i * 1.3) * .07, .045, rgb('#f0a820'), .7); });
    r.bush = part(r.root, 0, 0, 0, b => { for (let i = 0; i < 16; i++) { const a = i * 2.4, l = i < 9 ? .52 : .26, y = i < 9 ? .3 + h() * .22 : .68 + h() * .28; ico(b, Math.sin(a) * l, y, Math.cos(a) * l, .3 + h() * .14, rgb(LEAF[i % 3]).map(v => v * (.8 + h() * .35)), .85); } }); return r; },
  skold: () => { const r = human(SKINS.skold), g = weapon.baton(); g.rotation.x = 1.2; r.hand.add(g); r.sk = part(r.handL, 0, 0, 0, SKOLD); return r; } };
// as he is when somebody comes near enough for him to exist
export function born(e) { if (FLER[e.kind]) return born3(e); const r = e.r; e.lurk = e.kind === 'krypa' || e.kind === 'mossa' ? 1 : 0; if (e.kind === 'krypa') { let c = null, m = 6; for (const q of cars) { const d = Math.hypot(q.x - e.p.x, q.z - e.p.z); if (d < m) { m = d; c = q; } } if (c) e.car = c; else e.lurk = 0; } e.bank = 0; e.bare = 0; if (r.sk) r.sk.scale.setScalar(1); pose(e); if (r.bush) r.bush.scale.setScalar(e.lurk ? 1 : .001); }
export function risen(e) { if (FLER[e.kind]) return gone3(e); e.lurk = 0; e.hopp = null; const r = e.r; r.body.scale.setScalar(1); r.body.rotation.set(0, 0, 0); if (r.bush) r.bush.scale.setScalar(.001); }
// he falls: out of the bush, and out by the side of the car, where you can reach what he drops
export function fell(e) { if (FLER[e.kind]) return fell3(e); if (P.snared === e) P.snared = null; if (e.lurk && e.car) { const c = e.car, s = (P.p.x - c.x) * Math.cos(c.a) - (P.p.z - c.z) * Math.sin(c.a) > 0 ? 1 : -1; e.p.x += Math.cos(c.a) * s * 1.1; e.p.z -= Math.sin(c.a) * s * 1.1; } risen(e); }
const pose = e => { if (e.kind === 'mossa') e.r.body.scale.setScalar(e.lurk ? .001 : 1); };
const free = (x, z, y) => G.walk(x, z, y), here = () => !P.dead && G.mode === 'play';
function wake(e) { e.lurk = 0; e.det = 1; e.lost = 0; e.see = true; e.last = P.p.clone(); if (e.st !== 'wind') alertE(e); }
// ---- under the car: he turns with you, and the hand is out on your side
function under(e, dt, d, to) {
  const c = e.car, n = [Math.cos(c.a), -Math.sin(c.a)], f = [Math.sin(c.a), Math.cos(c.a)], X = P.p.x - c.x, Z = P.p.z - c.z, side = X * n[0] + Z * n[1] > 0 ? 1 : -1, along = Math.max(-1.3, Math.min(1.3, X * f[0] + Z * f[1])); if (e.lk === undefined || e.lk === 0) { e.side_ = side; e.al = L(e.al ?? along, along, Math.min(1, dt * 1.6)); }
  const s = e.side_, a = Math.atan2(n[0] * s, n[1] * s), aim = a + Math.max(-.7, Math.min(.7, turn(a, to))); e.lk ||= 0; let x = c.x + n[0] * s * .12 + f[0] * e.al, z = c.z + n[1] * s * .12 + f[1] * e.al, lie = 1, out = .25 + .12 * Math.sin(G.t * 1.7), jab = 0;
  if (e.lk < 3 && (e.st === 'chase' || e.st === 'stun')) e.st = 'idle'; e.det = 0; if (e.hp < e.max && e.lk < 3) { P.snared = null; e.lk = 3; e.t = 0; e.st = 'held'; }
  if (e.lk === 0) { e.a = aim; if (d < 9 && (e.skr = (e.skr || 1) - dt) < 0) { e.skr = 1.6 + R() * 2; sfx('skrap', d * .7); } if (d < 2.15 && here() && (P.hop || 0) < .4 && Math.abs(P.p.y - e.p.y) < 1 && !(e.cd > 0)) { e.lk = 1; e.st = 'wind'; e.t = 0; e.wind = .5; e.done = false; sfx('groan', 1); } }
  else if (e.lk === 1) { e.t += dt; if (e.st === 'wind') { out = -.1 + .3 * Math.sin(e.t * 40) * .1; e.a = aim; if (e.t >= e.wind) { e.st = 'swing'; e.t = 0; sfx('swing'); } } else { jab = S(e.t / .1); if (e.t >= .12 && !e.done) { e.done = true; if (d < 2.35 && here() && P.inv <= 0 && (P.hop || 0) < .4 && !(P.leap > 0) && !(P.roll > 0) && P.beat !== e) { e.lk = 2; e.t = 0; hurtPlayer(1, e.p); P.inv = 0; sfx('grab'); G.quake(.4); P.snared = e; e.at = [P.p.x, P.p.z]; } } if (e.lk === 1 && e.t > .55) { e.lk = 3; e.t = 0; e.st = 'held'; } } }
  else if (e.lk === 2) { e.t += dt; if (P.swing > .3) { G.hurtE(e, 2, P.p, false, 'bat'); if (e.st === 'dead') return true; } /* whatever you swing down there lands on the hand */ jab = 1; e.a = aim; const dx = c.x + f[0] * e.al - e.at[0], dz = c.z + f[1] * e.al - e.at[1], l = Math.hypot(dx, dz); if (l > 1.55) { e.at[0] += dx / l * dt * .7; e.at[1] += dz / l * dt * .7; } if (P.snared !== e || !here() || P.leap > 0 || P.roll > 0 || P.jump) { P.snared = null; e.lk = 3; e.t = 0; e.st = 'held'; } else { P.p.x = e.at[0] + Math.sin(e.t * 31) * .02; P.p.z = e.at[1]; P.v.set(0, 0, 0); if (e.t > 1.25) { P.snared = null; hurtPlayer(2, e.p); e.lk = 3; e.t = 0; e.st = 'held'; } } }
  else { // out he comes, on the side where there is room
    e.t += dt; if (!e.to_) { const y = e.p.y; for (const [q, w] of [[s, 1.75], [s, 2.3], [-s, 1.75], [-s, 2.3]]) { const X = c.x + n[0] * q * w + f[0] * e.al, Z = c.z + n[1] * q * w + f[1] * e.al; if (free(X, Z, y) && Math.hypot(X - P.p.x, Z - P.p.z) > .8) { e.to_ = [X, Z]; break; } } e.to_ ||= [c.x + f[0] * 3.1, c.z + f[1] * 3.1]; sfx('skrap'); }
    const q = Math.min(1, e.t / .8), k = S(q * 1.3), up = S((q - .45) / .55); x = L(x, e.to_[0], k); z = L(z, e.to_[1], k); lie = 1 - up; jab = .4 * (1 - up); if (q >= 1) { e.p.set(x, groundY(x, z, e.p.y), z); e.home.copy(e.p); risen(e); e.st = 'idle'; e.cd = .5; wake(e); return true; } }
  e.p.x = x; e.p.z = z; e.p.y = groundY(x, z, e.p.y); const r = e.r; animate(r, { speed: 0, dt, zombie: 1 }); r.root.position.copy(e.p); r.root.rotation.y = e.a; r.body.rotation.x = 1.42 * lie; r.body.position.y = L(.95, .24, lie); r.head.rotation.x = -.75 * lie; const reach = Math.max(out, jab); if (lie > .5) { r.aR.rotation.set(-2.6 - .45 * reach, 0, -.12); r.aR.f.rotation.x = -.9 * (1 - reach); r.aL.rotation.set(-1.9 - .9 * jab, 0, .35); r.aL.f.rotation.x = -1.3 * (1 - jab); } return true;
}
// ---- the bush
function bush(e, dt, d, to) {
  const r = e.r; e.det = 0; if (e.st !== 'idle') e.st = 'idle'; e.a = to; r.root.position.copy(e.p); r.root.rotation.y = e.a0 ??= R() * 6; const near = d < 9 ? 1 - d / 9 : 0; r.bush.rotation.z = Math.sin(G.t * 23) * .035 * near * (Math.sin(G.t * 1.3) > .55 ? 1 : 0); if (d < 9 && (e.skr = (e.skr || 1.5) - dt) < 0) { e.skr = 2.5 + R() * 2.5; sfx('prassel', d * .6); }
  if ((d < (P.crouch ? 1.9 : 3) && here() && Math.abs(P.p.y - e.p.y) < 1.5) || e.hp < e.max) { e.a = to; for (let i = 0; i < 16; i++) burst(V(e.p.x + (R() - .5), e.p.y + .3 + R() * .9, e.p.z + (R() - .5)), 2, LEAF[i & 3], 5, .13, 2.6, 1.1, 5); sfx('prassel'); sfx('roar', 6); G.quake(.25); e.up = 0; e.st = 'wind'; e.t = 0; e.wind = .72; e.done = false; wake(e); } return true;
}
// ---- the one who never paid: is there something low in the way, and room behind it?
const inCar = (x, z) => cars.some(q => { const X = x - q.x, Z = z - q.z, C = Math.cos(q.a), S = Math.sin(q.a); return Math.abs(X * C - Z * S) < 1.3 && Math.abs(X * S + Z * C) < 2.7; }); // a car is hollow to the map, but nobody lands in one
let gates; const at = V(); function over(e, d) {
  const a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), s = Math.sin(a), c = Math.cos(a), p = (k, m, air) => { at.set(e.p.x + s * k, e.p.y, e.p.z + c * k); const x = at.x, z = at.z; collide(at, m, false, 0, air); return Math.hypot(at.x - x, at.z - z) < .02; }; if (!p(.75, .3, 1.35)) return; gates ||= Object.values(LANES).map(([t, s]) => trenchWorld(t, s)); /* the gates of the metro stand open for everybody, but he does not know that */ if (!gates.some(([x, z]) => { const l = Math.hypot(x - e.p.x, z - e.p.z); return l < 1.5 && ((x - e.p.x) * s + (z - e.p.z) * c) / l > .5; }) && p(.75, .3, 0)) return;
  for (const k of [1.7, 2.2, 2.8, 3.5, 4.2]) { const x = e.p.x + s * k, z = e.p.z + c * k; if (k > d - .7) return; if (!free(x, z, e.p.y) || inCar(x, z) || (!p(k + .55, .2, 0) && k < 4) || Math.abs(groundY(x, z, e.p.y) - e.p.y) > .6 || rayWalls(e.p.x, e.p.y + 1.75, e.p.z, x, e.p.y + 1.75, z) < 1) continue; e.hopp = { t: 0, T: .34 + k * .07, k, a, x: e.p.x, z: e.p.z, X: x, Z: z }; e.a = a; sfx('swing', d * .5); sfx('step', d * .5); return; }
}
function flight(e, dt) {
  const h = e.hopp, r = e.r; h.t += dt; const q = Math.min(1, h.t / h.T), u = Math.sin(q * Math.PI); e.p.x = L(h.x, h.X, q); e.p.z = L(h.z, h.Z, q); e.p.y = groundY(e.p.x, e.p.z, e.p.y); animate(r, { speed: 0, dt }); r.root.position.copy(e.p); r.root.position.y += u ** .7 * (h.k > 2.5 ? 1.45 : 1.1); r.root.rotation.y = h.a; r.torso.rotation.set(.45 * u, -.3 * u, 0); r.lL.rotation.x = -1.7 * u; r.lL.f.rotation.x = .5 * u; r.lR.rotation.x = -1.1 * u; r.lR.f.rotation.x = 1.6 * u; r.aR.rotation.set(-.3, 0, -.3); r.aR.f.rotation.x = 0; r.aL.rotation.set(-.6 * u, 0, 1.5 * u);
  if (q >= 1) { e.hopp = null; e.hcd = .25; sfx('step', e.p.distanceTo(P.p) * .5); burst(e.p, 6, DUST, 2, .09, 1.2, .5, 3); } return true;
}
// one picture of whatever is his own. True: the rest of the game has nothing to do with him this time
export function sortStep(e, dt, d, to) { if (FLER[e.kind]) return step3(e, dt, d, to);
  if (e.lurk) return e.kind === 'krypa' ? under(e, dt, d, to) : bush(e, dt, d, to);
  if (e.kind === 'plank') { if (e.hopp) { if (e.st === 'chase') return flight(e, dt); e.hopp = null; } e.hcd = (e.hcd || 0) - dt; if (e.st === 'chase') { e.leap = false; if ((e.see || e.lost < 2.5) && e.hcd < 0 && d > 2.2 && Math.abs(P.p.y - e.p.y) < 1) { over(e, d); if (e.hopp) return flight(e, dt); } if (e.see && e.cd <= 0 && d > 3.2 && d < 6.2 && (P.hop || 0) < .6 && Math.abs(P.p.y - e.p.y) < 1 && lineOf(e)) { e.st = 'wind'; e.t = 0; e.done = false; e.wind = .66; e.leap = true; sfx('step', d * .4); } } }
  if (e.kind === 'kassa' && e.see && (e.st === 'chase')) { if ((e.sw = (e.sw || 0) - dt) < 0) { e.sw = .8 + R() * 1.1; e.dir = R() < .5 ? 1 : -1; } e.lat = e.dir * 1.9; }
  if (e.kind === 'skold') { if (e.was_ === 'swing' && e.st === 'chase') e.open = Math.max(e.open || 0, .85); e.was_ = e.st; e.bank = Math.max(0, e.bank - dt * .25); }
  return false;
}
const lineOf = e => { const a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), d = Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z); for (let k = .8; k < d - .6; k += .5) { at.set(e.p.x + Math.sin(a) * k, e.p.y, e.p.z + Math.cos(a) * k); const x = at.x, z = at.z; collide(at, .25, false, 0, .9); if (Math.hypot(at.x - x, at.z - z) > .02) return false; } return true; };
export const leapY = e => e.kind === 'plank' && e.leap && e.st === 'swing' ? Math.sin(Math.min(1, e.t / .6) * Math.PI) * .75 : 0;
// after everybody has been given his arms and legs
export function dress(e, dt) { if (FLER[e.kind]) return dress3(e, dt);
  const r = e.r; if (e.kind === 'mossa' && r.bush) { e.up = Math.min(1, (e.up ?? 1) + dt * 6); r.body.scale.setScalar(Math.max(.001, S(e.up))); r.bush.scale.setScalar(Math.max(.001, 1 - S(e.up * 1.2))); }
  else if (e.kind === 'plank' && e.leap && (e.st === 'swing' || e.st === 'wind')) { const w = e.st === 'wind' ? 0 : S(e.t / .12) * (1 - S((e.t - .42) / .18)), low = e.st === 'wind' ? S(e.t / e.wind) : 1 - w; r.body.position.y = L(.95, .68, low); r.torso.rotation.set(L(.5 * low, -.65, w), 0, 0); r.lR.rotation.x = L(-.7 * low, -1.65, w); r.lR.f.rotation.x = L(1.2 * low, .02, w); r.lL.rotation.x = L(.2, -1.0, w); r.lL.f.rotation.x = L(1.1 * low, 1.7, w); r.aR.rotation.set(L(.8, -.2, w), 0, L(-.3, -1.2, w)); r.aL.rotation.set(L(.8, -.2, w), 0, L(.3, 1.2, w)); }
  else if (e.kind === 'skold') { if ((e.buckle = Math.max(0, (e.buckle || 0) - dt * 1.1)) > 0) { const q = S(e.buckle * 2.2); r.body.position.y = L(.95, .58, q); r.lL.rotation.x = L(r.lL.rotation.x, -1.45, q); r.lL.f.rotation.x = L(r.lL.f.rotation.x, 1.5, q); r.lR.rotation.x = L(r.lR.rotation.x, .1, q); r.lR.f.rotation.x = L(r.lR.f.rotation.x, 1.5, q); r.torso.rotation.x = L(r.torso.rotation.x, .5, q); }
    const down = e.open > 0 || e.st === 'stun' || e.st === 'held' ? 1 : 0, k = e.sh = L(e.sh ?? down, down, Math.min(1, dt * (down ? 14 : 5))), j = e.klang = Math.max(0, (e.klang || 0) - dt * 6); if (e.bare) return; r.aL.rotation.set(L(-1.02 + j * .25, .25, k), 0, L(-.42, 1.05, k)); r.aL.f.rotation.set(L(-.55 - j * .4, -.2, k), 0, 0); r.sk.rotation.set(L(1.57 - r.torso.rotation.x, 1.0, k), 0, L(.42, .2, k)); }
}
// a shot that goes in under the edge of the shield, where the edge is just now. o, d: from where and which way
const rim = V(); export function under_(e, o, d) {
  if (e.kind !== 'skold' || !e.r.sk || e.bare) return false; e.r.sk.updateWorldMatrix(true, false); rim.set(0, -.48, .07).applyMatrix4(e.r.sk.matrixWorld); const s = Math.sin(e.a), c = Math.cos(e.a), n = d.x * s + d.z * c; if (n > -.2) return false;
  const t = ((rim.x - o.x) * s + (rim.z - o.z) * c) / n; return o.y + d.y * t < rim.y - .02;
}
// torn out of his hand: up in the air, over and over, down on its edge and flat, face up. It lies there as long as the dead do
const plates = []; function strip(e) {
  e.bare = 1; e.bank = 0; e.open = 0; if (e.st === 'idle') alertE(e); e.st = 'stun'; e.t = 1.1; const d = e.p.distanceTo(P.p), m = plates.length > 3 ? plates.shift().m : part(new THREE.Group(), 0, 0, 0, SKOLD), x = Math.sin(e.a), z = Math.cos(e.a);
  e.r.sk.updateWorldMatrix(true, false); e.r.sk.matrixWorld.decompose(m.position, m.quaternion, m.scale); m.scale.setScalar(1); m.rotation.setFromQuaternion(m.quaternion, 'YXZ'); e.r.sk.scale.setScalar(.001); G.scene.add(m); const s = R() < .5 ? -1 : 1; plates.push({ m, v: V(-x * 1.6 + z * s * 2.2, 7.4, -z * 1.6 - x * s * 2.2), w: 11 + R() * 3, t: 0, still: 0 });
  burst(V(e.p.x + x * .6, e.p.y + 1.3, e.p.z + z * .6), 22, [3.4, 2.8, 1.6], 7, .035, 3, .4, 7); sfx('klang', d * .3); sfx('bang', d * .4); G.quake(.25);
}
export function updPlates(dt) {
  for (let i = plates.length - 1; i >= 0; i--) { const o = plates[i], p = o.m.position; o.t += dt; if (o.t > 30) { p.y -= dt * .1; if (o.t > 33) { G.scene.remove(o.m); plates.splice(i, 1); } continue; } if (o.still) continue; o.v.y -= 15 * dt; const x = p.x, z = p.z; p.addScaledVector(o.v, dt); const h = p.x, k = p.z; collide(p, .3, false, 0, .6); if (Math.hypot(p.x - h, p.z - k) > .001) { p.x = p.x || x; p.z = p.z || z; o.v.x *= -.3; o.v.z *= -.3; } o.m.rotation.x += o.w * dt;
    const f = groundY(p.x, p.z, p.y + .3) + .03, lie = -Math.PI / 2, up = o.v.y < 0 && p.y < f + .5 ? 1 : 0; if (up && o.hit) { const n = Math.round((o.m.rotation.x - lie) / 6.2832) * 6.2832 + lie; o.m.rotation.x = L(o.m.rotation.x, n, Math.min(1, dt * 14)); o.m.rotation.z = L(o.m.rotation.z, 0, Math.min(1, dt * 14)); }
    if (p.y < f + (o.hit ? 0 : .45) && o.v.y < 0) { sfx('klang', p.distanceTo(P.p) * .4 + (o.hit ? 6 : 0)); burst(p.clone().setY(f), 8, DUST, 1.8, .08, 1, .5, 2); if (!o.hit) { o.hit = 1; o.v.set(o.v.x * .5, 2.6, o.v.z * .5); o.w *= .35; } else { p.y = f; o.still = 1; o.m.rotation.x = Math.round((o.m.rotation.x - lie) / 6.2832) * 6.2832 + lie; o.m.rotation.z = 0; } } }
}
export const clearPlates = () => { for (const o of plates) G.scene.remove(o.m); plates.length = 0; G.plates = plates; };
// does the shield take it? from: where the blow or the bullet comes from
export function shielded(e, from, by) {
  if (e.bare) return false; if (by === 'bat' && P.hard === 2) { const open = e.open > 0 || e.st === 'stun' || e.st === 'held' || Math.abs(turn(e.a, Math.atan2(from.x - e.p.x, from.z - e.p.z))) > 1.1; strip(e); return !open; } // from below: it takes that blow, and it is the last one
  if (by === 'gun' && e.shin && e.kind === 'skold') { e.shin = false; if (e.st === 'idle') alertE(e); e.st = 'stun'; e.t = .95; e.buckle = 1; e.bank = 0; return false; } // in the leg: down on one knee, and the shield with him
  if (e.kind !== 'skold' || e.open > 0 || e.st === 'stun' || e.st === 'held' || ['grab', 'rush', 'slide'].includes(by) || Math.abs(turn(e.a, Math.atan2(from.x - e.p.x, from.z - e.p.z))) > 1.1) return false;
  const d = e.p.distanceTo(P.p), hard = by !== 'gun' && (P.hard > 1 || P.move === 'stot'); e.bank += by === 'gun' ? .16 : hard ? 3 : 1; e.klang = 1; burst(V(e.p.x + Math.sin(e.a) * .6, e.p.y + 1.2, e.p.z + Math.cos(e.a) * .6), by === 'gun' ? 5 : 16, [3.4, 2.8, 1.6], 6, .03, 2, .3, 7); sfx('klang', d * .4); if (by !== 'gun') { e.kb.x -= Math.sin(e.a) * 2.5; e.kb.z -= Math.cos(e.a) * 2.5; } if (e.st === 'idle') alertE(e);
  if (e.bank >= 4) { e.bank = 0; e.open = 1.9; e.st = 'stun'; e.t = 1; sfx('bang', d * .4); G.quake(.25); } return true;
}
// ---- what is on the shelves
const goods = [b => { b.cyl(0, 0, 0, .07, .07, .17, 10, rgb('#d8342a')); b.cyl(0, 0, 0, .072, .072, .07, 10, rgb('#f0e8d0')); }, b => { b.box(0, 0, 0, .14, .24, .14, 0, rgb('#f2f4f6')); b.box(0, -.02, 0, .145, .1, .145, 0, rgb('#2a6ac0')); b.box(0, .14, 0, .14, .06, .05, 0, rgb('#f2f4f6')); }, b => { ico(b, 0, 0, 0, .13, rgb('#b8743a'), .7); b.box(0, .07, 0, .03, .03, .2, .4, rgb('#e0b070')); }, b => { ico(b, 0, 0, 0, .12, rgb('#5a9a38')); ico(b, .03, .05, .02, .09, rgb('#8ac050')); }];
export function kasta(e) { const g = part(new THREE.Group(), 0, 0, 0, goods[R() * goods.length | 0]); const d = e.p.distanceTo(P.p); shoot(e, P.p.x + P.v.x * d / 22 + (R() - .5) * .5, P.p.y + 1.15, P.p.z + P.v.z * d / 22 + (R() - .5) * .5, { m: g, sp: 14, dmg: 1 }); }
// where they live
export const HEM = {  plank: [[1.5, -5.7, 'up'], [1, 5.6, 'up'], [40, 6, 'low'], [79, -6, 'low']], kassa: [[46.5, 27.4], [60, 13], [67, 11]], krypa: [[-14, 100], [33.2, 111.4], [90.2, 78.9], [146.6, -28.7], [106, 228.5], [-92, -34]], mossa: [[137, -192], [150, -205], [164, -178], [112, -184], [140, -176]], skold: [[-20, -14], [-45, 61], [-63, -20]], ...HEM3 };
