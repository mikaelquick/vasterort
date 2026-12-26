// Every boss makes an entrance: three shots and a few seconds, once, and in the middle one he says what he thinks of you.
// When he is beaten he sinks to his knees and gets his last words. Space skips both.
import * as THREE from 'three';
import { G, scene, P, W, enemies, burst, hurtE } from './game.js';
import { groundY, rayWalls } from './world.js';
import { animate } from './characters.js';
import { sfx } from './audio.js';
import { ui } from './ui.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), R = Math.random, L = (a, b, k) => a + (b - a) * k, sm = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const WORDS = { polis: ['Legitimation. Ingen? Då blir det batong.', 'Skriv i rapporten att jag vann.'], ra: ['Det var du som pissade på mitt träd.', 'Rör inte mina kantareller.'], chef: ['Medlemskort? Nej. Då hamnar du i charken.', 'Glöm inte kvittot.'], stins: ['Biljetten, tack. Jaså. En plankare.', 'Alla tåg är inställda.'], vagnvakt: ['Har du en tia? Inte? Då kör jag på dig.', 'Ställ tillbaka vagnen. Där du tog den.'] };
const PACE = 2.9, count = l => l.split(' ').length, last = k => 'l_' + k, met = k => 'f_' + k; let end = null, o = new THREE.Object3D(), M = new THREE.Matrix4(); let F = null, cue = null;
const WILD = ['polis', 'ra', 'vagnvakt']; // they walk about in the open and may have heard you from far away
export const film = () => F;
// ask for one; it starts as soon as the player stands on his own feet. Checks run without them unless they set G.films
export function announce(e) { if ((G.manual && !G.films) || F || cue || G.S.q[met(e.kind)] === 2 || !WORDS[e.kind]) return; cue = e; }
// true: he is beaten, but has something to say first, and falls when he has said it
export function lastWords(e) { if ((G.manual && !G.films) || !WORDS[e.kind] || e.said || P.dead || G.S.q[last(e.kind)]) return false; e.hp = .01; e.dying = 1; end = e; return true; }
export const forget = () => { cue = F = end = null; ui.bubble(null); if (G.mode === 'film') G.mode = 'play'; };
export function filmDue() { if (end && G.mode === 'play') { if (P.dead || !enemies.includes(end)) end = null; else { P.inv = Math.max(P.inv, .3); if (!P.grab && !(P.leap > 0)) return fall(end); } } const e = cue; if (!e || G.mode !== 'play') return; if (e.st === 'dead' || !enemies.includes(e) || P.dead) { cue = null; return; } if (P.grab || P.hid || P.room || P.leap > 0 || P.roll > 0) return; cue = null; if (WILD.includes(e.kind) && (e.st === 'idle' || Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z) > 24 || rayWalls(P.p.x, P.p.y + 1.6, P.p.z, e.p.x, e.p.y + e.h * .8, e.p.z) < 1)) return; start(e); } // too far off or behind a house: it comes when you meet
function start(e) {
  G.S.q[met(e.kind)] = 2; const to = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), y = e.p.y + 1; let back = 0; for (let d = 1; d <= 7; d++) { const x = e.p.x - Math.sin(to) * d, z = e.p.z - Math.cos(to) * d; if (rayWalls(e.p.x, y, e.p.z, x, y, z) < 1 || Math.abs(groundY(x, z, e.p.y) - e.p.y) > .4) break; back = d; }
  F = { e, t: 0, to, end: e.p.clone(), from: V(e.p.x - Math.sin(to) * back, e.p.y, e.p.z - Math.cos(to) * back), back, far: Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z), n: -1, step: 0, line: WORDS[e.kind][0], cut: [0, 2, 2.7 + count(WORDS[e.kind][0]) / PACE, 4.4 + count(WORDS[e.kind][0]) / PACE], side: R() < .5 ? 1 : -1, yaw: to };
  F.near = F.far < 26 && rayWalls(P.p.x, P.p.y + 1.6, P.p.z, e.p.x, e.p.y + 1.6, e.p.z) === 1; // otherwise he is seen in the dark, wherever he is
  G.mode = 'film'; G.keys = {}; G.rmb = G.lmb = false; P.v.set(0, 0, 0); P.lock = null; P.swing = 0; if (F.near) { P.a = to + Math.PI; P.yaw = to; P.pitch = -.05; }
}
export function skipFilm() { if (F && F.t > (F.last ? 1.3 : .4)) (F.last ? fallen : finish)(); } // whoever is still hammering the button gets to hear him all the same
// one word at a time out of a jaw of bone: it opens with every word and shuts with a clack
function speak(e, t) { const n = count(F.line), k = t * PACE, i = Math.floor(k); if (t < 0) return 0; ui.bubble(F.line, i + 1); if (i < n && i !== F.word) { F.word = i; sfx(e.kind + (F.line.charCodeAt(i * 3 % F.line.length) & 3)); } return i < n ? .06 + .5 * Math.sin(Math.min(1, (k - i) * 1.25) * Math.PI) * (.6 + .4 * Math.sin(i * 2.6 + 1) ** 2) : .05; }
function fall(e) { end = null; G.S.q[last(e.kind)] = 1; e.st = 'chase'; e.open = e.tired = 0; F = { e, last: 1, t: 0, line: WORDS[e.kind][1], long: 1.9 + count(WORDS[e.kind][1]) / PACE, to: Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), side: R() < .5 ? 1 : -1 }; G.mode = 'film'; G.keys = {}; G.rmb = G.lmb = false; P.v.set(0, 0, 0); P.lock = null; P.swing = P.hurt = 0; sfx('growl'); }
const lens = f => { G.cam.fov = f; G.cam.updateProjectionMatrix(); };
function fallen() { const e = F.e; F = null; ui.bubble(null); G.mode = 'play'; P.r.root.visible = true; P.inv = Math.max(P.inv, 1); lens(62); e.said = 1; hurtE(e, 1, P.p); }
const face = V(0, 0, 0);
function updLast(dt) {
  const e = F.e, t = F.t += dt, h = e.h, k = sm(t / .7); if (t >= F.long) return fallen(); if (t > .45 && !F.land) { F.land = 1; F.shake = .4; sfx('thud'); burst(V(e.p.x, e.p.y + .1, e.p.z), 18, '#8a8c94', 4, .13, 2, 1, 4); }
  for (const q of enemies) if (q !== e) q.r.root.visible = false; P.r.root.visible = false; e.a = F.to; e.r.root.visible = true; e.r.root.position.copy(e.p); e.r.root.rotation.y = e.a; animate(e.r, { speed: 0, dt, kneel: true, jaw: speak(e, t - .9), hurt: .25 * (1 - k) }); e.r.head.rotation.x = L(e.r.head.rotation.x, -.12 + Math.sin(t * 1.7) * .06, k); e.r.head.rotation.z = F.side * .16 * k; e.r.dirty = true; e.r.root.updateMatrixWorld(true); e.r.head.getWorldPosition(face);
  const d = L(h * .7 + 1.2, h * .22 + 1.45, sm(t / 1.6)), a = F.to + F.side * .32, c = V(face.x + Math.sin(a) * d, face.y - h * .02, face.z + Math.cos(a) * d), m = face.clone(); m.y -= h * .035; F.shake = Math.max(0, (F.shake || 0) - dt * 1.3); const p = clear(m, c); if (!F.turn && k > .5 && p.distanceTo(m) < d * .85) { F.turn = 1; F.side *= -1; } /* a shelf in the way: from the other side */ if (!F.dim) { F.dim = 1; scene.traverse(l => { if (l.isPointLight && l.intensity && l.position.distanceTo(face) < 4) l.intensity *= .2; }); } /* his own torch would burn the face out */ p.y = Math.max(p.y + (R() - .5) * F.shake * .3, groundY(p.x, p.z, e.p.y) + .2); look(p, m, F.side * .07); lens(42);
}
function finish() { const e = F.e; ui.bubble(null); e.p.copy(F.end); e.a = F.to; e.cd = 1.2; e.st = e.boss ? 'chase' : e.st === 'idle' ? 'chase' : e.st; e.last ||= P.p.clone(); e.rush = e.leap = false; if (['wind', 'swing', 'rush'].includes(e.st)) e.st = 'chase'; const b = G.getBoss(); if (e.boss && b) { b.intro = .3; b.cd = 1.4; } P.inv = Math.max(P.inv, 1); F = null; G.mode = 'play'; G.cam.fov = 62; G.cam.updateProjectionMatrix(); }
const look = (from, at, roll = 0) => { o.position.copy(from); o.quaternion.setFromRotationMatrix(M.lookAt(from, at, THREE.Object3D.DEFAULT_UP)); o.rotateZ(roll); G.cam.position.copy(from); G.cam.quaternion.copy(o.quaternion); };
const clear = (a, b) => { const k = rayWalls(a.x, a.y, a.z, b.x, b.y, b.z, true); return k < 1 ? a.clone().lerp(b, Math.max(.15, k - .08)) : b; };
export function updFilm(dt) {
  if (F.last) return updLast(dt); const CUT = F.cut, e = F.e, t = F.t += dt, n = t < CUT[1] ? 0 : t < CUT[2] ? 1 : 2, q = Math.min(1, (t - CUT[n]) / (CUT[n + 1] - CUT[n])), h = e.h, first = n !== F.n; F.n = n; if (t >= CUT[3]) return finish();
  animate(P.r, { speed: 0, dt, idle: 1 }); P.r.root.visible = true; P.r.root.rotation.y = P.a;
  let speed = 0, y = 0, wind = 0, kneel = false, jaw = 0; if (n === 1) jaw = speak(e, t - CUT[1] - .15); else if (n === 2) { if (first) ui.bubble(null); jaw = .75 * sm(q * 5) * (1 - sm(q * 5 - 3.6)); } const ra = e.kind === 'ra';
  if (n === 0) { // he comes: out of the trees from above, or step by heavy step
    if (ra) { y = t < .75 ? 9 * (1 - (t / .75) ** 2) : 0; kneel = t > .75 && t < 1.5; e.p.copy(F.end); if (t >= .75 && !F.land) { F.land = 1; F.shake = .5; sfx('thud'); sfx('bones'); burst(F.end.clone().setY(F.end.y + .1), 50, '#4a5a2a', 7, .13, 4, 1.4, 5); } }
    else { const k = Math.min(1, t / 1.9); e.p.lerpVectors(F.from, F.end, k); speed = F.back / 1.9; if ((F.step -= dt) < 0 && F.back) { F.step = .48; F.shake = .16; sfx('thud'); burst(V(e.p.x, F.end.y + .08, e.p.z), 8, e.boss ? '#d8d8e0' : '#8a8c94', 3, .12, 1.6, .8, 3); } }
  } else { e.p.copy(F.end); if (n === 1 && first) sfx(e.kind === 'polis' ? 'pant' : 'growl'); if (n === 2) { wind = sm(q * 3) * (1 - sm(q * 4 - 3)); if (first) { sfx('roar'); if (e.boss) sfx('bell'); } if (q < .75) F.shake = Math.max(F.shake || 0, .22); } }
  e.a = F.to; e.r.root.visible = true; e.r.root.position.set(e.p.x, e.p.y + y, e.p.z); e.r.root.rotation.y = e.a; animate(e.r, { speed, dt, wind, kneel, jaw, zombie: n === 0 && e.kind !== 'chef' && e.kind !== 'vagnvakt' && !e.boss, two: e.boss, combo: 3 }); if (n === 1) { e.r.head.rotation.z = Math.sin(t * 2.2) * .28; e.r.head.rotation.y = F.side * .25; }
  const at = (f, s, u) => V(F.end.x + Math.sin(F.to) * f + Math.cos(F.to) * s, F.end.y + u, F.end.z + Math.cos(F.to) * f - Math.sin(F.to) * s), mid = V(F.end.x, F.end.y + h * .5, F.end.z); let c, l, fov = 50, roll = 0;
  if (n === 0) { c = at(h * .75 + .7, F.side * h * .5, .35); l = V(e.p.x, F.end.y + (ra ? L(h * 1.1, h * .5, sm(t / .8)) : L(.4, h * .75, sm(q))), e.p.z); fov = 62; roll = F.side * .06; }
  else if (n === 1) { const d = L(h * .5 + 1, h * .38 + .8, q); c = at(d, F.side * d * .35, h * .95); l = at(0, 0, h * .93); fov = 40; roll = -F.side * .1; }
  else if (F.near) { const p = P.p, s = Math.sin(F.to), k = Math.cos(F.to); c = V(p.x + s * 4.4 + k * .9, p.y + 1.9, p.z + k * 4.4 - s * .9); const eye = V(p.x, p.y + 1.72, p.z); c = clear(eye, c); l = V(L(p.x, F.end.x, .75), L(p.y + 1.4, F.end.y + h * .55, .7), L(p.z, F.end.z, .75)); fov = L(54, 62, sm(q)); }
  else { c = at(L(h * 1.7, h * 1.45, q), F.side * -h * .7, h * .3); l = at(0, 0, h * .62); fov = 55; }
  if (n < 2 || !F.near) c = clear(mid, c); F.shake = Math.max(0, (F.shake || 0) - dt * 1.3); c.x += (R() - .5) * F.shake * .3; c.y = Math.max(c.y + (R() - .5) * F.shake * .3, groundY(c.x, c.z, F.end.y) + .2); look(c, l, roll); G.cam.fov = fov; G.cam.updateProjectionMatrix();
}
