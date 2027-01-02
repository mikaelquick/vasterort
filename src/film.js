// Every boss makes an entrance: three shots and a few seconds, once, and in the middle one he says what he thinks of you.
// When he is beaten he sinks to his knees and gets his last words. Space skips both.
import * as THREE from 'three';
import { G, scene, P, W, enemies, burst, hurtE } from './game.js';
import { groundY, rayWalls, isFree } from './world.js';
import { roofEdges } from './tillfallen.js';
import { TRAPPAN } from './torget.js';
import { animate } from './characters.js';
import { sfx } from './audio.js';
import { ordet } from './styrelsen.js';
import { portFilm, slappUt, updPorten } from './porten.js';
import { frunFilm, slappFru, yxan, SHOT } from './grannfrun.js';
import { galtFilm, galtKam, slappGalt, SHOT as SKOTT } from './vildsvin.js';
import { ui } from './ui.js';
import { kliv } from './chef.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), R = Math.random, L = (a, b, k) => a + (b - a) * k, sm = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const WORDS = { polis: ['Legitimation. Ingen? Då blir det batong.', 'Skriv i rapporten att jag vann.'], ra: ['Det var du som pissade på mitt träd.', 'Rör inte mina kantareller.'], chef: ['Medlemskort? Nej. Då hamnar du i charken.', 'Glöm inte kvittot.'], stins: ['Biljetten, tack. Jaså. En plankare.', 'Alla tåg är inställda.'], vagnvakt: ['Har du en tia? Inte? Då kör jag på dig.', 'Ställ tillbaka vagnen. Där du tog den.'], styrelsen: ['Du har tvättat efter klockan nio. Vi har röstat.', 'Mötet är avslutat.'], grannfru: ['Du trampar på gräset. Nu blir det du som blir kortklippt.', 'Vattna mina blommor.'], galt: ['Nöff. Nöff nöff. Det betyder middag.', 'Nöff. Inget äppelmos, tack.'] }, SLAPP = e => e.kind === 'galt' ? slappGalt(e) : e.kind === 'grannfru' ? slappFru(e) : slappUt(e);
const PACE = 2.9, count = l => l.split(' ').length, last = k => 'l_' + k, met = k => 'f_' + k; let end = null, o = new THREE.Object3D(), M = new THREE.Matrix4(); let F = null, cue = null, sure = false;
const WILD = ['polis', 'ra', 'vagnvakt', 'styrelsen', 'grannfru', 'galt']; // they walk about in the open and may have heard you from far away
export const film = () => F;
// ask for one; it starts as soon as the player stands on his own feet. Checks run without them unless they set G.films
// hit: he has been shot from far off, or from where he cannot be seen. Then it comes all the same, before he does
export function announce(e, hit = false) { if ((G.manual && !G.films) || F || G.S.q[met(e.kind)] === 2 || !WORDS[e.kind]) return; if (cue && !(hit && !sure)) return; cue = e; sure = hit; }
// is his entrance still to come
export const unseen = e => !((G.manual && !G.films) || F || cue || G.S.q[met(e.kind)] === 2 || !WORDS[e.kind]);
// true: he is beaten, but has something to say first, and falls when he has said it
export function lastWords(e) { if ((G.manual && !G.films) || !WORDS[e.kind] || e.said || P.dead || G.S.q[last(e.kind)]) return false; e.hp = .01; e.dying = 1; end = e; if (!G.hunt) { /* he counts as dead from now on, also if the game is closed before he has finished */ if (e.spot) G.S.dead[e.spot.id] = [+e.p.x.toFixed(1), +e.p.z.toFixed(1), +e.a.toFixed(2), +e.p.y.toFixed(1), Math.round(G.stats.time)]; else if (e.kind === 'chef') G.S.q.fallen = 1; G.save(); } return true; }
export const forget = () => { G.laga?.(); cue = F = end = null; ui.bubble(null); if (G.mode === 'film') G.mode = 'play'; };
export function filmDue() { if (end && G.mode === 'play') { if (P.dead || !enemies.includes(end)) end = null; else { P.inv = Math.max(P.inv, .3); if (!P.grab && !(P.leap > 0)) return fall(end); } } const e = cue; if (!e || G.mode !== 'play') return; if (e.st === 'dead' || !enemies.includes(e) || P.dead) { cue = null; return; } if (P.grab || P.room || P.leap > 0 || P.roll > 0) return; cue = null; if (!sure && WILD.includes(e.kind) && (e.st === 'idle' || Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z) > 24 || rayWalls(P.p.x, P.p.y + 1.6, P.p.z, e.p.x, e.p.y + e.h * .8, e.p.z) < 1)) return; start(e); } // too far off or behind a house: it comes when you meet
function start(e) {
  const port = e.gom ? 1 : 0; if (port) e.p.copy(e.home).y = groundY(e.home.x, e.home.z, e.p.y); // out through his own door
  const D = e.boss ? roofFor(e) : null; if (D) e.p.copy(D.end); G.S.q[met(e.kind)] = 2; const to = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), y = e.p.y + 1; let back = 0; for (let d = 1; d <= 7; d++) { const x = e.p.x - Math.sin(to) * d, z = e.p.z - Math.cos(to) * d; if (rayWalls(e.p.x, y, e.p.z, x, y, z) < 1 || rayWalls(e.p.x, y - .7, e.p.z, x, y - .7, z) < 1 /* nor through what stands low */ || Math.abs(groundY(x, z, e.p.y) - e.p.y) > .4) break; back = d; }
  F = { e, t: 0, to, end: e.p.clone(), from: V(e.p.x - Math.sin(to) * back, e.p.y, e.p.z - Math.cos(to) * back), back, far: Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z), n: -1, step: 0, line: WORDS[e.kind][0], cut: [0, 2, 2.7 + count(WORDS[e.kind][0]) / PACE, 4.4 + count(WORDS[e.kind][0]) / PACE], side: R() < .5 ? 1 : -1, yaw: to };
  if (e.disk) { e.own = null; e.gone = 0; kliv(e, 1); F.end.copy(e.p); F.from.copy(e.p); F.to = F.yaw = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z); F.far = Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z); F.back = 4.4; F.disk = 1; F.ut = e.a; e.disk = e.ner = e.upp = 0; F.cut = F.cut.map((v, i) => i ? v + .8 : v); } // over the counter
  F.near = F.far < 26 && rayWalls(P.p.x, P.p.y + 1.6, P.p.z, e.p.x, e.p.y + 1.6, e.p.z) === 1; // otherwise he is seen in the dark, wherever he is
  if (D) { F.D = D; F.from.copy(D.top); } if (port) { if (e.kind === 'grannfru') F.cut = F.cut.map((v, i) => i ? v + SHOT - 2 : v); if (e.kind === 'galt') F.cut = F.cut.map((v, i) => i ? v + SKOTT - 2 : v); F.port = 1; F.near = 1; e.r.root.visible = false; }
  G.mode = 'film'; G.keys = {}; G.rmb = G.lmb = false; P.v.set(0, 0, 0); P.lock = null; P.swing = 0; if (F.near) { P.a = F.to + Math.PI; P.yaw = F.to; P.pitch = -.05; }
}
// a picture of somebody else's: fn draws it until it says no, then done. skip: from when it can be hurried
export function spela(e, fn, done, skip) { F = { e, t: 0, own: fn, done, skip, to: Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), side: R() < .5 ? 1 : -1 }; G.mode = 'film'; G.keys = {}; G.rmb = G.lmb = G.aimT = false; P.v.set(0, 0, 0); P.lock = null; P.swing = P.hurt = 0; }
const klart = () => { const f = F; F = null; G.mode = 'play'; f.done(); };
export function skipFilm() { if (F?.own) { if (F.t > F.skip) klart(); return; } if (F && F.t > (F.last ? 1.3 : .4)) (F.last ? fallen : finish)(); } // whoever is still hammering the button gets to hear him all the same
// one word at a time out of a jaw of bone: it opens with every word and shuts with a clack
function speak(e, t) { const n = count(F.line), k = t * PACE, i = Math.floor(k); if (t < 0) return 0; ui.bubble(F.line, i + 1); if (i < n && i !== F.word) { F.word = i; sfx(e.kind + (F.line.charCodeAt(i * 3 % F.line.length) & 3)); } return i < n ? .06 + .5 * Math.sin(Math.min(1, (k - i) * 1.25) * Math.PI) * (.6 + .4 * Math.sin(i * 2.6 + 1) ** 2) : .05; }
function fall(e) { end = null; G.S.q[last(e.kind)] = 1; e.st = 'chase'; e.open = e.tired = 0; F = { e, last: 1, t: 0, line: WORDS[e.kind][1], long: 1.9 + count(WORDS[e.kind][1]) / PACE, to: Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), side: R() < .5 ? 1 : -1 }; G.mode = 'film'; G.keys = {}; G.rmb = G.lmb = false; P.v.set(0, 0, 0); P.lock = null; P.swing = P.hurt = 0; sfx('growl'); }
export const lens = f => { G.cam.fov = f; G.cam.updateProjectionMatrix(); };
function fallen() { const e = F.e; F = null; ui.bubble(null); G.mode = 'play'; P.r.root.visible = true; P.inv = Math.max(P.inv, 1); lens(62); e.said = 1; hurtE(e, 1, P.p); }
const face = V(0, 0, 0);
function updLast(dt) {
  const e = F.e, t = F.t += dt, h = e.h, k = sm(t / .7); if (t >= F.long) return fallen(); if (t > .45 && !F.land) { F.land = 1; F.shake = .4; sfx('thud'); burst(V(e.p.x, e.p.y + .1, e.p.z), 18, '#8a8c94', 4, .13, 2, 1, 4); }
  for (const q of enemies) if (q !== e) q.r.root.visible = false; P.r.root.visible = false; e.a = F.to; e.r.root.visible = true; e.r.root.position.copy(e.p); e.r.root.rotation.y = e.a; animate(e.r, { speed: 0, dt, kneel: true, jaw: speak(e, t - .9), hurt: .25 * (1 - k) }); if (e.kind === 'styrelsen') ordet(e.r, e.r.jaw.rotation.x, F.word || 0); if (e.kind === 'grannfru') yxan(e, dt); e.r.head.rotation.x = L(e.r.head.rotation.x, -.12 + Math.sin(t * 1.7) * .06, k); e.r.head.rotation.z = F.side * .16 * k; e.r.dirty = true; e.r.root.updateMatrixWorld(true); e.r.head.getWorldPosition(face);
  const d = L(h * .7 + 1.2, h * .22 + 1.45, sm(t / 1.6)) + (e.kind === 'galt' ? 2.1 : 0), a = F.to + F.side * (e.kind === 'galt' ? .7 : .32), c = V(face.x + Math.sin(a) * d, face.y - h * .02, face.z + Math.cos(a) * d), m = face.clone(); m.y -= h * .035; F.shake = Math.max(0, (F.shake || 0) - dt * 1.3); const p = clear(m, c); if (!F.turn && k > .5 && p.distanceTo(m) < d * .85) { F.turn = 1; F.side *= -1; } /* a shelf in the way: from the other side */ if (!F.dim) { F.dim = 1; scene.traverse(l => { if (l.isPointLight && l.intensity && l.position.distanceTo(face) < 4) l.intensity *= .2; }); } /* his own torch would burn the face out */ p.y = Math.max(p.y + (R() - .5) * F.shake * .3, groundY(p.x, p.z, e.p.y) + .2); look(p, m, F.side * .07); lens(42);
}
function finish() { const e = F.e; F.D = null; SLAPP(e); ui.bubble(null); e.p.copy(F.end); e.a = F.to; e.cd = 1.2; e.st = e.boss ? 'chase' : e.st === 'idle' ? 'chase' : e.st; e.last ||= P.p.clone(); e.rush = e.leap = false; if (['wind', 'swing', 'rush'].includes(e.st)) e.st = 'chase'; const b = G.getBoss(); if (e.boss && b) { b.intro = .3; b.cd = .5; } P.inv = Math.max(P.inv, 1); F = null; G.mode = 'play'; G.cam.fov = 62; G.cam.updateProjectionMatrix(); }
export const look = (from, at, roll = 0) => { o.position.copy(from); o.quaternion.setFromRotationMatrix(M.lookAt(from, at, THREE.Object3D.DEFAULT_UP)); o.rotateZ(roll); G.cam.position.copy(from); G.cam.quaternion.copy(o.quaternion); };
export const clear = (a, b) => { const k = rayWalls(a.x, a.y, a.z, b.x, b.y, b.z, true); return k < 1 ? a.clone().lerp(b, Math.max(.15, k - .08)) : b; };
// The last one comes over the roof: he walks out to the edge of the nearest house, says what he has to say up there, jumps and lands in front of you with his staff in the ground. Then he roars like the others.
// The edge must be close enough to jump from, with nothing in the air between, and he must land where there is room for a fight. Without such a roof he comes walking
// Åhlénshuset has a box of teak on its roof, towards the square and the fountains, with a top that slopes (world.js)
const TO = [-31.6, 2.3], TU = [.714, .7], TV = [.698, -.717], teak = (u, v) => [TO[0] + TU[0] * u + TV[0] * v, TO[1] + TU[1] * u + TV[1] * v], teakY = (u, v) => { const a = (u + 2.2) / 19.2, b = (v + 2.2) / 21.2; return L(L(11.2, 10.4, a), L(9.7, 9.5, a), b) + .12; };
const TEAK = [{ l: 19.2, n: TV, at: (t, k) => teak(t - 2.2, k - 2.2), h: (t, k) => teakY(t - 2.2, k - 2.2) }, { l: 21.2, n: TU, at: (t, k) => teak(k - 2.2, t - 2.2), h: (t, k) => teakY(k - 2.2, t - 2.2) }], onTeak = ([x, z]) => { const p = x - TO[0], q = z - TO[1], u = p * TU[0] + q * TU[1], v = p * TV[0] + q * TV[1]; return u > -6 && u < 46 && v > -6 && v < 23; };
function roofFor(e, any = false) {
  const clear = (a, b) => rayWalls(...a, ...b) === 1, roomy = (x, z) => isFree(x, z, any ? 1.8 : 2.8) && (any || [.2, .4, .6, .8].every(k => isFree(L(x, P.p.x, k), L(z, P.p.z, k), .9))); /* no tree between you either */ let best = null, m = 1e9;
  for (const E of [...TEAK, ...roofEdges().filter(E => E.id !== TRAPPAN && E.y > 4 && E.y < 17 && !onTeak(E.at(E.l / 2, 2)))]) { for (let t = 3; t <= E.l - 3; t += 2) { const [ax, az] = E.at(t, .9), Y = E.h ? E.h(t, .9) : E.y, YB = E.h ? E.h(t, 5) : E.y, dp = Math.hypot(ax - P.p.x, az - P.p.z); if (dp > 34) continue;
    for (const [x, z] of [[e.p.x, e.p.z], E.at(t, -6), E.at(t, -8), E.at(t, -10)]) { const j = Math.hypot(x - ax, z - az), d = Math.hypot(x - P.p.x, z - P.p.z), out = (ax - x) * E.n[0] + (az - z) * E.n[1]; if (j < 5 || j > 14 || d < 7.5 || d > 19 || out < j * .75) continue; const y = groundY(x, z, 0), score = j * .5 + d + Math.abs(dp - d - j) * 1.5 + Y * .3; if (score >= m || Math.abs(y - P.p.y) > 1.2 || !roomy(x, z)) continue;
      const [bx, bz] = E.at(t, 5), [ex, ez] = E.at(t, -1.2); if (!clear([bx, YB + 1.4, bz], [ax, Y + 1.4, az]) || !clear([ax, Y + 1.6, az], [ex, Y + 2, ez]) || !clear([ex, Y + 2, ez], [x, y + 3.4, z]) || !clear([P.p.x, P.p.y + 1.6, P.p.z], [x, y + 1.6, z]) || !clear([P.p.x, P.p.y + 1.6, P.p.z], [ex, Y + 2.4, ez])) continue; m = score; best = { back: V(bx, YB, bz), top: V(ax, Y, az), end: V(x, y, z), out: Math.atan2(-E.n[0], -E.n[1]) }; } } }
  return best || (any ? null : roofFor(e, true)); // rather with something in the way than not at all
}
const AIR = 1.05, LAND = .75;
function updDrop(dt) {
  const e = F.e, D = F.D, h = e.h, t = F.t += dt, A = 1.9, B = A + .55 + count(F.line) / PACE, C = B + .3 + AIR, n = t < A ? 0 : t < B ? 1 : t < C ? 2 : 3, first = n !== F.d; F.d = n; let speed = 0, wind = 0, swing = 0, jaw = 0, c, l, fov = 50, roll = 0;
  if (t >= C + LAND) { F.D = null; F.t = F.cut[2]; return updFilm(0); } // from here on he does as the others do
  animate(P.r, { speed: 0, dt, idle: 1 }); P.r.root.visible = true; const jump = Math.atan2(D.end.x - D.top.x, D.end.z - D.top.z), s = Math.sin(jump), k = Math.cos(jump), from = (p, f, r, u) => V(p.x + s * f + k * r, p.y + u, p.z + k * f - s * r);
  e.a = jump; if (n === 0) { const q = Math.min(1, t / 1.75); e.p.lerpVectors(D.back, D.top, q); speed = D.back.distanceTo(D.top) / 1.75; if ((F.step -= dt) < 0 && q < 1) { F.step = .44; F.shake = .14; sfx('thud'); burst(from(D.top, .5, (R() - .5) * 2, .1), 5, '#8a8c94', 1.5, .1, .4, 1.1, 5); } c = from(D.top, L(8.5, 6.5, sm(q)), F.side * 3.2, -1.7); l = V(e.p.x, D.top.y + h * .55, e.p.z); fov = 50; roll = F.side * .05; }
  else if (n === 1) { e.p.copy(D.top); if (first) sfx('growl'); jaw = speak(e, t - A - .15); const q = (t - A) / (B - A), d = L(h * .5 + 1.2, h * .4 + .9, q); c = from(D.top, d, F.side * d * .4, h * .72); l = from(D.top, 0, 0, h * .9); fov = 42; roll = -F.side * .08; }
  else if (n === 2) { if (first) { ui.bubble(null); sfx('roar'); } const q = Math.max(0, (t - B - .3) / AIR), y = L(D.top.y, D.end.y, q) + 4 * 2.4 * q * (1 - q); e.p.lerpVectors(D.top, D.end, q); e.p.y = y; wind = sm((t - B) / .5); if (q > 0 && !F.off) { F.off = 1; sfx('swing'); burst(from(D.top, .3, 0, .1), 26, '#8a8c94', 4, .14, 1.5, 1.1, 5); } }
  else { const q = t - C; e.p.copy(D.end); swing = Math.min(1, .55 + q * 1.1); if (first) { F.shake = 1.1; sfx('thud'); sfx('burst'); sfx('bell'); for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283; burst(V(D.end.x + Math.sin(a) * 1.6, D.end.y + .1, D.end.z + Math.cos(a) * 1.6), 3, i % 4 ? '#8a8c94' : [4, 1.4, .3], 6, .15, 1.6, 1.1, 3); } burst(from(D.end, 1.4, 0, .2), 40, [4, 2, .5], 9, .05, 5, .8, 6); } }
  if (n > 1) { const g = Math.atan2(P.p.x - D.end.x, P.p.z - D.end.z), q = n === 2 ? sm((t - B) / (C - B)) : 1; c = V(D.end.x + Math.sin(g + F.side * .5) * 5.6, D.end.y + .55, D.end.z + Math.cos(g + F.side * .5) * 5.6); e.a = jump + Math.atan2(Math.sin(g - jump), Math.cos(g - jump)) * q; l = V(e.p.x, e.p.y + h * L(.6, .45, q), e.p.z); fov = L(44, 58, q); roll = F.side * .06 * (1 - q); }
  e.r.root.visible = true; e.r.root.position.copy(e.p); e.r.root.rotation.y = e.a; animate(e.r, { speed, dt, wind: n === 3 ? 0 : wind, swing, jaw, two: true, combo: n > 1 ? 'G' : 3, crouch: n === 3 && t - C < .45 }); if (n === 1) { e.r.head.rotation.x = .3; e.r.head.rotation.z = Math.sin(t * 2.2) * .2; }
  c = clear(n > 1 ? V(D.end.x, D.end.y + h * .6, D.end.z) : V(D.top.x, D.top.y + h * .6, D.top.z), c); F.shake = Math.max(0, (F.shake || 0) - dt * 1.4); c.x += (R() - .5) * F.shake * .3; c.y = Math.max(c.y + (R() - .5) * F.shake * .3, groundY(c.x, c.z, D.end.y) + .2); look(c, l, roll); lens(fov);
}
export function updFilm(dt) {
  if (F.own) { if (!F.own(F, dt)) klart(); return; }
  if (F.last) return updLast(dt); if (F.D) return updDrop(dt); updPorten(dt); const CUT = F.cut, e = F.e, t = F.t += dt, n = t < CUT[1] ? 0 : t < CUT[2] ? 1 : 2, q = Math.min(1, (t - CUT[n]) / (CUT[n + 1] - CUT[n])), h = e.h, first = n !== F.n; F.n = n; if (t >= CUT[3]) return finish(); const port = F.port && n === 0 && (e.kind === 'galt' ? galtFilm : e.kind === 'grannfru' ? frunFilm : portFilm)(F, dt); if (F.port && n > 0) SLAPP(e);
  animate(P.r, { speed: 0, dt, idle: 1 }); P.r.root.visible = true; P.r.root.rotation.y = P.a;
  let speed = 0, wind = 0, jaw = 0; if (n === 1) jaw = speak(e, t - CUT[1] - .15); else if (n === 2) { if (first) ui.bubble(null); jaw = .75 * sm(q * 5) * (1 - sm(q * 5 - 3.6)); } const ra = e.kind === 'ra';
  if (port) ; else if (n === 0) { // he comes, step by heavy step
    if (F.disk) { const k = Math.min(1, t / 2.5); speed = k < 1 ? 1.8 : 0; F.lag = kliv(e, k); if (k > .66 && !F.duns) { F.duns = 1; F.shake = .5; } }
    else { const k = Math.min(1, t / 1.9); e.p.lerpVectors(F.from, F.end, k); speed = F.back / 1.9; if ((F.step -= dt) < 0 && F.back) { F.step = .48; F.shake = .16; sfx('thud'); burst(V(e.p.x, F.end.y + .08, e.p.z), 8, e.boss ? '#d8d8e0' : ra ? '#4a5a2a' : '#8a8c94', 3, .12, 1.6, .8, 3); } }
  } else { e.p.copy(F.end); if (n === 1 && first) sfx(e.kind === 'polis' ? 'pant' : 'growl'); if (n === 2) { wind = sm(q * 3) * (1 - sm(q * 4 - 3)); if (first) { sfx('roar'); if (e.boss) sfx('bell'); } if (q < .75) F.shake = Math.max(F.shake || 0, .22); } }
  if (!port) { e.a = F.disk && n === 0 ? F.ut + Math.atan2(Math.sin(F.to - F.ut), Math.cos(F.to - F.ut)) * sm(t / 2.5 * 3 - 2) : F.to; e.r.root.visible = true; e.r.root.position.copy(e.p); e.r.root.rotation.y = e.a; animate(e.r, { speed, dt, wind, jaw, crouch: F.disk && n === 0 && F.lag, zombie: n === 0 && e.kind !== 'grannfru' && e.kind !== 'chef' && e.kind !== 'vagnvakt' && !e.boss, two: e.boss, combo: 3 }); if (e.kind === 'styrelsen') ordet(e.r, n === 1 ? jaw : e.r.jaw.rotation.x, F.word || 0); if (e.kind === 'grannfru') yxan(e, dt, speed); if (n === 1) { e.r.head.rotation.z = Math.sin(t * 2.2) * .28; e.r.head.rotation.y = F.side * .25; } }
  const at = (f, s, u) => V(F.end.x + Math.sin(F.to) * f + Math.cos(F.to) * s, F.end.y + u, F.end.z + Math.cos(F.to) * f - Math.sin(F.to) * s), mid = V(F.end.x, F.end.y + h * .5, F.end.z); let c, l, fov = 50, roll = 0;
  if (port) [c, l, fov] = port;
  else if (n === 0 && F.disk) { const k = sm(q); c = V(F.end.x + Math.sin(F.ut) * 2.2 + Math.cos(F.ut) * F.side * 1.5, F.end.y + L(.5, .8, k), F.end.z + Math.cos(F.ut) * 2.2 - Math.sin(F.ut) * F.side * 1.5); l = V(e.p.x, F.end.y + L(1.5, h * .68, k), e.p.z); fov = L(42, 56, k); roll = F.side * .05; }
  else if (n === 0) { c = at(h * .75 + .7, F.side * h * .5, .35); l = V(e.p.x, F.end.y + L(.4, h * .75, sm(q)), e.p.z); fov = 62; roll = F.side * .06; }
  else if (n === 1 && e.kind === 'galt') [c, l, fov] = galtKam(F, q);
  else if (n === 1) { const d = L(h * .5 + 1, h * .38 + .8, q); c = at(d, F.side * d * .35, h * .95); l = at(0, 0, h * .93); fov = 40; roll = -F.side * .1; }
  else if (F.near) { const p = P.p, s = Math.sin(F.to), k = Math.cos(F.to); c = V(p.x + s * 4.4 + k * .9, p.y + 1.9, p.z + k * 4.4 - s * .9); const eye = V(p.x, p.y + 1.72, p.z); c = clear(eye, c); l = V(L(p.x, F.end.x, .75), L(p.y + 1.4, F.end.y + h * .55, .7), L(p.z, F.end.z, .75)); fov = L(54, 62, sm(q)); }
  else { c = at(L(h * 1.7, h * 1.45, q), F.side * -h * .7, h * .3); l = at(0, 0, h * .62); fov = 55; }
  if (n < 2 || !F.near) c = clear(mid, c); F.shake = Math.max(0, (F.shake || 0) - dt * 1.3); c.x += (R() - .5) * F.shake * .3; c.y = Math.max(c.y + (R() - .5) * F.shake * .3, groundY(c.x, c.z, F.end.y) + .2); look(c, l, roll); G.cam.fov = fov; G.cam.updateProjectionMatrix();
}
