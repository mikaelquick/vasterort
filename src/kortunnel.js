// The stairs outside the short side of the metro house and the walk under Kirunaplan. After Street View 2022 and OpenStreetMap 21880895 and 254352245: 28 steps with a landing halfway, raw concrete and a low ceiling.
// It runs 54 metres between boxes of light and comes out by the parking under the buses, from where you see the platforms. The far end is shut off: radiation, and a building site that nobody came back to. Same local axes as the station: t towards the buses, s across.
import * as THREE from 'three';
import { T as M, trenchLocal, trenchWorld as P } from './metro.js';
import { addRing } from './gangen.js';
import { tex } from './textures.js';
import { DECK, inDeck } from './dack.js';
import { onPit, PIT } from './bracke.js';
const A = -7, M0 = -.1, M1 = 1.5, B = 8.4, HE = 9.4, L = -45.9, R = -37, GD = 4, UNDER = -.85, STOP = 98, END = DECK.t0, OUT = DECK.t0;
export const KT = { A, B, L, R, STOP, END, mid: (L + R) / 2 };
const floor = t => t < M0 ? -GD / 2 * (t - A) / (M0 - A) : t < M1 ? -GD / 2 : t < B ? -GD / 2 - GD / 2 * (t - M1) / (B - M1) : -GD;
const near = (x, z) => x > -205 && x < -56 && z > -185 && z < -32;
const part = (x, z, y) => { if (!near(x, z)) return null; const [t, s] = trenchLocal(x, z); return s > L && s < R && t > A && (t < HE || (t < END && y < -1.8)) || (y < -1.8 && inDeck(t, s)) || onPit(x, z) ? t : null; };
export const korY = (x, z, y = 0) => { const t = part(x, z, y); return t === null ? 0 : floor(t); };
export const korZone = (x, z, y = 0) => part(x, z, y) === null ? null : 'kor';
export const korCeil = (x, z, y) => { const t = part(x, z, y); return t !== null && t > HE && !onPit(x, z) ? UNDER : null; };
export const korTaken = (x, z, m = .5) => { if (!near(x, z)) return false; const [t, s] = trenchLocal(x, z); return t > A - 1 - m && t < HE + m && s > L - m && s < R + m; };
export const korHole = () => [[A, L], [HE, L], [HE, R], [A, R]].map(p => P(...p));
export const korWays = [['out', 'kor', A, (L + R) / 2, 1, 0]];
addRing([[A - 1, L - 1.3], [HE + 1.3, L - 1.3], [HE + 1.3, R + 2.3], [A - 1, R + 2.3]].map(p => P(...p)), [[A + .5, L + .4], [HE - .4, L + .4], [HE - .4, R - .4], [A + .5, R - .4]].map(p => P(...p)));

const paint = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); return tex(c, { repeat: false }); };
// raw concrete with the marks of the boards it was cast in
const cast = () => paint(512, 256, g => { g.fillStyle = '#a7a199'; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 32; i++) { const v = [0, 9, -8, 5, -13, 3, 12, -4][(i * 5 + (i >> 2)) % 8]; g.fillStyle = `rgb(${165 + v},${160 + v},${150 + v})`; g.fillRect(i * 16, 0, 16, 256); g.fillStyle = '#7d776f'; g.fillRect(i * 16, 0, 1.5, 256); if (i % 3 === 0) { g.fillStyle = 'rgba(70,62,60,.28)'; g.beginPath(); g.ellipse(i * 16 + 8, 0, 9, 40 + (i * 37) % 110, 0, 0, 7); g.fill(); } } g.fillStyle = '#6f6963'; g.fillRect(0, 126, 512, 2); });
const men = () => paint(256, 232, g => { const tri = (m, c) => { g.beginPath(); g.moveTo(128, 8 + m * 1.7); g.lineTo(250 - m * 1.5, 224 - m); g.lineTo(6 + m * 1.5, 224 - m); g.closePath(); g.fillStyle = c; g.fill(); }; g.lineJoin = 'round'; tri(0, '#17131f'); tri(5, '#d8232a'); tri(27, '#f6c321');
  g.strokeStyle = g.fillStyle = '#17131f'; g.lineCap = 'round'; g.beginPath(); g.arc(122, 92, 11, 0, 7); g.fill(); g.lineWidth = 15; g.beginPath(); g.moveTo(118, 112); g.lineTo(102, 146); g.lineTo(120, 184); g.moveTo(102, 146); g.lineTo(84, 184); g.stroke(); g.lineWidth = 9; g.beginPath(); g.moveTo(117, 116); g.lineTo(140, 138); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(108, 128); g.lineTo(160, 168); g.stroke(); g.beginPath(); g.arc(178, 186, 23, Math.PI, 0); g.fill(); });
