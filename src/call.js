// When the last of the seven is down the two women ring him up: something small in his left ear. The club goes in under his arm, as when he takes a pill, and two fingers press the ear.
// Then the page is torn in two along a slanting line: he on one side, they on the other, both alive at the same time. Nothing else is drawn over it.
import { mitt, kvar } from './vem.js';
import { alla } from './igen.js';
import * as THREE from 'three';
import { G, P, W, enemies, ui, manner } from './game.js';
import { animate } from './characters.js';
import { rayWalls, groundY } from './world.js';
import { hold, carry } from './hands.js';
import { sfx } from './audio.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), sm = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); }, go = (a, b, d) => a < b ? Math.min(b, a + d) : Math.max(b, a - d), ang = a => Math.atan2(Math.sin(a), Math.cos(a)), ME = 'DU';
const LINES = ['Hallå? Lever du?', ['AMINA', 'Tyvärr, tydligen.'], [ME, 'Hur fick ni det här numret?'], 'Tyst. Alla sju är döda.', ['AMINA', 'Nu vaknar något värre.'], 'Kom tillbaka till oss. Fort.', [ME, 'Får jag hämta andan först?'], ['AMINA', 'Nej. Spring, din snigel.']];
export const callLines = LINES;
const ENSAM = ['Hallå? Lever du?', [ME, 'Saknar du mig?'], 'Nej. Alla sju är döda.', 'Nu vaknar något värre.', 'Kom tillbaka hit. Fort.', [ME, 'Får jag hämta andan först?'], 'Nej. Spring, din snigel.']; // you are one of them, so there is only one to ring (vem.js)
// and once, for ever, when he has the elk rifle: which key takes its telescopic sight off. Whoever has pressed it already is not rung
const LUPP = ['Hallå? Har du grannfruns älgstudsare?', [ME, 'Hon behöver den inte längre.'], ['AMINA', 'Ser du dåligt i kikarsiktet?'], 'Tryck k:Z så tar du bort det.', ['AMINA', 'k:Z en gång till, så är det tillbaka.'], [ME, 'Hur vet ni vad jag har för vapen?'], 'Vi ser allt. Hej då.'], LUPP1 = ['Hallå? Har du grannfruns älgstudsare?', [ME, 'Hon behöver den inte längre.'], 'Tryck k:Z så tar du bort kikarsiktet.', 'k:Z en gång till, så är det tillbaka.', [ME, 'Hur vet du vad jag har för vapen?'], 'Jag ser allt. Hej då.'];
export const luppLines = [...LUPP, ...LUPP1], luppDue = () => !G.hunt && !G.boss && !G.getBoss() && !!G.S.q.studsare && !G.set.lupp && !callDue() && !girls().some(n => n.fest);
const due = () => C?.lupp ? luppDue() : callDue();
let C = null, phone = null, wait = 9; // C: t since it began to ring, st: ring, talk, end; ear: how far up the hand is, open: how far the page is torn
export const eyes = new THREE.PerspectiveCamera(38, 1, .1, 400); // the second eye, over at theirs
export const call = () => C;
const girls = () => G.npcs.slice(0, 2).filter(n => !kvar() || n.who === kvar()), home = () => W.totems[0], far = () => Math.hypot(P.p.x - home().x, P.p.z - home().z);
export const callOff = () => { if (!C) return; if (phone) phone.visible = false; if (C.st === 'talk') ui.closeTalk(); C = null; P.ear = 0; G.cam.clearViewOffset(); };
const calm = () => !P.dead && !P.grab && !P.spark && !P.eat && !P.roll && !P.slide && !(P.leap > 0) && !P.jump && !P.swing && !G.aiming && !(P.rel > 0) && !enemies.some(e => e.st !== 'dead' && e.st !== 'idle' && e.p.distanceTo(P.p) < 16);
export const callDue = () => { const q = G.S.q; return !G.hunt && !G.boss && !G.getBoss() && (q.ready || alla()) && !q.ringt && !q.st2 && !q.win; };
// rings when it is quiet around him, and after the first signal he answers by himself. Nothing to choose
export function updCall(dt) {
  if (C) return run(dt); if (G.mode !== 'play' || !(callDue() || luppDue()) || (G.manual && !G.calls)) { wait = 9; return; } if ((wait -= dt) > 0) return; wait = .5; if (far() < 25 || !calm()) return; C = { st: 'ring', t: 0, n: 0, ear: 0, open: 0, lupp: !callDue() };
}
export const answer = () => { if (C?.st === 'ring' && calm()) { C.st = 'lift'; C.t = 0; if (C.lupp) { G.set.lupp = 1; G.keep?.(); } else { G.S.q.ringt = 1; G.save(); } G.keys = {}; G.rmb = G.lmb = G.aimT = false; P.crouch = false; P.v.set(0, 0, 0); } };
function run(dt) {
  C.t += dt; if (C.st === 'ring') { if (!due() || G.mode === 'talk') return callOff(); if (G.mode !== 'play') return; if (C.t > C.n * 1.5) { C.n++; sfx('ring'); } if (C.t > .9) answer(); return; }
  if (P.dead || (C.st !== 'lift' && !['talk', 'call'].includes(G.mode))) return callOff();
  if (C.st === 'lift') { G.mode = 'call'; C.ear = go(C.ear, 1, dt / .5); if (C.ear >= 1 && C.t > .62) { sfx('blip'); C.st = 'talk'; C.t = 0; begin(); } }
  else if (C.st === 'talk') { C.open = go(C.open, 1, dt / .55); if (G.mode === 'call') { C.st = 'end'; C.t = 0; sfx('blop'); } }
  else { C.open = go(C.open, 0, dt / .4); if (C.t > .3) C.ear = go(C.ear, 0, dt / .4); if (C.ear <= 0 && C.open <= 0) { C = null; P.ear = 0; G.cam.clearViewOffset(); G.mode = 'play'; if (phone) phone.visible = false; return; } }
  body(dt); if (C.st !== 'lift') { view(dt); if (G.mode === 'talk' || C.open > 0) theirs(dt); }
}
// where to look at him from: before him to the left, so that ear, hand and face are seen, but never through a wall
function begin() {
  const c = G.cam.position; C.a0 = Math.atan2(c.x - P.p.x, c.z - P.p.z); C.p0 = c.clone(); C.q0 = G.cam.quaternion.clone(); C.f0 = G.cam.fov; let best = -1; for (const k of [.75, .5, 1, .3, 1.3, 0, -.3, 1.6, -.6]) { const a = P.a + k, f = rayWalls(P.p.x, P.p.y + 1.6, P.p.z, P.p.x + Math.sin(a) * 2.6, P.p.y + 1.6, P.p.z + Math.cos(a) * 2.6, true); if (f > best + .02) { best = f; C.a1 = a; } if (f >= 1) break; } C.r1 = Math.max(.8, 2.45 * best - .15);
  const [g] = girls(), h = home(); if (!phone) { phone = new THREE.Group(); const b = (w, y, z, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, y, .022), new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: .25 })); m.position.z = z; phone.add(m); }; b(.085, .17, 0, '#e8447a'); b(.068, .13, .008, '#bfe8ff'); phone.position.set(0, -.09, .05); } g.r.hand.add(phone); phone.visible = true;
  const one = mitt(h), mx = one ? one.x : (h.x + h.x2) / 2, mz = one ? one.z : (h.z + h.z2) / 2, a = Math.atan2(h.sx - h.x, h.sz - h.z); C.m = V(mx, groundY(mx, mz), mz); C.ga = a; for (const n of girls()) n.gab = null;
  ui.talk('GUNILLA', C.lupp ? one ? LUPP1 : LUPP : one ? ENSAM : LINES, () => { G.mode = 'call'; });
}
// his body: the club under the arm, the gun hanging in the right hand, the left hand at the ear the whole time
function body(dt) {
  if (G.mode === 'talk' || G.mode === 'call') { const s = G.say, mine = s?.who === ME; for (const k in P.lh) P.lh[k].visible = false; hold.out = Math.max(hold.out, sm(C.ear * 1.6)); if (C.st === 'end') hold.out = sm(C.ear * 1.6); hold.back = 0; P.ear = C.ear; P.r.root.position.copy(P.p); P.r.root.rotation.y = P.a; P.r.root.visible = true;
    const m = s ? manner(mic, dt, mine ? 'say' : 'gurn') : {}; animate(P.r, { speed: 0, dt, idle: .35, left: 1, armed: P.w[P.gun].visible, ...m, talk: 0, ear: sm(C.ear), press: C.st === 'talk' ? Math.max(0, 1 - C.t * 4) : C.st === 'end' ? Math.max(0, 1 - Math.abs(C.t - .12) * 8) : 0 }); carry(); }
}
const mic = {}; // his own face in the talk
const tmp = new THREE.Object3D();
function view(dt) {
  const k = sm(C.open), cam = G.cam, a = C.a0 + ang(C.a1 - C.a0) * k, y = P.p.y, r0 = Math.hypot(C.p0.x - P.p.x, C.p0.z - P.p.z); let r = r0 + (C.r1 - r0) * k; const p = V(P.p.x + Math.sin(a) * r, C.p0.y + (y + 1.66 - C.p0.y) * k, P.p.z + Math.cos(a) * r), f = rayWalls(P.p.x, y + 1.6, P.p.z, p.x, p.y, p.z, true); if (f < 1) { r = Math.max(.6, r * f - .15); p.x = P.p.x + Math.sin(a) * r; p.z = P.p.z + Math.cos(a) * r; }
  tmp.position.copy(p); tmp.lookAt(P.p.x, y + 1.6, P.p.z); tmp.rotateY(Math.PI); tmp.rotateZ(.05 * k); cam.position.copy(p); cam.quaternion.copy(C.q0).slerp(tmp.quaternion, sm(C.open * 1.6)); cam.fov = C.f0 + (40 - C.f0) * k;
  const w = innerWidth, h = innerHeight; cam.setViewOffset(w, h, w * .235 * k, h * .07 * k, w, h);
  // theirs: both in the picture, a little closer to the one who speaks, slowly nearer
  const s = G.say, [g, q = g] = girls(), t = s?.who === 'AMINA' ? .14 : s?.who === 'GUNILLA' ? -.14 : 0, sx = q.x - g.x, sz = q.z - g.z; C.lean = (C.lean || 0) + (t - (C.lean || 0)) * Math.min(1, dt * 3); const d = 3.95 - Math.min(.35, C.t * .012), X = C.m.x + sx * C.lean, Z = C.m.z + sz * C.lean, A = C.ga + .12; eyes.position.set(X + Math.sin(A) * d, C.m.y + 1.5, Z + Math.cos(A) * d); tmp.position.copy(eyes.position); tmp.lookAt(X, C.m.y + 1.28, Z); tmp.rotateY(Math.PI); tmp.rotateZ(-.05); eyes.quaternion.copy(tmp.quaternion); eyes.fov = 40; eyes.aspect = w / h; eyes.setViewOffset(w, h, -w * .255, h * .07, w, h); eyes.updateMatrixWorld();
}
function theirs(dt) {
  const s = G.say; for (const n of girls()) { const o = girls().find(q => q !== n), say = s?.who === n.who; n.mate = o; n.r.root.visible = true; const m = manner(n, dt, s ? say ? 'say' : 'gurn' : null), to = n.chat ? o : eyes.position; n.r.root.rotation.y += ang(Math.atan2(to.x - n.x, to.z - n.z) - n.r.root.rotation.y) * Math.min(1, dt * 7); animate(n.r, { speed: 0, dt, ...m }); }
}
// the line between the two halves, in the picture's own measure 0..1: x + slope * (y - .5) = at. Both render() and the ink over it use the same
export const tear = () => C && C.open > 0 ? { at: 1.12 - sm(C.open) * .62, slope: -.1 } : null;
