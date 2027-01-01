// Three more of the dead who have a place of their own and something of their own to learn. sorter.js asks here for these three.
// rulla: the old lady on Vällingbyplan with her walker in front of her. What is in the basket stops a bullet, but not over the top of it. Hit the walker and it is gone, and she lies there. spark: he comes down Ångermannagatan on an electric scooter; he cannot turn at that speed, so step aside and he comes off it.
// full: outside Baronen. He does not know himself when the next blow comes, or who gets it, and now and then he falls over.
import * as THREE from 'three';
import { G, P, scene, enemies, burst, hurtE, sfx_ as sfx } from './game.js';
import { collide, groundY, rayWalls } from './world.js';
import { human, part, animate, reach, SKINS } from './characters.js';
import { lane } from './around.js';
const R = Math.random, V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), L = (a, b, t) => a + (b - a) * t, S = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t), turn = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), rgb = h => { const q = new THREE.Color(h); return [q.r, q.g, q.b]; }, DUST = '#8a7a68', SPARKS = [3.4, 2.8, 1.6];
export const FLER = {
  rulla: { hp: 10, sp: 2.1, rad: .4, h: 1.62, rng: 1.95, dmg: 1, wind: .62, view: 20 }, spark: { hp: 6, sp: 4.3, rad: .42, h: 1.85, rng: 1.75, dmg: 2, wind: .5, view: 30 }, full: { hp: 9, sp: 2.7, rad: .42, h: 1.78, rng: 1.9, dmg: 2, wind: .6, view: 16 } };
export const HEM3 = { rulla: [[49, 111], [54, 96]], spark: [[112, -44], [82, -80]], full: [[-53, -96], [-68, -104]] };
// ---- what they have with them
const walker = b => {
  const st = rgb('#b8202c'), g = rgb('#17181c'), a = rgb('#c4cad2'); for (const s of [-1, 1]) { b.cyl(s * .24, .5, .62, .017, .017, .86, 6, st, -.2); b.cyl(s * .24, .42, .4, .017, .017, .74, 6, st, .16); b.cyl(s * .24, .9, .42, .017, .017, .34, 6, st, 1.25); b.cyl(s * .24, .97, .3, .025, .025, .15, 7, g, 1.45); for (const [z, r] of [[.72, .1], [.33, .085]]) { b.cyl(s * .24, r, z, r, r, .045, 11, g, 0, 0, Math.PI / 2); b.cyl(s * .24, r, z, r * .5, r * .5, .052, 8, a, 0, 0, Math.PI / 2); } }
  b.box(0, .6, .46, .5, .03, .22, 0, g); b.box(0, .34, .6, .44, .02, .3, 0, a); for (const y of [.42, .54]) { b.box(0, y, .76, .44, .014, .014, 0, a); for (const s of [-1, 1]) b.box(s * .22, y, .61, .014, .014, .3, 0, a); }
  b.box(-.08, .72, .63, .25, .56, .2, .06, rgb('#c89a5c')); b.box(-.08, .84, .738, .15, .12, .012, .06, rgb('#c8182c')); b.box(.12, .6, .63, .17, .36, .19, -.1, rgb('#e8e4d8')); b.cyl(.13, .86, .62, .018, .024, .36, 6, rgb('#f0eee0'), .1, 0, -.12); for (const s of [-1, 0, 1]) b.box(.16 + s * .03, 1.05, .62, .03, .2, .012, 0, rgb('#4f8a34'), 1, 0, -.2 - s * .3); b.cyl(-.13, 1.02, .62, .04, .05, .1, 8, rgb('#7a4a24')); // a paper bag, a leek and what is in the bags
};
const scooter = b => {
  const g = rgb('#15171c'), l = rgb('#7ed957'), a = rgb('#c4cad2'); b.box(0, .13, -.06, .17, .055, .72, 0, g); b.box(0, .162, -.06, .13, .012, .62, 0, l); b.box(0, .2, .36, .07, .07, .22, 0, l, 1, -.55); b.cyl(0, .66, .49, .026, .03, .98, 8, l, -.13); b.cyl(0, 1.15, .42, .017, .017, .56, 7, g, 0, 0, Math.PI / 2); for (const s of [-1, 1]) b.cyl(s * .22, 1.15, .42, .025, .025, .13, 8, a, 0, 0, Math.PI / 2); b.box(0, 1.17, .44, .09, .05, .1, 0, g);
  for (const z of [.56, -.5]) { b.cyl(0, .11, z, .11, .11, .055, 13, g, 0, 0, Math.PI / 2); b.cyl(0, .11, z, .05, .05, .062, 9, a, 0, 0, Math.PI / 2); b.box(0, .235, z, .08, .02, .2, 0, l); } };
