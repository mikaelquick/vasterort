// The building with the shared entrance on Pajalagatan, after the centre's own map (block D), a film from inside and Mikael's own knowledge of it: the escalators go down straight ahead of you, Hemköp lies to the left at street level, and Coop to the left at the foot of the escalators, so the way there runs under Hemköp.
// Local axes: u runs along the facade from the south-east corner, v runs into the building.
import * as THREE from 'three';
import { Batch, addSeg } from './world.js';
import { rng, tex, signTexture, penOf } from './textures.js';
import { logoTexture } from './logos.js';
const O = [17, -62.9], U = [-.719, -.695], V = [.695, -.719]; export const DEEP = -4.5;
export const storeLocal = (x, z) => { const dx = x - O[0], dz = z - O[1]; return [dx * U[0] + dz * U[1], dx * V[0] + dz * V[1]]; };
export const storeWorld = (u, v) => [O[0] + U[0] * u + V[0] * v, O[1] + U[1] * u + V[1] * v];
export const DOORS = { 5: [12, 18], 3: [79.2, 82.2] }; // wall index of building 77704 -> opening along that wall
const WELL = [11.5, 9, 18.5, 34], LOW = [25, 34]; // the open well (the escalators end at v 25) and the passage to Coop, under Hemköp from the well to u 43
export function storeZone(x, z, y = 0) {
  const [u, v] = storeLocal(x, z); if (u < 1 || u > 85 || v < 0 || v > 50.5) return null;
  if (u > WELL[0] && u < WELL[2] && v > WELL[1] && v < WELL[3]) return 'ramp'; if (y < -2 && u >= WELL[2] && u <= 43 && v > LOW[0] && v < LOW[1]) return 'down';
  if (u <= 23) return u > 2 ? 'hall' : null; if (u <= 43) return v > 2 ? 'hemkop' : null; return v > 2 && v < 44 ? 'coop' : null;
}
export function storeY(x, z, y) { const q = storeZone(x, z, y); if (q === 'coop' || q === 'down') return DEEP; return q === 'ramp' ? DEEP * Math.min(1, (storeLocal(x, z)[1] - WELL[1]) / (LOW[0] - WELL[1])) : 0; }
export const storeCeil = q => q === 'coop' ? DEEP + 3.4 : q === 'down' ? DEEP + 3.6 : 3.4;
export const storeHole = () => [[11.5, 9], [18.5, 9], [18.5, 34], [11.5, 34]].map(p => storeWorld(...p));

