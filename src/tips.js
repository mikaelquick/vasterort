// The first time one of the great ones hits him, and he has never once parried, the two women stop everything and show him how it is done: a big bubble with a moving picture in it, and them under it being as unpleasant as they can.
// The picture is no film. It is the same boss, the same blow and the same parry as in the game, played by two bodies of their own on the square by the fountains, and only drawn while the bubble is open.
// Once in a saved game, never in the boss hunt or the training, and not at all when Tips is off in the menu. A parry in the training counts too (G.set.par).
import { skin, den, mitt } from './vem.js';
import * as THREE from 'three';
import { G, P, W, enemies, ui, manner, scene, bodyOf, KIND } from './game.js';
import { animate, figure, flash, human, retire, SKINS } from './characters.js';
import { BLOWS, raHit, raAll, raPose } from './skogsra.js';
import { lighten, weigh } from './tyngd.js';
import { vakta } from './vagnvakt.js';
import { styra } from './styrelsen.js';
import { yxan } from './grannfrun.js';
import { EDGE, SEE, glimt } from './svep.js';
import { groundY } from './world.js';
import { row } from './icons.js';
import { sfx } from './audio.js';
import { BANA, STEG, NASTA, SIST, borja, vidare, plats } from './ror.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = t => (t = cl(t)) * t * (3 - 2 * t), ang = a => Math.atan2(Math.sin(a), Math.cos(a)), $ = q => document.querySelector(q);
// one plain blow each, and the way the club meets it
const SHOW = { polis: ['P', 'tak'], ra: ['R', 'stolp'], chef: ['C', 'bort'], vagnvakt: ['F', 'stolp'], styrelsen: ['h', 'stolp'], grannfru: ['y', 'sida'], galt: ['g', 'kil'], stins: ['S', 'vrid'] };
const SAY = { hit: ['GUNILLA', 'Stopp. Du parerar med ansiktet, ditt våp.'], dead: ['GUNILLA', 'Du dog för att du glor. Titta här, nolla.'], wind: ['AMINA', 'Glo på vapnet. Inte på dina fula skor.'], now: ['GUNILLA', 'Där glimmar det! Då trycker man k:Space'], met: ['AMINA', 'En unge klarar det. Du är alltså sämre.'], go: ['GUNILLA', 'Tryck k:Space och försvinn. Du luktar.'] };
export const tipLines = SAY;
export const PLACE = { at: [-46.5, 20.8], turn: 3.93, side: .55 }; const REST = 1.6, WAIT = .35; let due = null, T = null;
export const tips = () => T;
// a new game, and nobody has shown him how to move (ror.js): a moment after he has got there
let ror = 0; const nyOk = () => G.set.tips && !G.set.ror && !G.hunt && !(G.manual && !G.tipsOn);
export const visaRor = () => { if (!nyOk()) return false; ror = 1.1; return true; };
// he can do it: nothing more to teach him
export const learnt = () => { if (G.hunt?.train) { if (!G.set.par) { G.set.par = 1; G.keep?.(); } } else if (!G.hunt) G.S.q.parerat = 1; due = null; };
const wanted = () => G.set.tips && !G.set.par && !G.hunt && !G.S.q.parerat && !G.S.q.visat && !(G.manual && !G.tipsOn);
export function tipHit(e) { if (!T && !due && e && (e.mini || e.boss) && SHOW[e.kind] && wanted()) due = { e, kind: e.kind, t: 0 }; }
// a moment after the blow, so that he feels it first. If it killed him they wait until he stands beside them again, see welcome() in hemkomst.js
export function tipDue(dt) { if (ror > 0 && G.mode === 'play' && (ror -= dt) <= 0 && nyOk()) return startRor(); if (!due || G.mode !== 'play') return; if (P.dead) { due.dead = 1; return; } if (due.dead || (due.t += dt) < WAIT || P.grab) return; if (!wanted()) { due = null; return; } start(); }
export const tipHome = () => { if (!due?.dead) return false; if (!wanted()) { due = null; return false; } start(); return true; };
export function tipsOff() { due = null; ror = 0; if (T) close(); }
// ---- the stage
const star = { m: null }, gold = { m: null }; let bat = null, gun = null;
function start() {
  const { e: by, kind, dead } = due, [mv, way] = SHOW[kind], k = KIND[kind], [x, z] = PLACE.at, y = groundY(x, z), near = BLOWS[mv].near || (kind === 'ra' ? 2.5 : k.rng * (k.boss ? .72 : .62)), s = Math.sin(PLACE.turn), c = Math.cos(PLACE.turn); due = null;
  const r = bodyOf(kind), h = figure('tips:' + skin(), () => human(SKINS[skin()])); bat = P.w.bat.clone(true); bat.visible = true; h.handL.add(bat); r.pose = null; r.mix = 0;
  T = { by, dead, way, near, y, r, h, s, c, back: 0, n: 0, st: 'still', t: 0, hold: 0, line: '', ready: false, b: null, leap: 0, star: 0, gold: 0, g: [{}, {}], e: { kind, ...k, max: k.hp, r, p: V(x + s * near, y, z + c * near), a: PLACE.turn + Math.PI, st: 'chase', act: null, t: 0, mv, n: 0, wind: BLOWS[mv].wind, kb: V(), v: V() } };
  if (!star.m) { star.m = glimt().m.clone(); star.m.material = star.m.material.clone(); gold.m = G.glint.clone(); gold.m.children.forEach(q => q.material = q.material.clone()); }
  for (const o of [r.root, h.root, star.m, gold.m]) { o.visible = false; scene.add(o); }
  G.S.q.visat = 1; G.save(); still();
  const el = $('#tips'); el.querySelector('.key').replaceChildren(row('k:Space', 62)); say(dead ? 'dead' : 'hit'); el.classList.add('on'); sfx('blop'); pose(0);
}
// the same bubble, but only him in it
function startRor() {
  const h = figure('tips:' + skin(), () => human(SKINS[skin()])); bat = P.w.bat.clone(true); bat.visible = true; h.handL.add(bat); bat.rotation.set(-.15, 0, 0); gun = P.w.shotgun.clone(true); gun.visible = false; h.hand.add(gun); T = { ror: borja(), h, line: '' }; h.root.visible = false; scene.add(h.root); still(); $('#tips').classList.add('on'); keysOf(); sfx('blop'); rorTips(0);
}
const keysOf = () => $('#tips .key').replaceChildren(row(STEG[T.ror.i].keys, 54));
function rorTips(dt) {
  const R = T.ror, { d, say: l } = vidare(R, dt), { h } = T, [x, y, z] = plats(R), g = R.did && STEG[R.i].k === 'swap'; gun.visible = g; bat.visible = !g; if (l) say(l === 'go' ? R.i < STEG.length - 1 ? NASTA : SIST : l);
  h.root.position.set(x, y + R.hop, z); h.root.rotation.y = BANA.a; animate(h, { speed: R.air ? 0 : R.v, dt: d, left: 1, idle: 0, hop: R.hop, air: R.air ? { k: 'jump', vy: R.vy, wall: 0 } : null, slide: R.slide > 0, dip: R.dip, armed: g, aim: g, two: g }); h.dirty = true; talkers(dt); $('#tips .key').className = 'key' + (R.key === 2 ? ' down' : R.key ? ' now' : '');
}
function rorKey() { const R = T.ror; if (!R.ready) return; sfx('click'); if (R.i < STEG.length - 1) { T.ror = borja(R.i + 1); keysOf(); return rorTips(0); } close(); G.set.ror = 1; G.keep?.(); P.inv = Math.max(P.inv, 1.2); }
const still = () => { G.mode = 'tips'; G.keys = {}; G.rmb = G.lmb = G.aimT = false; P.v.set(0, 0, 0); P.hurt = 0; flash(P.r, 0, 0); P.lock = null; $('#toast').classList.remove('on'); };
// k: one of the lines above, or a line of its own
function say(k) { if (T.line === k) return; T.line = k; const q = SAY[k] || k, who = den(q[0]), l = q[1]; ui.write($('#tips p'), l); $('#tips').style.setProperty('--tail', mitt(W.totems[0]) ? '38%' : who === 'AMINA' ? '49%' : '27%'); /* at the one who speaks */ G.say = { who, to: 'DU', i: (G.say?.i ?? 0) + 1, t: G.t, len: l.split(' ').length / 5.5 + .5 }; }
function close() { if (T.ror) { const { h } = T; h.handL.remove(bat); h.hand.remove(gun); h.root.removeFromParent(); h.root.visible = true; retire(h); T = null; G.say = null; $('#tips').classList.remove('on'); if (G.mode === 'tips') G.mode = 'play'; return; } const { r, h } = T; h.handL.remove(bat); for (const o of [r.root, h.root, star.m, gold.m]) { o.removeFromParent(); o.visible = true; } star.m.visible = gold.m.visible = false; retire(r); retire(h); T = null; G.say = null; $('#tips').classList.remove('on'); if (G.mode === 'tips') G.mode = 'play'; }
// space, but only when they have shown it once. He gets a moment to himself before the next blow
export function tipKey() {
  if (T?.ror) return rorKey();
  if (!T?.ready) return; const e = T.by, dead = T.dead; close(); sfx('click'); P.inv = Math.max(P.inv, 1.2); if (dead || !enemies.includes(e) || e.st === 'dead') return;
  const B = e.boss ? G.getBoss() : null, a = Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z); if (B) { if (B.act === 'wind' || B.act === 'swing') B.act = null; B.cd = Math.max(B.cd, REST); } else { if (['wind', 'swing', 'rush'].includes(e.st)) e.st = 'chase'; e.cd = Math.max(e.cd, REST); } e.t = 0; e.rush = e.leap = e.blk = false; e.kb.set(Math.sin(a) * 9, 0, Math.cos(a) * 9);
}
// ---- one round: he stands, winds up, it glints, the club is up, it lands. The first round is slow and stops at the glint; after that it goes as in the game
export function updTips(dt) {
  if (!T) return; if (T.ror) return rorTips(dt); const e = T.e, first = !T.n, st = T.st; T.t += dt; let k = 1;
  if (st === 'still') { T.key = 0; if (T.t > (first ? 2 : .8)) { go('wind'); e.st = e.act = 'wind'; e.t = 0; if (first) say('wind'); } }
  else if (st === 'wind' || st === 'swing') {
    const eta = st === 'wind' ? e.wind - e.t + raHit(e) : raHit(e) - e.t; k = first ? .3 : 1;
    if (!T.b && eta <= SEE) { if (!T.glint) { T.glint = 1; T.star = 1; T.hold = 0; sfx('cue', 0); if (first) say('now'); } T.hold += dt; k = first ? .02 : 1; T.key = 1; if (T.hold > (first ? 1.7 : .07)) { T.b = { t: 0, hit: 0 }; T.leap = .001; } }
    if (T.b) { T.key = 2; k = first ? .3 : .45; if (T.b.hit) k = first ? .5 : 1; }
    e.t += dt * k; if (st === 'wind' && e.t >= e.wind) { T.st = 'swing'; e.st = e.act = 'swing'; e.t = 0; }
    else if (st === 'swing') { if (T.b && !T.b.hit && e.t >= raHit(e)) { T.b.hit = T.b.t || .01; T.leap = .6; e.blk = true; T.gold = 1; sfx('block'); sfx('parry'); if (first) say('met'); } if (e.t >= raAll(e)) { go('rest'); e.st = 'chase'; e.act = null; e.blk = false; } }
  } else if (T.t > (first ? 1.1 : .9)) { T.b = null; T.leap = 0; T.glint = 0; T.n++; go('still'); if (!T.ready) { T.ready = true; say('go'); } }
  if (T.b) { T.b.t += dt * k; T.leap = T.b.hit ? T.leap + dt * k / .62 : Math.min(.6, T.leap + dt * k / .62); if (T.b.hit) T.back += 3.4 * cl(1 - (T.leap - .6) / .3) * dt * k; } else T.back *= Math.exp(-dt * 5);
  T.star = T.star > 0 ? Math.max(first && !T.b ? .62 : 0, T.star - dt / .34) : 0; T.gold = Math.max(0, T.gold - dt * 2.6 * (first ? .6 : 1)); pose(dt * k, dt);
}
const go = s => { T.st = s; T.t = 0; };
const CROSS = V(-.62, .78, .12).normalize(), Z = V(0, 0, 1), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion(), tip = V();
function pose(dt, real = dt) {
  const { e, r, h, b, s, c } = T, [x, z] = PLACE.at, swing = e.st === 'swing'; r.root.position.copy(e.p); r.root.rotation.y = e.a; lighten(e);
  animate(r, { speed: 0, dt, wind: 0, swing: 0, combo: 3, two: !!e.boss, zombie: e.kind === 'ra' || e.kind === 'polis', e, kil: b && T.way === 'kil', gap: T.way === 'kil' && b?.hit && b.t - b.hit < .5 }); if (e.kind !== 'galt') { raPose(e, dt); weigh(e, dt); } if (e.kind === 'vagnvakt') vakta(e, dt); if (e.kind === 'styrelsen') styra(e, dt); if (e.kind === 'grannfru') yxan(e, dt); r.dirty = true;
  const w = b ? sm(b.t / .09) * (1 - sm((T.leap - .8) / .2)) : 0, d = b?.hit ? b.t - b.hit : 0; h.root.position.set(x - s * T.back, T.y, z - c * T.back); h.root.rotation.y = PLACE.turn;
  animate(h, { speed: !b && T.back > .05 ? 2 : 0, dt, left: 1, idle: 0, ev: b && T.leap < 1 ? T.leap : 0, evk: 0, evb: b && T.leap < 1 ? { w, j: b.hit ? Math.min(1, d / .03) * Math.exp(-Math.max(0, d - .03) * 9) : 0, st: T.way, x: 1, v: b.hit ? sm(d / .12) : 0, t: b.t, c: w } : null }); h.dirty = true;
  bat.rotation.set(-.15, 0, 0); if (w > 0) { h.root.updateMatrixWorld(true); h.torso.getWorldQuaternion(q1); h.handL.getWorldQuaternion(q2).invert(); q3.setFromUnitVectors(Z, CROSS).premultiply(q1).premultiply(q2); bat.quaternion.slerp(q3, w); h.dirty = true; } // the club across, as in hands.js
  talkers(real);
  $('#tips .key').className = 'key' + (T.key === 2 ? ' down' : T.key ? ' now' : '');
}
function talkers(real) {
  for (const [i, n] of G.npcs.slice(0, 2).entries()) { const m = manner(n, real, G.say?.who === n.who ? 'say' : 'gurn'); n.r.root.visible = true; n.r.root.rotation.y += ang(Math.atan2(duo.position.x - n.x, duo.position.z - n.z) - n.r.root.rotation.y) * Math.min(1, real * 7 || 1); animate(n.r, { speed: 0, dt: real, ...m }); }
}
// ---- the two pictures, drawn before the real one on the same surface and copied into the bubble
const cam = new THREE.PerspectiveCamera(30, 1, .1, 400), duo = new THREE.PerspectiveCamera(30, 1, .1, 400), FOV = 30 * Math.PI / 180;
export const tipCam = () => cam;
// what the camera has to see is a piece in the middle of the screen with the shape of the frame
function piece(c, el, f, src) { const a = src.width / src.height, b = el.clientWidth / Math.max(1, el.clientHeight) || 1.78, w = Math.min(src.width, src.height * b), h = w / b; c.aspect = a; c.fov = 2 * Math.atan(Math.tan(f / 2) * src.height / h) * 180 / Math.PI; c.updateProjectionMatrix(); c.updateMatrixWorld(); return [(src.width - w) / 2, (src.height - h) / 2, w, h]; }
function copy(el, src, p) { const d = Math.min(2, devicePixelRatio || 1), w = Math.round(el.clientWidth * d), h = Math.round(el.clientHeight * d); if (!w || !h) return; if (el.width !== w || el.height !== h) { el.width = w; el.height = h; } const g = el.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(src, ...p, 0, 0, w, h); }
export function aimTips() {
  if (T.ror) { const [x, y, z] = plats(T.ror), a = BANA.a - 1.15, d = 7.2, u = T.ror.hop * .5; cam.position.set(x + Math.sin(a) * d, y + 1.7 + u * .6, z + Math.cos(a) * d); cam.lookAt(x + Math.sin(BANA.a) * .5, y + 1.02 + u, z + Math.cos(BANA.a) * .5); return girls(); }
  const { e, s, c, near } = T, [x, z] = PLACE.at, H = Math.max(2.6, e.h * 1.24), d = H * 1.18 / 2 / Math.tan(FOV / 2) + .6, a = PLACE.turn + Math.PI / 2 + PLACE.side, f = { stins: 1.05, vagnvakt: .85, galt: 1.1 }[e.kind] || .66, mx = x + s * near * f, mz = z + c * near * f; /* room for what he has behind him */ cam.position.set(mx + Math.sin(a) * d, T.y + H * .42, mz + Math.cos(a) * d); cam.lookAt(mx, T.y + H * .47, mz);
  return girls();
}
function girls() {
  const o = W.totems[0], one = mitt(o), X = one ? one.x : (o.x + o.x2) / 2, Z_ = one ? one.z : (o.z + o.z2) / 2, y = groundY(X, Z_), g = Math.atan2(o.sx - o.x, o.sz - o.z) + .12; duo.position.set(X + Math.sin(g) * 3.6, y + 1.5, Z_ + Math.cos(g) * 3.6); duo.lookAt(X, y + 1.42, Z_); return cam.position;
}
// see(camera) draws the town from there; src is the surface it lands on
export function drawTips(see, src) {
  if (T.ror) { const { h } = T, off = [...enemies.map(q => q.r.root), P.r.root].map(o => [o, o.visible]), [v, u] = [$('#tips .film'), $('#tips .who')]; for (const [o] of off) o.visible = false; h.root.visible = true; const p = piece(cam, v, FOV, src); see(cam); copy(v, src, p); h.root.visible = false; const n = piece(duo, u, FOV, src); see(duo); copy(u, src, n); for (const [o, was] of off) o.visible = was; return; }
  const { e, r, h } = T, off = [...enemies.map(q => q.r.root), P.r.root].map(o => [o, o.visible]), [v, u] = [$('#tips .film'), $('#tips .who')]; for (const [o] of off) o.visible = false; r.root.visible = h.root.visible = true;
  const p = piece(cam, v, FOV, src), t = 1 - T.star, k = T.star > 0 ? Math.min(1, t * 7) * (1 - Math.max(0, t - .35) / .65) : 0; { const g = e.r.rad || e.r.hand; g.updateWorldMatrix(true, false); g.localToWorld(tip.set(...EDGE[e.kind][1])); star.m.visible = k > 0; star.m.position.copy(tip); star.m.quaternion.copy(cam.quaternion); star.m.rotateZ(.3 + t * .5 + (T.n ? 0 : Math.sin(G.t * 9) * .06)); star.m.scale.setScalar(Math.max(.01, k * tip.distanceTo(cam.position) * .22)); }
  { const q = gold.m, f = T.gold, i = 1 - f; q.visible = f > 0; if (f > 0) { h.handL.updateWorldMatrix(true, false); h.handL.getWorldPosition(q.position); q.quaternion.copy(cam.quaternion); q.children[0].scale.set((.5 + 2.4 * Math.min(1, i * 5)) * f, (.4 + 1.5 * Math.min(1, i * 5)) * f, 1); q.children[1].scale.setScalar(.2 + 1.9 * (1 - f * f * f)); q.children[1].material.opacity = f * f * .8; } }
  see(cam); copy(v, src, p); r.root.visible = h.root.visible = star.m.visible = gold.m.visible = false; const n = piece(duo, u, FOV, src); see(duo); copy(u, src, n); for (const [o, was] of off) o.visible = was;
}
