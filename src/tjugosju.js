// Vittangigatan 27 and 25, after Street View July 2026. At 27 the door of oak stands open to a flight of stairs that goes all the way up: nobody opens, but they do answer. The stairwell itself is a guess, after others in Vällingby from the fifties.
// At 25 the pale bay stands on a pillar, and one can walk in under the house as far as a gate towards the yard.
import * as THREE from 'three';
import { tex, sketch, rng } from './textures.js';
import { LANGA, doors } from './vittangi.js';
import { roomWorld, roomLocal, ROOMS } from './rooms.js';
import { HALLS } from './stangsel.js';
import { hillY } from './hojd.js';
import { G, P, inter, ui, drop } from './game.js';
import { sfx } from './audio.js';

// u along the wall towards the pale bay, v into the house, y from the ground at the door. The windows in the front are for the landings half a floor up: 3.1 and 5.9
const W2 = 2.2, D = 6.6, G0 = .1, F0 = 1.5, F1 = 4.3, WELL = .4, FLOORS = [1.7, 4.5, 7.3], HALF = [3.1, 5.9], TOP = 9.95, BACK = 2.9; // BACK: the wall under the stairs
const PORT = [7.95, 11.3], NICHE = [11.55, 12.9], LOW = 2.5, NIN = .9; let R = null, P0 = null, group = null, gard = null;
export function planTju(b) {
  if (!b) return; const L = doors(b.p).map(q => [Math.hypot(q[0] + 99.9, q[1] - 98.2), q]).sort((a, c) => a[0] - c[0])[0][1], [x, z, nx, nz, i, t] = L; P0 = b.p;
  ROOMS.push(R = { b: LANGA, i, t, w: 2 * W2, d: D, ux: -nz, uz: nx, nx, nz, x, z, kind: 'port', logo: 'tju', door: 'vitt', dw: 1.7, gap: 1.7, hog: 10.4, mid: .25 /* the way in is beside the narrow leaf */, sen: true, flat: [-2.5, 13.2, 9.8], far: 60, n: ROOMS.length, open: 0, shake: 0, hp: 7, broken: false });
  const [X, Z] = roomWorld(R, (PORT[0] + PORT[1]) / 2, 0); HALLS.push({ x: X, z: Z, nx, nz, ux: R.ux, uz: R.uz, w: PORT[1] - PORT[0], d: 10.9 });
}
// where the way under the house cuts its walls, front and back: [from, to] along side i
export function gardGaps(i) {
  if (!R) return []; const a = P0[i], q = P0[(i + 1) % P0.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]), [ua, va] = roomLocal(R, ...a), [uq, vq] = roomLocal(R, ...q), out = []; if (Math.abs(uq - ua) < .8 * l || Math.max(va, vq) > 14 || Math.min(va, vq) < -2) return [];
  const T = u => (u - ua) / (uq - ua) * l; for (const [c, e] of (va + vq) / 2 < 3 ? [PORT, NICHE] : [PORT]) { const s = Math.max(0, Math.min(T(c), T(e))), f = Math.min(l, Math.max(T(c), T(e))); if (f - s > .02) out.push([s, f]); } return out.sort((a, b) => a[0] - b[0]);
}
// how deep the house is here
const deep = u => { for (let i = 0; i < P0.length; i++) { const [a, v] = roomLocal(R, ...P0[i]), [b, w] = roomLocal(R, ...P0[(i + 1) % P0.length]); if (v > 6 && w > 6 && v < 14 && w < 14 && (a - u) * (b - u) <= 0) return v + (w - v) * (u - a) / (b - a); } return 10.7; };

// ---- the floors. Every flight is one leg: [side, y at the front, y at the back]
const LEGS = [[-1, G0, FLOORS[0]], [1, HALF[0], FLOORS[0]], [-1, HALF[0], FLOORS[1]], [1, HALF[1], FLOORS[1]], [-1, HALF[1], FLOORS[2]]];
const levels = (u, v) => { const out = [G0]; if (v >= F1) out.push(...FLOORS); else if (v <= F0) out.push(...HALF); else if (Math.abs(u) > WELL) for (const [s, a, b] of LEGS) if (s * u > 0) out.push(a + (b - a) * (v - F0) / (F1 - F0)); return out; };
const near = (x, z) => R && Math.abs(x - R.x) < 9 && Math.abs(z - R.z) < 9;
export function tjuY(x, z, y) {
  if (!near(x, z)) return 0; const [u, v] = roomLocal(R, x, z); if (v < .02 || v > D || Math.abs(u) > W2) return 0;
  const h = y - (R.y0 || 0) + .7; let b = G0; for (const l of levels(u, v)) if (l <= h && l > b) b = l; return b;
}
// the lowest thing over his head
const above = (u, v, h) => { let b = TOP; for (const l of levels(u, v)) if (l > h + .9 && l - .2 < b) b = l - .2; return b; };
export const tjuTak = () => { if (!P?.p || !near(P.p.x, P.p.z)) return TOP; const h = P.p.y - R.y0, [u, v] = roomLocal(R, P.p.x, P.p.z), c = G.cam && roomLocal(R, G.cam.position.x, G.cam.position.z); return Math.max(h + 1.9, Math.min(TOP, c && c[1] > 0 && c[1] < D && Math.abs(c[0]) < W2 ? Math.max(above(u, v, h), above(c[0], c[1], h)) : above(u, v, h))); };
// how far the camera can go back before it meets a floor or a flight of stairs
export function tjuFri(o, d, max) { if (P.room !== R || !R) return max; for (let t = .1; t < max; t += .08) { const [u, v] = roomLocal(R, o.x + d.x * t, o.z + d.z * t), y = o.y + d.y * t - R.y0; if (v < 0 || v > D || Math.abs(u) > W2) return max; for (const l of levels(u, v)) if (y > l - .36 && y < l + .16) return Math.max(.5, t - .1); } return max; }
export const tjuCeil = (x, z, y) => { if (!R || Math.abs(x - R.x) > 16 || Math.abs(z - R.z) > 20) return null; const [u, v] = roomLocal(R, x, z); return u > PORT[0] && u < PORT[1] && v > 0 && v < 10.7 && y - R.y0 < LOW ? R.y0 + LOW : null; };
// the way up and down for the dead. Legs and landings by number from the ground: 0 the hall, 1 the first flight, 2 the first floor, 3 a flight, 4 a landing...
const step = (u, v, h) => { let b = 0, m = 1e9; const c = [[0, G0]]; if (v >= F1) FLOORS.forEach((y, i) => c.push([2 + i * 4, y])); else if (v <= F0) HALF.forEach((y, i) => c.push([4 + i * 4, y])); else LEGS.forEach(([s, a, e], i) => { if (s * u > WELL - .3) c.push([1 + i * 2, a + (e - a) * (v - F0) / (F1 - F0)]); }); for (const [k, y] of c) { const d = Math.abs(y - h); if (d < m) { m = d; b = k; } } return b; };
export function tjuWay(p, g) {
  if (!R || !near(p.x, p.z)) return null; const [u, v] = roomLocal(R, p.x, p.z), inn = (u, v) => v > .05 && v < D && Math.abs(u) < W2; if (!inn(u, v)) return null; const [gu, gv] = roomLocal(R, g.x, g.z), a = step(u, v, p.y - R.y0), b = inn(gu, gv) ? step(gu, gv, (g.y ?? R.y0) - R.y0) : 0; const to = (u, v) => { const [x, z] = roomWorld(R, u, v); return { x, z }; }; if (a === b) return a || inn(gu, gv) ? null : Math.abs(u - R.mid) > .3 ? to(R.mid, 1) : to(R.mid, -1.3);
  const up = b > a, flight = a % 2 ? a : up ? a + 1 : a - 1, s = LEGS[(flight - 1) / 2][0] * 1.3, high = LEGS[(flight - 1) / 2][2] > LEGS[(flight - 1) / 2][1] /* it rises inwards */, end = up === high ? F1 + .5 : F0 - .5;
  if (a % 2) return to(s, end); const start = end > 3 ? F0 : F1, mid = start === F0 ? .8 : F1 + 1; return Math.abs(u - s) > .5 ? to(s, mid) : to(s, start + (start === F0 ? .5 : -.5));
}

