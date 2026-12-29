// Things you may see once in an evening, or never. They mean nothing and nobody explains them.
// The man on the roofs: in uniform, bent double along the edge, far off. He stops and looks at you through his glasses, and when you look back he is gone.
// The trolley: comes rolling out from behind a corner with nobody holding it.
import * as THREE from 'three';
import { G, P, scene, enemies } from './game.js';
import { collide, groundY, rayWalls, isFree, inPoly } from './world.js';
import { spanare, vagn, animate } from './characters.js';
import { roofLift, sank } from './hojd.js';
import { TRAPPAN } from './torget.js';
import { lane } from './around.js';
import { sfx } from './audio.js';
const R = Math.random, turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), V = new THREE.Vector3(), HOME = 1.5, IN = 7;
export const odd = { man: null, cart: null, wait: 150, last: '' };
const gone = o => { scene.remove(o.r.root); o.r.root.traverse(m => { if (m.isMesh) { m.geometry.dispose(); m.material.dispose(); } }); };
export function clearOdd() { if (odd.man) gone(odd.man); if (odd.cart) gone(odd.cart); odd.man = odd.cart = null; odd.wait = 120 + R() * 200; }
// flat roofs with an edge long enough to walk along: [house, height, where the walk starts, which way, length, which way is in]
let edges = null; export function roofEdges() {
  if (edges) return edges;
  const L = [], B = G.W.map.buildings; for (const b of B) {
    if (b.h < 5 || b.h > 22 || b.tile || b.id === TRAPPAN || ['log', 'church', 'pink'].includes(b.s)) continue; const Q = b.p, y = b.h + roofLift(b.id), over = B.filter(o => o !== b && o.h > b.h - 1);
    Q.forEach((a, i) => { const q = Q[(i + 1) % Q.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]); if (l < 13) return; const u = [(q[0] - a[0]) / l, (q[1] - a[1]) / l]; let n = [-u[1], u[0]]; if (!inPoly((a[0] + q[0]) / 2 + n[0], (a[1] + q[1]) / 2 + n[1], Q)) n = [-n[0], -n[1]];
      const at = (t, k) => [a[0] + u[0] * t + n[0] * k, a[1] + u[1] * t + n[1] * k]; for (let t = 1.5; t < l - 1; t += 1.5) for (const k of [HOME, IN / 2, IN]) { const [x, z] = at(t, k); if (!inPoly(x, z, Q) || over.some(o => inPoly(x, z, o.p))) return; } L.push({ id: b.id, y: y - .28, l, at, n }); });
  } return edges = L;
}
export function sendMan(sure) {
  const c = G.cam.position, f = Math.atan2(P.p.x - c.x, P.p.z - c.z), L = []; for (const E of edges || roofEdges()) for (let t = 3; t < E.l - 3; t += 4) { const [x, z] = E.at(t, HOME), d = Math.hypot(x - P.p.x, z - P.p.z); if (d < 24 || d > 72 || Math.abs(turn(f, Math.atan2(x - P.p.x, z - P.p.z))) > (sure ? 3.2 : .8) || rayWalls(c.x, c.y, c.z, x, E.y + 1.2, z) < 1) continue; const o = (P.p.x - x) * E.n[0] + (P.p.z - z) * E.n[1]; if (o < -d * .3) L.push([E, t]); }
  if (!L.length) return false; const [E, t] = L[R() * L.length | 0], s = t > E.l / 2 ? -1 : 1, far = Math.min(6 + R() * 9, s > 0 ? E.l - 2 - t : t - 2), [x, z] = E.at(t, IN), r = spanare(); scene.add(r.root);
  odd.man = { r, E, s, p: new THREE.Vector3(x, E.y, z), t, k: IN, st: 'in', T: 0, to: t + s * far, wait: 0, stop: 1.2 + R() * 2, seen: 0, a: Math.atan2(-E.n[0], -E.n[1]), sp: 0 }; odd.last = 'man'; return true;
}
export const spook = r => { const m = odd.man; if (m && m.st !== 'out' && r > 13 && m.p.distanceTo(P.p) < r * 2.4) flee(m); };
function flee(m) { m.st = 'out'; m.wait = .22 + R() * .2; m.run = 1; }
function updMan(dt) {
  const m = odd.man, E = m.E; m.T += dt; const c = G.cam, d = Math.hypot(m.p.x - P.p.x, m.p.z - P.p.z); let go = 0, look = null, kneel = 0;
  if (m.st !== 'out' && m.k < 3) { // is he found out? In the middle of the picture for a moment, sooner through a sight
    V.set(m.p.x, m.p.y + 1, m.p.z).project(c); const on = V.z < 1 && Math.hypot(V.x * c.aspect, V.y) < (G.aiming ? .22 : .2); m.seen = on && G.mode === 'play' ? m.seen + dt : Math.max(0, m.seen - dt); if (m.seen > (G.aiming ? .35 : 1.5) || d < 15) flee(m);
  }
  if (m.wait > 0) { m.wait -= dt; look = Math.atan2(P.p.x - m.p.x, P.p.z - m.p.z); kneel = m.st === 'on'; }
  else if (m.st === 'in') { m.k -= 2 * dt; go = 2; look = Math.atan2(-E.n[0], -E.n[1]); if (m.k <= HOME) { m.k = HOME; m.st = 'on'; m.wait = 1 + R(); } }
  else if (m.st === 'on') { m.t += m.s * 1.9 * dt; go = 1.9; const [x, z] = E.at(m.t + m.s, HOME); look = Math.atan2(x - m.p.x, z - m.p.z); if ((m.stop -= dt) < 0) { m.stop = 2 + R() * 2.5; m.wait = 1.4 + R() * 2; } if ((m.to - m.t) * m.s <= 0) { m.st = 'out'; m.wait = .8; } }
  else { const v = m.run ? 5.6 : 2.4; m.k += v * dt; go = v; look = Math.atan2(E.n[0], E.n[1]); if (m.k >= IN) { gone(m); odd.man = null; return; } }
  const [x, z] = E.at(m.t, m.k); m.p.set(x, E.y, z); m.a += turn(m.a, look) * Math.min(1, dt * 9); m.sp += (go - m.sp) * Math.min(1, dt * 10); m.glas = (m.glas || 0) + ((kneel ? 1 : 0) - (m.glas || 0)) * Math.min(1, dt * 9);
  m.r.root.position.copy(m.p); m.r.root.rotation.y = m.a; animate(m.r, { speed: m.sp, dt, t: G.t, crouch: !m.run || m.wait > 0 }); if (m.glas > .02) { const q = m.glas; for (const [a, s] of [[m.r.aR, -1], [m.r.aL, 1]]) { a.rotation.set(a.rotation.x * (1 - q) - 1.35 * q, 0, -s * .38 * q); a.f.rotation.x = a.f.rotation.x * (1 - q) - 1.5 * q; } } m.r.glas.visible = m.glas > .5; m.r.head.rotation.x = -.12;
}
// ---- the trolley
export function sendCart(sure) {
  const c = G.cam.position, f = Math.atan2(P.p.x - c.x, P.p.z - c.z), hid = (x, y, z) => rayWalls(c.x, c.y, c.z, x, y + .8, z) < 1;
  for (let i = 0; i < 50; i++) {
    const a = f + (R() - .5) * 1.5, d = 9 + R() * 13, x = P.p.x + Math.sin(a) * d, z = P.p.z + Math.cos(a) * d, y = groundY(x, z, P.p.y); if (Math.abs(y - P.p.y) > .6 || !isFree(x, z, .7) || hid(x, y, z)) continue; const m = new THREE.Vector3(x, y, z), b = f + 1.571 * (R() < .5 ? 1 : -1) + (R() - .5) * .9;
    for (let q = 3; q < 22; q++) { const X = x + Math.sin(b) * q, Z = z + Math.cos(b) * q, Y = groundY(X, Z, y); if (Math.abs(Y - y) > .4) break; const e = new THREE.Vector3(X, Y, Z); if (!lane(m, e, .6, 0)) break; if (!hid(X, Y, Z)) continue; const r = vagn(), A = Math.atan2(x - X, z - Z), v = 2.1 + Math.sqrt(q) * .42; scene.add(r.root); odd.cart = { r, p: e, v: new THREE.Vector3(Math.sin(A) * v, 0, Math.cos(A) * v), a: A, w: 0, T: 0, s: 0 }; odd.last = 'cart'; return true; }
  } return false;
}
function updCart(dt) {
  const o = odd.cart, d = Math.hypot(o.p.x - P.p.x, o.p.z - P.p.z); o.T += dt; if (d > 60 || (o.T > 40 && d > 26)) { gone(o); odd.cart = null; return; }
  if (d < .95 && Math.abs(o.p.y - P.p.y) < 1 && !P.jump) { const k = Math.max(1, Math.hypot(P.v.x, P.v.z)), nx = (o.p.x - P.p.x) / (d || 1), nz = (o.p.z - P.p.z) / (d || 1); if (P.v.x * nx + P.v.z * nz > .5) { o.v.set(nx * k * 1.15, 0, nz * k * 1.15); o.w = (R() - .5) * k; if (k > 4) sfx('vagn', 0, 1); } } // run into it and off it goes
  const v = Math.hypot(o.v.x, o.v.z); if (v < .06) { o.v.set(0, 0, 0); return; } const w = Math.max(0, 1 - dt * (.16 + .25 / v)); o.v.multiplyScalar(w); o.p.x += o.v.x * dt; o.p.z += o.v.z * dt; V.copy(o.p); if (collide(o.p, .45)) { const nx = o.p.x - V.x, nz = o.p.z - V.z, l = Math.hypot(nx, nz) || 1, k = (o.v.x * nx + o.v.z * nz) / l; if (k < 0) { o.v.x -= nx / l * k * 1.35; o.v.z -= nz / l * k * 1.35; o.w = (R() - .5) * 2; if (k < -.7) sfx('vagn', d, 1); } }
  const y = groundY(o.p.x, o.p.z, o.p.y); if (y < o.p.y - .5) { o.v.multiplyScalar(0); } o.p.y += (y - o.p.y) * Math.min(1, dt * 15); o.w *= 1 - Math.min(1, dt * .9); o.a += (o.w + turn(o.a, Math.atan2(o.v.x, o.v.z)) * .8) * dt; if ((o.s -= dt * v) < 0) { o.s = 1.25; sfx('vagn', d); } o.r.root.position.copy(o.p); o.r.root.rotation.set(Math.sin(o.T * 31) * .006 * v, o.a, Math.sin(o.T * 27) * .006 * v);
}
// quiet, outdoors, nobody after him, and then only now and again
export function updOdd(dt) {
  if (odd.man) updMan(dt); if (odd.cart) updCart(dt); if (G.mode !== 'play' || G.hunt || odd.man || odd.cart) return; if ((odd.wait -= dt) > 0) return;
  odd.wait = 9; if (P.room || P.dead || P.p.y - sank(P.p.x, P.p.z) < -1 || G.zoneOf(P.p) !== 'out' || !G.S.q.met || enemies.some(e => e.st === 'chase' && e.p.distanceTo(P.p) < 50) || R() > .12) return;
  if ((R() < .72 && odd.last !== 'man') || odd.last === 'cart' ? sendMan() : sendCart()) odd.wait = 420 + R() * 500;
}
