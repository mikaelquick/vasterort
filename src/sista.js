// The boar's last charge. He falls, it looks like the end of him, and then an eye opens. He gets up, you stand a good way off, and he comes at you with everything he has left while time runs slower and slower.
// Three sore boils glow on him: burst them all before he is there, and he goes down on his snout at your feet and says his real last words. If he reaches you, you are dead, unless you got out of his way: then he turns and comes again, and what is burst stays burst.
// He is not in the ordinary list of states while it lasts: e.gom is 10, and everything he does is done here (svin in vildsvin.js hands him over).
import * as THREE from 'three';
import { groundY, isFree, rayWalls } from './world.js';
import { animate } from './characters.js';
import { spela, look, lens } from './film.js';
import { G, P, scene, GUN, enemies, burst, hurtPlayer, hurtE, quake, sfx_ as sfx } from './game.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), R = Math.random, L = (a, b, k) => a + (b - a) * k, sm = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t), ang = a => Math.atan2(Math.sin(a), Math.cos(a)), DUST = '#8a7a68', PUS = [2.6, 2.9, .5], BLOD = '#7a1420';
export const LANGT = 14.5, SAKTA = .17, FART = 13; const BOLD = [['head', 0, .52, .7], ['body', .53, .34, .84], ['body', -.53, .34, .84]]; // where they sit: on his forehead and on each shoulder, all three towards you
let s = null, M = null; export const sista = () => s;
// ---- the boils: a glowing ball, and round it a ring that closes again and again, seen through everything
function build() {
  const ring = new THREE.RingGeometry(.86, 1, 40), ball = new THREE.IcosahedronGeometry(1, 2); M = BOLD.map(() => { const g = new THREE.Group(), b = new THREE.Mesh(ball, new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 1.5, .25), fog: false })), r = new THREE.Mesh(ring, new THREE.MeshBasicMaterial({ color: new THREE.Color(3.6, 2.6, .8), transparent: true, depthTest: false, depthWrite: false, fog: false, side: 2 })); r.renderOrder = 9; g.add(b, r); g.b = b; g.r = r; g.visible = false; g.traverse(o => o.frustumCulled = false); scene.add(g); return g; });
}
export const lagg = e => { e.r.root.updateMatrixWorld(true); return BOLD.map(([k, x, y, z]) => e.r[k].localToWorld(V(x, y, z))); }; // where they are right now
function visa(e, dt) {
  const w = lagg(e); s.puls += dt; M.forEach((g, i) => { const on = g.visible = !s.traff[i] && s.lyser > i && s.ph !== 'slut'; s.w[i].copy(w[i]); if (!on) return; const p = (s.puls * 1.5 + i * .21) % 1, full = s.ph === 'rush' ? 1 : .55; g.position.copy(w[i]); g.b.scale.setScalar((.15 + Math.sin(s.puls * 9 + i) * .02) * (s.ph === 'rush' ? 1.2 : 1)); g.r.quaternion.copy(G.cam.quaternion); g.r.scale.setScalar(L(.52, .22, sm(p))); g.r.material.opacity = Math.sin(p * Math.PI) * full; });
}
const slack = () => { if (M) for (const g of M) g.visible = false; };
export function sistaAv() { s = null; G.sakta = 1; slack(); }
// ---- open ground between him and you, as long as it can be found
/* du: it ends where you stand, and you may stand close to a car: the last bit need not be as wide, or he would never come */ const klar = (ax, az, bx, bz, r = 1.1, du = false) => { const l = Math.hypot(bx - ax, bz - az), n = Math.ceil(l); for (let i = 0; i <= n; i++) { const x = L(ax, bx, i / n), z = L(az, bz, i / n); if (!isFree(x, z, du && l * (1 - i / n) < 1.7 ? .3 : i === n ? .6 : r) || Math.abs(groundY(x, z) - groundY(ax, az)) > .35) return false; } return rayWalls(ax, 1.2, az, bx, 1.2, bz) === 1; };
function bana(x, z, a0, r) { for (const d of [LANGT, 13, 11.5, 10]) for (let i = 0; i < 32; i++) { const a = a0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .2, X = x + Math.sin(a) * d, Z = z + Math.cos(a) * d; if (r ? klar(x, z, X, Z) : klar(X, Z, x, z, 1.1, true)) return [X, Z, a]; } return null; }
// ---- he has nothing left. True: he is not dead yet, whatever it looks like
export function reser(e) {
  if (e.kind !== 'galt' || e.klar || P.dead || e.gom || (G.manual && !G.sista)) return false; if (!M) build(); e.hp = .01; e.gom = 10; e.rush = false; e.buck = e.gap = e.tired = e.kneel = 0; e.mv = null; e.st = 'stun'; e.t = 0; s = { e, ph: 'dod', t: 0, traff: [0, 0, 0], w: [V(), V(), V()], lyser: 0, puls: 0, varv: 0 }; return true;
}
// ---- the picture: it looks just like when the others die. Then it does not
const SLUT = 7.1;
function dodFilm(F, dt) {
  const e = F.e, t = F.t += dt, sn = Math.sin(F.to), cs = Math.cos(F.to), at = (f, r, u) => V(e.p.x + sn * f + cs * r, e.p.y + u, e.p.z + cs * f - sn * r), first = k => !F[k] && (F[k] = 1); e.a = F.to; e.r.root.visible = true; e.r.root.position.copy(e.p); e.r.root.rotation.set(0, e.a, 0); P.r.root.visible = t > 4.9;
  const up = sm((t - 3.5) / .75), dead = t < .75 ? (t / .75) ** 2 : 1 - up; let c, l, fov = 44, roll = 0, k = 0;
  if (t > .62 && first('ner')) { F.shake = .9; sfx('thud'); sfx('bones'); for (let i = 0; i < 14; i++) burst(at((R() - .3) * 3, (R() - .5) * 2, .1), 3, DUST, 4, .15, 1.6, 1.1, 3); }
  if (t < 2.7) { const q = sm(t / 2.6); c = at(L(5.4, 4.2, q), F.side * L(3.4, 2.4, q), L(1.5, .8, q)); l = at(1.3, .2, L(.9, .6, q)); fov = L(46, 40, q); roll = F.side * .07; } // the end of him
  else if (t < 3.5) { if (first('oga')) { sfx('gaSnort'); e.r.root.updateMatrixWorld(true); F.eye = e.r.head.localToWorld(V(.3, .31, .47)); burst(F.eye, 10, [4, 1.2, .2], 2, .03, 1, .5, 0); } const q = (t - 2.7) / .8; k = Math.max(0, 1 - Math.abs(q - .25) * 5) * .4 + sm(q * 2 - 1) * .16; c = F.eye.clone().add(V(sn * .75 - cs * (1.25 - q * .2), .5, cs * .75 + sn * (1.25 - q * .2))); l = F.eye.clone().add(V(sn * .1, -.12, cs * .1)); fov = 38; } // and yet
  else if (t < 4.9) { if (first('upp')) { sfx('gaRoar'); F.shake = .5; burst(at(0, 0, .3), 24, DUST, 5, .14, 2, 1, 4); } const q = sm((t - 3.5) / 1.4); c = at(L(4.8, 5.6, q), -F.side * 2, .4); l = at(.7, 0, L(.6, 1.7, q)); fov = L(48, 56, q); F.shake = Math.max(F.shake || 0, .16); }
  else { if (first('bort')) stall(e); F.to = e.a; const S1 = Math.sin(e.a), C1 = Math.cos(e.a), q = sm((t - 4.9) / 2); P.r.root.position.copy(P.p); P.r.root.rotation.y = P.a; animate(P.r, { speed: 0, dt, idle: 1 }); c = V(P.p.x + S1 * L(3, 4.6, q) - C1 * .7, P.p.y + L(1.2, 1.9, q), P.p.z + C1 * L(3, 4.6, q) + S1 * .7); l = V(L(P.p.x, e.p.x, .8), P.p.y + 1.35, L(P.p.z, e.p.z, .8)); fov = L(44, 62, q); if (first('paw')) sfx('gaPaw', 4); }
  if (t > 4.9) animate(e.r, { speed: 0, dt, e: Object.assign(F.sken ||= { rush: true, st: 'wind', n: 0 }, { t: t - 4.9 }) }); else { animate(e.r, { speed: 0, dt, dead, jaw: k }); if (t > 3.9) { e.r.jaw.rotation.x = Math.max(e.r.jaw.rotation.x, sm((t - 3.9) / .3) * .95); e.r.head.rotation.x -= sm((t - 3.9) / .3) * .3; e.r.dirty = true; } }
  if (t < 4.9) { const w = rayWalls(e.p.x, e.p.y + 1.3, e.p.z, c.x, c.y, c.z, true); if (w < 1) c.lerpVectors(V(e.p.x, e.p.y + 1.3, e.p.z), c, Math.max(.3, w - .06)); } F.shake = Math.max(0, (F.shake || 0) - dt * 1.4); c.x += (R() - .5) * F.shake * .25; c.y = Math.max(c.y + (R() - .5) * F.shake * .25, groundY(c.x, c.z, e.p.y) + .2); look(c, l, roll); lens(fov); return t < SLUT;
}
// you are put a good way off, face to face with him
function stall(e) {
  const a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z); let b = bana(e.p.x, e.p.z, a, 1); if (!b) for (const [x, z] of [[-112, -141], [-100, -141], [-104, -138], [-95, -139]]) if (isFree(x, z, 1.3) && (b = bana(x, z, a, 1))) { e.p.set(x, groundY(x, z), z); break; }
  if (b) P.p.set(b[0], groundY(b[0], b[1]), b[1]); e.a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z); P.a = e.a + Math.PI; P.yaw = e.a; P.pitch = -.06; P.v.set(0, 0, 0); e.home.copy(e.p);
}
function borja() { const e = s.e; let ny = false; if (!s.kvar) { s.kvar = 1; stall(e); ny = true; } P.leap = P.roll = P.swing = 0; P.glid = P.blk = null; P.r.root.visible = true; lens(62); ladda(); if (ny) fram(); byt('ladda'); s.t = 1.1; s.lyser = 0; }
const byt = ph => { s.ph = ph; s.t = s.undan = 0; s.e.t = 0; }, inne = () => !P.room && G.zoneOf(P.p) === 'out' && Math.abs(P.p.y - s.e.p.y) < 1.6;
// ---- played, with time already slowed (step in game.js multiplies by G.sakta)
export function sistaUpd(e, dt, real) {
  if (!s || s.e !== e) return; if (s.ph === 'dod') { if (G.manual && !G.films) { s.t += dt; animate(e.r, { speed: 0, dt, dead: Math.min(1, s.t) }); if (s.t > 1) borja(); } else if (!P.grab && !(P.leap > 0)) spela(e, dodFilm, () => { P.r.root.visible = true; borja(); }, 3.2); P.inv = Math.max(P.inv, .3); return; }
  const t = s.t += dt, x = P.p.x - e.p.x, z = P.p.z - e.p.z, d = Math.hypot(x, z), to = Math.atan2(x, z); let speed = 0, q = {}; e.t = t; e.lost = 0; e.see = true; e.cd = 9; P.cd = Math.min(P.cd, .34); if (G.S.q.revolver && (s.ph === 'rush' || s.ph === 'ladda')) skott();
  if (P.dead) { G.sakta = L(G.sakta ?? 1, 1, 1 - Math.exp(-real * 3)); s.lyser = 0; e.st = 'chase'; }
  else if (s.ph === 'ladda') { G.sakta = L(G.sakta ?? 1, 1, 1 - Math.exp(-real * 3)); e.st = 'wind'; e.rush = true; e.a += ang(to - e.a) * Math.min(1, dt * 5); if (!inne()) s.t = Math.min(t, .4); const n = Math.min(3, Math.floor((t - 1) / .3) + 1); if (n > s.lyser && t > 1) { s.lyser = n; if (!s.traff[n - 1]) sfx('cue', 0); } if (R() < real * 26) burst(V(e.p.x + Math.sin(e.a) * .5, e.p.y + .1, e.p.z + Math.cos(e.a) * .5), 3, DUST, 3, .1, 2.4, .7, 8); if (t > 2.15) { if (!klar(e.p.x, e.p.z, P.p.x, P.p.z, .9, true) || d < 8) { hoppa(e); } else { byt('rush'); sfx('gaRoar'); sfx('slow'); e.rush = false; } } }
  else if (s.ph === 'rush') { // in like in a film: fast at first, and then the world sinks into syrup
    G.sakta = L(G.sakta ?? 1, SAKTA, 1 - Math.exp(-real * 2.6)); e.st = 'rush'; e.done = false; speed = L(5, FART, sm(t / .35)); if (P.leap > 0 && P.how !== 'step' && P.leapAt === e) s.undan = 1; /* seen in time: this run goes past, however early it was. He is so slow that the dodge is over long before he is there */ if (!s.undan && P.beat !== e && !(P.leap > 0)) e.a += Math.max(-dt * 1.1, Math.min(dt * 1.1, ang(to - e.a))); const fram = x * Math.sin(e.a) + z * Math.cos(e.a), sida = Math.abs(x * Math.cos(e.a) - z * Math.sin(e.a)); e.p.x += Math.sin(e.a) * speed * dt; e.p.z += Math.cos(e.a) * speed * dt; q.jaw = .85;
    if (!s.undan && fram < 2.5 && fram > -1 && sida < 1.25 && Math.abs(P.p.y - e.p.y) < 1.8 && !(P.leap > 0) && !(P.roll > 0) && P.inv <= 0) { P.beat = null; hurtPlayer(999, e.p); sfx('gaSnap'); if (P.hp > 0) byt('forbi'); } else if (fram < -.6) byt('forbi'); else if (t > .3 && !isFree(e.p.x + Math.sin(e.a) * 1.5, e.p.z + Math.cos(e.a) * 1.5, .7)) { quake(.6); sfx('bang', 3); byt('forbi'); s.t = .5; } }
  else if (s.ph === 'forbi') { G.sakta = L(G.sakta ?? 1, 1, 1 - Math.exp(-real * 4)); e.st = 'chase'; s.lyser = 0; speed = FART * (1 - sm(t / .9)); if (speed > .5 && isFree(e.p.x + Math.sin(e.a) * 1.6, e.p.z + Math.cos(e.a) * 1.6, .8)) { e.p.x += Math.sin(e.a) * speed * dt; e.p.z += Math.cos(e.a) * speed * dt; } else speed = 0; if (t > .95) { s.varv++; hoppa(e); } }
  else if (s.ph === 'hopp') { G.sakta = L(G.sakta ?? 1, 1, 1 - Math.exp(-real * 4)); const k = Math.min(1, t / .95); e.p.lerpVectors(s.fr, s.till, k); e.p.y += Math.sin(k * Math.PI) * 2.6; e.a = s.av; speed = 10; if (k >= 1) { quake(.5); sfx('thud'); burst(e.p.clone().setY(e.p.y + .1), 20, DUST, 5, .15, 2, .9, 4); byt('ladda'); s.lyser = 0; s.t = .3; } }
  else if (s.ph === 'slut') { // down on his snout, and he slides all the way to your feet
    const k = sm((s.ur += real) / 1.9); G.sakta = L(SAKTA, .8, k * k); e.st = 'stun'; q.kneel = true; q.jaw = .5; speed = 0; const v = FART * Math.exp(-t * 2.1); if (d > 3.1 && isFree(e.p.x + Math.sin(e.a) * 1.5, e.p.z + Math.cos(e.a) * 1.5, .7)) { e.p.x += Math.sin(e.a) * v * dt; e.p.z += Math.cos(e.a) * v * dt; if (R() < real * 60) burst(V(e.p.x + Math.sin(e.a) * 2, e.p.y + .1, e.p.z + Math.cos(e.a) * 2), 3, R() < .3 ? BLOD : DUST, 5, .13, 2.4, .9, 6); } P.inv = Math.max(P.inv, .3); if (t > 1.25) { const f = e; sistaAv(); f.gom = 0; f.klar = 1; f.kneel = 1; f.st = 'stun'; f.t = 1; f.home.copy(f.p); f.hp = .01; f.r.root.position.copy(f.p); hurtE(f, 99, P.p, false, 'gun'); return; } }
  if (!s) return; if (speed > 4 && s.ph !== 'hopp') { const g = Math.sign(Math.sin(e.r.ph * 1.05)); if (g !== e.gs) { e.gs = g; sfx('thud', d * .3); burst(e.p.clone().setY(e.p.y + .08), 6, DUST, 3, .14, 1.6, .8, 4); quake(.12 + .3 / (1 + d * .3)); } }
  e.r.root.visible = true; e.r.root.position.copy(e.p); e.r.root.rotation.set(0, e.a, 0); animate(e.r, { e, speed, dt, ...q }); visa(e, real);
}
// The revolver you began with never runs dry against him, from the moment he is down among the cars until he is dead, whatever else you carry. It has to be loaded as usual, but not in the last charge: there is no time for it
export const gratis = g => g === 'revolver' && !!G.S?.q.revolver && enemies.some(e => e.kind === 'galt' && !e.frozen && e.st !== 'dead' && e.st !== 'idle' && (!e.gom || e.gom === 10));
const skott = () => { if (P.gun === 'revolver' && G.S.clip < 1) { G.S.clip = GUN.revolver.max(); P.rel = 0; } };
// three boils want three shots. If what you hold cannot give them you get the revolver in your hand, once; after that you choose for yourself
const fram = () => { const S = G.S; if (S.q.revolver && P.gun !== 'revolver' && !(S[GUN[P.gun]?.clip] >= 3)) G.equip('revolver'); };
// before he comes: the magazines are filled out of your own pockets
function ladda() { const S = G.S; P.rel = 0; for (const k in GUN) if (S.q[k]) { const g = GUN[k], n = Math.min(g.max() - (S[g.clip] || 0), S[g.ammo] || 0); if (n > 0) { S[g.clip] = (S[g.clip] || 0) + n; S[g.ammo] -= n; } } }
// over the cars to where he has a clear run at you
function hoppa(e) { const a = Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z), b = bana(P.p.x, P.p.z, a, 0); s.fr = e.p.clone(); s.till = b ? V(b[0], groundY(b[0], b[1]), b[1]) : e.p.clone(); s.av = b ? Math.atan2(P.p.x - b[0], P.p.z - b[1]) : e.a; if (s.fr.distanceTo(s.till) < 1.5) { e.a = s.av; byt('ladda'); s.t = .3; s.lyser = 0; return; } byt('hopp'); sfx('gaSnort'); }
// ---- a shot: how near the line goes past a boil. Further off it may miss by a bit more. One boil for a shot
export function sistaSkott(o, d) {
  if (!s || s.ph !== 'rush') return null; let b = -1, m = 9; s.w.forEach((w, i) => { if (s.traff[i]) return; const v = w.clone().sub(o), t = v.dot(d); if (t < .3) return; const off = v.addScaledVector(d, -t).length() / (.27 + t * .012); if (off < 1 && off < m) { m = off; b = i; } }); if (b < 0) return null; if (s.nyss === G.t) return s.w[b].clone(); s.nyss = G.t; return spricker(b);
}
function spricker(i) {
  const e = s.e, w = s.w[i].clone(); s.traff[i] = 1; M[i].visible = false; burst(w, 34, PUS, 7, .07, 3, .5, 7); burst(w, 20, BLOD, 6, .1, 3, .8, 9); sfx('burst'); sfx('gaSnap'); sfx('hit'); G.hitm = 1; quake(.3); if (e.r.tw) { e.r.tw.v.roll += (i ? i === 1 ? -1 : 1 : 0) * 2.2; e.r.tw.v.lean -= 1.4; }
  if (s.traff.every(Boolean)) { byt('slut'); s.ur = 0; sfx('gaFall', 4); sfx('thud'); quake(.7); burst(e.p.clone().setY(e.p.y + .3), 40, DUST, 7, .16, 3, 1, 5); } return w;
}
// anything else that lands on him: the club takes the nearest boil, and without a gun it takes them all
export function sistaSlag(e, by) { if (!s || s.e !== e || s.ph !== 'rush' || by === 'gun') return; for (let i = 0; i < 3; i++) if (!s?.traff[i]) { spricker(i); if (G.S.q.revolver) return; } }
