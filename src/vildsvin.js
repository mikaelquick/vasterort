// The boar on the parking behind Kirunaplan. All that is told is that something lives there. You walk in among the cars, there is a squeal from above, a shadow on the asphalt that grows, and then he is there.
// He is an animal: he charges, he bites two and three times running, he throws you up with his tusks, and he rears and comes down so that the ground goes in a ring. Everybody else keeps away from him, and those who stand under him when he lands have no choice.
import { sank } from './hojd.js';
import * as THREE from 'three';
import { groundY, isFree, rayWalls } from './world.js';
import { animate } from './characters.js';
import { sling } from './tyngd.js';
import { impact } from './svep.js';
import { wave, varsel } from './vagor.js';
import { G, P, enemies, burst, hurtPlayer, quake, sfx_ as sfx } from './game.js';
import { announce, unseen } from './film.js';
import { sistaUpd, sistaAv } from './sista.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), R = Math.random, L = (a, b, t) => a + (b - a) * t, sm = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t), DUST = '#8a7a68', STONE = '#6a6670';
export const HEM = [-104, -136], NEAR = 14.5, HIGH = 46, FALL = 1.05, WARN = 1.5; let skugga = null, shoo = 0;
export function buildGalt(scene) { const n = 40, p = [0, 0, 0], c = [.02, .01, .05, .8], q = []; for (let i = 0; i <= n; i++) { const a = i / n * 6.2832; for (const [r, k] of [[.72, .74], [1, 0]]) { p.push(Math.sin(a) * r, 0, Math.cos(a) * r); c.push(.02, .01, .05, k); } if (i < n) { const k = 1 + i * 2; q.push(0, k, k + 2, k, k + 1, k + 3, k, k + 3, k + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 4)); g.setIndex(q); skugga = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, forceSinglePass: true, depthWrite: false, side: 2, fog: false, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 })); skugga.visible = skugga.frustumCulled = false; skugga.renderOrder = 5; scene.add(skugga); }
const shade = (e, k) => { skugga.visible = k > 0; if (k > 0) { skugga.position.set(e.home.x, e.home.y + .05, e.home.z); skugga.scale.set(L(5.5, 2.1, k), 1, L(5.5, 2.6, k)); skugga.rotation.y = e.a; skugga.material.opacity = L(.12, 1, k); } };
const roomy = (x, z) => isFree(x, z, 1.5) && [0, 1, 2, 3, 4, 5, 6, 7].every(i => isFree(x + Math.cos(i * .785) * 1.7, z + Math.sin(i * .785) * 1.7, .5));
// in front of you, a good leap away, on open asphalt and with nothing between
function where() { let best = null, m = 1e9; for (let i = 0; i < 80; i++) { const a = i * 2.4, d = 8 + i % 5, x = P.p.x + Math.cos(a) * d, z = P.p.z + Math.sin(a) * d, far = Math.hypot(x - HEM[0], z - HEM[1]); if (far > 13 || !roomy(x, z) || rayWalls(P.p.x, P.p.y + .7, P.p.z, x, P.p.y + .7, z) < 1) continue; const s = far * .5 + Math.abs(d - 9.5) + 3 * (Math.sin(P.yaw) * Math.cos(a) + Math.cos(P.yaw) * Math.sin(a)); if (s < m) { m = s; best = [x, z]; } } return best || HEM; }
// e.gom: 1 waits up there, 2 the shadow grows, 3 the picture is about to begin, 4 he falls
export function gomGalt(e) { e.gom = 1; e.gone = 1; e.lurk = 1; e.gt0 = 0; e.r.root.visible = false; e.home.set(HEM[0], groundY(...HEM), HEM[1]); e.p.copy(e.home).y += HIGH; e.r.root.position.copy(e.p); shade(e, 0); }
export const slappGalt = e => { if (!e.gom) return; e.gom = 0; e.gone = 0; e.lurk = 0; e.p.copy(e.home); e.r.root.visible = true; e.r.root.position.copy(e.p); shade(e, 0); };
// in the boss hunt he comes the same way, but where he was told
export const uppifran = e => { e.gom = 2; e.gone = 1; e.gt0 = 0; e.r.root.visible = false; e.home.y = groundY(e.home.x, e.home.z); e.p.copy(e.home).y += HIGH; sfx('gaFall', 6); };
export const inne = () => !P.dead && !P.room && !P.grab && P.p.y - sank(P.p.x, P.p.z) < 1.4 && P.p.y - sank(P.p.x, P.p.z) > -1 && Math.hypot(P.p.x - HEM[0], P.p.z - HEM[1]) < NEAR;
// down he comes: the asphalt breaks, and whoever is near goes flying. Not you: you were warned, and only right under him does it hurt
function ner(e, film) {
  e.p.copy(e.home); const d = e.p.distanceTo(P.p), y = e.p.y; quake(1.2); sfx('thud', d * .2); sfx('bang', d * .2); sfx('burst', d * .2); const m = e.mv, n = e.n; e.mv = 'r'; e.n = 0; e.blk = false; impact(e, d * .5); e.mv = m; e.n = n; wave(e.p.x, y, e.p.z, 9, 0);
  for (let i = 0; i < 30; i++) { const a = i / 30 * 6.283; burst(V(e.p.x + Math.sin(a) * 1.8, y + .1, e.p.z + Math.cos(a) * 1.8), 4, i % 3 ? DUST : STONE, 7, .19, 2.4, 1.2, 4); } burst(V(e.p.x, y + .4, e.p.z), 40, STONE, 8, .16, 9, 1.3, 15);
  for (const o of [...enemies]) { const x = o.p.x - e.p.x, z = o.p.z - e.p.z, l = Math.hypot(x, z); if (o === e || o.boss || o.mini || o.own || o.frozen || o.lurk || o.st === 'dead' || o.st === 'held' || o.kind === 'mas' || l > 13 || Math.abs(o.p.y - y) > 2) continue; sling(e, o, x, z, 6.5 - l * .2); }
  if (!film && d < 2.6) hurtPlayer(3, e.p);
}
export function svin(e, dt) {
  if (!e.gom) return false; if (e.gom === 10) { if (G.mode === 'play') sistaUpd(e, dt, G.real || dt); hall(e, dt); return true; } e.gone = 1; e.r.root.visible = false; if (G.mode !== 'play') return true; const t = e.gt0 += dt;
  if (e.gom === 1) { e.gt0 = 0; if (!inne()) return true; const [x, z] = where(); e.home.set(x, groundY(x, z), z); e.a = Math.atan2(P.p.x - x, P.p.z - z); e.gom = 2; sfx('gaFall', 6); return true; }
  if (e.gom === 2) { shade(e, sm(t / WARN)); if (unseen(e)) { if (t > .5) { e.gom = 3; e.gt0 = 0; announce(e, true); } } else if (t > WARN) { e.gom = 4; e.gt0 = 0; } return true; }
  if (e.gom === 3) { if (t > 1.6) { e.gom = 4; e.gt0 = 0; } return true; }
  const k = Math.min(1, t / .55); shade(e, 1); falla(e, k, dt); e.r.root.visible = true; if (k < 1) return true;
  slappGalt(e); ner(e); e.st = 'stun'; e.t = 1.1; e.kneel = .8; e.det = 1; e.lost = 0; e.see = true; e.last = P.p.clone(); e.cd = .5; setTimeout(() => sfx('gaRoar', 2), 500); return false;
}
function falla(e, k, dt) { e.p.copy(e.home).y += HIGH * (1 - k * k); e.r.root.position.copy(e.p); e.r.root.rotation.set(0, e.a, 0); animate(e.r, { speed: 9, dt, jaw: .9 }); e.r.body.rotation.x = -.5 * (1 - k) + Math.sin(k * 9) * .1; e.r.dirty = true; }
// ---- the picture: a small thing in the sky that becomes a big one, and then he gets up out of his own hole
export const SHOT = 4.1; const HIT = 1.75;
export function galtFilm(F, dt) {
  const e = F.e, t = F.t, s = Math.sin(F.to), c = Math.cos(F.to), at = (f, r, u) => V(e.home.x + s * f + c * r, e.home.y + u, e.home.z + c * f - s * r); e.a = F.to;
  if (t < HIT) { const k = sm(t / HIT) * .25 + (t / HIT) ** 2 * .75; shade(e, sm(t / HIT)); falla(e, Math.sqrt(Math.min(1, k)), dt); e.r.root.visible = true; if (!F.pip) { F.pip = 1; sfx('gaFall'); } const y = e.p.y - e.home.y; return [at(7.5, F.side * 2.6, .35), at(0, 0, Math.max(1.2, y * .93)), L(34, 62, t / HIT)]; }
  shade(e, 0); if (!F.ner) { F.ner = 1; F.shake = 1.6; ner(e, true); } e.p.copy(e.home); const q = t - HIT, up = q > 1.15; e.r.root.visible = true; e.r.root.position.copy(e.p); e.r.root.rotation.set(0, e.a, 0); animate(e.r, { speed: 0, dt, kneel: !up, jaw: up ? .25 : 0 }); if (up && !F.upp) { F.upp = 1; sfx('gaSnort'); burst(at(2.2, 0, 1.1), 16, '#d8d4d0', 3, .12, 1, .8, -.5); }
  return [at(7.5, F.side * 2.6, .5), at(.6, 0, L(.8, 1.25, sm(q / 1.4))), L(58, 46, sm(q / 2))];
}
// his face is far out in front of him, so the camera has to look somewhere else than with the others
export const galtKam = (F, q) => { const s = Math.sin(F.to), c = Math.cos(F.to), at = (f, r, u) => V(F.end.x + s * f + c * r, F.end.y + u, F.end.z + c * f - s * r), d = L(5.1, 4.3, q); return [at(d, F.side * 1.9, 1.05), at(1.6, 0, 1.35), 44]; };
// ---- while he fights. Called after he has been drawn in his place
const blow = e => e.st === 'wind' || e.st === 'swing' ? e.mv?.[e.n] : '';
export function galta(e, dt, speed) {
  const d = e.p.distanceTo(P.p), k = blow(e), s = Math.sin(e.a), c = Math.cos(e.a);
  // his head is longer than he is wide: you do not stand inside it
  if (e.st !== 'dead' && !(P.leap > 0 && P.glid) && !P.roll && Math.abs(P.p.y - e.p.y) < 1.6) { const x = P.p.x - e.p.x - s * 1.55, z = P.p.z - e.p.z - c * 1.55, l = Math.hypot(x, z), q = .95; if (l < q && l > .01) { const n = (q - l) * Math.min(1, dt * 12); e.p.x -= x / l * n; e.p.z -= z / l * n; } }
  if (speed > 1 && e.st !== 'rush') { const g = Math.sign(Math.sin(e.r.ph * 1.05)); if (g !== e.gs) { e.gs = g; if (d < 26) { sfx('thud', 4 + d); burst(e.p.clone().setY(e.p.y + .06), 4, DUST, 1.6, .11, 1, .6, 3); } } }
  if (e.rush && e.st === 'wind') { if (R() < dt * 30) burst(V(e.p.x + s * .5 + c * .4, e.p.y + .1, e.p.z + c * .5 - s * .4), 3, STONE, 3, .08, 3, .6, 11); if (!e.paw) { e.paw = 1; sfx('gaPaw', d * .3); } } else e.paw = 0;
  if (e.st === 'wind' && k === 'r') varsel(V(e.p.x + s * 1.3, e.p.y, e.p.z + c * 1.3), e.t / e.wind, 5.4);
  if (R() < dt * (k ? 14 : 3) && d < 22 && e.r.root.visible) burst(V(e.p.x + s * 2.4, e.p.y + 1 + R() * .3, e.p.z + c * 2.4), 1, R() < .5 ? '#7fa04a' : '#c8d0b8', .7, .05, -.4, .7, 9); // he drools
  hall(e, dt);
}
// the others keep off: away from the middle of it, and not back again at once
const ivag = (o, e) => { const x = o.p.x - (e.p.x + P.p.x) / 2, z = o.p.z - (e.p.z + P.p.z) / 2, l = Math.hypot(x, z) || 1; o.srch = 0; o.go = V(o.p.x + x / l * 8, 0, o.p.z + z / l * 8); o.t = 6; o.bort = G.t + 5; };
function hall(e, dt) {
  if ((shoo -= dt) < 0 && e.st !== 'idle' && e.st !== 'dead') { shoo = .3; for (const o of enemies) { if (o === e || o.boss || o.mini || o.own || o.frozen || o.lurk || o.kind === 'mas' || o.p.distanceTo(e.p) > 42) continue; if (o.st === 'idle') { o.det = Math.min(o.det, .2); o.sus = null; o.srch = 0; /* nothing to look for, so he does not look either: he had no place to go to, and that stopped every picture until he had looked long enough */ if ((o.go || o.p.distanceTo(e.p) < 9 || o.p.distanceTo(P.p) < 9) && !(o.bort > G.t)) ivag(o, e); continue; } if (o.st !== 'chase') continue; o.st = 'idle'; o.det = 0; ivag(o, e); } }
}
// both forefeet in the ground: a ring goes out that you jump over, and it is no danger to whoever is under his belly or got away
export function stamp(e, past) { const s = Math.sin(e.a), c = Math.cos(e.a); wave(e.p.x + s * 1.3, e.p.y, e.p.z + c * 1.3, 6.5, 2, past); quake(.8); sfx('thud'); sfx('bang', 3); }
export const slut = () => { sistaAv(); if (skugga) skugga.visible = false; };
