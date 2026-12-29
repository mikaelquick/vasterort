// The living animals: a few ordinary gulls that hang about where gulls like to be, and once in a blue moon a rat. Nobody is hurt by them and they only exist while you are close.
import { sank } from './hojd.js';
import * as THREE from 'three';
import { G, P, scene, enemies } from './game.js';
import { collide, groundY, rayWalls, isFree } from './world.js';
import { gull, rat, animate, figure, retire } from './characters.js';
import { lane } from './around.js';
import { sfx } from './audio.js';
import { spook } from './tillfallen.js';
const R = Math.random, turn = (a, b) => { let d = (b - a) % 6.2832; if (d > Math.PI) d -= 6.2832; if (d < -Math.PI) d += 6.2832; return d; }, V = new THREE.Vector3();
// where gulls like to be: [x, z, how far they spread, chance that they are there when you come]. The fountains get theirs from the map
const HAUNTS = [[-30, -34, 6, .12], [-6, -106, 6, .12], [-90, -100, 8, .1], [72, 182, 6, .1], [-130, -14, 8, .08], [140, 158, 8, .08], [-16, 92, 7, .08], [110, -180, 9, .08]].map(([x, z, r, k]) => ({ x, z, r, k, near: false }));
export const wild = { gulls: [], rat: null, haunts: HAUNTS }; let look = 0, ratT = 40;
export function buildWild(W) { W.fountains.forEach((f, i) => HAUNTS.unshift({ x: f.x, z: f.z, r: f.R + 3, rim: f.R - .17, k: i ? .16 : .3, near: false })); }
const drop = o => { scene.remove(o.r.root); if (o.r.key) return retire(o.r); o.r.root.traverse(m => { if (m.isMesh && m.material.vertexColors) { m.geometry.dispose(); m.material.dispose(); } }); };
export function clearWild() { for (const g of wild.gulls) drop(g); wild.gulls.length = 0; if (wild.rat) drop(wild.rat); wild.rat = null; for (const h of HAUNTS) h.near = false; look = 0; ratT = 40; }
// they are made while the game loads and used again and again: made as they landed they cost five thousandths of a second, just as you came running
const mas = () => figure('tam', () => gull(1)); let ready = [];
export const warmWild = () => { ready = Array.from({ length: 5 }, mas); for (const r of ready) { r.root.position.copy(P.p); scene.add(r.root); } }, coolWild = () => { for (const r of ready) { scene.remove(r.root); retire(r); } ready = []; };
export function land(h, n = 2 + (R() * 4 | 0)) {
  for (let i = 0; i < n; i++) { let x, z, y = 0, rim = false; for (let k = 0; k < 12; k++) { const a = R() * 6.283; rim = !!h.rim && R() < .4; const d = rim ? h.rim : (h.rim ? h.rim + 1 : 0) + R() * (h.r - (h.rim || 0)); x = h.x + Math.cos(a) * d; z = h.z + Math.sin(a) * d; y = rim ? groundY(x, z) + .6 : groundY(x, z); if ((rim || isFree(x, z, .35)) && !wild.gulls.some(g => Math.hypot(g.p.x - x, g.p.z - z) < .9)) break; x = null; } if (x === null) continue;
    const r = mas(); scene.add(r.root); wild.gulls.push({ r, h, rim, p: new THREE.Vector3(x, y, z), v: new THREE.Vector3(), a: R() * 6.283, st: 'stand', t: R() * 4, sp: 0, peck: 0, want: R() * 6.283, up: 0, fear: -1 }); }
}
const flush = (g, d) => { if (g.st !== 'fly' && g.fear < 0) g.fear = d; };
// a bang, a shot or a blow nearby
export function startle(r) { spook(r); if (r < 14) return; for (const g of wild.gulls) if (g.p.distanceTo(P.p) < r) flush(g, R() * .4); if (wild.rat && wild.rat.p.distanceTo(P.p) < r) wild.rat.wait = 0; }
function updGulls(dt, out) {
  if ((look -= dt) < 0) { look = .5; for (const h of HAUNTS) { const d = Math.hypot(h.x - P.p.x, h.z - P.p.z); if (h.near) { if (d > 75) h.near = false; } else if (d < 52 && out) { h.near = true; if (!wild.gulls.length && R() < h.k * (G.dawn > .4 ? 1.5 : 1)) land(h); } } }
  for (let i = wild.gulls.length - 1; i >= 0; i--) {
    const g = wild.gulls[i], d = Math.hypot(g.p.x - P.p.x, g.p.z - P.p.z); if (d > 80 || (g.up > 14 && d > 30) || g.up > 25) { drop(g); wild.gulls.splice(i, 1); continue; }
    let flap = 0, sit = 0, pitch = 0, bank = 0;
    if (g.st === 'stand') {
      sit = 1; g.t -= dt; if (d < (P.crouch ? 2.6 : P.sprint ? 8.5 : 5.5) && G.mode === 'play') { flush(g, R() * .15); for (const o of wild.gulls) if (o !== g && o.h === g.h) flush(o, .1 + R() * .7); } else if (enemies.some(e => e.st !== 'dead' && e.st !== 'idle' && Math.abs(e.p.x - g.p.x) + Math.abs(e.p.z - g.p.z) < 5)) flush(g, R() * .3);
      if (g.fear >= 0 && (g.fear -= dt) < 0) { g.st = 'fly'; g.up = 0; const a = Math.atan2(g.p.x - P.p.x, g.p.z - P.p.z) + (R() - .5) * 1.3; g.dir = a; g.spin = R() < .5 ? -1 : 1; g.v.set(Math.sin(a) * 3, 4.5, Math.cos(a) * 3); if (R() < .6) sfx('gull', d + 5); }
      if (g.t < 0) { g.t = 1 + R() * 4; const q = R(); g.sp = 0; if (q < .35 && !g.rim) { g.sp = .55; g.want = g.a + (R() - .5) * 2.4; g.t = .6 + R() * 1.4; } else if (q < .6) g.peck = g.rim ? 0 : 1.1; else g.want = g.a + (R() - .5) * 2; }
      if (g.sp) { V.copy(g.p); V.x += Math.sin(g.a) * g.sp * dt; V.z += Math.cos(g.a) * g.sp * dt; if (collide(V, .3)) g.sp = 0; else { g.p.x = V.x; g.p.z = V.z; g.p.y = groundY(V.x, V.z); } } g.peck = Math.max(0, g.peck - dt); pitch = g.peck > 0 ? .34 * Math.abs(Math.sin(g.peck * 5.7)) : 0;
    } else { // up over the roofs in a wide bend, and gone
      g.up += dt; flap = g.up < 2.5 || Math.sin(g.up * 2.1 + g.dir) > .1 ? 1.3 : .15; g.dir += g.spin * dt * (g.up < 1.5 ? .1 : .28); const s = 8.5; V.set(Math.sin(g.dir) * s, g.p.y < 15 ? 4.2 : .4, Math.cos(g.dir) * s); g.v.lerp(V, 1 - Math.exp(-dt * 2.2)); g.p.addScaledVector(g.v, dt); collide(g.p, .4, true); g.want = Math.atan2(g.v.x, g.v.z); bank = -g.spin * Math.min(.35, g.up * .1); pitch = -.3 * Math.max(0, 1 - g.up / 3);
    }
    g.a += turn(g.a, g.want) * Math.min(1, dt * (sit ? 3 : 7)); g.r.root.position.copy(g.p); g.r.root.rotation.y = g.a; if (sit && g.sp) g.r.root.position.y += Math.abs(Math.sin(G.t * 11)) * .025; animate(g.r, { speed: 0, dt, flap, sit, pitch, bank });
  }
}
// from one corner you cannot see to another, along the way in front of you
export function sendRat(sure) {
  const c = G.cam.position, seen = (x, y, z) => rayWalls(c.x, c.y, c.z, x, y + .3, z) === 1, f = Math.atan2(P.p.x - c.x, P.p.z - c.z);
  for (let i = 0; i < 40; i++) {
    const a = f + (R() - .5) * 1.8, d = 7 + R() * 9, x = P.p.x + Math.sin(a) * d, z = P.p.z + Math.cos(a) * d, y = groundY(x, z, P.p.y); if (Math.abs(y - P.p.y) > 1 || !isFree(x, z, .25) || !seen(x, y, z)) continue; const b = f + 1.571 + (R() - .5) * 1.2, m = new THREE.Vector3(x, y, z), reach = s => { for (let q = 2; q < 26; q += 1) { const X = x + Math.sin(b) * q * s, Z = z + Math.cos(b) * q * s, Y = groundY(X, Z, y); if (Math.abs(Y - y) > .2) return null; const e = new THREE.Vector3(X, Y, Z); if (!lane(m, e, .15, 0)) return null; if (!seen(X, Y, Z)) return e; } return null; };
    const A = reach(1), B = reach(-1); if (!A || !B) continue; const r = rat(); scene.add(r.root); wild.rat = { r, p: R() < .5 ? A : B, a: 0, wait: 0, t: 0, stop: 1.2 + R() }; wild.rat.to = wild.rat.p === A ? B : A; wild.rat.a = Math.atan2(wild.rat.to.x - wild.rat.p.x, wild.rat.to.z - wild.rat.p.z); return true;
  } return false;
}
function updRat(dt) {
  const o = wild.rat; if (!o) { if ((ratT -= dt) < 0) { ratT = 30; if (!P.room && !enemies.some(e => e.st === 'chase') && R() < .012) sendRat() || (ratT = 5); } return; }
  const dx = o.to.x - o.p.x, dz = o.to.z - o.p.z, l = Math.hypot(dx, dz), d = o.p.distanceTo(P.p); o.t += dt; if (l < .15 || o.t > 20 || d > 45) { drop(o); wild.rat = null; return; }
  if (o.wait > 0) o.wait = d < 4 ? 0 : o.wait - dt; else if ((o.stop -= dt) < 0) { o.stop = 1.4 + R() * 2; if (d > 5) o.wait = .5 + R() * 1.1; }
  const s = o.wait > 0 ? 0 : Math.min(l, 4.6 * dt), up = o.r.up += ((o.wait > 0 ? 1 : 0) - o.r.up) * Math.min(1, dt * 9); o.p.x += dx / l * s; o.p.z += dz / l * s; o.r.root.position.copy(o.p); o.r.root.rotation.y = o.a + (s ? Math.sin(o.t * 9) * .12 : Math.sin(o.t * 2.2) * .3); o.r.body.rotation.x = -up * .75; o.r.body.position.y = .085 + up * .05 + (s ? Math.abs(Math.sin(o.t * 26)) * .025 : 0); o.r.tail.forEach((q, i) => q.rotation.y = Math.sin(o.t * (s ? 14 : 3) - i * .9) * .3);
}
export function updWild(dt) { const out = G.mode !== 'title' && !P.room && P.p.y - sank(P.p.x, P.p.z) > -1 && G.zoneOf(P.p) === 'out'; updGulls(dt, out); updRat(dt); }