const H = 3.7, C0 = DEEP, C1 = DEEP + H;
const WALLS = [ // u0,v0,u1,v1,y0,y1,colour
  [2, .3, 2, 50.3, 0, H], [23, .3, 23, 2, 0, H], [23, 2, 43, 2, 0, H], [43, 44, 43, 50.3, 0, H], [2, 50.3, 10, 50.3, 0, H], [13, 50.3, 43, 50.3, 0, H],
  [11.5, 9, 11.5, 34, C0 - .5, -.02], [18.5, 9, 18.5, 25, C0 - .5, -.02], [11.5, 34, 43, 34, C0 - .5, -.02], [18.5, 25, 43, 25, C0 - .5, -.02],
  [43, 2, 43, 25, C0, H], [43, 34, 43, 44, C0, H], [43, 25, 43, 34, C1, H], [43, 2, 85, 2, C0, H], [85, 2, 85, 44, C0, H], [43, 44, 85, 44, C0, H]
];
// solid furniture: [u0,v0,u1,v1,height,floor,kind]
const SHELVES = [], add = (u0, v0, u1, v1, h, y, k) => SHELVES.push([u0, v0, u1, v1, h, y, k]);
for (const u of [59, 63, 67, 71, 75]) { add(u - .5, 16, u + .5, 26, 1.95, C0, 'gondola'); add(u - .5, 28.5, u + .5, 39, 1.95, C0, 'gondola'); }
add(84, 3, 84.9, 43, 2.2, C0, 'fridge'); add(60, 43, 82, 43.9, 2.2, C0, 'meat'); add(63, 2.1, 80, 3, 2, C0, 'bread');
add(78.6, 8, 80.4, 19, .95, C0, 'freezer'); add(78.6, 22, 80.4, 36, .95, C0, 'freezer');
for (const [u, v] of [[55, 5], [59, 5], [55, 12.5], [59, 10], [64, 7.5]]) add(u - 1.1, v - .9, u + 1.1, v + .9, 1, C0, 'fruit');
add(53.8, 31.4, 54.9, 32.6, 1.6, C0, 'promo'); for (const v of [18, 21, 24, 27]) add(50, v, 54, v + 1, 1, C0, 'till'); for (const v of [35.6, 37.2]) for (const u of [51, 53.4]) add(u, v, u + .7, v + .7, 1.45, C0, 'scan');
add(45, 41, 49.5, 42, 1.1, C0, 'post'); add(43.1, 36, 44.1, 40, 2, C0, 'pant'); add(56, 41, 58, 43.5, 1.2, C0, 'boxes');
add(20.5, 33.5, 27.5, 33.9, 2.9, C0, 'halso'); add(30.5, 33.5, 37.5, 33.9, 2.9, C0, 'kili'); add(43.1, 21.5, 43.6, 22.7, 1.9, C0, 'bankomat');
// Hemköp: fruit inside the entrance, tills along the front, shelves behind them
for (const u of [30.5, 34.5, 38.5]) { add(u - .5, 14, u + .5, 28.5, 1.95, 0, 'gondolaR'); add(u - .5, 31.5, u + .5, 45.5, 1.95, 0, 'gondolaR'); } for (const u of [29.4, 33.6, 37.8]) for (const v of [5.3, 10.3]) add(u - 1.1, v - .9, u + 1.1, v + .9, 1, 0, 'fruit');
for (const v of [12.6, 15, 17.4, 19.8, 22.2]) add(24.6, v, 27.6, v + 1, 1, 0, 'tillR'); add(42, 4, 42.9, 46, 2.2, 0, 'fridge'); add(28, 49.3, 41, 50.2, 2.1, 0, 'meat'); add(30, 2.1, 41, 3, 2, 0, 'bread'); add(25.6, 32, 27.1, 45, .95, 0, 'freezer'); add(24, 11, 24.6, 11.6, 1.9, 0, 'baskets');
// the hall: benches by the well, and two shops that are shut
for (const v of [14, 19]) add(19, v, 19.6, v + 2.4, .5, 0, 'bench'); add(2.1, 4, 2.5, 11, 2.9, 0, 'waynes'); add(2.1, 26, 2.5, 34, 2.9, 0, 'hjartat');
// the way round the well for those who hunt you
const RIM = [[9.8, 7.4], [20.6, 7.4], [20.6, 35.8], [9.8, 35.8]];
function clearOf(a, b) { let t0 = 0, t1 = 1; for (const [i, lo, hi] of [[0, 11.2, 18.8], [1, 9, 34.3]]) { const d = b[i] - a[i]; if (Math.abs(d) < 1e-6) { if (a[i] <= lo || a[i] >= hi) return true; continue; } const p = (lo - a[i]) / d, q = (hi - a[i]) / d; t0 = Math.max(t0, Math.min(p, q)); t1 = Math.min(t1, Math.max(p, q)); } return t0 >= t1; }
export function wellWay(p, g) {
  const a = storeLocal(p.x, p.z), to = storeLocal(g.x, g.z), at = q => { const [x, z] = storeWorld(...q); return { x, z }; }, d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), into = to[0] > 11.5 && to[0] < 18.5 && to[1] > 9 && to[1] < 34, b = into ? [Math.max(12.4, Math.min(17.6, to[0])), 8.6] : to;
  if (clearOf(a, b)) return !into || a[0] > 12 && a[0] < 18 ? g : at(b); let best = null, m = 1e9;
  for (let i = 0; i < 4; i++) { if (d(a, RIM[i]) < .8 || !clearOf(a, RIM[i])) continue; for (const s of [1, 3]) { let l = d(a, RIM[i]), j = i; for (let n = 0; n < 4; n++) { if (clearOf(RIM[j], b) || n === 3) { l += d(RIM[j], b); break; } const k = (j + s) % 4; l += d(RIM[j], RIM[k]); j = k; } if (l < m) { m = l; best = RIM[i]; } } }
  return best ? at(best) : g;
}
// the way between the shelves of Hemköp: to the nearest gap between them, along it, and in where you are
const ROWS = [30.5, 34.5, 38.5], AISLES = [28.7, 32.5, 36.5, 40.3], GAPS = [12.7, 30, 47.4];
export function aisleWay(p, g) {
  const a = storeLocal(p.x, p.z), b = storeLocal(g.x, g.z), cut = ROWS.some(u => [[14, 28.5], [31.5, 45.5]].some(([v0, v1]) => { let t0 = 0, t1 = 1; for (const [i, lo, hi] of [[0, u - .8, u + .8], [1, v0 - .3, v1 + .3]]) { const d = b[i] - a[i]; if (Math.abs(d) < 1e-6) { if (a[i] <= lo || a[i] >= hi) return false; continue; } const x = (lo - a[i]) / d, y = (hi - a[i]) / d; t0 = Math.max(t0, Math.min(x, y)); t1 = Math.min(t1, Math.max(x, y)); } return t0 < t1; })); if (!cut) return g;
  const near = (l, x) => l.reduce((m, q) => Math.abs(q - x) < Math.abs(m - x) ? q : m), v = GAPS.reduce((m, q) => Math.abs(q - a[1]) + Math.abs(q - b[1]) < Math.abs(m - a[1]) + Math.abs(m - b[1]) ? q : m), [x, z] = storeWorld(near(AISLES, Math.abs(a[1] - v) > .6 ? a[0] : b[0]), v); return { x, z };
}
// Hemköp's glass front stands along the hall, from v to v; between the panes are the way in and the way out
const GLASS = [[2, 4], [10.6, 24.6], [29.4, 50.3]], PILLARS = [[22.4, 12], [22.4, 38]], FENCE = [[11.5, 9, 11.5, 34, 0], [18.5, 9, 18.5, 34, 0], [11.5, 34, 18.5, 34, 0], [50, 2, 50, 6.3, C0], [50, 11.5, 50, 17.4, C0], [50, 38, 50, 44, C0]];
// lockers to hide in: u, v, floor
const LOCKERS = [[83.2, 40.6, C0], [46, 3, C0], [57, 27.2, C0], [42.2, 48.4, 0], [3.2, 48.8, 0], [21.8, 1.4, 0]]; export const HIDES = LOCKERS.map(l => storeWorld(l[0], l[1]));
export const LOOT = { cans: storeWorld(73, 27.2), korv: storeWorld(70, 41.6), cansR: storeWorld(32.4, 47.4) };