const LAMP = [[0, .98, .52, .038, '#fff2c8', 3]];
export const MAKE3 = {
  rulla: () => { const r = human(SKINS.rulla); r.rull = part(r.root, 0, 0, 0, walker); return r; },
  spark: () => { const r = human(SKINS.spark); part(r.back, 0, .02, -.03, b => { b.box(0, -.06, -.05, .3, .4, .15, 0, rgb('#e86a1c')); b.box(0, .0, -.135, .22, .16, .03, 0, rgb('#b84a10')); }); r.sko = part(r.root, 0, 0, 0, scooter, LAMP); return r; },
  full: () => { const r = human(SKINS.full); part(r.hand, 0, -.02, .05, b => { b.cyl(0, 0, .06, .036, .036, .2, 9, rgb('#2f5a2c'), Math.PI / 2); b.cyl(0, 0, .2, .014, .034, .1, 8, rgb('#2f5a2c'), Math.PI / 2); b.cyl(0, 0, .26, .015, .015, .05, 7, rgb('#d8b040'), Math.PI / 2); b.cyl(0, 0, .06, .0375, .0375, .1, 9, rgb('#e8e0c4'), Math.PI / 2); }); return r; } };
export const born3 = e => { e.fall = 0; if (e.r.rull) { e.har = 1; e.rad = .58; e.r.rull.scale.setScalar(1); } if (e.r.sko) { e.har = 1; e.only = 'rush'; e.r.sko.scale.setScalar(1); } e.fas = R() * 6; };
// ---- things that come loose: they fly, land on their side and are gone after a while
const loose = [], shape = {}; const thing = k => { shape[k] ||= k === 'rulla' ? part(new THREE.Group(), 0, 0, 0, walker) : part(new THREE.Group(), 0, 0, 0, scooter, LAMP); return shape[k].clone(); };
export let rensat = 0; // how many times the street has been cleared
export const losa = loose, clearLosa = () => { rensat++; for (const q of loose) scene.remove(q.m); loose.length = 0; };
export function losaStep(dt) {
  for (let i = loose.length - 1; i >= 0; i--) { const q = loose[i]; q.t += dt; if (q.t > 16 && !(q.kind === 'spark' && G.set.vunnit) /* whoever has won may want it, see spark.js */) { q.m.position.y -= dt * .4; if (q.t > 18) { scene.remove(q.m); loose.splice(i, 1); } continue; } if (q.still) continue;
    const x = q.p.x, z = q.p.z; q.p.x += q.v.x * dt; q.p.z += q.v.z * dt; collide(q.p, .35, false, 0); if (Math.hypot(q.p.x - x, q.p.z - z) < Math.hypot(q.v.x, q.v.z) * dt * .4) { q.v.x *= -.3; q.v.z *= -.3; } q.v.y -= 15 * dt; q.p.y += q.v.y * dt; const g = groundY(q.p.x, q.p.z, q.p.y + .5) + .02; q.lie = Math.min(1, q.lie + dt * 3.2);
    if (q.p.y <= g) { if (q.v.y < -2) { sfx('klang', q.p.distanceTo(P.p) * .5); burst(q.p, 5, SPARKS, 3, .03, 2, .3, 6); } q.p.y = g; q.v.y = q.v.y < -2 ? -q.v.y * .25 : 0; const k = Math.exp(-dt * 3.5); q.v.x *= k; q.v.z *= k; q.a += q.w * dt; q.w *= k; if (q.lie >= 1 && Math.hypot(q.v.x, q.v.z) < .15) q.still = 1; } else q.a += q.w * dt;
    q.m.position.copy(q.p); q.m.position.y += .22 * S(q.lie); q.m.rotation.set(0, q.a, q.s * 1.5 * S(q.lie), 'YXZ'); }
}
function lose(e, x, z, up) { if (!e.har) return; e.har = 0; const o = e.kind === 'rulla' ? e.r.rull : e.r.sko; o.scale.setScalar(.001); if (e.kind === 'rulla') e.rad = .4; else { e.only = null; e.rush = false; } if (loose.length > 5) { const i = Math.max(0, loose.findIndex(q => !q.hem)); scene.remove(loose[i].m); loose.splice(i, 1); } const m = thing(e.kind); m.position.copy(e.p); m.rotation.y = e.a; scene.add(m); loose.push({ m, p: e.p.clone(), v: V(x, up, z), a: e.a, w: (R() < .5 ? -1 : 1) * (2 + R() * 3), s: R() < .5 ? -1 : 1, lie: 0, t: 0, kind: e.kind }); }
// the scooter let go of by whoever rode it, or lying there from the start
export const nySpark = () => thing('spark'); export function slapp(p, a, x, up, z, lie) { const m = nySpark(), q = { m, p: V(p.x, p.y, p.z), v: V(x, up, z), a, w: lie ? 0 : 1, s: 1, lie, t: 0, kind: 'spark' }; m.position.copy(q.p); m.rotation.y = a; scene.add(m); loose.push(q); return q; }
// flat on the ground for a while. Whatever you do then counts double
function lie(e, T) { e.fall = e.down = T; e.st = 'stun'; e.t = e.kneel = T; e.rush = e.leap = false; e.done = true; sfx('thud', e.p.distanceTo(P.p) * .4); burst(e.p, 9, DUST, 2.6, .12, 1.6, .6, 4); }
function off(e, v) { const s = Math.sin(e.a), c = Math.cos(e.a); lose(e, s * v * .9 + c * 1.5, c * v * .9 - s * 1.5, 2.6); lie(e, 2.4); e.kb.x += s * v * .9; e.kb.z += c * v * .9; e.cd = .6; sfx('skrap', e.p.distanceTo(P.p) * .4); G.quake(.18 / (1 + e.p.distanceTo(P.p) * .1)); }
export function fell3(e) { if (e.har) lose(e, Math.sin(e.a) * 1.8, Math.cos(e.a) * 1.8, 1.4); e.fall = 0; }
export const gone3 = e => { e.har = 0; e.only = null; for (const o of [e.r.rull, e.r.sko]) if (o) o.scale.setScalar(.001); }; // he was dead already when you came
// ---- does the basket take it? True: nothing more happens. A blow takes the walker from her
export function basket(e, from, by, crit) {
  if (e.kind !== 'rulla' || !e.har || e.st === 'dead') return false; const front = Math.abs(turn(e.a, Math.atan2(from.x - e.p.x, from.z - e.p.z))) < 1.05, d = e.p.distanceTo(P.p);
  if (by === 'gun' || by === 'shot') { if (crit || !front || e.st === 'stun' || e.st === 'held') return false; e.klang = 1; burst(V(e.p.x + Math.sin(e.a) * .7, e.p.y + .75, e.p.z + Math.cos(e.a) * .7), 7, ['#c89a5c', '#e8e4d8', '#4f8a34'][R() * 3 | 0], 4, .06, 2.4, .6, 7); sfx('klang', d * .4); if (e.st === 'idle') G.alertE(e); return true; }
  if (by === 'grab' || (!front && by === 'bat')) return false; const x = e.p.x - from.x, z = e.p.z - from.z, l = Math.hypot(x, z) || 1; lose(e, -z / l * 3.4 * (R() < .5 ? -1 : 1) + x / l * 3, x / l * 3.4 * (R() < .5 ? -1 : 1) + z / l * 3, 3.6); sfx('klang', d * .3); lie(e, 2.6); return false;
}
// ---- on the scooter: he rides out to get some distance, turns, and comes
function ride(e, dt, d, to) {
  const far = d < 8 && !(e.cd <= 0 && d > 5.5), s = Math.sin(to), c = Math.cos(to), y = e.p.y; if (e.see) { e.lost = 0; e.last = P.p.clone(); } else if ((e.lost += dt) > 6) { e.st = 'idle'; e.det = .5; e.srch = 0; return false; }
  let want = to; if (far) { e.bow ||= R() < .5 ? 1 : -1; want = to + Math.PI + e.bow * .5; } else e.bow = 0;
  for (const k of [0, .6, -.6, 1.2, -1.2, 1.9, -1.9]) { const a = want + k, p = { x: e.p.x + Math.sin(a) * 4, y, z: e.p.z + Math.cos(a) * 4 }; if (G.inside(p.x, p.z) && lane(e.p, p, .45, .1)) { want = a; break; } }
  const q = turn(e.a, want), w = Math.max(-2.6, Math.min(2.6, q * 4)); e.a += w * dt; e.lut = L(e.lut || 0, -w * .13, Math.min(1, dt * 6)); e.fart = L(e.fart || 0, Math.abs(q) > 1.2 ? 2.6 : 5.6, Math.min(1, dt * 2.5));
  if (e.see && !far && d > 5.5 && d < 21 && e.cd <= 0 && Math.abs(turn(e.a, to)) < .3 && Math.abs(P.p.y - y) < 1.4 && !P.dead && G.mode === 'play' && lane(e.p, P.p, .5, 1.2)) { e.st = 'wind'; e.t = 0; e.wind = .7; e.rush = true; e.done = false; e.past = 0; sfx('growl', d * .5); return false; }
  const ox = e.p.x, oz = e.p.z; e.p.x += Math.sin(e.a) * e.fart * dt; e.p.z += Math.cos(e.a) * e.fart * dt; collide(e.p, e.rad, false, 1); e.fast = Math.hypot(e.p.x - ox, e.p.z - oz) < e.fart * dt * .4 ? (e.fast || 0) + dt : 0; if (e.fast > .9) { e.fast = 0; off(e, 1.5); return false; } e.fast_ = 1;
  for (const o of enemies) if (o !== e && o.st !== 'dead' && Math.hypot(o.p.x - e.p.x, o.p.z - e.p.z) < e.rad + o.rad) { const a = Math.atan2(e.p.x - o.p.x, e.p.z - o.p.z); e.p.x += Math.sin(a) * dt * 3; e.p.z += Math.cos(a) * dt * 3; }
  e.p.y = L(e.p.y, groundY(e.p.x, e.p.z, e.p.y), Math.min(1, dt * 14)); e.r.root.position.copy(e.p); e.r.root.rotation.y = e.a; animate(e.r, { speed: 0, dt }); dress3(e, dt); return true;
}
// one picture of whatever is his own. True: the rest of the game has nothing to do with him this time
export function step3(e, dt, d, to) {
  if (e.fall > 0) { e.fall -= dt; if (e.st !== 'stun' && e.st !== 'held') e.fall = 0; else if (e.st === 'stun') e.t = Math.max(e.t, e.fall); }
  if (e.kind === 'spark' && e.har) {
    if (e.st === 'held') { lose(e, Math.cos(e.a) * 2, -Math.sin(e.a) * 2, 1.5); return false; } if (e.st === 'stun') { off(e, 3); return false; } // whatever stops him takes him off it
    if (e.st === 'rush') { if (!e.done && d > .9 && Math.abs(turn(e.a, to)) > 1.5 && (e.past = (e.past || 0) + dt) > .16) { off(e, 8); return false; } if (e.done && e.t > .25) { e.st = 'chase'; e.cd = 1.8; } }
    if (e.st === 'chase') return ride(e, dt, d, to); return false;
  }
  if (e.kind === 'full') {
    const t = G.t + e.fas; if (e.st === 'chase') { e.lat = (Math.sin(t * 1.9) + .6 * Math.sin(t * 3.7 + 1)) * 1.25; e.sp = 2.7 * (1 + .75 * Math.sin(t * 1.3) * Math.sin(t * .7)); } if (e.st !== e.was_) { if (e.st === 'wind') { e.wind = .42 + R() * R() * 1.1; e.slog = 0; } if (e.was_ === 'swing' && e.st === 'chase') { if (!e.done && R() < .4) lie(e, 1.9); else if (R() < .4) e.cd = .12; } e.was_ = e.st; } // now and then two in a row, now and then he goes round with it
    if (e.st === 'swing' && e.t > .1 && !e.slog) { e.slog = 1; for (const o of [...enemies]) { if (o === e || o.boss || o.mini || o.own || o.frozen || o.lurk || o.st === 'dead' || o.st === 'held' || o.kind === 'mas' || Math.abs(o.p.y - e.p.y) > 1.2) continue; const l = o.p.distanceTo(e.p); if (l > e.rng + .5 || Math.abs(turn(e.a, Math.atan2(o.p.x - e.p.x, o.p.z - e.p.z))) > 1.2 || rayWalls(e.p.x, e.p.y + 1, e.p.z, o.p.x, o.p.y + 1, o.p.z) < 1) continue; hurtE(o, 3, e.p, false, 'shot'); o.kb.x += Math.sin(e.a) * 5; o.kb.z += Math.cos(e.a) * 5; } }
  }
  return false;
}
// a place in front of him, seen from his chest
const Q = new THREE.Quaternion(), T = V(); const grip = (r, x, y, z, w = 1) => { Q.copy(r.torso.quaternion).invert(); for (const s of [-1, 1]) { T.set(s * x, y - r.body.position.y, z).applyQuaternion(Q); reach(s > 0 ? r.aL : r.aR, T, s, w); } };
// flat on his face: e.fall is what is left of it, e.down the whole of it
export function platt(e) { const r = e.r; const g = Math.min(S((e.down - e.fall) / .22), S(e.fall / .75)); r.body.rotation.x = 1.42 * g; r.body.position.y = L(r.body.position.y, .24, g); r.torso.rotation.set(L(r.torso.rotation.x, .02, g), 0, 0); r.head.rotation.x = L(r.head.rotation.x, -.5, g); for (const [a, s] of [[r.aR, -1], [r.aL, 1]]) { a.rotation.set(L(a.rotation.x, -2.5 + .12 * Math.sin(G.t * 5 + s), g), 0, L(a.rotation.z, s * .5, g)); a.f.rotation.x = L(a.f.rotation.x, -.5, g); } for (const [l, k] of [[r.lR, .12], [r.lL, -.1]]) { l.rotation.x = L(l.rotation.x, k, g); l.f.rotation.x = L(l.f.rotation.x, .15 + Math.max(0, k), g); } }
// an ordinary one that somebody has run over the shoulders of (updHuvud in game.js)
export function trampad(e, dt) { e.fall -= dt; if (e.st !== 'stun' || e.fall <= 0) { e.fall = 0; e.r.body.rotation.x = 0; } else { e.t = Math.max(e.t, e.fall); platt(e); } }
// after everybody has been given his arms and legs
export function dress3(e, dt) {
  const r = e.r; if (e.fall > 0) return platt(e);
  if (e.st === 'held') return;
  if (e.kind === 'rulla' && e.har) { const j = e.klang = Math.max(0, (e.klang || 0) - dt * 6), w = e.st === 'wind' ? S(e.t / e.wind) : 0, q = e.st === 'swing' ? S(e.t / .11) * (1 - S((e.t - .2) / .18)) : 0; r.torso.rotation.x = .5 + .2 * q - .16 * w; r.torso.rotation.y *= .4; r.head.rotation.x = -.42; r.rull.position.z = -.14 * w + .52 * q - .07 * j; r.rull.rotation.x = -.16 * w + .05 * j; r.body.position.z = .24 * q - .06 * w; grip(r, .24, .99 + .05 * w, .3 + r.rull.position.z - r.body.position.z); }
  else if (e.kind === 'rulla') r.body.position.z = 0;
  else if (e.kind === 'spark' && e.har) { const w = e.st === 'wind' ? S(e.t / e.wind) : 0, fast = e.st === 'rush' ? 1 : 0, k = e.low = L(e.low || 0, Math.max(w, fast), Math.min(1, dt * 9)), b = e.st === 'idle' ? 0 : .04; e.lut = (e.lut || 0) * (e.st === 'chase' ? 1 : Math.exp(-dt * 5)); r.root.position.y += .15; r.sko.position.y = -.15; r.sko.rotation.z = e.lut; r.torso.rotation.set(.12 + .55 * k + b, 0, 0); r.head.rotation.set(-.08 - .45 * k, 0, 0); stand(r, k, e.lut, w ? Math.sin(G.t * 38) * .02 * w : 0); if (fast && R() < dt * 26) burst(e.p, 1, SPARKS, 1.5, .03, 1, .25, 5); }
  else if (e.kind === 'spark') { r.body.position.x = r.body.position.z = 0; r.body.rotation.z = 0; }
  else if (e.kind === 'full') { const t = G.t + e.fas, busy = e.st === 'wind' || e.st === 'swing' ? .35 : 1; r.torso.rotation.z = (.26 * Math.sin(t * 1.9) + .1 * Math.sin(t * 3.7)) * busy; r.torso.rotation.x += .16 * Math.sin(t * 1.3) * busy * .3; r.head.rotation.z = -.3 * Math.sin(t * 1.9 - .7) * busy; r.body.rotation.z = -.09 * Math.sin(t * 1.9 + .5) * busy; r.lR.rotation.z = -.16 * Math.sin(t * 2.6); r.lL.rotation.z = -.16 * Math.sin(t * 2.6 + .8); if (e.st === 'idle' && !(e.srch > 0)) { const q = (t % 7) / 7, up = S((q - .5) / .09) * (1 - S((q - .84) / .1)); if (up) { r.aR.rotation.set(L(r.aR.rotation.x, -1.75, up), 0, L(r.aR.rotation.z, .25, up)); r.aR.f.rotation.x = L(r.aR.f.rotation.x, -1.75, up); r.head.rotation.x = L(r.head.rotation.x, -.5, up); } } }
}
// whoever stands on it leans as one piece with it, round the wheels and not round his own hips, and the knees give so that both soles stay on the board however low he is. lut: how much it leans, k: how far down he bends
function stand(r, k, lut, zig = 0) {
  const h = .915 - .2 * k; r.body.position.set(0, h + .018, -.12); /* the board is .168 up */ grip(r, .23, 1, .55);
  for (const [l, z] of [[r.lL, .127], [r.lR, -.2]]) { const d = Math.min(.948, Math.hypot(h, z)), a = Math.acos((.2025 + d * d - .25) / (.9 * d)), b = Math.PI - Math.acos((.4525 - d * d) / .45); l.rotation.set(-Math.atan2(z, h) - a, 0, l === r.lL ? -.08 : .08); /* in over the board, it is narrow */ l.f.rotation.set(b, 0, 0); } /* thigh .45, from the knee to the sole .5 */
  const n = lut + zig; r.body.rotation.z = n; r.body.position.x = -Math.sin(n) * (h + .168); r.body.position.y = Math.cos(n) * (h + .168) - .15;
}
// you on it: as he stands, only not as low. k: how far down he bends, lut: how much he leans, vrid and blick: how far he has turned his chest and his eyes to aim
export function rida(r, k, lut, vrid = 0, blick = 0) { r.root.position.y += .15; r.torso.rotation.set(.14 + .5 * k, vrid, 0, 'YXZ'); r.head.rotation.set(-.08 - .4 * k, blick - vrid, 0); stand(r, k, lut); }