// ---- who lives here, floor by floor: what the door says, and what comes out through the letter slot
const HEM = [
  ['INGEN REKLAM', ['Ingen reklam, tack.', ['DU', 'Jag säljer inget.'], 'Det sa den förra också. Han bet i brevlådan.'], ['Fortfarande ingen reklam.']],
  ['EJ HEMMA', ['Vi är inte hemma.', ['DU', 'Jag hör ju dig.'], 'Det är radion.', ['DU', 'Radion svarade mig.'], 'Det är en bra radio.'], ['Radion är trött nu.']],
  ['VARNING FÖR KATTEN', ['Mjau.', ['DU', 'Är det katten som pratar?'], 'Nej. Mjau.'], ['Mjau, sa jag.']],
  ['TVÄTTSTUGAN: PASSA TIDEN', ['Är det du som tog min tvättid?', ['DU', 'Det är zombier på gatan.'], 'Och ingen av dem rensar luddfiltret.'], ['Tisdag klockan sju. Min tid. Min.']],
  ['VI KÖPER INGET', ['Vad kostar det?', ['DU', 'Vadå?'], 'Det du inte säljer.', ['DU', 'Inget.'], 'För dyrt.'], ['Har du sänkt priset?']],
  ['RING INTE PÅ', ['Kan du inte läsa?', ['DU', 'Jo.'], 'Då är det något annat fel på dig.'], ['En gång till och jag ringer värden. Han är också död.']],
  ['MORMOR', ['Har du ätit?', ['DU', 'Jag jagas av döda.'], 'Det var inte det jag frågade.', 'Ta de här. En nu och en till kvällen.', ['DU', 'Tack.'], 'Och torka av fötterna.'], ['Ät nu. Du är blek.', ['DU', 'Det är månen.'], 'Det är blodbrist.']],
  ['STYRELSEN HAR NYCKEL', ['Hör du till styrelsen?', ['DU', 'Nej.'], 'Bra. De höjde hyran och åt upp vaktmästaren.'], ['Hälsa dem från trean. Med något hårt.']],
  ['...', ['Grrrh.', ['DU', 'Fel dörr. Förlåt.']], ['Grrrh?', ['DU', 'Nej. Fortfarande fel dörr.']]],
];
const SPOT = [[-W2, 5.5, 1, 0], [0, D, 0, -1], [W2, 5.5, -1, 0]]; // where on the landing, and which way the door looks

