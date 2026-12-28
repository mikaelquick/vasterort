// The board is at home, behind its door in the long house on Vittangigatan. Nothing is seen of it until you come too near: two blows from the inside, the door shakes, and out through door and wall it comes.
// The first time that is the first picture of its entrance. If you die it is at home again and the wall is whole.
import * as THREE from 'three';
import MAP from '../data/map.json';
import { sketch, rng } from './textures.js';
import { groundY, rayWalls, Batch } from './world.js';
import { LANGA, doors } from './vittangi.js';
import { animate } from './characters.js';
import { G, P, burst } from './game.js';
import { announce, unseen } from './film.js';
import { sfx } from './audio.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), R = Math.random, sm = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
export const NEAR = 11, SNEAK = 5.5, KNOCK = .75, BREAK = .3, OUT = .5; let D = null, leaf, hole, fly = null;
// ---- the door that comes loose, and the hole it leaves. Both are out of sight until they are needed
export function buildPorten(scene) {
  const l = doors(MAP.buildings.find(b => b.id === LANGA).p).map(q => [Math.hypot(q[0] + 121.6, q[1] - 69.4), q]).sort((a, b) => a[0] - b[0])[0][1], [x, z, nx, nz] = l, r = rng(612), M = new THREE.MeshLambertMaterial({ vertexColors: true, map: sketch() });
  D = { x, z, nx, nz, a: Math.atan2(nx, nz), y: groundY(x + nx, z + nz) }; const A = new Batch(), H = new Batch(), wood = [.5, .25, .13], dark = [.03, .025, .035];
  for (let i = 0; i < 6; i++) A.box(-.625 + i * .25, 1.18, 0, .24, 2.35, .09, 0, wood.map(v => v * (.85 + r() * .3))); A.box(.18, 1.55, .02, .72, 1.05, .09, 0, [.12, .16, .2]); A.box(-.45, 1.05, .08, .06, .34, .06, 0, [.8, .74, .5]);
  leaf = A.mesh(M); const edge = [[-1.35, 0], [-1.5, .7], [-1.2, 1.2], [-1.75, 1.9], [-1.95, 2.5], [-1.5, 2.9], [-1.15, 3.35], [-.6, 3.3], [-.25, 3.85], [.35, 3.7], [.7, 3.4], [1.3, 3.3], [1.6, 2.8], [1.95, 2.4], [1.6, 1.8], [1.3, 1.3], [1.55, .6], [1.3, 0]];
  const flat = (k, y, z, c) => H.geom(new THREE.ShapeGeometry(new THREE.Shape(edge.map(([u, v]) => new THREE.Vector2(u * k, v ? v * k - y : 0)))).toNonIndexed(), new THREE.Matrix4().makeTranslation(0, 0, z), c); flat(1.1, .1, .03, [.72, .62, .5]); flat(1, 0, .05, dark);
  for (const [u, v] of edge) if (v > .3) H.box(u * 1.03, v * 1.02, .1, .2 + r() * .22, .14 + r() * .16, .16, r() * .5, r() < .5 ? [.55, .3, .22] : [.66, .56, .44], 1, 0, r() * 3); // bricks that stick out
  for (let i = 0; i < 16; i++) { const s = r() < .5 ? -1 : 1, q = .14 + r() * .3; H.box(s * (.9 + r() * 1.5), q * .3, .5 + r() * 2.2, q * 1.5, q, q, r() * 3, r() < .6 ? [.55, .3, .22] : [.66, .56, .44], 1, 0, r() * .5); }
  hole = H.mesh(M); for (const m of [leaf, hole]) { m.position.set(x, D.y, z); m.rotation.y = D.a; m.visible = false; m.matrixAutoUpdate = true; scene.add(m); }
}
const out = (n, y = 0) => V(D.x + D.nx * n, D.y + y, D.z + D.nz * n);
const whole = on => { fly = null; leaf.visible = false; hole.visible = !on; leaf.position.copy(out(.06, .12)); leaf.rotation.set(0, D.a, 0); };
export const broken = () => hole.visible;
// a new start: the hole is there if he is dead already
export const nyPort = dead => whole(!dead);
// e.gom: 1 waits, 2 knocks, 3 the picture is about to begin, 4 on its way out
export function gomma(e) { whole(true); e.gom = 1; e.gone = 1; e.lurk = 1; e.gt0 = 0; e.p.copy(out(-4)); e.a = D.a; e.r.root.visible = false; e.r.root.position.copy(e.p); }
function klar(e) { e.gom = 0; e.gone = 0; e.lurk = 0; e.p.copy(e.home).y = groundY(e.home.x, e.home.z, D.y); e.r.root.visible = true; e.r.root.position.copy(e.p); if (!hole.visible) krasch(e); }
// at once, without any of it: for the checks, and when the picture is skipped
export function slappUt(e) { if (e.gom) klar(e); }
function krasch(e) {
  hole.visible = leaf.visible = true; fly = { t: 0, v: V(D.nx * 8 + D.nz * 2.4, 4.6, D.nz * 8 - D.nx * 2.4) }; sfx('burst'); sfx('bang'); sfx('glass'); sfx('thud'); sfx('roar'); G.quake(1.2);
  for (let i = 0; i < 12; i++) { const p = out(.4, .4 + R() * 3); p.x += D.nz * (R() - .5) * 3; p.z -= D.nx * (R() - .5) * 3; burst(p, 5, i % 3 ? '#a08a68' : '#7a3a22', 7, .16, 3.4, 1.1, 6); } burst(out(.6, 1.4), 30, '#8a8074', 5, .3, 1.6, 1.4, 1.5);
}
// where he is so long after the wall gave way: a leap out on the slabs
function ur(e, t, dt) { const k = Math.min(1, t / OUT), n = -2 + (Math.hypot(e.home.x - D.x, e.home.z - D.z) + 2) * (1 - (1 - k) ** 2); e.p.set(D.x + D.nx * n, 0, D.z + D.nz * n); if (k > .8) e.p.lerp(V(e.home.x, 0, e.home.z), (k - .8) * 5); e.p.y = D.y + Math.sin(k * Math.PI) * .5; e.r.root.visible = true; e.r.root.position.copy(e.p); animate(e.r, { speed: k < 1 ? 7 : 0, dt, wind: 1 - sm((t - OUT) / .25), jaw: .7 * (1 - sm((t - .7) / .3)), zombie: true, combo: 3 }); e.r.dirty = true; return k; }
export function updPorten(dt) {
  if (!fly) return; fly.t += dt; const p = leaf.position; fly.v.y -= 14 * dt; p.addScaledVector(fly.v, dt); leaf.rotation.x += dt * 5; leaf.rotation.z += dt * 2; const g = groundY(p.x, p.z, D.y) + .07;
  if (rayWalls(p.x, p.y + .4, p.z, p.x + fly.v.x * .06, p.y + .4, p.z + fly.v.z * .06) < 1) fly.v.x = fly.v.z = 0; if (p.y < g && fly.v.y < 0) { p.y = g; leaf.rotation.set(-Math.PI / 2, D.a + .7, 0, 'YXZ'); fly = null; sfx('thud', 6); burst(p, 8, '#8a7a68', 3, .12, 1.6, .8, 3); }
}
function knock(t0, t) { for (const s of [0, .36]) if (t0 <= s && t > s) { sfx('bang'); sfx('thud'); G.quake(.35 + s * .5); burst(out(.25, 2.3), 10, '#a89878', 2.4, .12, 1, .9, 4); } leaf.visible = true; const q = t < .36 ? t : t - .36, w = Math.exp(-q * 9); leaf.position.copy(out(.07 + .16 * w, .12)); leaf.rotation.set(.07 * w, D.a + Math.sin(t * 70) * .03 * w, Math.sin(t * 55) * .02 * w); }
// true as long as he is not out on the street yet
export function porten(e, dt) {
  if (!e.gom) return false; e.gone = 1; e.r.root.visible = false; if (G.mode !== 'play') return true; const t0 = e.gt0, t = e.gt0 += dt;
  if (e.gom === 1) { e.gt0 = 0; const x = P.p.x - D.x, z = P.p.z - D.z, far = Math.hypot(x, z); if (P.dead || P.hid || P.room || P.grab || Math.abs(P.p.y - D.y) > 3 || far > (P.crouch ? SNEAK : NEAR) || x * D.nx + z * D.nz < 0) return true; e.gom = 2; e.gt0 = 0; knock(0, 1e-4); return true; }
  if (e.gom === 2) { knock(t0 || 1e-3, t); if (t < KNOCK) return true; e.gt0 = 0; if (unseen(e)) { e.gom = 3; announce(e, true); } else { e.gom = 4; krasch(e); } return true; }
  if (e.gom === 3) { if (t > 1.2) { e.gom = 4; e.gt0 = 0; krasch(e); } return true; } // you were in the air or in somebody's arms: he does not wait for that
  const k = ur(e, t, dt); if (k < 1) return true; klar(e); G.quake(.6); sfx('thud'); e.a = D.a; e.st = 'chase'; e.det = 1; e.lost = 0; e.see = true; e.last = P.p.clone(); e.cd = .9; return false;
}
// the first picture: from the street, with the door in the middle of it
export function portFilm(F, dt) {
  const e = F.e, t = F.t; if (t < BREAK) { e.r.root.visible = false; } else { if (!hole.visible) krasch(e); const k = ur(e, t - BREAK, dt); if (k === 1 && !F.land) { F.land = 1; F.shake = .5; sfx('thud'); burst(e.p.clone().setY(e.p.y + .1), 16, '#8a8c94', 4, .13, 2, 1, 4); } const q = sm((t - BREAK - OUT) / .5); e.a = D.a + Math.atan2(Math.sin(F.to - D.a), Math.cos(F.to - D.a)) * q; e.r.root.rotation.y = e.a; }
  const c = out(8.4, 1.1); c.x += D.nz * F.side * 1.9; c.z -= D.nx * F.side * 1.9; c.y = Math.max(c.y, groundY(c.x, c.z, D.y) + .6); return [c, out(1.4, 1.5 + .7 * sm((t - BREAK) / .5)), 58];
}
export const portDor = () => D;
