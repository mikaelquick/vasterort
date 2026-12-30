// The board of the housing association at Vittangigatan: three of them, one body as big as a house. Nobody has to fight them, but they have a real revolver.
// The heads take turns, and the one that wakes tells you what is coming: his right one the right fist, his left one the left fist, the one in the middle the heavy things, and both the outer ones the clap. Shoot the one that is awake and nothing comes of it.
// They throw the cars that stand in the street. When there is a third left of them they quarrel: a blow that misses you, close by, lands on one of their own.
import * as THREE from 'three';
import { G, P, enemies, burst, hurtE, hurtPlayer, alertE, sfx_ as sfx } from './game.js';
import { groundY, isFree, rayWalls, shove } from './world.js';
import { reach } from './characters.js';
import { BLOWS, raBegin } from './skogsra.js';
import { cars, inCar } from './lures.js';
import { varsel } from './vagor.js';
import { sling } from './tyngd.js';
import { talk } from './stinsen.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), R = Math.random, PI = Math.PI, ang = a => Math.atan2(Math.sin(a), Math.cos(a)), S = q => (q = Math.max(0, Math.min(1, q))) * q * (3 - 2 * q), L = (a, b, k) => a + (b - a) * k;
export const HUV = { 2: [0], 3: [2], h: [0], v: [2], d: [1], b: [1], H: [1], k: [0, 2], W: [0, 1, 2] }, DAZED = 6, SJALV = 10; // 0: his right, 1: the middle, 2: his left
const GRAL = ['Vem tog min p-plats?', 'Det var hans fel!', 'Jag reserverar mig!', 'Stryk det ur protokollet!', 'Ordningsfråga!', 'Du har inte ordet!'], AJ = ['Aj! Det där var jag!', 'Sluta slå mig!', 'Det får du äta upp!', 'Jag avgår!'];
const now = e => e.st === 'wind' || e.st === 'swing' ? e.mv?.[e.n] : '', heads = r => [r.headR, r.head, r.headL], jaws = r => [r.jawR, r.jaw, r.jawL], eyes = r => [r.ogR, r.ogM, r.ogL], dov = e => e.dov ||= [0, 0, 0], borta = (e, i) => i !== 1 && heads(e.r)[i].scale.x < .5, /* torn off (brutal.js): the one in the middle has to say its part as well */ huv = (e, k) => HUV[k] && [...new Set(HUV[k].map(i => borta(e, i) ? 1 : i))];
export const vakna = e => { const k = now(e); return k && !(e.st === 'swing' && e.t > BLOWS[k].hit) ? huv(e, k) || [] : []; };
// a row with somebody in it who has been knocked silly cannot be done
export const kan = (e, row) => ![...row].some(k => huv(e, k)?.some(i => dov(e)[i] > 0));
export const duckar = e => now(e) === 'k' && (P.crouch || P.slide > 0); // the clap goes over whoever is down low
export const skallar = e => heads(e.r).map(h => h.localToWorld(V(0, .14, .02)));
// one of the heads was shot: e.huv says which
export function skalle(e) {
  const i = e.huv; e.huv = null; if (i == null || !vakna(e).includes(i) || dov(e)[i] > 0) return; const p = skallar(e)[i], car = now(e) === 'b'; e.dov[i] = DAZED; e.mv = null; e.st = 'stun'; e.t = 1.5; e.open = 1.8; e.cd = .7; e.leap = e.blk = false; if (P.beat === e) P.beat = null;
  sfx('klang'); sfx('bones'); burst(p, 26, [3.6, 2.4, .6], 7, .045, 3, .6, 7); G.quake(.3); if (car && e.bil) { slapp(e); hurtE(e, 9, p, false, 'rush'); if (e.st !== 'dead') e.t = e.kneel = 2.2; } // he gets it on his own feet
  if (e.dov.every((t, i) => t > 0 || borta(e, i)) && e.st !== 'dead') { e.t = e.kneel = 3; e.open = 3; e.dov.fill(3); }
}
// ---- the cars. hem: where it was parked, bars: in his hands, luft, vrak: where it came down
export const bilar = () => cars.filter(c => c.lyft);
const seat = (c, y, x = 0) => { const m = c.lyft.m; m.position.set(c.x, y, c.z); m.rotation.set(x, c.a, 0, 'YXZ'); }, slope = c => { const s = Math.sin(c.a) * 1.6, k = Math.cos(c.a) * 1.6; return -Math.atan2(groundY(c.x + s, c.z + k) - groundY(c.x - s, c.z - k), 3.2); };
const lay = (c, s, x, z, a, tip = 0) => { Object.assign(c, { x, z, a }); c.lyft.s = s; for (const q of c.lyft.segs) q.on = s === 'hem'; seat(c, groundY(x, z) + (tip ? 1.42 : 0), slope(c) + tip); };
export function hemBilar() { for (const c of bilar()) lay(c, 'hem', ...c.lyft.home); }
// out on the square, for the boss hunt: three of them round the two of you
export function lanaBilar(e) { let n = 0; const l = bilar(); for (let i = 0; i < 80 && n < 3; i++) { const a = i * 2.4, d = 7 + i % 8, x = e.p.x + Math.cos(a) * d, z = e.p.z + Math.sin(a) * d; if (Math.hypot(x - P.p.x, z - P.p.z) < 5 || inCar(x, z, 2.4) || ![0, 1, 2, 3, 4, 5, 6, 7].every(k => isFree(x + Math.cos(k * .785) * 2, z + Math.sin(k * .785) * 2, .5))) continue; lay(l[n++], 'vrak', x, z, R() * 6); } return n; }
function slapp(e) { const c = e.bil; e.bil = null; e.bv = 5; if (c?.lyft.s === 'bars') { lay(c, 'vrak', e.p.x + Math.sin(e.a) * 2.6, e.p.z + Math.cos(e.a) * 2.6, e.a + PI / 2); smack(c); } }
// a car that has been thrown is a wreck: it keeps quiet (alarm in lures.js)
function smack(c) { const d = Math.hypot(c.x - P.p.x, c.z - P.p.z), p = V(c.x, groundY(c.x, c.z) + .4, c.z); G.quake(.9 / (1 + d * .06)); sfx('thud', d * .3); sfx('bang', d * .3); sfx('glass', d * .3); sfx('burst', d * .4); burst(p, 34, '#8a7a68', 8, .16, 3, 1, 5); burst(p, 24, [2.6, 2.8, 3.2], 8, .05, 6, .9, 14); burst(p, 12, [4, 1.8, .4], 9, .04, 5, .6, 10); }
const kast = (e, c) => { const o = c.lyft, d = e.p.distanceTo(P.p), t = P.p.clone().addScaledVector(P.v, .3); if (rayWalls(P.p.x, P.p.y + 1, P.p.z, t.x, P.p.y + 1, t.z) < 1) t.copy(P.p); Object.assign(o, { s: 'luft', t: 0, T: .85 + Math.min(d, 24) * .017, from: o.m.position.clone(), to: t.setY(groundY(t.x, t.z, P.p.y)), a0: c.a, tip: R() < .5 ? PI : PI * 2, by: e, q: 0 }); e.bil = null; e.bv = e.fas ? 4 : 6.5; sfx('swing'); sfx('roar', d * .5); };
// inside the box of it: how far, and the shortest way out
const box = (c, x, z, r) => { const X = x - c.x, Z = z - c.z, s = Math.sin(c.a), k = Math.cos(c.a), u = X * k - Z * s, w = X * s + Z * k, a = .9 + r - Math.abs(u), b = 2.3 + r - Math.abs(w); if (a <= 0 || b <= 0) return null; const [U, W] = a < b ? [Math.sign(u || 1) * a, 0] : [0, Math.sign(w || 1) * b]; return [U * k + W * s, -U * s + W * k]; };
export function updBilar(dt) {
  for (const c of bilar()) { const o = c.lyft; if (o.s === 'hem') continue;
    if (o.s === 'bars') { const e = o.by; if (!enemies.includes(e) || e.bil !== c) { lay(c, 'hem', ...o.home); continue; } if (now(e) !== 'b') slapp(e); continue; }
    if (o.s === 'luft') { o.t += dt; const q = Math.min(1, o.t / o.T), y = L(o.from.y, o.to.y, q) + 9 * q * (1 - q); c.x = L(o.from.x, o.to.x, q); c.z = L(o.from.z, o.to.z, q); c.a = o.a0 + q * .7; seat(c, y + (o.tip === PI ? 1.42 * q : 0), o.tip * q); varsel(o.to, q, 4); if (!o.cue && o.T - o.t < .42) { o.cue = 1; sfx('cue'); }
      if (q >= 1) { o.cue = 0; lay(c, 'vrak', o.to.x, o.to.z, c.a, o.tip === PI ? PI : 0); if (box(c, P.p.x, P.p.z, .7) && Math.abs(P.p.y - o.to.y) < 1.5 && !(P.roll > 0) && !(P.leap > 0)) hurtPlayer(4, o.by.p); for (const n of [...enemies]) if (n !== o.by && !n.boss && !n.mini && n.st !== 'dead' && n.kind !== 'mas' && !n.frozen && box(c, n.p.x, n.p.z, .6)) sling(o.by, n, n.p.x - c.x, n.p.z - c.z, 5); smack(c); } continue; }
    { const q = (P.hop || 0) < .6 && Math.abs(P.p.y - groundY(c.x, c.z)) < 1.5 && box(c, P.p.x, P.p.z, .35); if (q) { const k = Math.min(1, dt * 14); shove(P.p, q[0] * k, q[1] * k); } }
    for (const n of enemies) if (n.st !== 'dead' && n.kind !== 'mas' && Math.abs(n.p.x - c.x) < 4.5 && Math.abs(n.p.z - c.z) < 4.5) { const q = box(c, n.p.x, n.p.z, n.rad); if (q) { n.p.x += q[0] * .3; n.p.z += q[1] * .3; } }
  }
}
// far enough away for it, he goes and fetches one, with his face towards you all the time
export function gang(e, d, speed, dt) {
  if (!e.mott && (d < 12 || e.hp < e.max)) e.mott = 1; if (!e.mott) return speed; /* no cars before you have met */ e.bv = (e.bv ?? 2.5) - dt; if (!e.bil && e.bv < 0 && d > 5.5 && d < 26 && !(dov(e)[1] > 0)) { const l = bilar().filter(c => c.lyft.s === 'hem' || c.lyft.s === 'vrak').map(c => [Math.hypot(c.x - e.p.x, c.z - e.p.z), c]).sort((a, b) => a[0] - b[0])[0]; if (l && l[0] < 16) { e.bil = l[1]; e.bs = 3.5; } else e.bv = 2; }
  const c = e.bil; if (!c) return speed; const x = c.x - e.p.x, z = c.z - e.p.z, l = Math.hypot(x, z); if ((e.bs -= dt) < 0 || d < 3.4 || !['hem', 'vrak'].includes(c.lyft.s)) { e.bil = null; e.bv = 2; return speed; }
  if (l < e.rad + 2.6) { raBegin(e, d, 'b'); e.lj = 0; for (const q of c.lyft.segs) q.on = false; Object.assign(c.lyft, { s: 'bars', by: e, from: V(c.x, c.lyft.m.position.y, c.z), a0: c.a, r0: c.lyft.m.rotation.x }); sfx('rack', d * .3); return 0; }
  e.cd = Math.max(e.cd, .2); const a = Math.atan2(x, z) - e.a; e.lat = Math.sin(a) * 6.2; return Math.cos(a) * 6.2;
}
const T = V(), INV = new THREE.Matrix4();
const grip = (r, arm, s, x, y, z, w) => { r.root.updateWorldMatrix(true, true); INV.copy(r.torso.matrixWorld).invert(); reach(arm, T.set(x, y, z).applyMatrix4(INV), s, w); };
function bar(e, dt) {
  const c = e.bil, o = c.lyft, r = e.r, w = e.st === 'wind', q = w ? e.t / e.wind : 1, up = S((q - .3) / .42), s = Math.sin(e.a), k = Math.cos(e.a); if (w && q < .4) e.a += ang(Math.atan2(o.from.x - e.p.x, o.from.z - e.p.z) - e.a) * Math.min(1, dt * 14);
  const lean = w ? L(1.15 * S(q / .25), -.22, up) : L(-.22, .55, S(e.t / BLOWS.b.hit)); r.torso.rotation.x = lean; r.torso.rotation.y = r.torso.rotation.z = 0; const f = L(1.6, w ? .1 : 1.5 * S(e.t / BLOWS.b.hit), up), y = e.p.y + e.h + .35 + (w && q > .75 ? Math.sin(G.t * 40) * .03 : 0), m = up;
  c.x = L(o.from.x, e.p.x + s * f, m); c.z = L(o.from.z, e.p.z + k * f, m); c.a = o.a0 + ang(e.a + PI / 2 - o.a0) * m; seat(c, L(o.from.y, y, m) + Math.sin(m * PI) * .3, o.r0 * (1 - m)); r.dirty = true;
  for (const [arm, i] of [[r.aR, -1], [r.aL, 1]]) grip(r, arm, i, c.x + k * i * .95 - s * .3 * (1 - m), c.lyft.m.position.y + .35, c.z - s * i * .95 - k * .3 * (1 - m), S(q / .2)); if (!w && e.t >= BLOWS.b.hit) kast(e, c);
}
// one of them gets what was meant for you
function gral(e, k) {
  e.sla = { t: 0, k, i: k === 'h' && !borta(e, 2) ? 2 : k === 'v' && !borta(e, 0) ? 0 : 1 }; e.st = 'stun'; e.t = 2.2; e.open = 2.3; e.cd = .9; e.sit = null; e.sv = e.fast = 0; e.mv = null; e.leap = false; sfx('swing');
}
function sla(e, dt) {
  const q = e.sla, r = e.r; q.t += dt; const w = S(q.t / .16) * (1 - S((q.t - .5) / .3)), h = heads(r)[q.i], p = h.localToWorld(V(0, .1, .14)); for (const [arm, s, on] of [[r.aR, -1, q.k !== 'v'], [r.aL, 1, q.k !== 'h']]) if (on) grip(r, arm, s, p.x, p.y, p.z, w);
  if (!q.hit && q.t > .16) { q.hit = 1; dov(e)[q.i] = 3.5; sfx('tung'); sfx('bones'); G.quake(.5); burst(p, 24, [3.6, 2.4, .6], 7, .05, 3, .6, 7); e.say = { l: AJ[R() * AJ.length | 0], t: 0 }; hurtE(e, SJALV, p, false, 'rush'); } if (q.t > .8) e.sla = null;
}
export function styra(e, dt) {
  if (e.st === 'idle' && e.spot) { if (!e.go && !(e.srch > 0) && e.det < .25) e.a += ang(2.41 + Math.sin(G.t * .3) * .25 - e.a) * Math.min(1, dt * 3); /* in front of his door, with an eye on the street */ if (e.see && !P.crouch && e.p.distanceTo(P.p) < 10.5) { e.det = 1; alertE(e); } }
  const r = e.r, D = dov(e), k = now(e), up = e.st === 'dead' || e.kneel > 0 ? [] : vakna(e); for (let i = 0; i < 3; i++) D[i] = Math.max(0, D[i] - dt); if (e.kneel > 0 && e.bil) slapp(e);
  if (!e.fas && e.hp < e.max / 3 && e.st === 'chase') { e.fas = 1; e.cd = 1.3; e.say = { l: GRAL[0], t: 0 }; e.gt = 7; sfx('roar'); G.quake(.6); } if (e.fas && !e.say && (e.gt = (e.gt || 0) - dt) < 0 && e.st === 'chase') { e.gt = 6 + R() * 4; e.say = { l: GRAL[R() * GRAL.length | 0], t: 0 }; } talk(e, e, dt);
  // was he fooled: near enough to be hit, and not hit
  if (e.st === 'wind') { e.php = P.hp; e.lurad = 0; } else if (e.fas && e.st === 'swing' && 'hvk'.includes(k || '-') && !e.lurad && e.t > BLOWS[k].hit + .07) { e.lurad = 1; if (P.hp >= e.php && !e.blk && !P.dead && Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z) < 5) gral(e, k); }
  if (e.bil && k === 'b') bar(e, dt); if (e.sla) sla(e, dt); huvuden(e, dt, up); r.dirty = true;
}
// how the heads hang: asleep, awake or knocked silly. The middle one has its pose from the rest of the body, so there it is only added
function huvuden(e, dt, up) {
  const r = e.r, c = 1 - Math.exp(-dt * 16), H = heads(r), J = jaws(r), O = eyes(r), st = r.hv ||= [0, 0, 0], q = e.fas && !up.length ? 1 : 0, t = G.t;
  for (let i = 0; i < 3; i++) { const on = up.includes(i), out = e.dov[i] > 0, s = i - 1; st[i] += ((on ? 1 : out ? -1 : 0) - st[i]) * c; const v = st[i]; O[i].scale.setScalar(Math.max(.02, v > 0 ? L(.62, 1.7, v) : L(.62, .02, -v))); J[i].rotation.x = Math.max(i === 1 ? J[i].rotation.x : 0, v > 0 ? v * .6 : -v * .35, q ? Math.max(0, Math.sin(t * 9 + i * 2)) * .4 : 0); if (i === 1) continue;
    H[i].rotation.set(L(.3 + Math.sin(t * 1.3 + i) * .06, v > 0 ? -.12 : .75, Math.abs(v)), (out ? 0 : q ? -s * .85 : on ? 0 : -s * .1) + (q ? Math.sin(t * 7 + i) * .15 : 0), -s * (.34 + (v < 0 ? -v * .3 : 0))); }
}
// in the pictures of him they say a word each
export function ordet(r, jaw, n) { jaws(r).forEach((j, i) => { j.rotation.x = i === n % 3 ? jaw : .05; }); eyes(r).forEach((o, i) => o.scale.setScalar(i === n % 3 ? 1.5 : .8)); r.dirty = true; }