// everything flat on one sheet
const ART = { n27: [0, 0, 120, 96], n25: [124, 0, 120, 96], tvatt: [248, 0, 150, 190], cykel: [402, 0, 108, 96], ut: [402, 100, 108, 36], gard: [0, 100, 244, 90] };
function sheet() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d'), at = (k, f) => { const [x, y, w, h] = ART[k]; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); f(w, h); g.restore(); }, F = (k, x, y, w, h) => { g.fillStyle = k; g.fillRect(x, y, w, h); }, t = (s, x, y, px, col = '#1b1b22', f = '800', w) => { g.font = `${f} ${px}px Spartan, "Avenir Next", Arial`; g.textAlign = 'center'; g.fillStyle = col; g.fillText(s, x, y, w); };
  for (const [k, s] of [['n27', '27'], ['n25', '25']]) at(k, (w, h) => { F('#1b1b22', 0, 0, w, h); F('#f4f3ec', 7, 7, w - 14, h - 14); t(s, w / 2, 71, 66); });
  at('tvatt', (w, h) => { F('#f6e9b0', 0, 0, w, h); t('TVÄTTSTUGAN', w / 2, 26, 17, '#8c2f20'); ['Rensa filtret.', 'Blod tvättas', 'i KALLT vatten.', 'Den som bits', 'förlorar sin tid.'].forEach((s, i) => t(s, w / 2, 62 + i * 25, 16, '#2a2630', '700', w - 14)); });
  at('cykel', (w, h) => { F('#f4f3ec', 0, 0, w, h); ['INGA', 'BARNVAGNAR', 'INGA LIK'].forEach((s, i) => t(s, w / 2, 30 + i * 25, 17, '#c02a20', '800', w - 10)); });
  at('ut', (w, h) => { F('#f08a1a', 0, 0, w, h); t('Utfart', w / 2, 27, 27, '#1b1b22', '800', w - 10); });
  at('gard', (w, h) => { F('#e8c020', 0, 0, w, h); F('#1b1b22', 5, 5, w - 10, h - 10); F('#e8c020', 9, 9, w - 18, h - 18); t('SKOGEN ÄR STÄNGD', w / 2, 40, 22, '#1b1b22', '800', w - 28); t('Träden är hungriga.', w / 2, 68, 18, '#1b1b22', '700'); });
  HEM.forEach(([s], i) => { const x = (i % 3) * 170, y = 200 + (i / 3 | 0) * 46; ART['d' + i] = [x, y, 166, 42]; F('#cbb77a', x, y, 166, 42); F('#f6f3e4', x + 4, y + 4, 158, 34); t(s, x + 83, y + 28, 20, '#1b1b22', '800', 148); });
  FLOORS.forEach((_, i) => { ART['v' + i] = [i * 100, 344, 96, 96]; t(['1 tr', '2 tr', '3 tr'][i], i * 100 + 48, 410, 46, '#3a4a44'); });
  return tex(c, { repeat: false });
}
// NICLAS in slanting strokes that hook into each other, violet above and turquoise below, with a white edge, runs of paint and an arrow; under it the rest by hand
function nicke(g) {
  const r = rng(1027), N = { N: [[[0, 1], [0, 0], [.62, 1], [.62, 0]]], I: [[[.1, 0], [.1, 1]]], C: [[[.6, .12], [.42, 0], [.1, .1], [0, .45], [.08, .88], [.4, 1], [.62, .86]]], L: [[[0, 0], [0, 1], [.58, .94]]], A: [[[-.04, 1], [.3, 0], [.64, 1]], [[.1, .66], [.54, .62]]], S: [[[.6, .1], [.3, 0], [.04, .2], [.14, .44], [.5, .56], [.58, .84], [.28, 1], [-.02, .88]]] }, W = { N: 172, I: 84, C: 156, L: 142, A: 166, S: 150 };
  let x = 96; const L = [...'NICLAS'].map((c, i) => { const h = [226, 190, 204, 232, 198, 236][i], y = [70, 96, 82, 58, 92, 64][i], k = N[c].map(l => l.map(([a, b]) => [x + a * 200 + (1 - b) * 34, y + b * h + (i % 2 ? 1 : -1) * a * 12])); x += W[c]; return k; });
  const go = (w, col, dx = 0, dy = 0) => { g.lineWidth = w; g.strokeStyle = col; g.lineJoin = 'miter'; g.miterLimit = 2.2; g.lineCap = 'square'; for (const l of L.flat()) { g.beginPath(); l.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](a + dx, b + dy)); g.stroke(); } };
  for (let i = 0; i < 240; i++) { g.fillStyle = `rgba(${r() < .5 ? '120,70,200' : '40,190,190'},${.05 + r() * .12})`; g.beginPath(); g.arc(60 + r() * 900, 60 + r() * 290, 6 + r() * 34, 0, 7); g.fill(); } // a mist of paint round it
  for (let i = 14; i > 0; i -= 2) go(58, '#1c1236', i, i); go(74, '#f7f4ff'); go(58, '#1c1236'); const t = g.createLinearGradient(0, 60, 0, 310); t.addColorStop(0, '#c07cff'); t.addColorStop(.46, '#7a3fe0'); t.addColorStop(.54, '#1fb7b4'); t.addColorStop(1, '#8ff5dc'); go(40, t);
  g.save(); g.globalAlpha = .75; g.translate(-7, -8); go(5, '#ffffff'); g.restore(); for (let i = 0; i < 11; i++) { const l = L.flat()[r() * L.flat().length | 0], [a, b] = l.reduce((m, p) => p[1] > m[1] ? p : m), X = a + (r() - .5) * 30, h = 22 + r() * 60; g.strokeStyle = i % 3 ? '#1c1236' : '#1fb7b4'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(X, b + 20); g.lineTo(X, b + 20 + h); g.stroke(); }
  g.save(); g.translate(330, 432); g.rotate(-.05); g.font = 'italic 900 78px "Marker Felt", "Comic Sans MS", Arial'; g.lineJoin = 'round'; g.lineWidth = 12; g.strokeStyle = '#1c1236'; g.strokeText('was here', 0, 0); g.fillStyle = '#ffffff'; g.fillText('was here', 0, 0); g.lineCap = 'round'; for (const [w, k] of [[17, '#1c1236'], [8, '#8ff5dc']]) { g.lineWidth = w; g.strokeStyle = k; g.beginPath(); g.moveTo(0, 26); g.quadraticCurveTo(190, 48, 392, 14); g.moveTo(362, 0); g.lineTo(394, 14); g.lineTo(370, 38); g.stroke(); } g.restore();
}
// yellow brick, 1.52 by 1 metre to the picture
function tegel() { const c = document.createElement('canvas'); c.width = 768; c.height = 512; const g = c.getContext('2d'), r = rng(25); g.fillStyle = '#8a7a5e'; g.fillRect(0, 0, 768, 512); for (let j = 0; j < 8; j++) { const k = Array.from({ length: 4 }, () => .86 + r() * .24); for (let i = 0; i < 5; i++) { const q = k[i % 4], x = i * 192 - (j % 2) * 96, y = j * 64; g.fillStyle = `rgb(${214 * q | 0},${178 * q | 0},${108 * q | 0})`; g.fillRect(x + 5, y + 5, 182, 54); g.fillStyle = 'rgba(60,40,20,.16)'; g.fillRect(x + 5, y + 51, 182, 8); } } return tex(c); }
export function buildTju(W, scene, Batch, addSeg, addCircle, M) {
  if (!R) return; const y0 = R.y0 ||= 0, ang = -Math.atan2(R.uz, R.ux), at = (u, v) => roomWorld(R, u, v), r = rng(27); R.sen = false;
  const S = new Batch(), L = new Batch(), N = new Batch(), A = new Batch(), Q = new Batch(), V = new Batch(), bx = (u, y, v, w, h, d, c, B = L, rx = 0, ry = 0) => { const [x, z] = at(u, v); B.box(x, y0 + y, z, w, h, d, ang + ry, c, 1, rx); }, seg = (a, b, c, d, lo, hi, cam = true) => addSeg(...at(a, b), ...at(c, d), y0 + lo, y0 + hi, cam);
  const pic = (k, u, y, v, w, h, fu, fv, B = A) => { const [X, Y, a, b] = ART[k], [x, z] = at(u, v), nx = R.ux * fu - R.nx * fv, nz = R.uz * fu - R.nz * fv, p = (a, b) => [x + nz * a, y0 + y + b, z - nx * a]; B.quad(p(-w / 2, -h / 2), p(w / 2, -h / 2), p(w / 2, h / 2), p(-w / 2, h / 2), (X + 1) / 512, 1 - (Y + b - 1) / 512, (X + a - 1) / 512, 1 - (Y + 1) / 512, [nx, 0, nz]); };
  const sh = sheet(), white = [.86, .85, .8], green = [.42, .56, .48], stone = [.5, .5, .49], edge = [.36, .36, .36], dark = [.12, .12, .14], oak = [.5, .28, .13], oakD = [.36, .19, .09], steel = [.62, .64, .67], grey = [.72, .73, .73], glow = [1.6, 1.4, 1];

  // ---- outside at 27: a white frame, the narrow leaf that never opens, the number up to the right and the grey cabinet under it
  for (const s of [-1, 1]) bx(s * .97, 1.28, .02, .24, 2.56, .2, [.9, .89, .85], S); bx(0, 2.6, .02, 2.18, .22, .2, [.9, .89, .85], S); bx(-.6, 1.25, .03, .5, 2.5, .08, oak, S); for (let i = 0; i < 4; i++) bx(-.44 - i * .11, 1.25, -.013, .012, 2.42, .01, oakD, S); bx(-.38, 1.25, 0, .05, 2.5, .13, oakD, S); bx(-.62, 1.25, -.02, .1, .26, .05, steel, S); seg(-.85, .02, -.38, .02, -.3, LOW);
  bx(0, .05, -.35, 1.9, .1, .7, [.6, .59, .57], S); bx(-1.4, 2.45, -.05, .4, .34, .1, dark, S); pic('n27', -1.4, 2.45, -.105, .34, .27, 0, -1, Q);
  bx(-1.75, .62, -.13, .95, .86, .26, [.7, .71, .71], S); bx(-1.75, 1.07, -.14, 1, .05, .3, [.55, .56, .57], S); bx(-1.75, .62, -.262, .012, .8, .01, dark, S); bx(-1.68, .66, -.268, .03, .12, .02, dark, S); seg(-2.23, -.26, -1.27, -.26, -.3, 1.1, false); for (const u of [-2.23, -1.27]) seg(u, -.26, u, 0, -.3, 1.1, false);
  { const [x, z] = at(0, -.5); bx(0, 2.86, -.12, .34, .16, .2, glow, N); W.lamps.push({ x, y: y0 + 2.7, z, c: 0xffd890, i: 5, f: 27 }); }

  // ---- the stairwell. The walls: green up to the shoulder, white above, and a dark line between them that follows the stairs
  const wal = (u, v, w, d, a, b, c) => bx(u, (a + b) / 2, v, w, b - a, d, c, V), H = TOP;
  for (const s of [-1, 1]) { wal(s * (W2 + .05), D / 2 + .05, .1, D - .1, 0, H, white); const x = s * (W2 - .004), nx = -s, strip = (v0, v1, a, b, lo, hi, c) => { const p = (v, y) => { const [X, Z] = at(x, v); return [X, y0 + y, Z]; }, n = [R.ux * nx, 0, R.uz * nx], q = [p(v0, a + lo), p(v1, b + lo), p(v1, b + hi), p(v0, a + hi)]; L.quad(...(s < 0 ? [q[1], q[0], q[3], q[2]] : q), 0, 0, 1, 1, n, c); };
    const legs = LEGS.filter(l => l[0] === s); for (const [, a, b] of legs) { strip(F0, F1, a, b, 0, 1.25, green); strip(F0, F1, a, b, 1.25, 1.3, dark); } for (const y of s < 0 ? HALF : HALF) { strip(.12, F0, y, y, 0, 1.25, green); strip(.12, F0, y, y, 1.25, 1.3, dark); } strip(.12, F0, G0, G0, 0, 1.25, green); strip(.12, F0, G0, G0, 1.25, 1.3, dark); if (s > 0) { strip(F0, BACK, G0, G0, 0, 1.25, green); strip(F0, BACK, G0, G0, 1.25, 1.3, dark); } for (const y of FLOORS) { strip(F1, D, y, y, 0, 1.25, green); strip(F1, D, y, y, 1.25, 1.3, dark); } }
  wal(0, D + .05, 2 * W2 + .2, .1, 0, H, white); for (const y of FLOORS) { bx(0, y + .625, D - .006, 2 * W2, 1.25, .012, green); bx(0, y + 1.275, D - .008, 2 * W2, .05, .012, dark); }
  for (const s of [-1, 1]) wal(s * (W2 + .85) / 2, .15, W2 - .85, .1, 0, 2.6, white); wal(0, .15, 2 * W2, .1, LOW, 3.05, white); wal(0, .15, 2 * W2, .1, 3.05, H, white); bx(0, H + .05, D / 2, 2 * W2 + .2, .1, D + .1, white);
  for (const y of HALF) { bx(0, y + 1.6, .2, 1.4, 1.45, .06, white); bx(0, y + 1.6, .235, 1.15, 1.2, .02, [.5, .34, .62], N); bx(0, y + 1.3, .242, 1.15, .6, .02, [.78, .42, .6], N); bx(0, y + .92, .3, 1.5, .05, .22, [.8, .79, .75]); for (const s of [-1, 1]) bx(s * .45, y + 1.02, .3, .16, .16, .16, [.62, .3, .18]); for (let i = 0; i < 9; i++) bx((i % 2 ? .45 : -.45) + (r() - .5) * .2, y + 1.16 + r() * .2, .3 + (r() - .5) * .1, .04, .2, .03, [.2, .36 + r() * .2, .2], L, (r() - .5) * .6); }
  seg(-W2, .1, -W2, D, -.3, H + 1); seg(W2, .1, W2, D, -.3, H + 1); seg(-W2, D, W2, D, -.3, H + 1);
  // the floors: slabs of terrazzo, a grey one and a paler one
  const slab = (a, b, c, d, y) => { const n = Math.round((c - a) / .73), m = Math.max(1, Math.round((d - b) / .73)); bx((a + c) / 2, y - .11, (b + d) / 2, c - a, .18, d - b, white); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = .94 + r() * .1 + ((i + j) % 2 ? .1 : 0); bx(a + (i + .5) * (c - a) / n, y - .01, b + (j + .5) * (d - b) / m, (c - a) / n, .02, (d - b) / m, stone.map(v => v * k)); } };
  slab(-W2, .02, W2, D, G0); for (const y of FLOORS) slab(-W2, F1, W2, D, y); for (const y of HALF) slab(-W2, .2, W2, F0, y);
  for (const [s, a, b] of LEGS) { const n = Math.round(Math.abs(b - a) / .175), d = (F1 - F0) / n, up = b > a, m = s * (WELL + W2) / 2, w = W2 - WELL; for (let i = 0; i < n; i++) { const y = Math.min(a, b) + (i + 1) * Math.abs(b - a) / n, v = up ? F0 + (i + .5) * d : F1 - (i + .5) * d; bx(m, y - .13, v, w, .24, d + .01, stone); bx(m, y - .012, v + (up ? -1 : 1) * (d / 2 - .02), w, .03, .05, edge); }
    const l = Math.hypot(F1 - F0, b - a), tilt = -Math.atan2(b - a, F1 - F0); bx(m, (a + b) / 2 - .2, (F0 + F1) / 2, w, .12, l, white, L, tilt); // and the rail along the well
    const u = s * WELL; bx(u, (a + b) / 2 + .98, (F0 + F1) / 2, .07, .06, l + .1, oak, L, tilt); bx(u, (a + b) / 2 + .14, (F0 + F1) / 2, .03, .03, l, dark, L, tilt); for (let i = 0; i <= 18; i++) { const q = i / 18; bx(u, a + (b - a) * q + .54, F0 + (F1 - F0) * q, .022, .88, .022, dark); }
    for (let i = 0; i < 4; i++) { const v = [i, i + 1].map(k => F0 + (F1 - F0) * k / 4), y = v.map(v => a + (b - a) * (v - F0) / (F1 - F0)); seg(u, v[0], u, v[1], Math.min(...y) - .1, Math.max(...y) + 1, false); seg(u, v[0], u, v[1], Math.max(...y) + 1, Math.max(...y) + 2, false).rack = 1; } }
  // across the well at each landing, and at the top where no more stairs go
  const rail = (a, b, v, y) => { bx((a + b) / 2, y + .98, v, b - a, .06, .07, oak); bx((a + b) / 2, y + .14, v, b - a, .03, .03, dark); for (let u = a; u < b + .01; u += (b - a) / Math.round((b - a) / .16)) bx(u, y + .54, v, .022, .88, .022, dark); seg(a, v, b, v, y - .1, y + 1, false); seg(a, v, b, v, y + 1, y + 2, false).rack = 1; };
  rail(-WELL, WELL, F1, FLOORS[0]); rail(-WELL, WELL, F1, FLOORS[1]); rail(-WELL, W2, F1, FLOORS[2]); for (const y of HALF) rail(-WELL, WELL, F0, y); rail(-WELL, WELL, F0 + .02, G0 - .02);
  // the wall under the stairs with the door to the cellar, letter boxes and what people leave behind
  wal((W2 - WELL) / 2, BACK + .05, W2 + WELL, .1, 0, 2.4, white); seg(-WELL, BACK, W2, BACK, -.3, 2.2); seg(-WELL, F0, -WELL, BACK, -.3, .9, false); bx((W2 - WELL) / 2, G0 + .625, BACK - .006, W2 + WELL, 1.25, .012, green); bx(1.35, 1.1, BACK - .03, .85, 2, .05, [.5, .53, .55]); bx(1.05, 1.1, BACK - .08, .04, .16, .05, dark); pic('cykel', 1.35, 1.65, BACK - .06, .42, .37, 0, -1); pic('tvatt', .35, 1.72, BACK - .03, .5, .63, 0, -1);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { bx(W2 - .1, 1.05 + i * .3, .5 + j * .42, .16, .27, .39, grey); bx(W2 - .19, 1.1 + i * .3, .5 + j * .42, .02, .03, .24, dark); } bx(W2 - .3, .16, 1.1, .3, .02, .22, [.9, .88, .8], L, 0, .4); bx(W2 - .42, .15, .8, .3, .02, .2, [.85, .3, .2], L, 0, 1);
  // ---- the doors of the flats
  FLOORS.forEach((y, f) => { pic('v' + f, -1.35, y + 1.75, D - .02, .5, .5, 0, -1); SPOT.forEach(([u, v, fu, fv], j) => { const i = f * 3 + j, side = !!fu, q = (a, h, o, w, hh, d, c, B) => bx(u + (side ? fu * o : a), y + h, v + (side ? a * -fu : fv * o), side ? d : w, hh, side ? w : d, c, B);
    q(0, 1.04, .03, 1.06, 2.08, .1, oakD); q(0, 1.02, .08, .9, 2, .05, f === 2 && j === 0 ? [.3, .42, .5] : oak); q(0, 1.05, .115, .34, .08, .03, [.8, .66, .3]); q(0, 1.05, .132, .26, .03, .01, dark); q(0, 1.55, .11, .05, .05, .03, [.8, .66, .3]); q(.36, 1.02, .13, .05, .05, .09, steel); q(.62, 1.2, .03, .08, .12, .04, white); q(.62, 1.2, .055, .03, .03, .02, [1.4, .4, .2], N); q(0, .012, .5, .8, .025, .46, [[.4, .3, .2], [.5, .2, .18], [.26, .34, .4]][(f + j) % 3]);
    pic('d' + i, u + (side ? fu * .115 : 0), y + 1.33, v + (side ? 0 : fv * .115), .56, .142, fu, fv);
    const [x, z] = at(u + fu * .75, v + fv * .75); let n = 0; inter.push({ x, z, h: y0 + y, r: 1.15, label: 'Ring på', if: () => P.room === R, fn() {
      const S = G.S.q, mor = i === 6 && !S.t27, l = i === 6 ? HEM[i][mor ? 1 : 2] : HEM[i][n++ ? 2 : 1]; sfx('ring'); if (i === 8) sfx('growl', 3); ui.talk('BREVINKASTET', l, mor ? () => { G.mode = 'play'; if (S.t27) return; S.t27 = 1; G.S.korv += 2; sfx('pick'); G.save(); } : undefined); } }); }); });
  // light: one lamp to each floor, and the one at the top is on its way out
  const lamp = (u, y, v, i, on, k, flick) => { bx(u, y - .06, v, .34, .1, .34, glow, N); const [x, z] = at(u, v); W.lamps.push({ x, y: y0 + y - .5, z, c: 0xffd8a0, i, f: k, on, flick }); }, inn = () => W.room === R; lamp(.9, 2.85, .8, 3.4, inn, 1); FLOORS.forEach((y, i) => lamp(0, (FLOORS[i + 1] || TOP + .2) - .2, 5.4, 4.4, inn, 2 + i, i === 2));

  // ---- under the house at 25: concrete, yellow brick, a pillar with the number, and a gate towards the yard
  const [a, b] = PORT, E0 = deep(a), E1 = deep(b), E = Math.min(E0, E1), con = [.56, .56, .55], g = new Batch(), BR = new Batch(), gl = new Batch(), gb = (...q) => bx(q[0], q[1], q[2], q[3], q[4], q[5], q[6], q[7] || g, q[8], q[9]);
  { const n = 5, m = 9; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = .9 + r() * .12; gb(a + (i + .5) * (b - a) / n, -.005, (j + .5) * E / m, (b - a) / n, .07, E / m, [.34 * k, .35 * k, .38 * k]); } } gb((a + b) / 2, LOW + .05, E / 2 + .02, b - a, .1, E, con); for (const v of [2.4, 5.2, 8]) gb((a + b) / 2, LOW - .07, v, b - a, .16, .3, con.map(v => v * .9));
  // the brick is painted on plain walls: stones that stood out by themselves crept and flickered when one walked past. Nothing here may lie in the same plane as the front of the house
  const face = (u0, v0, u1, v1, nu, nv) => { const l = Math.hypot(u1 - u0, v1 - v0) / 1.52, p = (u, v, y) => { const [x, z] = at(u, v); return [x, y0 + y, z]; }; BR.quad(p(u0, v0, 0), p(u1, v1, 0), p(u1, v1, LOW + .04), p(u0, v0, LOW + .04), 0, 0, l, (LOW + .04) / 1, [R.ux * nu - R.nx * nv, 0, R.uz * nu - R.nz * nv]); }; face(a, .02, a, E0, 1, 0); face(b, E1, b, .02, -1, 0); for (const [u, l] of [[a + .04, E0], [b - .04, E1]]) gb(u, .06, .1 + l / 2, .08, .12, l - .3, con.map(v => v * .8)); gb(a + .05, LOW / 2, .05, .14, LOW + .02, .22, [.66, .66, .64]);

  gb((b + NICHE[0]) / 2, LOW / 2 + .1, .12, NICHE[0] - b + .06, LOW + .3, .34, [.66, .66, .64]); pic('n25', (b + NICHE[0]) / 2, 1.9, -.06, .23, .19, 0, -1, Q);
  { const [c, e] = NICHE, m = (c + e) / 2; face(e, NIN, c, NIN, 0, -1); for (const u of [c, e]) gb(u, LOW / 2, NIN / 2 + .03, .08, LOW, NIN, con); gb(m, LOW + .04, NIN / 2 + .03, e - c, .06, NIN, con); gb(m, 0, NIN / 2, e - c, .08, NIN, [.6, .59, .57]);
    gb(m, 1.08, NIN - .05, 1.02, 2.16, .1, [.86, .85, .8]); gb(m, 1.06, NIN - .09, .9, 2.06, .05, oak); gb(m, 1.45, NIN - .12, .5, .9, .02, [.2, .27, .36]); gb(m - .36, 1.05, NIN - .14, .04, .34, .05, steel); seg(c, NIN, e, NIN, -.3, LOW); seg(c, 0, c, NIN, -.3, LOW); seg(e, 0, e, NIN, -.3, LOW); }
  seg(a, 0, a, E0, -.3, LOW); seg(b, 0, b, E1, -.3, LOW); seg(a, E0 - .25, b, E1 - .25, -.3, LOW, false);
  { const n = 14, v = u => E0 + (E1 - E0) * (u - a) / (b - a) - .25; for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n; gb(u, 1.2, v(u), i % 7 ? .022 : .07, 2.4, i % 7 ? .022 : .07, [.2, .24, .22]); } for (const y of [.14, 1.2, 2.38]) gb((a + b) / 2, y, v((a + b) / 2), b - a, .06, .05, [.2, .24, .22]); pic('gard', b - .6, .72, v(b) - .06, .95, .35, 0, -1); }
  gb(a + .5, .42, E - 1.1, .62, .85, .6, [.12, .3, .2]); gb(a + .5, .87, E - 1.1, .66, .06, .64, [.09, .22, .15]); { const [x, z] = at(a + .5, E - 1.1); addCircle(x, z, .4, y0 + .9); } // a bin by the gate
  for (const v of [2, 7]) { gb((a + b) / 2, LOW - .04, v, .9, .07, .16, glow, gl); const [x, z] = at((a + b) / 2, v); W.lamps.push({ x, y: y0 + 2.2, z, c: 0xffe0b0, i: 6, f: v, flick: v > 5 }); }

  // ---- what it is made of. No sun inside: it would shine straight through the walls
  const map = sketch(), inne = THREE.ShaderChunk.lights_fragment_begin.replace('( NUM_DIR_LIGHTS > 0 )', '( 0 > 1 )'), lit = (k, o = {}) => { const m = new THREE.MeshLambertMaterial({ vertexColors: true, ...o }); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_begin>', inne).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * vec3(${k}, ${k * .92}, ${k * .8});`); }; m.customProgramCacheKey = () => 'tju' + k; return m; };
  group = new THREE.Group(); gard = new THREE.Group(); const add = (b, m, to = group) => { if (!b.p.length) return; const o = b.mesh(m, false); to.add(o); return o; }, inre = lit(.2, { map }), flat = new THREE.MeshBasicMaterial({ vertexColors: true });
  // Niclas grew up at 27: a later one than the chrome on the back of Trappan (malningar.js), small, on the wall towards his own door
  { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; nicke(c.getContext('2d')); const t = tex(c, { repeat: false }), B = new Batch(), w = 2.1, h = w / 2, m = 3.9, y = 1.42, p = (v, k) => { const [x, z] = at(a + .015, v); return [x, y0 + y + k * h / 2, z]; }; B.quad(p(m + w / 2, -1), p(m - w / 2, -1), p(m - w / 2, 1), p(m + w / 2, 1), 0, 0, 1, 1, [R.ux, 0, R.uz]); const o = B.mesh(new THREE.MeshLambertMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .25, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), false); o.renderOrder = 1; o.name = 'niclas27'; gard.add(o); }
  // ---- what one sees through the gate: the path goes straight out between two black fences, into a dark wood, and parts in two. The nursery school with its green roof is behind the trees
  { const T = new Batch(), K = new Batch(), I = new Batch(), hy = (x, z) => hillY(x, z), mid = (a + b) / 2, q = rng(2025), ico = (u, v, y, R, c, k = .85) => { const [x, z] = at(u, v); T.geom(new THREE.IcosahedronGeometry(R, 1).scale(1, k, 1), new THREE.Matrix4().makeRotationY(q() * 6).setPosition(x, hy(x, z) + y, z), [c * .8, c, c * .62]); };
    const FORK = 22, way = (u, v) => (v < FORK + 1.6 && Math.abs(u - mid) < 2.1) || Math.abs(v - FORK - Math.abs(u - mid) * .42) < 1.9 || Math.abs((v - FORK) * .5 + (u - mid)) < 1.5 && v > FORK && v < 40;
    // the paths lie on the hill, in short pieces that bend with it. From the fork a flight of stairs goes on down
    const H = (u, v) => hy(...at(u, v)), band = (L, w, up = .07) => { const E_ = L.map(([u, v], i) => { const [a, c] = L[Math.max(0, i - 1)], [d, e] = L[Math.min(L.length - 1, i + 1)], l = Math.hypot(d - a, e - c); return [-1, 0, 1].map(s => { const U = u + (e - c) / l * w / 2 * s, V = v - (d - a) / l * w / 2 * s, [x, z] = at(U, V); return [x, hy(x, z) + up, z]; }); }); for (let i = 0; i + 1 < L.length; i++) for (const s of [0, 1]) { const k = .92 + q() * .06; WAY.quad(E_[i][s], E_[i][s + 1], E_[i + 1][s + 1], E_[i + 1][s], 0, 0, 1, 1, [0, 1, 0], [.4 * k, .41 * k, .44 * k]); } }, line = (u0, v0, u1, v1) => { const n = Math.ceil(Math.hypot(u1 - u0, v1 - v0) / .5); return Array.from({ length: n + 1 }, (_, i) => [u0 + (u1 - u0) * i / n, v0 + (v1 - v0) * i / n]); }, WAY = new Batch();
    band(line(mid, E - .1, mid, FORK), 2.9); for (const s of [-1, 1]) band(line(mid, FORK - .2, mid + s * 19, FORK + 8), 2.3, .06);
    const ST = [mid - .3, FORK + 2.4, mid - 2.6, FORK + 10], sl = Math.hypot(ST[2] - ST[0], ST[3] - ST[1]), du = (ST[2] - ST[0]) / sl, dv = (ST[3] - ST[1]) / sl, y1 = H(ST[0], ST[1]), y2 = H(ST[2], ST[3]), ns = Math.max(6, Math.round((y1 - y2) / .16)); band(line(mid, FORK, ST[0], ST[1]), 2, .08); band(line(ST[2], ST[3], mid - 9, FORK + 30), 2);
    for (let i = 0; i < ns; i++) { const t = (i + .5) / ns, [x, z] = at(ST[0] + (ST[2] - ST[0]) * t, ST[1] + (ST[3] - ST[1]) * t); I.box(x, y1 + (y2 - y1) * (i + .5) / ns - .1, z, 2, .34, sl / ns + .03, ang + Math.atan2(du, dv) * -1, i % 2 ? [.6, .59, .57] : [.55, .54, .52]); }
    const bar = (u0, v0, v1, h, w) => { const a = H(u0, v0) + h, b = H(u0, v1) + h, [x, z] = at(u0, (v0 + v1) / 2); I.box(x, (a + b) / 2, z, w, w, Math.hypot(v1 - v0, b - a) + .02, ang, [.1, .1, .11], 1, -Math.atan2(b - a, v1 - v0)); };
    for (const s of [-1, 1]) { const u = mid + s * ((b - a) / 2 + .1); for (let v = E + .2, i = 0; v < E + 9; v += .16, i++) { const [x, z] = at(u, v), y = hy(x, z); I.box(x, y + .55, z, i % 12 ? .02 : .06, i % 12 ? 1.02 : 1.2, i % 12 ? .02 : .06, ang, [.1, .1, .11]); if (i % 3 === 0) for (const h of [.14, 1.02]) bar(u, v, v + .48, h, .035); } }
    { const [x, z] = at(mid - 2.3, FORK - 1.4), y = hy(x, z); I.cyl(x, y + 2.1, z, .05, .08, 4.2, 8, [.1, .1, .12]); const [X, Z] = at(mid - 1.95, FORK - 1.4); I.box(X, y + 4.15, Z, .75, .12, .3, ang, [.14, .15, .17]); I.box(X, y + 4.07, Z, .5, .04, .22, ang, [1.6, 1.4, 1]); }
    // tall old trees close together, bushes under them, and a gap in the middle where the light comes through
    for (let i = 0, n = 0; i < 900 && n < 74; i++) { const v = E + 5 + q() * 30, u = mid + (q() - .5) * (34 + v * .5); if (way(u, v) || (Math.abs(u - mid) < 3.4 && v < 46 && q() < .5)) continue; const [x, z] = at(u, v), y = hy(x, z), h = 5.5 + q() * 4, c = .36 + q() * .26; n++; K.cyl(x, y + h * .45, z, .11, .2 + q() * .1, h, 6, [.62, .55, .5], (q() - .5) * .1, 0, (q() - .5) * .1); for (let k = 0; k < 4; k++) { const a = q() * 6; ico(u + Math.cos(a) * 1.3, v + Math.sin(a) * 1.3, h * (.72 + k * .13), 1.5 + q() * .7, c); } }
    for (let i = 0, n = 0; i < 900 && n < 95; i++) { const v = E + 1.2 + q() * 26, u = mid + (q() - .5) * 30; if (way(u, v) || Math.abs(u - mid) < 2.6) continue; n++; ico(u, v, .45, .6 + q() * .75, .45 + q() * .4); }
    const add = (b, m) => { const o = b.mesh(m, false); gard.add(o); }; add(T, M.leaves); add(K, M.bark); add(I, inre); add(WAY, lit(.24, { side: THREE.DoubleSide })); }
  // ---- and in front of it: a low wall of stone with a rail to the left, bushes to the right, the sign about the way out, and a trolley somebody left behind
  { const T = new Batch(), q = rng(2525), ico = (u, v, y, R, c) => { const [x, z] = at(u, v); T.geom(new THREE.IcosahedronGeometry(R, 1).scale(1.15, .85, 1.1), new THREE.Matrix4().makeRotationY(q() * 6).setPosition(x, hillY(x, z) + y, z), [c * .85, c, c * .7]); }, on = (u, v, y, w, h, d, c, rx = 0) => { const [x, z] = at(u, v); g.box(x, hillY(x, z) + y, z, w, h, d, ang, c, 1, rx); };
    for (let v = -.25; v > -3.6;) { const l = .42 + q() * .3, k = .8 + q() * .3; on(b + .2, v - l / 2, .2, .36, .62 + v * .05, l - .03, [.62 * k, .5 * k, .44 * k]); v -= l; } for (const v of [-.3, -1.4, -2.5, -3.5]) on(b + .05, v, .55, .04, 1.1, .04, dark); for (const y of [1.08, .6]) for (const v of [-.85, -1.95, -3]) on(b + .05, v, y, .035, .035, 1.14, dark); for (const [p, w] of [[-.2, -1.9], [-1.9, -3.6]]) { const [x, z] = at(b + .1, (p + w) / 2), y = hillY(x, z); addSeg(...at(b + .1, p), ...at(b + .1, w), y - .3, y + 1.05, false); }
    for (const [u, v, R] of [[b + 1, -.9, .55], [b + 1.8, -1.3, .45], [a - .85, -.9, .75], [a - 1.7, -1.1, .7], [a - .7, -1.9, .55], [a - 2.4, -.8, .5]]) ico(u, v, R * .7, R, .6 + q() * .25);
    for (let v = -2.3; v > -3.5; v -= .5) on(a - .25, v, .14, .4, .4, .46, [.6, .5, .44]);
    { const u = a - 3.2, v = -3.3, [x, z] = at(u, v), y = hillY(x, z); g.cyl(x, y + 1.3, z, .03, .03, 2.6, 6, steel); on(u, v - .04, 2.45, .62, .62, .03, [.95, .75, .1]); const C = (r, d, c) => { const [X, Z] = at(u, v - d); g.geom(new THREE.CylinderGeometry(r, r, .01, 20).rotateX(Math.PI / 2), new THREE.Matrix4().makeRotationY(ang).setPosition(X, y + 2.45, Z), c); }; C(.26, .06, [.8, .1, .1]); C(.2, .068, [.1, .25, .7]); { const [X, Z] = at(u, v - .078); g.box(X, y + 2.45, Z, .42, .05, .01, ang, [.8, .1, .1], 1, 0, .78); } on(u, v - .04, 1.93, .6, .22, .03, [.95, .55, .1]); { const y1 = 1.93 + y - y0; pic('ut', u, y1, v - .062, .56, .19, 0, -1); } addCircle(x, z, .1, 3).pole = 1; }
    const box = [.66, .46, .27]; for (const s of [-1, 1]) gb(b - .55 + s * .2, .75, 1.75, .03, 1.45, .03, steel); gb(b - .55, .09, 1.6, .46, .03, .36, steel); for (const [y, w] of [[.3, .42], [.68, .4], [1.02, .36]]) { gb(b - .55 + (y - .6) * .05, y, 1.56, w, .34, .34, box); gb(b - .55 + (y - .6) * .05, y, 1.385, .06, .34, .005, [.8, .7, .5]); } { const [x, z] = at(b - .55, 1.6); addCircle(x, z, .28, y0 + 1.2); }
    gb((a + b) / 2, 2.32, E - .12, b - a, .4, .22, con); for (const u of [a + .16, b - .16]) gb(u, LOW / 2, E - .12, .3, LOW, .22, con); const o = T.mesh(M.leaves, false); gard.add(o); }

  add(L, inre); add(V, lit(.21)); add(N, flat); add(A, lit(.35, { map: sh, alphaTest: .4 })); add(S, new THREE.MeshLambertMaterial({ vertexColors: true, map }), gard); add(g, inre, gard); { const t = tegel(); add(BR, lit(.2, { map: t, side: THREE.DoubleSide }), gard); } add(gl, flat, gard); add(Q, new THREE.MeshLambertMaterial({ vertexColors: true, map: sh, emissive: 0x8a8478, emissiveMap: sh }), gard); scene.add(group, gard);
}
export function updTju() { if (!group) return; const c = G.cam.position, d = Math.hypot(c.x - R.x, c.z - R.z); group.visible = d < 34; gard.visible = d < 170; }
export const tju = () => ({ R, FLOORS, HALF, PORT, step, group, gard, inne: (u, v, h) => levels(u, v).some(l => h > l - .2 && h < l) || h > TOP });
