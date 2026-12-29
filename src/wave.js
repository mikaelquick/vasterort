// Now and then a handful of the dead wander in from the radiation behind the fence. They are never seen to appear: always far off and behind a house or behind your back, on the side where the fence is nearest.
// They shine faintly green. They only know roughly where you are, so you can hide, slip away or wait for them.
import { sank } from './hojd.js';
import { mine } from './minigun.js';
import * as THREE from 'three';
import { G, P, enemies, spawn, drop_, thick } from './game.js';
import { edge } from './stangsel.js';
import { isFree, rayWalls, groundY } from './world.js';
import { DEAD } from './characters.js';
import { sfx } from './audio.js';
const R = Math.random, PLAIN = ['tant', 'kontor', 'bygg', 'gubbe', 'sjal', 'mamma', 'ung', 'sjuk', 'brev', 'rock', 'student', 'bagare', 'morgon', 'fan'].map(k => DEAD.indexOf(k) + 3), F = new THREE.Vector3();
export const callsNow = () => calls.length;
export const wave = { list: [], left: 0, wait: 0, from: null }; const calls = []; const pause = () => 240 + R() * 210; // four to seven and a half minutes
export function clearWave() { wave.list.length = 0; wave.left = 0; wave.from = null; wave.wait = pause(); map = null; calls.length = 0; wave.heat = 0; wave.rest = 60; }
// could you see somebody standing there? The camera counts, not only his eyes
export function hidden(x, z) {
  const c = G.cam.position, d = Math.hypot(x - P.p.x, z - P.p.z); if (d < 34) return false; G.cam.getWorldDirection(F); const l = Math.hypot(x - c.x, z - c.z), ahead = ((x - c.x) * F.x + (z - c.z) * F.z) / (l * (Math.hypot(F.x, F.z) || 1)); if (ahead < .25) return true; // well outside the picture, or behind you
  for (const y of [.5, 1.9]) for (const s of [-.5, .5]) if (rayWalls(c.x, c.y, c.z, x - F.z * s, y, z + F.x * s) >= 1) return false; return true;
}
// a little map of how you walk to him round the houses: squares of a metre and a half, worked out from him and outwards, a few at a time
const N = 81, C = 1.5, H = N >> 1, dist = new Int16Array(N * N), open = new Int8Array(N * N), queue = new Int32Array(N * N); let map = null;
const sq = (x, z) => { const i = Math.round((x - map.x) / C) + H, j = Math.round((z - map.z) / C) + H; return i < 0 || j < 0 || i >= N || j >= N ? -1 : j * N + i; }, at = c => [map.x + (c % N - H) * C, map.z + ((c / N | 0) - H) * C];
const ax = c => map.x + (c % N - H) * C, az = c => map.z + ((c / N | 0) - H) * C, SIDES = [1, -1, N, -N]; // the same without making anything new: this is asked thousands of times
const walk = c => { if (!open[c]) { const x = ax(c), z = az(c); open[c] = isFree(x, z, .42) && groundY(x, z, 0) > -.6 ? 1 : 2; } return open[c] === 1; };
function draw() { map = { x: P.p.x, z: P.p.z, head: 0, tail: 0, done: false, t: G.t }; dist.fill(-1); open.fill(0); for (let r = 1; r < 4 && !map.tail; r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const c = (H + j) * N + H + i; if (walk(c)) { dist[c] = 0; queue[map.tail++] = c; } } }
// ms: no longer than this in one picture, however slow the computer is
function solve(n, ms = 1e9) {
  const t = performance.now(); while (n-- > 0 && map.head < map.tail && (n % 8 || performance.now() - t < ms)) { const c = queue[map.head++], i = c % N, x = ax(c), z = az(c); for (const s of SIDES) { const o = c + s; if (o < 0 || o >= N * N || (s === 1 && i === N - 1) || (s === -1 && !i) || dist[o] >= 0 || !walk(o)) continue; if (!isFree((x + ax(o)) / 2, (z + az(o)) / 2, .4)) continue; dist[o] = dist[c] + 1; queue[map.tail++] = o; } }
  if (map.head >= map.tail) map.done = true;
}
// how far it is to walk in metres, or -1; and where to go next from here
const far = (x, z) => { const c = sq(x, z); return c < 0 || dist[c] < 0 ? -1 : dist[c] * C; };
function next(x, z) { let c = sq(x, z); if (c < 0) return null; if (dist[c] < 0) { let b = -1; for (let j = -2; j < 3; j++) for (let i = -2; i < 3; i++) { const o = c + j * N + i; if (dist[o] >= 0 && (b < 0 || dist[o] < dist[b])) b = o; } return b < 0 ? null : at(b); } for (let k = 0; k < 2; k++) for (const s of [1, -1, N, -N]) if (dist[c + s] >= 0 && dist[c + s] < dist[c]) { c += s; break; } return at(c); }
// towards the fence: the side it is nearest on, then a little to each side of it
function place() {
  const p = P.p, e = edge(p.x, p.z), a0 = Math.atan2(e.x - p.x, e.z - p.z) + (R() < .75 ? 0 : (R() < .5 ? 1 : -1) * Math.PI / 2);
  for (let i = 0; i < 90; i++) { const a = a0 + (R() - .5) * (1 + i * .06), d = 40 + R() * 16, x = p.x + Math.sin(a) * d, z = p.z + Math.cos(a) * d; const l = far(x, z); if (l > 0 && l < 120 && isFree(x, z, .8) && hidden(x, z)) return [x, z]; } return null;
}
const calm = () => !G.hunt && G.mode === 'play' && !P.dead && !P.room && P.p.y - sank(P.p.x, P.p.z) > -.5 && !G.boss && !(G.hot > .35) && P.hp > 3 && G.zoneOf(P.p) === 'out' && !G.W.totems.some(t => Math.hypot(t.sx - P.p.x, t.sz - P.p.z) < 16) && !enemies.some(e => e.mini && e.st !== 'dead' && e.p.distanceTo(P.p) < 45) && enemies.filter(e => e.st !== 'dead' && e.st !== 'idle').length < 3;
export function startWave() { if (!map?.done) { draw(); solve(1e9); } const at = place(); if (!at) return false; wave.from = at; wave.left = 4 + (R() * 3 | 0) + (G.day > .5 ? 0 : 2); wave.gap = 0; wave.lead = false; sfx('groan', 14); return true; }
// A shot wakes those close by at once. Those further off, along the street and over open ground but not behind a house, set out for the place where it was heard, one after the other, so they come in turns and you can be gone before they are there.
// Keep on shooting in the same quarter and a handful more come from outside; never when you are badly hurt, near the hosts or with a boss, and not again for two minutes.
export function shotHeard(r) {
  if (enemies.some(e => e.kind === 'galt' && !e.lurk && e.st !== 'idle' && e.st !== 'dead')) return; /* nobody wants to be where the boar is */
  if (G.hunt || G.boss || P.p.y - sank(P.p.x, P.p.z) < -.5 || (G.t - wave.at < .3 && G.t >= wave.at)) return; wave.at = G.t; wave.heat = (wave.heat || 0) + r / 42; const far_ = Math.min(60, r * 1.2);
  let room = 8 - calls.length; for (const e of [...enemies].sort((a, b) => a.p.distanceToSquared(P.p) - b.p.distanceToSquared(P.p))) { /* the nearest first, never more than eight on their way */ if (e.st !== 'idle' || e.lurk || e.own || e.frozen || e.boss || e.mini || e.kind === 'mas' || e.zone || e.room || e.p.y - sank(e.p.x, e.p.z) < -.5) continue; /* those indoors stay there */ const d = Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z); if (d > far_ || thick(e.p, P.p)) continue; /* a house in between: not heard */ const at = calls.find(c => c.e === e); if (at) { at.t = Math.max(at.t, 10 + d * .7); at.x = P.p.x; at.z = P.p.z; } else if (room-- > 0) calls.push({ e, x: P.p.x, z: P.p.z, wait: .5 + d * .05 + R() * 3.5, t: 10 + d * .7, ask: 0, best: 1e9, late: 0 }); }
}
function updCalls(dt) {
  if (!calls.length) return; if (!map || (map.done && G.t - map.t > 9 && Math.hypot(calls[0].x - map.x, calls[0].z - map.z) > 12 && P.p.y - sank(P.p.x, P.p.z) > -.5 && !P.room)) draw(); if (!map.done) solve(90, .7);
  for (let i = calls.length - 1; i >= 0; i--) { const c = calls[i], e = c.e; if (e.st !== 'idle' || e.own || (c.t -= dt) < 0 || !enemies.includes(e)) { calls.splice(i, 1); continue; } if ((c.wait -= dt) > 0 || !map.done || (c.ask -= dt) > 0) continue; c.ask = .4;
    const l = far(e.p.x, e.p.z); if (l >= 0 && l < c.best - 1) { c.best = l; c.late = 0; } else if ((c.late += .4) > 4) { e.srch = 0; e.go = e.home.clone(); e.t = 25; calls.splice(i, 1); continue; } /* stands and treads against something, or there is no way: he gives up and goes home */ if (Math.hypot(c.x - e.p.x, c.z - e.p.z) < 7 || (l >= 0 && l < 7)) { e.sus = new THREE.Vector3(c.x, 0, c.z); e.go = null; e.srch = 9; calls.splice(i, 1); continue; } /* there: now he looks about by himself */ const to = next(e.p.x, e.p.z); if (to) { e.sus = new THREE.Vector3(c.x, 0, c.z); e.go = new THREE.Vector3(to[0], 0, to[1]); e.srch = 6; } }
  if (!calls.length && !wave.left && !wave.list.length) map = null; // an old map would send the next ones to the wrong place
}
const more = () => !G.hunt && !P.dead && !P.room && P.p.y - sank(P.p.x, P.p.z) > -.5 && !G.boss && P.hp > 3 && G.zoneOf(P.p) === 'out' && !G.W.totems.some(t => Math.hypot(t.sx - P.p.x, t.sz - P.p.z) < 34) && !enemies.some(e => e.mini && e.st !== 'dead' && e.p.distanceTo(P.p) < 50) && enemies.filter(e => e.st !== 'dead' && e.st !== 'idle').length < 7;
export function updWave(dt) {
  if (G.mode !== 'play') return; updCalls(dt); if (G.manual && !G.waves) return; const w = wave; if (G.S.q.win && !G.S.q.igen) { w.left = w.heat = 0; if (!w.list.length) return; } /* it is over: nobody comes until the women have woken them */ w.heat = Math.max(0, (w.heat || 0) - dt * .12); w.rest = (w.rest || 0) - dt;
  if (!w.left && !w.list.length && w.heat > 9 && w.rest < 0 && more()) { if (!map) draw(); if (!map.done) { if (!calls.length) solve(90, .7); return; } w.heat = 0; const big = G.S.q.win && mine(); if (startWave()) { w.rest = big ? 16 : 120; if (big) w.left += 6; /* he asked for it */ w.wait = Math.max(w.wait, pause()); } return; }
  if (!w.left && !w.list.length) { if ((w.wait -= dt) > 0) return; if (!calm()) { w.wait = 8; if (!calls.length) map = null; return; } if (!map) draw(); if (!map.done) { solve(90, .7); return; } if (!startWave()) w.wait = 8; if (!w.left && !calls.length) map = null; return; }
  if (map.done && G.t - map.t > 9 && Math.hypot(P.p.x - map.x, P.p.z - map.z) > 8 && !P.room && P.p.y - sank(P.p.x, P.p.z) > -.5) draw(); if (!map.done) solve(90, .7); // you have moved on: a new map now and then, so they are always a little behind
  // one at a time, so that nothing stutters
  if (w.left && (w.gap -= dt) <= 0) { w.gap = .35; let ok = null; for (let i = 0; i < 14 && !ok; i++) { const x = w.from[0] + (R() - .5) * 9, z = w.from[1] + (R() - .5) * 9; if (far(x, z) > 0 && isFree(x, z, .6) && hidden(x, z) && !enemies.some(e => Math.hypot(e.p.x - x, e.p.z - z) < 1.1)) ok = [x, z]; }
    if (ok) { w.left--; const fast = !w.lead && R() < .35; w.lead = true; const e = spawn(fast ? 'lopare' : 'gast', ...ok, { raw: 1, skin: PLAIN[R() * PLAIN.length | 0], rays: .6 + R() * .4 }); e.a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z); e.age = 0; e.ask = 0; w.list.push(e); w.miss = 0; }
    else if ((w.miss = (w.miss || 0) + 1) > 3) { w.miss = 0; const at = w.list.length ? null : place(); if (at) w.from = at; else w.left = 0; } } // you have moved and would see it: no more of them come
  let near = 99; for (let i = w.list.length - 1; i >= 0; i--) { const e = w.list[i]; if (e.st === 'dead' || !enemies.includes(e)) { w.list.splice(i, 1); continue; } const d = Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z); near = Math.min(near, d); e.age += dt; if ((d > 80 || (e.age > 150 && e.st === 'idle')) && hidden(e.p.x, e.p.z)) { drop_(e); w.list.splice(i, 1); continue; }
    if (e.st === 'idle' && e.age < 110 && map.done && (e.ask -= dt) <= 0) { e.ask = .4; const l = far(e.p.x, e.p.z), to = l < 0 || l > 9 ? next(e.p.x, e.p.z) : null; if (to) { e.sus = new THREE.Vector3(map.x, 0, map.z); e.go = new THREE.Vector3(to[0], 0, to[1]); e.srch = 10; } } }
  if (!w.left && !w.list.length) { w.wait = pause(); if (!calls.length) map = null; }
}
