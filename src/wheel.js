// The weapon wheel: hold Tab, point with the mouse, let go. Nothing but pictures, taken of the real models.
import * as THREE from 'three';
import { G, P, pickMesh } from './game.js';
import { weapon } from './characters.js';
import { boxMesh, canMesh } from './lures.js';
import { sfx } from './audio.js';
import { Batch } from './world.js';
export const SLOTS = ['revolver', 'shotgun', 'bang', 'bat', 'box', 'can'];
const N = SLOTS.length, TAU = Math.PI * 2, pics = {}; let w = null, hold = 0, k = 0;
export const owned = s => s === 'bat' || (s === 'can' ? G.S.cans > 0 : s === 'bang' ? G.S.bangs > 0 : s === 'box' ? G.boxes() > 0 : !!G.S.q[s]);
export const thrown = s => s === 'can' || s === 'bang' || s === 'box';
export const equip = s => { if (!owned(s)) return sfx('dry'); if (s === 'revolver' || s === 'shotgun') { if (P.gun !== s) P.rel = 0; P.gun = s; } if (!thrown(P.eq)) P.was = P.eq; P.eq = s; sfx('click'); };
// ---- pictures
const GOODS = ['kr', 'ammo', 'shells', 'korv', 'spik1', 'spik2', 'damp', 'mag', 'rulle', 'aid', 'vitamin'], TILT = ['ammo', 'shells', 'korv', 'mag', 'rulle', 'aid', 'vitamin', 'kr', 'box', 'can', 'bang'];
const made = { // things only seen on the counter
  rulle(b) { b.cyl(0, 0, 0, .11, .085, .5, 9, [1.15, .95, .65], 0, 0, 1.2); b.cyl(-.2, .08, 0, .045, .045, .26, 7, [1.1, .3, .15], 0, 0, 1.2); b.cyl(.13, -.05, 0, .1, .09, .24, 9, [.8, .85, .95], 0, 0, 1.2); b.cyl(-.24, .13, .03, .05, .02, .05, 6, [1.2, 1.15, .95], 0, 0, 1.2); },
  aid(b) { b.box(0, 0, 0, .56, .4, .2, 0, [1.1, 1.1, 1.1]); b.box(0, 0, .105, .26, .08, .02, 0, [.1, .75, .3]); b.box(0, 0, .105, .08, .26, .02, 0, [.1, .75, .3]); b.box(0, .23, 0, .2, .05, .05, 0, [.4, .42, .46]); },
  vitamin(b) { b.cyl(0, 0, 0, .13, .13, .34, 10, [1.3, .55, .08]); b.cyl(0, .21, 0, .11, .11, .09, 10, [1.15, 1.15, 1.15]); b.cyl(0, 0, 0, .133, .133, .16, 10, [1.15, 1.15, 1.1]); b.cyl(0, 0, .1, .055, .055, .08, 10, [1.3, .55, .08], Math.PI / 2); }
};
const model = s => { const q = G.S.q, g = new THREE.Group(); if (made[s]) { const b = new Batch(); made[s](b); g.add(b.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }))); return g; } if (s === 'spik1' || s === 'spik2') { g.add(weapon.bat(), weapon.nails()); if (s === 'spik2') g.add(weapon.wire()); return g; } if (s === 'damp') { const m = weapon.silencer(); m.traverse(q => { if (q.material) { q.material = q.material.clone(); q.material.emissive?.set(0x3a4460); } }); g.add(weapon.revolver(), m); return g; } if (s === 'mag') { g.add(weapon.clip()); return g; } if (GOODS.includes(s)) { g.add(pickMesh(s)); return g; } if (s === 'can') g.add(canMesh()); else if (s === 'bang') g.add(pickMesh('bang')); else if (s === 'box') g.add(boxMesh()); else g.add(weapon[s]()); if (s === 'bat') { if (q.spik > 0) g.add(weapon.nails()); if (q.spik > 1) g.add(weapon.wire()); } if (s === 'revolver' && q.damp) g.add(weapon.silencer()); return g; };
const look = s => s + (s === 'bat' ? q0('spik') : s === 'revolver' ? q0('damp') : ''), q0 = n => G.S.q[n] || 0;
let studio, rt; const PW = 420, PH = 260;
function shoot(s) {
  if (!studio) { studio = new THREE.Scene(); const a = new THREE.DirectionalLight(0xffffff, 3.4), b = new THREE.DirectionalLight(0x7fa0ff, 2.2); a.position.set(-3, 4, 2); b.position.set(-1, -2, -4); studio.add(a, b, new THREE.AmbientLight(0xffffff, 1.5)); rt = new THREE.WebGLRenderTarget(PW, PH, { samples: 4 }); }
  const m = model(s), ren = G.ren, side = !TILT.includes(s); studio.add(m); m.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(m), c = b.getCenter(new THREE.Vector3()), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, .01, 20); cam.position.copy(c).add(side ? new THREE.Vector3(-5, 1.1, 1.2) : new THREE.Vector3(1.6, 1.5, 5)); cam.lookAt(c); cam.updateMatrixWorld(true);
  let x = 0, y = 0; for (let i = 0; i < 8; i++) { const v = new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(cam.matrixWorldInverse); x = Math.max(x, Math.abs(v.x)); y = Math.max(y, Math.abs(v.y)); } const h = Math.max(y, x * PH / PW) * 1.04; cam.top = h; cam.bottom = -h; cam.right = h * PW / PH; cam.left = -cam.right; cam.updateProjectionMatrix();
  const col = ren.getClearColor(new THREE.Color()), al = ren.getClearAlpha(), old = ren.getRenderTarget(), px = new Uint8Array(PW * PH * 4); ren.setRenderTarget(rt); ren.setClearColor(0, 0); ren.clear(); ren.render(studio, cam); ren.readRenderTargetPixels(rt, 0, 0, PW, PH, px); ren.setRenderTarget(old); ren.setClearColor(col, al); studio.remove(m);
  const cv = () => { const q = document.createElement('canvas'); q.width = PW; q.height = PH; return q; }, img = cv(), g = img.getContext('2d'), d = g.createImageData(PW, PH); for (let j = 0; j < PH; j++) for (let i = 0; i < PW; i++) { const f = ((PH - 1 - j) * PW + i) * 4, t = (j * PW + i) * 4, a = px[f + 3]; for (let n = 0; n < 3; n++) d.data[t + n] = a ? 255 * Math.min(1, px[f + n] / a) ** .4545 : 0; d.data[t + 3] = a; } g.putImageData(d, 0, 0);
  const dark = cv(), e = dark.getContext('2d'); e.drawImage(img, 0, 0); e.globalCompositeOperation = 'source-in'; e.fillStyle = '#05070c'; e.fillRect(0, 0, PW, PH); return { img, dark };
}
export const pic = s => pics[look(s)] ||= shoot(s);
export const warmWheel = () => [...SLOTS, ...GOODS].forEach(pic);
// ---- input
export const wheel = () => w;
export function updWheel(dt) { // real time in, returns how fast the world runs
  const ok = G.mode === 'play' && !P.dead && !P.hid && !P.grab; if (!ok || !G.keys.Tab) { hold = 0; w = null; } else if (!w && (hold += dt) > .16) { w = { x: 0, y: 0, i: SLOTS.indexOf(P.eq) }; sfx('swing'); }
  k = Math.max(0, Math.min(1, k + (w ? dt : -dt) * 9)); return w ? .1 : 1;
}
export function aimWheel(dx, dy) { if (!w) return false; w.x += dx; w.y += dy; const l = Math.hypot(w.x, w.y); if (l > 90) { w.x *= 90 / l; w.y *= 90 / l; } if (l > 28) { const i = Math.round((Math.atan2(w.y, w.x) + Math.PI / 2 + TAU) / TAU * N) % N; if (i !== w.i) { w.i = i; sfx('tick'); } } return true; }
export function pickWheel(i) { if (!w || !SLOTS[i]) return false; w.i = i; sfx('tick'); return true; }
export function endWheel() { if (!w) return false; const i = w.i; w = null; hold = 0; equip(SLOTS[i]); return true; } // false: it was only a tap
// ---- drawing
let last = 0;
export function drawWheel(cx, W, H) {
  if (k <= 0) return; if (w) last = w.i; const e = 1 - (1 - k) ** 3, R1 = Math.min(275, H * .37) * (.82 + .18 * e), R0 = R1 * .36, x = W / 2, y = H / 2; cx.save(); cx.globalAlpha = e; cx.fillStyle = 'rgba(8,10,18,.45)'; cx.fillRect(0, 0, W, H);
  for (let i = 0; i < N; i++) { const a = i / N * TAU - Math.PI / 2, on = i === last, have = owned(SLOTS[i]), s = Math.PI / N, g = 5, r1 = R1 + (on ? 10 : 0); cx.beginPath(); cx.arc(x, y, r1, a - s + g / r1, a + s - g / r1); cx.arc(x, y, R0, a + s - g / R0, a - s + g / R0, true); cx.closePath(); cx.fillStyle = on && have ? 'rgba(36,80,216,.94)' : on ? 'rgba(60,66,84,.9)' : 'rgba(10,14,26,.84)'; cx.fill();
    if (on && have) for (let j = 0; j < 3; j++) { cx.beginPath(); cx.arc(x, y, r1 + 5 + j * 8, a - s + g / r1, a + s - g / r1); cx.lineWidth = 4; cx.strokeStyle = '#ffffff'; cx.stroke(); }
    const p = pic(SLOTS[i]), rr = (R0 + r1) / 2 + R1 * .02, big = ['bat', 'shotgun', 'revolver'].includes(SLOTS[i]) ? .66 : .5, pw = R1 * big * (on ? 1.12 : 1), ph = pw * PH / PW; cx.save(); cx.translate(x + Math.cos(a) * rr, y + Math.sin(a) * rr); if (big > .6) cx.rotate(-.42); if (!have) { cx.globalAlpha = e * .6; } cx.drawImage(have ? p.img : p.dark, -pw / 2, -ph / 2, pw, ph); cx.restore(); }
  if (w) { cx.fillStyle = '#ffffff'; cx.beginPath(); cx.arc(x + w.x / 90 * R0 * .7, y + w.y / 90 * R0 * .7, 6, 0, 7); cx.fill(); } cx.restore();
}