export function storeCollision(W) {
  for (const [a, b, c, d, y0, y1] of WALLS) addSeg(...storeWorld(a, b), ...storeWorld(c, d), y0 - .3, y1);
  for (const [a, b, c, d, h, y] of SHELVES) { const P = [[a, b], [c, b], [c, d], [a, d]].map(p => storeWorld(...p)); P.forEach((p, i) => addSeg(...p, ...P[(i + 1) % 4], y - .3, y + h, h > 1.2)); }
  for (const [a, b, c, d, y] of FENCE) addSeg(...storeWorld(a, b), ...storeWorld(c, d), y - .3, y + 1, false);
  for (const [a, b] of GLASS) addSeg(...storeWorld(23, a), ...storeWorld(23, b), -.3, H); for (const [u, v] of PILLARS) { const P = [[-.4, -.4], [.4, -.4], [.4, .4], [-.4, .4]].map(p => storeWorld(u + p[0], v + p[1])); P.forEach((p, i) => addSeg(...p, ...P[(i + 1) % 4], -.3, H)); }
  for (const [u, v, y] of LOCKERS) { const P = [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]].map(q => storeWorld(u + q[0], v + q[1])); P.forEach((p, i) => addSeg(...p, ...P[(i + 1) % 4], y - .3, y + 2.1, false)); }
  // sliding doors stop only enemies that have not seen you go in
  W.doors = [[12, 18, .15], [10, 13, 50.35]].map(([a, b, v]) => { const s = addSeg(...storeWorld(a, v), ...storeWorld(b, v), -.3, 3.1, false); s.door = true; const [x, z] = storeWorld((a + b) / 2, v); return { a, b, v, x, z, open: 0 }; });
  const lamp = (u, v, y, c, i, o = {}) => { const [x, z] = storeWorld(u, v); W.lamps.push({ x, y: y + 2.5, z, c, i: i * .42, lum: i / 20, f: u + v, in: u > 23 || y < 0 || (v > 9 && v < 44) ? 1 : 0, ...o }); };
  lamp(15, 4, 0, 0xffe6c0, 22); lamp(20.8, 13, 0, 0xffe6c0, 20); lamp(7, 20, 0, 0xffe0c0, 12, { flick: true }); lamp(15, 38, 0, 0xffe6c0, 16); lamp(11.5, 48, 0, 0x50ff90, 12); lamp(26, 7, 0, 0xfff0d8, 22); lamp(32, 12, 0, 0xfff0d8, 20); lamp(26, 27, 0, 0xffe6c0, 18); lamp(36.5, 30, 0, 0xffe6c0, 14); lamp(40, 20, 0, 0xbfe0ff, 14); lamp(34, 47, 0, 0xbfe0ff, 12, { flick: true });
  lamp(15, 17, -2.2, 0xd8ecff, 14); lamp(15, 30, C0, 0xfff4e0, 22); lamp(27, 29.5, C0, 0xfff4e0, 18); lamp(38, 29.5, C0, 0xe8fff0, 16); lamp(47, 8, C0, 0xfff4e0, 24); lamp(47, 24, C0, 0xfff4e0, 16); lamp(56, 8, C0, 0xfff4e0, 26); lamp(53, 23, C0, 0xe8fff0, 18, { flick: true }); lamp(65, 13, C0, 0xfff4e0, 18); lamp(82, 14, C0, 0xbfe0ff, 16); lamp(82, 32, C0, 0xbfe0ff, 12, { flick: true }); lamp(47, 38, C0, 0x80c0ff, 10);
}