const stripes = () => paint(256, 32, g => { g.fillStyle = '#f4f0e6'; g.fillRect(0, 0, 256, 32); g.fillStyle = '#e8541e'; for (let i = -1; i < 6; i++) { g.beginPath(); g.moveTo(i * 52, 32); g.lineTo(i * 52 + 26, 32); g.lineTo(i * 52 + 50, 0); g.lineTo(i * 52 + 24, 0); g.fill(); } });
const grid = () => paint(256, 256, g => { g.strokeStyle = '#c9ccd2'; g.lineWidth = 3; for (let i = 0; i <= 16; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, 256); g.stroke(); } for (let i = 0; i <= 6; i++) { g.beginPath(); g.moveTo(0, i * 42.6); g.lineTo(256, i * 42.6); g.stroke(); } });
// boxes of light with holes punched in black steel: the rings of the square in every other one, then a tree, the web of the paving, red flowers and the old town centre
const glowArt = k => paint(256, 128, g => { g.fillStyle = '#131018'; g.fillRect(0, 0, 256, 128); const dot = (x, y, c, r = 3) => { g.fillStyle = c; g.fillRect(x - r, y - r * .7, r * 2 - 1, r * 1.4); }, ring = (x, y, r, w, a, b, c) => { for (let q = r; q < r + w; q += 6) for (let i = a; i < b; i += 6.5 / q) dot(x + Math.cos(i) * q, y + Math.sin(i) * q, c(i, q), 2.7); };
  if (k === 0) { const c = (i, q) => (i * 7 + q | 0) % 3 ? '#a8d83a' : '#e9e07a'; ring(10, -30, 88, 24, .2, 1.5, c); ring(246, -30, 88, 24, 1.7, 2.95, c); ring(128, 220, 104, 24, 4, 5.4, (i, q) => (i * 9 + q | 0) % 2 ? '#e9c33a' : '#f0dc86'); }
  if (k === 1) { for (let i = 0; i < 260; i++) { const a = i * 2.4, r = Math.sqrt(i) * 3.4; dot(170 + Math.cos(a) * r * 1.15, 50 + Math.sin(a) * r * .72, i % 3 ? '#e9c33a' : '#8fd83a', 2.4); } g.fillStyle = '#e9c33a'; g.fillRect(166, 80, 8, 34); for (let i = 0; i < 40; i++) dot(12 + i * 6, 116, '#a8d83a', 2.4); g.strokeStyle = '#8fd83a'; g.lineWidth = 2; g.strokeRect(20, 62, 74, 44); for (let i = 0; i < 5; i++) g.strokeRect(26 + i * 13, 70, 8, 12); }
  if (k === 2) { g.strokeStyle = '#f4ead0'; g.lineWidth = 4; g.setLineDash([9, 5]); for (const r of [18, 34, 52, 74]) { g.beginPath(); g.ellipse(128, 64, r * 1.35, r * .8, 0, 0, 7); g.stroke(); } for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(128 + Math.cos(a) * 22, 64 + Math.sin(a) * 13); g.lineTo(128 + Math.cos(a) * 118, 64 + Math.sin(a) * 66); g.stroke(); } }
  if (k === 3) for (const [x, y, r, bx] of [[70, 36, 17, 96], [112, 28, 15, 104], [150, 52, 17, 112], [196, 66, 15, 118]]) { g.strokeStyle = '#e8402a'; g.lineWidth = 4; g.beginPath(); g.moveTo(108, 126); g.quadraticCurveTo(bx, 92, x, y + r); g.stroke(); for (let i = 0; i < 60; i++) { const a = i * 2.4, q = Math.sqrt(i) * r / 7.7; dot(x + Math.cos(a) * q, y + Math.sin(a) * q, i % 4 ? '#ff5a3a' : '#ffc0a0', 1.9); } }
  if (k === 4) { g.fillStyle = '#e9c33a'; for (let i = 0; i < 22; i++) g.fillRect(40 + i * 8, 28 + i * .4, 4, 34 - i * .5); g.fillRect(34, 20, 188, 4); g.fillRect(34, 66, 188, 4); for (let i = 0; i < 8; i++) g.fillRect(40 + i * 23, 76, 15, 24); g.fillRect(20, 106, 216, 3); for (let i = 0; i < 30; i++) dot(20 + i * 7.4, 116, '#f0dc86', 2.4); } });

