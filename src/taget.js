// The train that is not in traffic: you are alone on the platform, a horn, two lights in the tunnel, it brakes, stands still a while and then the doors open. Every car is full.
// The figures are real enemies that the scene carries (e.own) until they have stepped out. Afterwards the doors close and it backs away the way it came.
import * as THREE from 'three';
import { G, P, W, scene, enemies, spawn, drop_, hurtPlayer, quake } from './game.js';
import { T, trenchLocal, trenchWorld as TW } from './metro.js';
import { Batch } from './world.js';
import { animate } from './characters.js';
import { sfx } from './audio.js';
const R = Math.random, LEN = 33, FLOOR = -4.52, HALF = 1.36, FAR = T.len + 5, ang = Math.atan2(-T.ux, -T.uz), DOORS = [0, 1, 2].flatMap(i => [-3.2, 3.2].map(k => 5.5 + i * 11 + k)), ease = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
let M = null, X = null, alone = 0, due = 0; // M: the model, X: the visit going on
export const train_ = () => X;
export function clearTrain() { if (X) M.g.visible = false; X = null; alone = 0; due = 9 + R() * 9; }
// hollow cars: panels, posts and glass round the openings, and the leaves of the doors for themselves so that they can slide
function build() {
  const g = new THREE.Group(), b = new Batch(), lit = new Batch(), gl = new Batch(), leaf = [0, 1, 2, 3].map(() => new Batch()), BLUE = [.05, .2, .52], GREY = [.5, .52, .56], DARK = [.07, .07, .08];
  for (let i = 0; i < 3; i++) { const z = -5.5 - i * 11; b.box(0, .5, z, 2.2, .5, 9.6, 0, DARK); b.box(0, 3.33, z, 2.5, .22, 10.6, 0, GREY); b.box(0, .82, z, 2.6, .12, 10.6, 0, DARK);
    lit.box(0, .9, z, 2.5, .04, 10.5, 0, [.2, .19, .2]); lit.box(0, 3.2, z, 2.5, .04, 10.5, 0, [.62, .6, .52]); for (const s of [-.55, .55]) lit.box(s, 3.16, z, .16, .04, 9.6, 0, [2.1, 1.95, 1.4]);
    for (const e of [-1, 1]) { b.box(0, 2.05, z + e * 5.27, 2.6, 2.4, .08, 0, BLUE); lit.box(0, 2.02, z + e * 5.21, 2.44, 2.3, .03, 0, [.3, .32, .34]); }
    for (const s of [-1, 1]) { const x = s * 1.29; for (const [a, c] of [[-5.3, -3.9], [-2.5, 2.5], [3.9, 5.3]]) { const m = z + (a + c) / 2, w = c - a; b.box(x, 1.27, m, .07, .84, w, 0, BLUE); b.box(x, 1.72, m, .09, .06, w, 0, GREY); lit.box(x - s * .045, 1.27, m, .02, .8, w, 0, [.3, .31, .32]); for (const k of w > 2 ? [a, -.85, .85, c] : [a, c]) b.box(x, 2.2, z + k, .08, 1, .1, 0, BLUE); gl.box(x, 2.2, m, .02, .95, w, 0, [.7, .9, 1]); if (w > 2) for (const k of [-1.2, 0, 1.2]) { b.box(s * .98, 1.32, z + k, .5, .1, .9, 0, [.16, .3, .5]); b.box(s * 1.18, 1.65, z + k, .1, .6, .9, 0, [.16, .3, .5]); } }
      b.box(x, 2.94, z, .07, .5, 10.6, 0, BLUE); for (const k of [-3.2, 3.2]) { b.box(x + s * .03, 2.76, z + k, .06, .07, 1.5, 0, GREY); for (const e of [-1, 1]) { const L = leaf[(s > 0 ? 2 : 0) + (e > 0 ? 1 : 0)], q = z + k + e * .35; L.box(x + s * .05, 1.35, q, .05, .95, .68, 0, GREY); L.box(x + s * .05, 2.27, q, .04, .9, .68, 0, [1.3, 1.2, .8]); L.box(x + s * .055, 2.27, q - e * .31, .06, .92, .06, 0, DARK); L.box(x + s * .055, 1.83, q, .06, .05, .68, 0, DARK); } } }
    for (const k of [-3.2, 3.2]) lit.box(0, 2.05, z + k, .045, 2.25, .045, 0, [1.1, .85, .1]); }
  // the front that comes at you: windscreen, wiper, headlights and the sign
  b.box(0, 2.3, .01, 2.1, 1, .06, 0, [.03, .04, .06]); b.box(.3, 2.1, .05, .04, .6, .03, 0, GREY, 1, 0, .5); for (const s of [-.85, .85]) lit.box(s, 1.25, .05, .4, .3, .08, 0, [6, 5.6, 4.6]);
  const s = W.sign(0, 3.02, .07, 0, .3, 'EJ I TRAFIK', { bg: '#0c0a06', fg: '#ffb020', font: 'bold 56px Arial', em: 1.6 }); g.add(s);
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x0a1020 }); g.add(b.mesh(mat, false), lit.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }), false), gl.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .16, depthWrite: false }), false));
  const L = leaf.map(q => { const m = q.mesh(mat, false); m.matrixAutoUpdate = true; g.add(m); return m; }); g.rotation.y = ang; g.visible = false; scene.add(g); return { g, leaf: L };
}
export const buildTrain = () => { M ||= build(); };
const slide = k => M.leaf.forEach((m, i) => m.position.z = (i % 2 ? 1 : -1) * .69 * (i > 1 === X.side > 0 ? k : 0));
// one of the passengers: stands swaying in the car, and when the doors are open walks to the opening, over the gap and out on the platform
function ride(e, dt) {
  if (!X) { e.own = null; e.st = 'chase'; e.last = P.p.clone(); return null; } const q = e.seat; let sp = 0, a;
  if (X.st === 'open' && (q.w -= dt) < 0) { const [t, s] = q.out > 0 ? [q.door, X.side * 2.7] : [q.door, X.side * .75], dt_ = t - q.t, ds = s - q.s, l = Math.hypot(dt_, ds); sp = 3.1; if (l < .12) { if (q.out) { e.own = null; e.st = 'chase'; e.det = 1; e.lost = 0; e.last = P.p.clone(); return null; } q.out = 1; } else { const k = Math.min(1, sp * dt / l); q.t += dt_ * k; q.s += ds * k; const [x0, z0] = TW(0, 0), [x1, z1] = TW(dt_, ds); a = Math.atan2(x1 - x0, z1 - z0); } }
  const [x, z] = TW(X.f + q.t, q.s); e.p.set(x, FLOOR - (Math.abs(q.s) > 1.4 ? .08 : 0), z); if (a === undefined) { const to = Math.atan2(P.p.x - x, P.p.z - z); a = X.st === 'in' && X.t < 3 ? e.a : to; } e.a += Math.atan2(Math.sin(a - e.a), Math.cos(a - e.a)) * Math.min(1, dt * 5);
  e.r.root.position.copy(e.p); e.r.root.rotation.y = e.a; animate(e.r, { speed: sp, dt, zombie: true, wind: X.st === 'wait' && q.bang ? .5 + .5 * Math.sin(X.t * 9 + q.t) : 0, swing: 0, combo: 3 }); e.st = 'idle'; e.det = 0; return null;
}
export function trainScene(at) {
  if (X || G.boss || G.getBoss() || G.hunt) return false; buildTrain(); const [t, s] = trenchLocal(P.p.x, P.p.z); X = { st: 'call', t: 0, f: FAR, to: Math.min(T.len - LEN - 7, Math.max(T.stairs + 9, (at ?? t) - LEN / 2)), side: Math.sign(s) || 1, list: [], n: 0, hit: false }; M.g.visible = false; sfx('train', 26); return true;
}
export function updTrain(dt) {
  const [pt, ps] = trenchLocal(P.p.x, P.p.z), below = P.p.y < -4 && Math.abs(ps) < T.w && pt > 13 && pt < T.len;
  if (!X) { const q = G.S.q; if (q.tag || G.hunt || G.getBoss() || q.st2 || (G.manual && !G.scenes)) return; if (!below || pt < 24 || pt > 122) { alone = 0; return; } if (enemies.some(e => e.st === 'chase' && e.p.distanceTo(P.p) < 12)) return; if ((alone += dt) > due) trainScene(); return; }
  if (G.getBoss() || P.dead) { for (const e of X.list) if (e.own && enemies.includes(e)) drop_(e); return clearTrain(); } const x = X; x.t += dt;
  const g = M.g, put = f => { x.f = f; const [a, b] = TW(f, 0); g.position.set(a, -T.d - .9 + .08, b); };
  // twelve passengers, one at a time while it is still far away in the dark
  if (x.n < 12 && x.t > .3 + x.n * .16) { const i = x.n++, d = DOORS[i >> 1], k = i % 2, e = spawn('gast', ...TW(FAR + 5, 0), { raw: 1, y: FLOOR }); e.own = ride; e.seat = { t: d + (k ? 1.1 : -.5) + R() * .4, s: (k ? -.35 : .45) * x.side + (R() - .5) * .3, door: d, w: .25 + k * .75 + R() * .5, out: 0, bang: i % 3 === 0 }; e.a = R() * 6.28; x.list.push(e); }
  if (x.st === 'call') { if (below && x.t > .8) quake(.05); if (x.t > 2.4) { x.st = 'in'; x.t = 0; g.visible = true; slide(0); sfx('train', 8); } put(FAR); }
  else if (x.st === 'in') { const k = Math.min(1, x.t / 5); put(x.to + (FAR - x.to) * (1 - k) ** 2); if (below) quake(.2 * (1 - k)); if (!x.sq && k > .55) { x.sq = 1; sfx('brake', Math.abs(pt - x.f) * .5); } if (k >= 1) { x.st = 'wait'; x.t = 0; x.side = Math.sign(ps) || x.side; } }
  else if (x.st === 'wait') { if (x.t > .5 && (x.b = (x.b || 0) - dt) < 0) { x.b = .33 + R() * .3; sfx('bang', 6); } if (x.t > 2.3) { x.st = 'open'; x.t = 0; G.S.q.tag = 1; G.save(); sfx('bingbong', 4); sfx('groan', 4); } }
  else if (x.st === 'open') { slide(ease(x.t / .6)); if (x.t > 4 && (!x.list.some(e => e.own && e.st !== 'dead' && enemies.includes(e)) || x.t > 12)) { x.st = 'shut'; x.t = 0; sfx('bingbong', 8); } }
  else if (x.st === 'shut') { slide(1 - ease((x.t - 1) / .6)); if (x.t > 2.2) { x.st = 'out'; x.t = 0; sfx('train', 14); for (const e of [...x.list]) if (enemies.includes(e) && Math.abs(trenchLocal(e.p.x, e.p.z)[1]) < 1.45) { if (e.st !== 'dead') e.own = null; drop_(e); } } }
  else { put(x.to + Math.min(FAR - x.to, x.t * x.t * 2.6)); if (x.f >= FAR) return clearTrain(); }
  if (g.visible && x.st !== 'in' && x.st !== 'out') for (const e of x.list) if (!e.own && e.st !== 'dead') { const [t, s] = trenchLocal(e.p.x, e.p.z), m = HALF + .42; if (s * x.side < m && s * x.side > -m && t > x.f - .3 && t < x.f + LEN + .3) [e.p.x, e.p.z] = TW(t, x.side * m); }
  // nobody walks through it, and whoever stands on the track when it comes is thrown up on the platform
  if (g.visible && P.p.y < -2 && Math.abs(ps) < HALF + .36 && pt > x.f - .5 && pt < x.f + LEN) { const s = (Math.sign(ps) || x.side), on = P.p.y < -4.8 || x.st === 'in' || x.st === 'out', [a, b] = TW(pt, s * (on ? 2.1 : HALF + .37)); if ((x.st === 'in' || x.st === 'out') && Math.abs(ps) < 1.3 && !x.hit) { x.hit = true; quake(.7); hurtPlayer(3, P.p.clone().add(P.p.clone().sub(new THREE.Vector3(a, P.p.y, b)))); } P.p.x = a; P.p.z = b; }
}