function products(seed, cols) { // five shelves of packages, each drawn with its label, and price strips
  const r = rng(seed), W = 1024, Hh = 480, c = document.createElement('canvas'); c.width = W; c.height = Hh; const g = c.getContext('2d'), p = penOf(g, r, 1.1), INK = '#17131f'; p.fill('#3a3440', 0, 0, W, Hh);
  for (let s = 0; s < 5; s++) { const y = s * 96; p.hatch(0, y, W, 22, 9, .9, '#0e0b14', .7); for (let x = 2; x < W;) { const w = 22 + r() * 34 | 0, n = 2 + r() * 4 | 0, h = 42 + r() * 32 | 0, col = cols[r() * cols.length | 0], lab = r() < .5 ? '#fffaf0' : cols[r() * cols.length | 0], kind = r(); for (let i = 0; i < n && x < W; i++, x += w + 1) { if (r() < .07) continue; const Y = y + 80 - h, b = w - 3; g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 1.7; g.beginPath(); if (kind < .3) { g.moveTo(x, y + 80); g.lineTo(x, Y + h * .4); g.quadraticCurveTo(x + b * .3, Y + h * .3, x + b * .34, Y); g.lineTo(x + b * .66, Y); g.quadraticCurveTo(x + b * .7, Y + h * .3, x + b, Y + h * .4); g.lineTo(x + b, y + 80); g.closePath(); } else if (kind < .5) g.roundRect(x, Y, b, h, 6); else g.rect(x, Y, b, h); g.fill(); g.stroke(); const ly = Y + h * (kind < .3 ? .52 : .28); g.fillStyle = lab; g.fillRect(x + 2, ly, b - 4, h * .32); g.lineWidth = 1; g.strokeRect(x + 2, ly, b - 4, h * .32); if (i === 0 || r() < .4) { p.line(x + 5, ly + h * .1, x + b - 6, ly + h * .1, 1.5, INK, 0); p.line(x + 5, ly + h * .2, x + b * .6, ly + h * .2, 1, INK, 0); } else p.dot(x + b / 2, ly + h * .16, 3.4, col); p.line(x + b - 3, Y + h * .45, x + b - 3, y + 78, 1, INK, 0); } x += r() < .2 ? 8 : 0; } p.fill('#f6f3ea', 0, y + 80, W, 16); p.line(0, y + 80, W, y + 80, 1.8, INK, .3); p.line(0, y + 95, W, y + 95, 1.4, INK, .3); for (let x = 12; x < W; x += 46 + r() * 46) { p.fill(r() < .35 ? '#ffd92a' : '#fff', x, y + 81, 28, 13); p.box(x, y + 81, 28, 13, .9, INK, 0); p.line(x + 6, y + 88, x + 21, y + 88, 2.4, '#d02034', 0); } }
  return tex(c);
}
function crates() { const r = rng(8), S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), p = penOf(g, r, 1.2), P = ['#f09a2c', '#de3a30', '#7cb838', '#f6d034', '#b8d64a', '#8e3a5c', '#efe2bc', '#3f9048']; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const X = i * 128, Y = j * 128; p.fill('#8a5c34', X, Y, 128, 128); p.hatch(X, Y, 128, 128, 9, 1, '#2a1810', .5); const col = P[(i * 3 + j * 5) % 8]; for (let k = 0; k < 34; k++) { const x = X + 22 + r() * 84, y = Y + 22 + r() * 84; p.dot(x, y, 11, col); g.strokeStyle = '#17131f'; g.lineWidth = 1.5; g.stroke(); p.curve([x - 5, y - 4, x - 2, y - 8, x + 3, y - 7], 1.6, 'rgba(255,255,255,.7)'); p.line(x, y - 9, x + 3, y - 14, 1.2); } p.box(X + 4, Y + 4, 120, 120, 5, '#a8733f', 0); p.box(X + 2, Y + 2, 124, 124, 1.6); p.box(X + 8, Y + 8, 112, 112, 1.2); } return tex(c); }
export function tiles(col, line, n, seed) { const r = rng(seed), S = 512, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), k = S / n, p = penOf(g, r, 1.2); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = .94 + r() * .1; p.fill(`rgb(${col.map(q => Math.min(255, q * v | 0))})`, i * k, j * k, k, k); const m = r(); if (m < .16) p.hatch(i * k + k * .5, j * k + k * .5, k * .42, k * .4, 8, .9, '#3a3444', .35); else if (m < .22) p.crack(i * k + k * .3, j * k + k * .4, k * .3, 'rgba(58,52,68,.6)'); else if (m < .5) p.dot(i * k + r() * k, j * k + r() * k, 1.3, 'rgba(58,52,68,.5)'); } for (let i = 0; i < n; i++) { p.line(0, i * k + 1, S, i * k + 1, 1.7, line, .4); p.line(i * k + 1, 0, i * k + 1, S, 1.7, line, .4); } return tex(c); }

