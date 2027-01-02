// You are in a shop and the dead who are after you stand in the street: they line up along the window, press their hands and their faces against the glass and want in. Everybody has a place of his own there, so nobody stands inside anybody else. When there is no more room along the glass they stand in the gaps behind, and further back again. Who hammers on the door, and how long it holds, is in game.js (bang).
import * as THREE from 'three';
import { G, P, angd, sfx_ as sfx } from './game.js';
import { groundY, collide } from './world.js';
import { METRO } from './metro.js';
import { roomWorld } from './rooms.js';
import { reach } from './characters.js';
const R_ = Math.random, WIDE = 1.04, ROWS = [.5, 1.52, 2.55, 3.6, 4.65], NEAR = 16, T = new THREE.Vector3(), q0 = new THREE.Vector3();
// which part of the wall is window, along it from the middle of the door (see gapsOf in rooms.js)
const pane = R => R.logo === 'tegel' /* brick and a door of oak */ ? [-1.6, 1.6] : R.kind !== 'shop' || !R.logo || R.b === METRO && !R.glas ? [-R.dw / 2 - 1.1, R.dw / 2 + 1.1] : R.glas ? [R.glas[0] - R.t, R.glas[1] - R.t] : R.also ? [-2.95, 2.95] : R.lo ? [R.lo, R.hi] : [-(R.w - .3) / 2, (R.w - .3) / 2];
function places(R) {
  if (R.platser) return R.platser; const [a, b] = pane(R), n = Math.max(2, Math.floor((b - a) / WIDE)), L = [], glass = R.kind === 'shop';
  ROWS.forEach((out, row) => { for (let i = 0; i < n - row % 2; i++) { const u = (a + b) / 2 + (i - (n - 1 - row % 2) / 2) * WIDE, [x, z] = roomWorld(R, u, -out), y = groundY(x, z, R.y0 || 0); q0.set(x, y, z); q0.me = 0; collide(q0, .42, false, 1); if (Math.hypot(q0.x - x, q0.z - z) > .16 || Math.abs(y - (R.y0 || 0)) > .5) continue; L.push({ R, x: q0.x, y, z: q0.z, u, row, e: null, hand: row === 0 && (glass || Math.abs(u) < R.dw / 2) }); } });
  return R.platser = L;
}
const mine = s => s.e && s.e.gl === s && s.e.st === 'chase' ? s.e : null, can = e => !e.gun && !e.mini && !e.boss && !e.own && !['hund', 'jatte', 'mas', 'plank', 'krypa'].includes(e.kind);
// where he is to stand, or null when the glass is nothing for him
export function platsen(e, dt) {
  const R = P.room; if (!R || R.broken || e.room || !can(e) || Math.abs(P.p.y - e.p.y) > 2.5 || Math.hypot(R.x - e.p.x, R.z - e.p.z) > NEAR + Math.abs(R.hi || 3)) { e.gl = null; return null; }
  if (e.gl && (e.gl.R !== R || e.gl.e !== e)) e.gl = null; if (e.gl && e.gl.row && (e.glt = (e.glt ?? .6) - dt) < 0) { e.glt = .5 + R_() * .5; const s = best(e, R, e.gl.row); if (s) { e.gl.e = null; s.e = e; e.gl = s; } } // somebody in front has gone: up to the glass
  if (!e.gl) { const s = best(e, R, 9); if (!s) return null; s.e = e; e.gl = s; e.glt = .6; } return e.gl;
}
function best(e, R, under) { let b = null, m = 1e9; for (const s of places(R)) { if (s.row >= under || mine(s)) continue; const d = Math.hypot(s.x - e.p.x, s.z - e.p.z) + s.row * 7; if (d < m) { m = d; b = s; } } return b; }
// the last steps, and then still. Gives how fast he goes
export function tillRutan(e, s, dt) {
  const dx = s.x - e.p.x, dz = s.z - e.p.z, d = Math.hypot(dx, dz), R = s.R; e.gp = d < .42 ? 1 : 0; if (d > .42) { e.a += angd(e.a, Math.atan2(dx, dz) + (e.stuck > 0 ? e.side * .6 : 0)) * Math.min(1, dt * 9); return Math.min(e.sp, 1.2 + d * 3); }
  e.stuck = 0; const k = Math.min(1, dt * 5); e.p.x += dx * k; e.p.z += dz * k; e.a += angd(e.a, Math.atan2(-R.nx, -R.nz)) * Math.min(1, dt * 7); return 0;
}
// both palms and the forehead on the glass. Now and then he lifts a hand and slaps it, and he follows you with his eyes. After animate()
export function motGlaset(e, dt) {
  const on = e.gp && e.gl && e.st === 'chase' && !e.room && P.room === e.gl.R ? 1 : 0, w = e.gw = (e.gw || 0) + (on - (e.gw || 0)) * Math.min(1, dt * 7); if (w < .02) { if (e.gw) { e.gw = 0; const r = e.r; r.torso.rotation.z = r.head.rotation.z = r.head.rotation.y = 0; } return; }
  const r = e.r, s = e.gl, id = e.glid ??= R_() * 9, t = G.t + id, to = Math.max(-.9, Math.min(.9, angd(e.a, Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z)))), sway = Math.sin(t * 1.3) * .05 + Math.sin(t * 2.9) * .03, B = r.torso.rotation;
  if (on && s.hand && !(e.ba > 0) && (e.slag = (e.slag ?? 1 + R_() * 3) - dt) < 0) { e.slag = 1.6 + R_() * 4; e.slt = .5; e.sls = R_() < .5 ? 1 : -1; } if (e.ba > .36) { e.slt = .4; e.sls = -(e.sls || 1); } const a = e.slt > 0 ? e.slt / .5 : 0; if (e.slt > 0) { const was = e.slt; e.slt -= dt; if (was > .2 && e.slt <= .2) sfx('ruta', e.p.distanceTo(P.p)); }
  B.set(B.x + (.12 - B.x) * w, B.y * (1 - w) + to * .15 * w, sway * w); r.head.rotation.set(r.head.rotation.x * (1 - w) + (s.hand ? .1 : -.12) * w, to * .8 * w, (Math.sin(id * 5) * .32 + sway * 2) * w); if (!s.hand) { for (const [u, k] of [[r.aR, -1], [r.aL, 1]]) { u.rotation.set(u.rotation.x * (1 - w) + (-2.1 + Math.sin(t * 2.2 + k) * .25) * w, 0, u.rotation.z * (1 - w) + k * .12 * w); u.f.rotation.x = u.f.rotation.x * (1 - w) - .35 * w; } return; } // behind the others: the arms over them
  const c = r.root.scale.x || 1, far = (ROWS[0] - .07) / c; for (const [u, k] of [[r.aR, -1], [r.aL, 1]]) { const lift = a && e.sls === k ? Math.sin(Math.min(1, (1 - a) / .6) * Math.PI) : 0, y = .62 + Math.sin(id * 3 + k) * .1 + Math.sin(t * .7 + k * 2) * .05 + lift * .18, x = k * (.27 + Math.cos(id * 2 + k) * .05); reach(u, T.set(x, y, far - .06 - lift * .26), k, w); u.f.rotation.y = 0; }
}
