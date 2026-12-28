// The weapon wheel: hold Tab, point with the mouse, let go. Nothing but pictures, taken of the real models.
import { dry } from './hands.js';
import * as THREE from 'three';
import { G, P, pickMesh } from './game.js';
import { human, dog, gull, styrelsen, weapon, SKINS } from './characters.js';
import { canMesh } from './lures.js';
import { kotteMesh, surMesh } from './specials.js';
import { sfx } from './audio.js';
import { MELEE, meleeKind } from './melee.js';
import { Batch } from './world.js';
export const SLOTS = ['revolver', 'shotgun', 'smg', 'bang', 'bat', 'can', 'kotte', 'sur', 'armborst', 'spikpistol', 'pilbage', 'minigun', 'magnum'], GUNS = ['revolver', 'shotgun', 'smg', 'armborst', 'spikpistol', 'pilbage', 'minigun', 'magnum'];
const N = SLOTS.length, TAU = Math.PI * 2, pics = {}; let w = null, hold = 0, k = 0;
export const owned = s => s === 'bat' || (s === 'can' ? G.S.cans > 0 : s === 'bang' ? G.S.bangs > 0 : s === 'kotte' || s === 'sur' ? !!G.S.q[s] && G.S[s + 'N'] > 0 : !!G.S.q[s]);
export const thrown = s => s === 'can' || s === 'bang' || s === 'kotte' || s === 'sur';
export const equip = s => { if (!owned(s)) return sfx('dry'); if (GUNS.includes(s)) { if (P.gun !== s) P.rel = 0; P.gun = s; } if (!thrown(P.eq)) P.was = P.eq; P.eq = s; sfx('click'); };
// ---- pictures
const GOODS = ['grov', 'kr', 'ammo', 'shells', 'pil', 'spikar', 'korv', 'spik1', 'spik2', 'damp', 'mag', 'rulle', 'aid', 'vitamin'], TILT = ['grov', 'ammo', 'shells', 'pil', 'spikar', 'korv', 'mag', 'rulle', 'aid', 'vitamin', 'kr', 'can', 'bang', 'kotte', 'sur'];
const made = { // things only seen on the counter
  rulle(b) { b.cyl(0, 0, 0, .11, .085, .5, 9, [1.15, .95, .65], 0, 0, 1.2); b.cyl(-.2, .08, 0, .045, .045, .26, 7, [1.1, .3, .15], 0, 0, 1.2); b.cyl(.13, -.05, 0, .1, .09, .24, 9, [.8, .85, .95], 0, 0, 1.2); b.cyl(-.24, .13, .03, .05, .02, .05, 6, [1.2, 1.15, .95], 0, 0, 1.2); },
  aid(b) { b.box(0, 0, 0, .56, .4, .2, 0, [1.1, 1.1, 1.1]); b.box(0, 0, .105, .26, .08, .02, 0, [.1, .75, .3]); b.box(0, 0, .105, .08, .26, .02, 0, [.1, .75, .3]); b.box(0, .23, 0, .2, .05, .05, 0, [.4, .42, .46]); },
  vitamin(b) { b.cyl(0, 0, 0, .13, .13, .34, 10, [1.3, .55, .08]); b.cyl(0, .21, 0, .11, .11, .09, 10, [1.15, 1.15, 1.15]); b.cyl(0, 0, 0, .133, .133, .16, 10, [1.15, 1.15, 1.1]); b.cyl(0, 0, .1, .055, .055, .08, 10, [1.3, .55, .08], Math.PI / 2); }
};
const model = s => { const q = G.S.q, g = new THREE.Group(); if (s.startsWith('f.')) return faceOf(s.slice(2)); if (made[s]) { const b = new Batch(); made[s](b); g.add(b.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }))); return g; } if (s === 'spik1' || s === 'spik2') { g.add(weapon.bat(), weapon.nails()); if (s === 'spik2') g.add(weapon.wire()); return g; } if (s === 'damp') { const m = weapon.silencer(); m.traverse(q => { if (q.material) { q.material = q.material.clone(); q.material.emissive?.set(0x3a4460); } }); g.add(weapon.revolver(), m); return g; } if (s === 'mag') { g.add(weapon.clip()); return g; } if (GOODS.includes(s)) { g.add(pickMesh(s)); return g; } if (s === 'kotte') g.add(kotteMesh()); else if (s === 'sur') g.add(surMesh()); else if (s === 'can') g.add(canMesh()); else if (s === 'bang') g.add(pickMesh('bang')); else if (s.startsWith('m.')) g.add(weapon[s.slice(2)]()); else g.add(weapon[s === 'bat' ? meleeKind() : s]()); if (s === 'bat' && meleeKind() !== 'kniv') { if (q.spik > 0) g.add(weapon.nails()); if (q.spik > 1) g.add(weapon.wire()); } if (s === 'revolver' && q.damp) g.add(weapon.silencer()); if (s === 'pilbage') { g.children[0].pull(.35); g.children[0].rotation.x = Math.PI / 2; } return g; };
const look = s => s + (s === 'bat' ? q0('spik') + meleeKind() : s === 'revolver' ? q0('damp') : ''), q0 = n => G.S.q[n] || 0;
let studio, rt; const PW = 420, PH = 260;
function shoot(s) {
  if (!studio) { studio = new THREE.Scene(); const a = new THREE.DirectionalLight(0xffffff, 3.4), b = new THREE.DirectionalLight(0x7fa0ff, 2.2); a.position.set(-3, 4, 2); b.position.set(-1, -2, -4); studio.add(a, b, new THREE.AmbientLight(0xffffff, 1.5)); rt = new THREE.WebGLRenderTarget(PW, PH, { samples: 4 }); }
  const m = model(s), ren = G.ren, side = !square(s) && !TILT.includes(s); studio.add(m); m.updateMatrixWorld(true); const b = s === 'f.ra' ? new THREE.Box3(new THREE.Vector3(-.3, -.05, -.15), new THREE.Vector3(.3, .5, .15)) : new THREE.Box3().setFromObject(m) /* his horns are too wide for a small picture: the face is what counts */, c = b.getCenter(new THREE.Vector3()), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, .01, 20); cam.position.copy(c).add(side ? new THREE.Vector3(-5, 1.1, 1.2) : square(s) ? new THREE.Vector3(1.9, .5, 5) : new THREE.Vector3(1.6, 1.5, 5)); cam.lookAt(c); cam.updateMatrixWorld(true);
  let x = 0, y = 0; for (let i = 0; i < 8; i++) { const v = new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(cam.matrixWorldInverse); x = Math.max(x, Math.abs(v.x)); y = Math.max(y, Math.abs(v.y)); } const h = Math.max(y, x * PH / PW) * (square(s) ? 1.12 : 1.04); cam.top = h; cam.bottom = -h; cam.right = h * PW / PH; cam.left = -cam.right; cam.updateProjectionMatrix();
  const col = ren.getClearColor(new THREE.Color()), al = ren.getClearAlpha(), old = ren.getRenderTarget(), px = new Uint8Array(PW * PH * 4); ren.setRenderTarget(rt); ren.setClearColor(0, 0); ren.clear(); ren.render(studio, cam); ren.readRenderTargetPixels(rt, 0, 0, PW, PH, px); ren.setRenderTarget(old); ren.setClearColor(col, al); studio.remove(m);
  const cv = () => { const q = document.createElement('canvas'); q.width = PW; q.height = PH; return q; }, img = cv(), g = img.getContext('2d'), d = g.createImageData(PW, PH); for (let j = 0; j < PH; j++) for (let i = 0; i < PW; i++) { const f = ((PH - 1 - j) * PW + i) * 4, t = (j * PW + i) * 4, a = px[f + 3]; for (let n = 0; n < 3; n++) d.data[t + n] = a ? 255 * Math.min(1, px[f + n] / a) ** .4545 : 0; d.data[t + 3] = a; } g.putImageData(d, 0, 0);
  const dark = cv(), e = dark.getContext('2d'); e.drawImage(img, 0, 0); e.globalCompositeOperation = 'source-in'; e.fillStyle = '#05070c'; e.fillRect(0, 0, PW, PH); return { img, dark };
}
// the sign of a boss: a horned head in the dark. Only the eyes and the teeth show. Drawn large and simple, it is seldom more than a thumbnail
function bossSign() {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = PH; g.translate(130, 0); g.lineJoin = g.lineCap = 'round'; const both = f => { for (const m of [1, -1]) { g.save(); g.scale(m, 1); f(m); g.restore(); } };
  const head = () => { g.beginPath(); g.moveTo(0, 62); g.bezierCurveTo(26, 60, 44, 62, 58, 70); g.bezierCurveTo(84, 62, 98, 40, 92, 10); g.bezierCurveTo(124, 46, 118, 92, 86, 110); g.bezierCurveTo(94, 134, 92, 158, 80, 178); g.bezierCurveTo(74, 214, 40, 244, 0, 250); g.lineTo(-1, 250); g.lineTo(-1, 62); g.fill(); };
  both(() => { g.fillStyle = g.strokeStyle = '#ffe9c4'; g.lineWidth = 15; head(); g.stroke(); }); both(() => { g.fillStyle = '#0d0f20'; head(); }); both(() => { g.strokeStyle = '#2c3157'; g.lineWidth = 5; g.beginPath(); g.moveTo(98, 44); g.quadraticCurveTo(102, 72, 78, 88); g.moveTo(76, 172); g.quadraticCurveTo(70, 206, 40, 228); g.stroke(); }); // the light catches horn and jaw
  both(() => { g.fillStyle = '#ff9a1e'; g.beginPath(); g.moveTo(12, 136); g.lineTo(72, 102); g.quadraticCurveTo(76, 138, 46, 146); g.quadraticCurveTo(24, 150, 12, 136); g.fill(); g.fillStyle = '#ffe27a'; g.beginPath(); g.moveTo(24, 136); g.lineTo(62, 116); g.quadraticCurveTo(60, 136, 44, 140); g.fill(); g.fillStyle = '#0d0f20'; g.beginPath(); g.ellipse(42, 128, 4.5, 13, .15, 0, 7); g.fill(); g.beginPath(); g.moveTo(3, 164); g.lineTo(12, 154); g.lineTo(11, 168); g.fillStyle = '#2c3157'; g.fill(); });
  // the grin: long teeth from above, shorter from below, none of them straight
  g.fillStyle = '#8c1220'; g.beginPath(); g.moveTo(-70, 164); g.quadraticCurveTo(0, 194, 70, 164); g.quadraticCurveTo(54, 226, 0, 232); g.quadraticCurveTo(-54, 226, -70, 164); g.fill(); g.save(); g.clip(); g.fillStyle = '#fff6de'; g.strokeStyle = '#0d0f20'; g.lineWidth = 3.5; const top = x => 179 - (x / 70) ** 2 * 15, low = x => 233 - (x / 70) ** 2 * 44;
  for (const [x, w, l] of [[-56, 15, 22], [-38, 20, 42], [-18, 18, 25], [0, 18, 28], [18, 18, 24], [38, 20, 45], [56, 15, 20]]) { g.beginPath(); g.moveTo(x - w / 2 - 1, top(x) - 9); g.lineTo(x + w / 2 + 1, top(x) - 9); g.lineTo(x - x * .05, top(x) + l); g.closePath(); g.fill(); g.stroke(); }
  for (const [x, w, l] of [[-46, 13, 17], [-27, 17, 24], [-9, 16, 19], [9, 16, 21], [27, 17, 25], [46, 13, 16]]) { g.beginPath(); g.moveTo(x - w / 2 - 1, low(x) + 8); g.lineTo(x + w / 2 + 1, low(x) + 8); g.lineTo(x, low(x) - l); g.closePath(); g.fill(); g.stroke(); } g.restore();
  return { img: c, dark: c };
}
// anybody's face, for the picture language
const FACES = ['hero', 'gast', 'polis', 'ra', 'chef', 'vagnvakt', 'styrelsen', 'stins', 'hund', 'mas', 'lopare', 'jatte', 'blind', 'gunilla', 'amina', 'marisol', 'brittmarie', 'ebele', 'vakt', 'korv'], square = s => s.startsWith('f.');
function faceOf(k) { if (k === 'styrelsen') { const g = new THREE.Group(), r = styrelsen(); [r.headR, r.head, r.headL].forEach((h, i) => { h.removeFromParent(); h.position.set((i - 1) * .155, i === 1 ? .1 : .015, i === 1 ? -.08 : 0); h.rotation.set(0, 0, (1 - i) * .22); h.scale.setScalar(.6); g.add(h); }); return g; } const g = new THREE.Group(), r = k === 'hund' ? dog() : k === 'mas' ? gull() : human(k === 'gast' ? SKINS.gast[0] : SKINS[k]), h = r.head; h.removeFromParent(); h.position.set(0, 0, 0); h.rotation.set(0, 0, 0); g.add(h); return g; }
export const isPic = s => s === 'boss' || s.startsWith('m.') || SLOTS.includes(s) || GOODS.includes(s) || (s.startsWith('f.') && FACES.includes(s.slice(2)));
export const pic = s => pics[look(s)] ||= s === 'boss' ? bossSign() : shoot(s);
export const warmWheel = () => [...SLOTS, ...GOODS, 'boss', ...Object.keys(MELEE).map(k => 'm.' + k), ...FACES.map(f => 'f.' + f)].forEach(pic);
// ---- input
export const wheel = () => w;
export function updWheel(dt) { // real time in. True while it is up: then everything else stands still
  const ok = G.mode === 'play' && !P.dead && !P.hid && !P.grab; if (!ok || !G.keys.Tab) { hold = 0; w = null; } else if ((hold += dt) > .045 && !w) { w = { x: 0, y: 0, i: SLOTS.indexOf(P.eq) }; sfx('swing'); }
  k = Math.max(0, Math.min(1, k + (w ? dt : -dt) * 20)); return !!w;
}
export function aimWheel(dx, dy) { if (!w) return false; w.x += dx; w.y += dy; const l = Math.hypot(w.x, w.y); if (l > 90) { w.x *= 90 / l; w.y *= 90 / l; } if (l > 28) { const i = Math.round((Math.atan2(w.y, w.x) + Math.PI / 2 + TAU) / TAU * N) % N; if (i !== w.i) { w.i = i; sfx('tick'); } } return true; }
export function pickWheel(i) { if (!w || !SLOTS[i]) return false; w.i = i; w.sure = 1; sfx('tick'); return true; }
export function endWheel() { if (!w) return false; const i = w.i, tap = hold < .16 && !w.sure && Math.hypot(w.x, w.y) < 60; w = null; if (tap) { hold = 0; return false; } hold = 0; equip(SLOTS[i]); return true; } // false: it was only a tap
// ---- drawing
let last = 0;
export function drawWheel(cx, W, H) {
  if (k <= 0) return; if (w) last = w.i; const e = 1 - (1 - k) ** 3, R1 = Math.min(275, H * .37) * (.82 + .18 * e), R0 = R1 * .36, x = W / 2, y = H / 2; cx.save(); cx.globalAlpha = e; cx.fillStyle = 'rgba(8,10,18,.45)'; cx.fillRect(0, 0, W, H);
  for (let i = 0; i < N; i++) { const a = i / N * TAU - Math.PI / 2, on = i === last, have = owned(SLOTS[i]), s = Math.PI / N, g = 5, r1 = R1 + (on ? 10 : 0); cx.beginPath(); cx.arc(x, y, r1, a - s + g / r1, a + s - g / r1); cx.arc(x, y, R0, a + s - g / R0, a - s + g / R0, true); cx.closePath(); cx.fillStyle = on && have ? 'rgba(36,80,216,.94)' : on ? 'rgba(60,66,84,.9)' : 'rgba(10,14,26,.84)'; cx.fill();
    if (on && have) for (let j = 0; j < 3; j++) { cx.beginPath(); cx.arc(x, y, r1 + 5 + j * 8, a - s + g / r1, a + s - g / r1); cx.lineWidth = 4; cx.strokeStyle = '#ffffff'; cx.stroke(); }
    const p = pic(SLOTS[i]), rr = (R0 + r1) / 2 + R1 * .02, big = ['bat', 'shotgun', 'revolver', 'smg', 'armborst', 'spikpistol', 'pilbage', 'minigun', 'magnum'].includes(SLOTS[i]) ? .6 : .42, pw = R1 * big * (on ? 1.12 : 1), ph = pw * PH / PW; cx.save(); cx.translate(x + Math.cos(a) * rr, y + Math.sin(a) * rr); if (big > .5) cx.rotate(-.42); if (!have) { cx.globalAlpha = e * .6; } if (have && GUNS.includes(SLOTS[i]) && dry(SLOTS[i])) { cx.shadowColor = '#ff2a1a'; cx.shadowBlur = 26; cx.drawImage(p.img, -pw / 2, -ph / 2, pw, ph); cx.shadowBlur = 12; } /* empty: red all round */ cx.drawImage(have ? p.img : p.dark, -pw / 2, -ph / 2, pw, ph); cx.restore(); }
  if (w) { cx.fillStyle = '#ffffff'; cx.beginPath(); cx.arc(x + w.x / 90 * R0 * .7, y + w.y / 90 * R0 * .7, 6, 0, 7); cx.fill(); } cx.restore();
}