export function buildKor(W, scene, B_, Batch, addSeg) {
  const ang = -Math.atan2(M.uz, M.ux), mid = (L + R) / 2, wide = R - L, own = {}, mine = k => own[k] ||= new Batch();
  const bx = (k, t, y, s, w, h, d, c, rz = 0, ry = 0) => { const [x, z] = P(t, s); (own[k] || B_(k)).box(x, y, z, w, h, d, ang + ry, c, 1, 0, rz); };
  // a flat picture that looks along (ft, fs)
  const flat = (k, t, y, s, w, h, ft, fs, tilt = 0) => { const [x, z] = P(t, s), nx = M.ux * ft - M.uz * fs, nz = M.uz * ft + M.ux * fs; mine(k).geom(new THREE.PlaneGeometry(w, h), new THREE.Matrix4().makeRotationY(Math.atan2(nx, nz)).multiply(new THREE.Matrix4().makeRotationZ(tilt)).setPosition(x, y, z)); };
  const pale = [1.2, 1.17, 1.12], steel = [.42, .46, .58], dark = [.55, .54, .58];
  // the walls: boards of concrete inside, a parapet with an iron rail along the street
  for (const [s, f] of [[L, 1], [R, -1]]) {
    const o = s - f * .21, Q = s === L ? END : OUT; bx('concrete', (A + HE) / 2, (.5 - GD - .2) / 2, o, HE - A, GD + .7, .4, pale); bx('stone', (A + HE) / 2, .54, o, HE - A + .1, .1, .52, [1.1, 1.08, 1.04]);
    for (let t = A; t < HE - .1; t += 4.1) flat('cast', t + 2.05, (.48 - GD) / 2, s + f * .012, 4.1, GD + .48, 0, f);
    for (let t = HE; t < Q - .1; t += 3.6) flat('cast', t + 1.8, (UNDER - GD) / 2, s + f * .012, 3.6, GD + UNDER, 0, f); bx('concrete', (HE + Q) / 2, (UNDER - GD) / 2, o, Q - HE, GD + UNDER, .4, pale);
    for (const y of [.86, 1.12]) bx('dark', (A + HE) / 2, y, o, HE - A, .045, .045, steel); for (let i = 0; i < 9; i++) bx('dark', A + .1 + i * (HE - A - .2) / 8, .85, o, .05, .56, .05, steel);
    addSeg(...P(A, s), ...P(HE, s), -GD - .5, 1.1); addSeg(...P(A, s - f * .42), ...P(HE, s - f * .42), -.2, 1.1); addSeg(...P(A, s), ...P(A, s - f * .42), -.2, 1.1); addSeg(...P(HE, s), ...P(Q, s), -GD - .5, UNDER + .3);
  }
  // fourteen steps, a landing, fourteen steps
  for (const [a, b, y0] of [[A, M0, 0], [M1, B, -GD / 2]]) { const w = (b - a) / 14, h = GD / 28; for (let i = 0; i < 14; i++) { const y = y0 - h * (i + 1), t = a + (i + .5) * w; bx('stone', t, y - .2 + .02, mid, w + .02, .44, wide, i % 2 ? [1.12, 1.1, 1.06] : [1.02, 1, .98]); bx('dark', t - w / 2 + .05, y + .245, mid, .07, .012, wide, [.9, .88, .9]); }
    const len = Math.hypot(b - a, GD / 2), tilt = -Math.atan2(GD / 2, b - a); for (const s of [L + .32, L + .82]) bx('metal', (a + b) / 2, y0 - GD / 4 + .1, s, len, .05, .2, [.9, .9, .95], tilt); // for the prams
    for (const s of [L + 1.2, mid - .16, mid + .16, R - .5]) { for (const u of [.62, .95]) bx('dark', (a + b) / 2, y0 - GD / 4 + u, s, len, .055, .055, steel, tilt); for (const e of [0, 1 / 3, 2 / 3, 1]) bx('dark', a + (b - a) * e, y0 - GD / 2 * e + .47, s, .05, .96, .05, steel); } } // the rails stop nobody: those who hunt you would only get caught on them
  bx('stone', (M0 + M1) / 2, -GD / 2 - .2, mid, M1 - M0 + .02, .4, wide, [1.1, 1.08, 1.04]);
  // the floor below: big slabs and the pale strip for a white cane
  for (let t = B; t < END; t += 1.5) for (let i = 0; i < 6; i++) bx('stone', t + .75, -GD - .1, L + (i + .5) * wide / 6, 1.47, .2, wide / 6 - .03, [[.92, .92, .97], [.99, .98, 1], [.86, .87, .93]][(Math.round(t * 2) + i * 2) % 3]); bx('dark', (B + END) / 2, -GD - .12, mid, END - B, .2, wide, dark); bx('canvas', (B + END) / 2, -GD + .008, L + 1.5, END - B, .016, .36, [1.05, 1.04, 1]);
  // the bridge that carries the buses, with its rail over the hole
  bx('concrete', (HE + END) / 2, UNDER / 2 - .03, mid, END - HE, -UNDER - .02, wide, [.86, .84, .84]); bx('concrete', HE + .16, .02, mid, .36, 1.0, wide + .8, pale); bx('stone', HE + .16, .55, mid, .5, .1, wide + .9, [1.1, 1.08, 1.04]); for (const y of [.86, 1.12]) bx('dark', HE + .16, y, mid, .045, .045, wide + .5, steel); for (let i = 0; i < 9; i++) bx('dark', HE + .16, .85, L + i * wide / 8, .05, .56, .05, steel);
  for (const t of [HE - .02, HE + .36]) addSeg(...P(t, L - .4), ...P(t, R + .4), UNDER, 1.1);
  // on the side of the station brown slats, a yellow steel door and vents; further in boxes of light with pictures of plants
  for (let i = 0; i < 20; i++) if (i < 7 || i > 12) bx('planks', 10 + i * .26, -2.75, R - .07, .1, 2.4, .12, [.62, .42, .26]); bx('dark', 12.5, -2.8, R - .02, 5.4, 2.5, .04, [.5, .35, .3]); bx('canvas', 12.47, -2.88, R - .08, 1.6, 2.2, .1, [.78, .6, .22]); bx('dark', 12.47, -2.88, R - .14, .03, 2.2, .02, [.3, .25, .2]); bx('metal', 12.62, -2.95, R - .16, .05, .22, .06); for (let i = 0; i < 3; i++) bx('dark', 10.9 + i * 1.5, -1.2, R - .06, 1.3, .36, .06, [.45, .45, .5]);
  for (const [s, f, k] of [[L, 1, 11.2], [R, -1, 16.9]]) for (let t = k, i = f > 0 ? 0 : 3; t < OUT - 2; t += i % 2 ? 2.5 : 3.1, i++) { bx('dark', t, -2.5, s + f * .04, 2.44, 1.5, .08, [.4, .38, .44]); flat('art' + (i % 2 ? [1, 2, 3, 4][(i >> 1) % 4] : 0), t, -2.5, s + f * .09, 2.36, 1.3, 0, f); if (i % 2) bx('concrete', t + 1.55, (UNDER - GD) / 2, s + f * .1, .5, GD + UNDER, .3, pale); }
  for (let t = 11.5; t < END; t += 5.4) for (const s of [mid - 2.4, mid + 2.4]) { const [x, z] = P(t, s); B_('dark').cyl(x, UNDER - .06, z, .3, .34, .1, 14, [.5, .5, .55]); mine('glow').cyl(x, UNDER - .1, z, .19, .19, .04, 12, [1.5, 1.4, 1.1]); }
  const lamp = (t, s, y, c, i, f) => { const [x, z] = P(t, s); W.lamps.push({ x, y, z, c, i, f }); }; lamp(12.5, mid, -1.4, 0xffe2b0, 11, 12); for (let t = 22; t < END - 2; t += 9.5) lamp(t, mid, -1.4, 0xffe2b0, 10, t); lamp(STOP + 2.5, -22, -1.7, 0x9aff5a, 9, 2);
  // shut off: a fence across, boards with stripes, cones and a warning, and behind it sand, pipes and the dug-up floor
  for (let i = 3; i < 12; i++) { const s = L + (i + .5) * wide / 3; if (s > DECK.s1) break; flat('mesh', STOP, -2.55, s, wide / 3 - .12, 2.5, -1, 0); for (const y of [-1.3, -3.8]) bx('metal', STOP, y, s, .06, .06, wide / 3 - .08); for (const q of [-1, 1]) { bx('metal', STOP, -2.6, s + q * (wide / 6 - .05), .06, 2.7, .06); bx('stone', STOP, -GD + .09, s + q * (wide / 6 - .25), .7, .18, .3, [.9, .9, .92]); } }
  addSeg(...P(STOP, R), ...P(STOP, DECK.s1), -GD - .5, UNDER + .3, false); addSeg(...P(STOP, R), ...P(DECK.t1, R), -GD - .5, UNDER + .3, false); addSeg(...P(STOP - .4, R), ...P(STOP - .4, DECK.s1), -GD - .5, -2.9);
  for (const s of [-33, -27.4, -21.8, -16.2]) { for (const y of [-3.05, -3.45]) { bx('canvas', STOP - .32, y, s, .04, .24, 2.3); flat('stripe', STOP - .35, y, s, 2.3, .24, -1, 0); } for (const q of [-1, 1]) bx('metal', STOP - .3, -3.45, s + q, .06, 1.1, .06); const [x, z] = P(STOP - .32, s); mine('glow').cyl(x, -2.8, z, .09, .09, .16, 10, [2.4, 1.2, .15]); }
  flat('men', STOP - .08, -2.1, -30.2, 1.15, 1.04, -1, 0, .04);
  for (const [t, s, lie] of [[STOP - 1.1, -35.6, 0], [STOP - 1.3, -29.6, 0], [STOP - 1.6, -24.4, 1]]) { const [x, z] = P(t, s), m = new THREE.Matrix4().makeTranslation(x, -GD + (lie ? .18 : 0), z).multiply(new THREE.Matrix4().makeRotationZ(lie ? 1.35 : 0)), c = (r0, r1, y, h, q) => B_('canvas').geom(new THREE.CylinderGeometry(r0, r1, h, 12).translate(0, y, 0), m, q); c(.2, .21, .02, .04, [.2, .2, .22]); c(.12, .16, .14, .2, [1.1, .38, .08]); c(.09, .12, .31, .14, [1.2, 1.18, 1.1]); c(.03, .09, .5, .24, [1.1, .38, .08]); }
  { const [x, z] = P(STOP + 3.4, -31); B_('stone').geom(new THREE.ConeGeometry(1.7, 1.5, 11), new THREE.Matrix4().makeTranslation(x, -GD + .7, z), [1.3, 1.05, .72]); const [a, b] = P(STOP + 4.2, -26.5); B_('stone').geom(new THREE.ConeGeometry(1.3, 1.1, 9), new THREE.Matrix4().makeTranslation(a, -GD + .5, b), [.72, .68, .7]); }
  for (const [y, s] of [[.16, 0], [.16, .34], [.45, .17]]) bx('metal', STOP + 2.2, -GD + y, -21 + s, 2.8, .28, .28, [.9, .5, .3]); bx('dark', STOP + 1.6, -GD + .012, -34, 1.6, .02, 1.9, [.35, .28, .26]);
  const mat = { cast: new THREE.MeshLambertMaterial({ map: cast() }), men: new THREE.MeshLambertMaterial({ map: men(), alphaTest: .5, side: 2 }), stripe: new THREE.MeshLambertMaterial({ map: stripes() }), mesh: new THREE.MeshLambertMaterial({ map: grid(), alphaTest: .4, side: 2 }), ...Object.fromEntries([0, 1, 2, 3, 4].map(i => ['art' + i, new THREE.MeshBasicMaterial({ map: glowArt(i) })])), glow: new THREE.MeshBasicMaterial({ vertexColors: true }) };
  for (const k in own) scene.add(own[k].mesh(mat[k], k === 'cast'));
}