function price() { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#ffdd1c'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#d4121e'; g.fillRect(0, 0, 64, 18); g.fillStyle = '#ffe94a'; g.font = 'bold 13px Arial'; g.textAlign = 'center'; g.fillText('KLIPP!', 32, 14); g.fillStyle = '#d4121e'; g.font = '900 36px "Arial Black",Arial'; g.fillText('15:-', 32, 54, 60); return tex(c, { repeat: false }); }
const SHUT = { halso: ['Hälsokosten', [.2, .42, .24]], kili: ['Kilimanjaro', [.62, .3, .12]], waynes: ['', [.12, .12, .13]], hjartat: ['', [.86, .9, .84]] };
let mats;
export function buildStore(W) { // the visible part: created when you come near, disposed when you leave
  mats ||= (() => { const L = (map, o = {}) => new THREE.MeshLambertMaterial({ map, vertexColors: true, side: 2, ...o }), p = (s, c, e = .1) => { const t = products(s, c); return L(t, { emissive: 0xffffff, emissiveMap: t, emissiveIntensity: e }); };
    const all = ['#c4122f', '#1d5fae', '#f0c51e', '#2e8b45', '#e8e4d8', '#e8791c', '#6a2a7a', '#7a4a26', '#18a0a8'];
    return { solid: L(null), wood: L(W.tex.planks), ceil: L(tiles([226, 228, 226], 'rgba(90,95,100,.55)', 4, 6)), price: L(price(), { emissive: 0x3a3630 }), stone: L(tiles([196, 188, 172], 'rgba(60,55,50,.55)', 2, 3)), tile: L(tiles([214, 206, 188], 'rgba(110,100,85,.7)', 8, 4)), prod: p(1, all), prod2: p(2, all), bread: p(3, ['#c98a3c', '#8a5424', '#e0b468', '#d8c8a0', '#b5672a']), cold: p(4, ['#e8f0f4', '#2f7ac0', '#d8d8d0', '#3a9a4a', '#c4122f', '#f0e2a0'], .55), meat: p(5, ['#a8323a', '#c85a5a', '#e0a0a0', '#8a2028', '#e8e4d8'], .4), fruit: L(crates()), glow: new THREE.MeshBasicMaterial({ vertexColors: true }), glass: new THREE.MeshLambertMaterial({ color: 0xb8d8d8, transparent: true, opacity: .1, depthWrite: false, side: 2 }) }; })();
  const G = new THREE.Group(), bs = {}, B = k => bs[k] ||= new Batch(), ang = -Math.atan2(U[1], U[0]), P = storeWorld, own = [];
  const bx = (k, u, y, v, w, h, d, col, ru = 0, rv = 0) => { const [x, z] = P(u, v); B(k).box(x, y, z, w, h, d, ang, col, 1, ru, rv); };
  const quad = (k, a, b, c, d, u0, v0, u1, v1, col) => { const x = b.map((q, i) => q - a[i]), y = c.map((q, i) => q - a[i]), n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], l = Math.hypot(...n); B(k).quad(a, b, c, d, u0, v0, u1, v1, n.map(q => q / l), col); }; // two-sided, so the normal must follow the winding
  const flat = (k, u0, v0, u1, v1, y, s, col, y1 = y) => { const a = P(u0, v0), b = P(u1, v0), c = P(u1, v1), d = P(u0, v1); quad(k, [a[0], y, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]], [d[0], y, d[1]], u0 / s, v0 / s, u1 / s, v1 / s, col); };
  const side = (k, u0, v0, u1, v1, y0, y1, rep, col) => { const a = P(u0, v0), b = P(u1, v1), l = Math.hypot(b[0] - a[0], b[1] - a[1]); quad(k, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 0, 0, l / rep, 1, col); };
  const sign = (u, y, v, a, w, text, o) => { const { t, a: q } = o.logo ? logoTexture(o.logo) : signTexture(text, o); if (!o.logo) own.push(t); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / q), new THREE.MeshBasicMaterial({ map: t, transparent: !o.bg, side: 2, color: o.k || 0xc8c8c8, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 })); own.push(m.geometry, m.material); const [x, z] = P(u, v); m.position.set(x, y, z); m.rotation.y = a; G.add(m); return m; };
  const FV = Math.atan2(-V[0], -V[1]), FU = Math.atan2(-U[0], -U[1]), white = [1.15, 1.12, 1.05], green = [.02, .5, .18], dark = [.12, .12, .13], steel = [.62, .64, .66], red = [.72, .06, .08], wood = [.62, .4, .2];
  // shell
  for (const [a, b, c, d] of [[2, .1, 23, 9], [2, 9, 11.5, 34], [18.5, 9, 23, 34], [2, 34, 23, 50.4]]) flat('stone', a, b, c, d, .02, 3); flat('tile', 23, 2, 43, 50.4, .02, 3); flat('stone', 11.5, 25, 43, 34, C0 + .01, 3); flat('stone', 43, 2, 50, 44, C0 + .01, 3); flat('tile', 50, 2, 85, 44, C0 + .01, 3);
  { const a = P(11.5, 9), b = P(18.5, 9), c = P(18.5, 25), d = P(11.5, 25); quad('solid', [a[0], 0, a[1]], [b[0], 0, b[1]], [c[0], C0, c[1]], [d[0], C0, d[1]], 0, 0, 1, 1, [.3, .31, .33]); }
  flat('ceil', 2, 0, 43, 50.4, H, 4.8); flat('ceil', 18.5, 25, 43, 34, C1 + .02, 4.8); flat('ceil', 43, 2, 85, 44, C1, 4.8);
  for (const [a, b, c, d, y0, y1] of WALLS) { const l = Math.hypot(c - a, d - b); if (a === c) bx('solid', a, (y0 + y1) / 2, (b + d) / 2, .16, y1 - y0, l, white); else bx('solid', (a + c) / 2, (y0 + y1) / 2, b, l, y1 - y0, .16, white); }
  bx('solid', 7, 1.9, .35, 10, 3.8, .1, [.3, .3, .32]); bx('solid', 22.5, 1.9, .35, 9, 3.8, .1, [.3, .3, .32]); bx('solid', 15, 3.45, .1, 6.2, .7, .5, dark); sign(13.5, 3.45, -.2, FV, 1.8, '', { logo: 'coop' }); sign(16.4, 3.45, -.2, FV, 2, '', { logo: 'hemkop', bg: 1 });
  for (const [u, v] of PILLARS) { bx('solid', u, H / 2, v, .8, H, .8, [1.1, 1.08, 1.04]); for (let y = .3; y < H; y += .3) bx('solid', u, y, v, .82, .02, .82, [.8, .78, .75]); }
  // ceiling: beams and fluorescent tubes, some of them dead
  const tube = (u, v, y, on) => bx(on ? 'glow' : 'solid', u, y - .12, v, .16, .06, 1.6, on ? [1.5, 1.45, 1.3] : [.4, .4, .4]);
  for (let u = 46; u < 85; u += 4) { bx('solid', u, C1 - .1, 23, .18, .2, 42, white); for (let v = 5; v < 43; v += 5) tube(u + 2, v, C1, v < 15 || (u * 7 + v) % 4 === 0); } for (let v = 4; v < 50; v += 4) { bx('solid', 33, H - .1, v, 20, .2, .16, white); for (const u of [26, 31, 36, 41]) tube(u, v + 2, H, v < 24 || (u + v) % 5 === 0); } for (const [u, v] of [[6, 5], [12, 5], [18, 5], [7, 14], [7, 24], [7, 32], [21, 12], [21, 20], [21, 28], [8, 40], [15, 40], [15, 47]]) tube(u, v, H, v < 30 || u === 15); for (const u of [22, 28, 34, 40]) tube(u, 29.5, C1, u !== 34);
  // two escalators with black handrails and glass, and the edge of the well: black, with a line of light and the name of the shop below
  const av = -Math.atan2(V[1], V[0]); for (const u of [11.72, 15, 18.28]) for (const [y, k, h] of [[1, 'solid', .1], [.5, 'glass', .85]]) { const [x, z] = P(u, 17); B(k).box(x, C0 / 2 + y, z, Math.hypot(16, C0), h, .07, av, k === 'solid' ? [.05, .05, .05] : undefined, 1, 0, Math.atan2(C0, 16)); }
  for (let i = 0; i < 40; i++) for (const u of [13.36, 16.64]) bx('solid', u, C0 * (i + .5) / 40 + .06, 9.2 + i * .4, 3, .12, .38, i % 2 ? [.34, .36, .4] : [.44, .46, .5]);
  bx('solid', 15, C0 + .5, 25.4, .5, 1, .5, dark);
  const led = [1.5, 1.6, 1.8], black = [.07, .07, .09], open = { fg: '#cfeaff', font: 'bold 60px Arial', pad: 6 };
  for (const u of [11.5, 18.5]) { bx('solid', u, -.38, 21.5, .3, .84, 25.3, black); bx('glow', u, .06, 21.5, .34, .05, 25.3, led); } bx('solid', 15, -.38, 34, 6.7, .84, .3, black); bx('glow', 15, .06, 34, 6.7, .05, .34, led);
  sign(13.4, -.38, 33.77, FV, 2.2, '', { logo: 'coop' }); sign(16.4, -.38, 33.77, FV, 2.6, 'Öppet 8–22', open); for (const [v, l] of [[13, 1], [16, 0], [27, 1], [31, 0]]) sign(18.27, -.38, v, FU, l ? 2 : 2.4, l ? '' : 'Öppet 8–22', l ? { logo: 'coop' } : open);
  sign(15, C0 + 1.9, 33.84, FV, 4.6, '', { logo: 'coop' }); bx('solid', 43, C1 - .32, 29.5, .3, .7, 8.8, dark); sign(42.77, C1 - .3, 28, FU, 1.8, '', { logo: 'coop' }); sign(42.77, C1 - .3, 31, FU, 2, 'Öppet 8–22', open);
  for (const [u, v, w, d] of [[11.5, 21.5, .2, 25], [18.5, 21.5, .2, 25], [15, 9, 7, .2], [15, 34, 7, .2]]) { bx('solid', u, H - .3, v, w, .6, d, black); bx('glow', u, H - .62, v, w + .03, .04, d + .03, led); }
  // Hemköp's front of glass, with tall frames and red posters
  for (const [a, b] of GLASS) { const n = Math.max(1, Math.round((b - a) / 2.6)); bx('glass', 23, 1.45, (a + b) / 2, .05, 2.9, b - a); for (let i = 0; i <= n; i++) bx('solid', 23, 1.45, a + (b - a) * i / n, .12, 2.9, .1, [.3, .3, .33]); for (let i = 0; i < n; i++) if (i % 2) { const v = a + (b - a) * (i + .5) / n; bx('solid', 22.7, 1, v, .05, 1.5, .8, red); bx('solid', 22.66, 1.05, v, .03, 1, .64, [1.2, 1.15, 1.05]); bx('solid', 22.7, .12, v, .4, .24, .9, dark); } }
  // fronts
  bx('solid', 23, 3.3, 26.2, .3, .85, 48.2, [.95, .92, .86]); const hk = { fg: '#ff2418', font: '800 90px "Avenir Next",Arial', pad: 6 }, hours = { fg: '#ffffff', font: 'bold 60px Arial', pad: 6 };
  for (const [v, w] of [[7.3, 4.4], [27, 3.4], [44, 3.4]]) sign(22.8, 3.3, v, FU, w, 'Hemköp', hk); for (const v of [14.5, 20.5, 34]) sign(22.8, 3.3, v, FU, 2.6, 'Alla dagar 7–22', hours);
  bx('solid', 50, C0 + 3.05, 23, .3, .8, 42, dark); for (const v of [30.4, 12]) sign(49.8, C0 + 3.05, v, FU, 2.4, '', { logo: 'coop' }); for (const v of [33.6, 15.4]) sign(49.8, C0 + 3.05, v, FU, 2.4, 'Öppet 8–22', open);
  for (const [a, b, c, d, y] of FENCE) { const n = Math.round((d - b) / 2.2); if (b === d) { bx('glass', (a + c) / 2, y + .55, b, c - a, .95, .05); bx('solid', (a + c) / 2, y + 1.06, b, c - a, .08, .12, [.05, .05, .05]); for (let u = a; u <= c + .1; u += 2) bx('solid', u, y + .52, b, .06, 1.05, .08, dark); continue; } bx('glass', a, y + .55, (b + d) / 2, .05, .9, d - b); bx('solid', a, y + 1.06, (b + d) / 2, .12, .08, d - b, [.05, .05, .05]); for (let i = 0; i <= n; i++) { const v = b + (d - b) * i / n; bx('solid', a, y + .55, v, .09, 1.1, .09, dark); } }
  for (const v of [29, 31.9, 34.8]) bx('solid', 50, C0 + .6, v, .12, 1.2, .12, dark); for (const v of [30.45, 33.35]) flat('solid', 48.2, v - .9, 51.5, v + .9, C0 + .025, 1, [.1, .1, .1]);
  bx('solid', 49.2, C0 + .8, 28, .5, 1.6, 1, green); sign(48.9, C0 + 1, 28, FU, .8, '', { logo: 'coop', k: 0xffffff });
  // furniture
  for (const [a, b, c, d, h, y, k] of SHELVES) { const u = (a + c) / 2, v = (b + d) / 2, w = c - a, l = d - b;
    if (k.startsWith('gondola')) { bx('solid', u, y + h / 2, v, w * .5, h, l, steel); for (const [e, q] of [[a, 'prod'], [c, 'prod2']]) side(q, e, b, e, d, y + .08, y + h, 4); for (const e of [b, d]) side(e === b ? 'prod2' : 'prod', a, e, c, e, y + .08, y + h, 3); bx('solid', u, y + h + .02, v, w, .05, l, white); bx('solid', u, y + .05, v, w, .1, l, dark); for (const e of [b, d]) bx('price', u, y + h + .36, e, .6, .6, .04, [1, 1, 1]); }
    else if (k === 'fridge' || k === 'meat' || k === 'bread') { const m = k === 'fridge' ? 'cold' : k; bx('solid', u, y + h / 2, v, w * .98, h, l * .98, dark); if (w < l) { const e = u > 40 ? a - .02 : c + .02; side(m, e, b, e, d, y + .25, y + h - .25, 4); bx('glow', e, y + h - .12, v, .05, .08, l, k === 'fridge' ? [1, 1.2, 1.4] : [1.3, 1.1, .8]); for (let q = b; q <= d; q += 1.2) bx('solid', e, y + h / 2, q, .06, h, .05, dark); } else { const e = v > 25 ? b - .02 : d + .02; side(m, a, e, c, e, y + .25, y + h - .25, 4); bx('glow', u, y + h - .12, e, w, .08, .05, k === 'meat' ? [1.4, .9, .9] : [1.4, 1.1, .7]); } }
    else if (k === 'freezer') { bx('solid', u, y + h / 2, v, w, h, l, [.85, .87, .9]); flat('cold', a + .15, b + .1, c - .15, d - .1, y + h + .01, 3); bx('glow', a, y + h, v, .04, .05, l, [.6, .9, 1.2]); }
    else if (k === 'fruit') { bx('wood', u, y + .38, v, w, .76, l, [1.5, 1.2, .9]); for (const s of [-1, 1]) { const A = P(a, v + s * l / 2), Bq = P(c, v + s * l / 2), Cq = P(c, v), D = P(a, v); quad('fruit', [A[0], y + .8, A[1]], [Bq[0], y + .8, Bq[1]], [Cq[0], y + 1.25, Cq[1]], [D[0], y + 1.25, D[1]], 0, s > 0 ? 0 : .5, .75, s > 0 ? .5 : 1); } bx('price', u, y + 1.75, v, .5, .5, .03, [1, 1, 1]); bx('solid', u, y + 1.35, v, .03, .5, .03, dark); }
    else if (k === 'promo') { bx('solid', u, y + .07, v, 1.2, .14, 1.2, wood); for (let i = 0; i < 5; i++) bx('solid', u, y + .28 + i * .27, v, 1.05 - (i % 2) * .06, .25, 1.05, i % 2 ? [1, .42, .05] : [.95, .3, .05]); bx('solid', u, y + 1.9, v, .9, .6, .05, [1, .5, .05]); }
    else if (k.startsWith('till')) { const cc = k === 'tillR' ? red : green; bx('solid', u, y + .42, v, w, .84, l, steel); bx('solid', u, y + .87, v, w * .95, .05, l * .6, [.07, .07, .07]); const pu = k === 'tillR' ? u : c - .6, pv = k === 'tillR' ? b + .6 : v; bx('solid', pu, y + 1.2, pv, .1, .7, .1, dark); bx('glow', pu, y + 1.5, pv, .3, .25, .3, [.25, .5, .6]); bx('solid', pu, y + 2.2, pv, .06, 1.4, .06, dark); bx('glow', pu, y + 2.75, pv, .4, .3, .4, cc.map(q => q * 1.4 + .05)); }
    else if (k === 'scan') { bx('solid', u, y + .5, v, w, 1, l, white); bx('solid', u, y + 1.2, v, .12, .9, .55, green); bx('glow', u - .08, y + 1.35, v, .04, .3, .4, [.4, .8, .9]); bx('glow', u, y + 1.9, v, .1, .12, .1, [.1, 1.4, .4]); }
    else if (SHUT[k]) { const [t, col] = SHUT[k]; bx('solid', u, y + h / 2, v, w, h, l, col); const F = w > l; for (let i = 0; i < 11; i++) F ? bx('solid', u, y + .15 + i * .2, b - .02, w - .5, .17, .04, [.5, .5, .54]) : bx('solid', c + .02, y + .15 + i * .2, v, .04, .17, l - .5, [.5, .5, .54]); sign(F ? u : c + .05, y + 2.62, F ? b - .05 : v, F ? FV : FU + Math.PI, 3.6, t, t ? { fg: '#fff6dc', font: '60px Spartan', pad: 6 } : { logo: k }); }
    else if (k === 'bankomat') { bx('solid', u, y + h / 2, v, w, h, l, [.05, .25, .6]); bx('glow', c + .02, y + 1.35, v, .03, .35, .5, [.3, .7, 1]); bx('solid', c + .03, y + 1, v, .05, .12, .4, dark); sign(c + .04, y + 1.72, v, FU + Math.PI, .95, 'Bankomat', { fg: '#ffffff', font: 'bold 60px Arial' }); }
    else if (k === 'post') { bx('solid', u, y + h / 2, v, w, h, l, [.1, .12, .2]); sign(47, C0 + 2.5, 43.7, FV, 2.6, 'postnord', { bg: '#0b5fa5', fg: '#ffffff', font: 'bold 60px Arial' }); }
    else if (k === 'pant') { for (const q of [v - 1, v + 1]) { bx('solid', u, y + 1, q, w, 2, 1.7, dark); bx('glow', c + .02, y + 1.35, q, .03, 1, 1.1, [.08, .7, .2]); bx('solid', c + .04, y + 1.1, q, .04, .35, .35, [.02, .02, .02]); } sign(44.25, C0 + 2.4, v, FU + Math.PI, 1.6, 'PANTA', { fg: '#ffffff', font: 'bold 60px Arial', bg: '#0a7a34' }); }
    else if (k === 'boxes') for (let i = 0; i < 5; i++) bx('solid', a + .4 + (i % 3) * .65, y + .3 + (i > 2 ? .55 : 0), v - .5 + (i % 2) * .9, .6, .55, .7, [.62, .45, .28]);
    else if (k === 'baskets') for (let i = 0; i < 14; i++) bx('solid', u, y + .1 + i * .13, v, .6, .1, .45, red);
    else if (k === 'bench') { for (let i = 0; i < 4; i++) bx('solid', a + .08 + i * .15, y + .46, v, .1, .05, l, red); for (let i = 0; i < 3; i++) bx('solid', a, y + .62 + i * .14, v, .05, .1, l, red); }
  }
  // hanging department signs
  const dep = (u, v, y, t, a, bg = '#ffffff', fg = '#0a7a34') => sign(u, y, v, a, 2.4, t, { bg, fg, font: '60px Spartan' }); dep(58, 14.6, C0 + 2.75, 'Frukt & grönt', FU); dep(71, 3.1, C0 + 2.6, 'Bröd', FV + Math.PI); dep(83.8, 23, C0 + 2.7, 'Mejeri', FU); dep(71, 42.8, C0 + 2.7, 'Kött & chark', FV); dep(69, 27.2, C0 + 2.8, 'Kolonial', FU); dep(35.5, 3.2, 2.7, 'Nybakat', FV + Math.PI, '#e9dcc0', '#7a1420'); dep(41.8, 25, 2.75, 'Mejeri', FU, '#e9dcc0', '#7a1420'); dep(34.5, 49.1, 2.7, 'Kött', FV, '#e9dcc0', '#7a1420'); dep(11.5, 50.1, 3.3, 'UTGÅNG', FV, '#0a8a3c', '#ffffff');
  // lockers and stacks of cans
  for (const [u, v, y] of LOCKERS) { bx('solid', u, y + 1.05, v, 1, 2.1, 1, [.2, .34, .42]); for (const s of [-1, 1]) { bx('solid', u + s * .25, y + 1.05, v - .51, .46, 1.96, .03, [.28, .46, .56]); bx('solid', u + s * .25, y + 1.05, v + .51, .46, 1.96, .03, [.28, .46, .56]); for (let i = 0; i < 4; i++) for (const q of [-.53, .53]) bx('solid', u + s * .25, y + 1.6 + i * .07, v + q, .28, .025, .02, [.03, .03, .04]); } }
  for (const [q, y] of [[LOOT.cans, C0], [LOOT.cansR, 0]]) for (let i = 0; i < 4; i++) for (let j = 0; j < 4 - i; j++) B('solid').cyl(q[0] + (j - (3 - i) / 2) * .16, y + .1 + i * .19, q[1], .07, .07, .18, 7, j % 2 ? [.9, .75, .1] : [.75, .08, .1]);
  for (const [k, b] of Object.entries(bs)) { const m = b.mesh(mats[k], k !== 'glass' && k !== 'glow'); if (k === 'glass') m.renderOrder = 4; own.push(m.geometry); G.add(m); }
  // sliding doors
  W.doors.forEach(d => { d.p = [-1, 1].map(s => { const w = (d.b - d.a) / 2, m = new THREE.Mesh(new THREE.BoxGeometry(w, 3, .06), mats.glass); own.push(m.geometry); m.rotation.y = ang; m.renderOrder = 5; G.add(m); return { m, s, w }; }); });
  G.userData.free = () => { for (const o of own) o.dispose(); W.doors.forEach(d => d.p = null); }; return G;
}
export function moveDoors(W, dt, near) { for (const d of W.doors) { const o = near(d) ? 1 : 0; d.open += Math.max(-dt * 2.2, Math.min(dt * 2.2, o - d.open)); if (d.p) for (const { m, s, w } of d.p) { const [x, z] = storeWorld((d.a + d.b) / 2 + s * w * (.5 + d.open * .92), d.v); m.position.set(x, 1.5, z); } } }
