// What people have written on the walls while it all went under: one line of ink or chalk, in a child's capitals, small enough to be found and not advertised. Six are big and in colour, by friends: Micke's on the platform (perrong.js), Gabbe's on the long wall down the hill on Ångermannagatan (gabbe, below), Niclas's small one on the back of Trappan and Hampus's on the dark gable of concrete by the pergola in the north-east (malningar.js), Danne's in the yard with the bins behind Kolgrillen and Stefan's on the concrete by the tunnel in the north-west (malningar2.js).
import * as THREE from 'three';
import { tex } from './textures.js';
import { niclas, hampus } from './malningar.js';
import { danne, stefan, erik, DANNE, STEFAN, ERIK } from './malningar2.js';
// one stroke at a time in a box one high: [width, stroke, stroke…]; three points or more are drawn as a curve when the stroke ends with 'c'
const O = [.36, 0, .06, .12, 0, .5, .06, .88, .36, 1, .64, .86, .7, .5, .62, .1, .34, 0, 'c'], F = {
  A: [.7, [0, 1, .34, 0, .7, 1], [.14, .64, .58, .62]], B: [.6, [.04, 0, .02, 1], [.02, 0, .5, .06, .52, .4, .04, .48, 'c'], [.04, .48, .62, .54, .6, .96, .02, 1, 'c']], C: [.62, [.6, .14, .34, -.02, .02, .22, .02, .74, .32, 1.02, .62, .86, 'c']], D: [.66, [.04, 0, .02, 1], [.02, 0, .56, .1, .7, .5, .54, .92, .02, 1, 'c']], E: [.52, [.52, 0, .04, .02, .02, 1, .54, .98], [.04, .5, .44, .48]], F: [.5, [.52, 0, .04, .02, .02, 1], [.04, .48, .42, .46]], G: [.68, [.62, .14, .34, -.02, .02, .24, .02, .76, .34, 1.02, .66, .84, .66, .56, 'c'], [.4, .56, .7, .55]], H: [.62, [.02, 0, .04, 1], [.62, 0, .6, 1], [.04, .5, .6, .48]], I: [.12, [.06, 0, .06, 1]], J: [.48, [.46, 0, .46, .76, .26, 1.02, 0, .84, 'c']], K: [.58, [.02, 0, .04, 1], [.56, .02, .06, .52, .6, 1]], L: [.48, [.04, 0, .02, 1, .5, .98]], M: [.8, [0, 1, .08, 0, .4, .62, .72, 0, .8, 1]], N: [.64, [.02, 1, .04, 0, .6, 1, .62, 0]], O: [.7, O], P: [.56, [.04, 0, .02, 1], [.02, .02, .56, .06, .54, .5, .04, .54, 'c']], R: [.6, [.04, 0, .02, 1], [.02, .02, .56, .06, .52, .46, .04, .52, 'c'], [.2, .52, .62, 1]], S: [.54, [.52, .12, .28, -.02, .02, .2, .24, .46, .54, .72, .28, 1.02, 0, .88, 'c']], T: [.6, [0, .02, .62, 0], [.32, .02, .3, 1]], U: [.62, [.02, 0, .04, .8, .32, 1.04, .6, .8, .62, 0, 'c']], V: [.62, [0, 0, .32, 1, .62, 0]], W: [.86, [0, 0, .2, 1, .42, .36, .64, 1, .86, 0]], X: [.58, [0, 0, .58, 1], [.56, 0, .02, 1]], Y: [.58, [0, 0, .3, .48, .58, 0], [.3, .48, .28, 1]], Z: [.56, [0, .02, .54, 0, .02, 1, .58, .98]],
  0: [.6, O], 1: [.3, [0, .22, .24, 0, .24, 1]], 2: [.54, [.02, .2, .28, -.04, .54, .24, .3, .6, .02, 1, 'c'], [.02, 1, .56, .98]], 9: [.54, [.5, .3, .28, .5, .04, .3, .26, 0, .52, .22, .4, 1, 'c']], '.': [.1, [.04, .96, .06, 1]], ':': [.1, [.04, .4, .06, .45], [.04, .92, .06, .97]], '-': [.36, [.04, .54, .34, .52]], '!': [.1, [.06, 0, .05, .7], [.05, .95, .06, 1]], ' ': [.34] };
F['Å'] = [.7, ...F.A.slice(1), [.34, -.36, .24, -.24, .34, -.12, .46, -.24, .34, -.36, 'c']]; F['Ä'] = [.7, ...F.A.slice(1), [.16, -.2, .18, -.16], [.52, -.2, .54, -.16]]; F['Ö'] = [.7, O, [.2, -.24, .22, -.2], [.5, -.24, .52, -.2]];
// small drawings beside the words, in the same pen
const D = { skull: [[.5, 0, .05, .1, .02, .55, .25, .72, .27, .98, .73, .98, .75, .72, .98, .55, .95, .1, .5, 0, 'c'], [.24, .34, .42, .5], [.42, .34, .24, .5], [.6, .34, .78, .5], [.78, .34, .6, .5], [.42, .8, .42, .96], [.58, .8, .58, .96]], sad: [[.5, 0, .04, .16, .02, .7, .5, 1, .97, .7, .95, .16, .5, 0, 'c'], [.32, .32, .33, .44], [.68, .32, .67, .44], [.28, .78, .5, .6, .74, .78, 'c']], tongue: [[.5, 0, .04, .16, .02, .7, .5, 1, .97, .7, .95, .16, .5, 0, 'c'], [.24, .36, .42, .3], [.6, .3, .78, .36], [.24, .58, .5, .7, .78, .56, 'c'], [.44, .66, .44, .9, .62, .9, .62, .64, 'c']], man: [[.5, 0, .32, .12, .5, .28, .68, .12, .5, 0, 'c'], [.5, .28, .48, .66], [.14, .3, .49, .44, .9, .26], [.22, 1, .48, .66, .8, 1]], star: [[.5, 0, .74, 1, .02, .36, .98, .34, .24, 1, .5, 0]], arrow: [[0, .5, 1, .46], [.7, .2, 1, .46, .74, .76]], bike: [[.2, .4, .02, .7, .2, 1, .4, .7, .2, .4, 'c'], [.8, .4, .62, .7, .8, 1, 1, .7, .8, .4, 'c'], [.2, .7, .4, .3, .7, .3, .5, .72, .2, .7], [.8, .7, .66, .1, .78, .08]] };
const INK = '#0b1038', BLACK = '#0c0a10', CHALK = '#e9e4d6';
// where: x, y, z and the way the wall looks; how wide; the pen; the lines; a drawing
const L = [
  [-66.89, 1.2, -29, -.711, .703, 1.7, INK, 'NI HITTAR MIG ALDRIG|ERA MJUKISBYXOR', 'tongue'],
  [-76, 1.1, -23.21, -.711, .703, 1.4, INK, 'BYTER BRORSAN|MOT CHIPS', 'man'],
  [-31, 1.1, 47.89, -.675, .737, 1.4, BLACK, 'DU LÄSER VÄGGAR|SKAFFA ETT LIV', 0],
  [-115.74, 1.35, -20, .978, .21, 1.6, CHALK, 'JAG VANN KURRAGÖMMA|INGEN LETAR LÄNGRE', 0],
  [-90.56, 1.4, 30.56, -.684, .729, 1.4, CHALK, 'KEVIN SPRANG|LÅNGSAMMAST', 'skull'],
  [-80.73, 1.35, 34, .663, .749, 1.4, CHALK, 'ETTA I KLASSEN|ENDA I KLASSEN', 'star'],
  [-70.56, 1.35, 25, .663, .749, 1.5, CHALK, 'HEJ DÅ VÄLLINGBY|DU VAR ÄNDÅ FUL', 0],
  [-11.33, 1.45, -18.33, -.714, -.701, 1.4, CHALK, 'VI HAR STÄNGT|FÖR ALLTID. TYP', 0],
  [21.2, 1.45, -66.8, .684, .729, 1.4, CHALK, 'KNACKA INTE|DET GJORDE MORFAR', 'skull'],
  [77, 1.45, 27.34, -.717, -.697, 1.4, CHALK, 'INGEN HEMMA|BARA TÄNDER', 0],
  [-44.23, 1.35, 124, -.46, -.888, 1.4, BLACK, 'DAG 1: DET ORDNAR SIG|DAG 2: NEJ', 'sad'],
  // the ticket hall, the platforms and the hall below
  [-39.82, 1.55, -75.86, -.709, .706, 1.5, BLACK, 'TÅGET ÄR FÖRSENAT|SOM VANLIGT', 'sad'],
  [-57.39, 1.55, -68.25, .709, -.706, 1.4, INK, 'JAG PLANKADE|VEM SKA STOPPA MIG', 'man'],
  [-53.3, -3.1, -80.32, -.706, -.709, 1.3, INK, 'LÄXA: ÖVERLEV|JAG FICK F', 0],
  [-56.85, -3.1, -76.79, -.706, -.709, 1.5, BLACK, 'ZOMBIEN ÄR SNÄLLARE|ÄN MIN BRORSA', 0],
  [-172.75, -7.1, -184.81, .709, -.706, 1.3, INK, 'WIFI DOG FÖRST|DÅ GRÄT JAG', 'sad'],
  [-160.3, -6.3, -190.16, .709, -.706, 1.4, BLACK, 'FRÖKEN ÄR EN AV DEM|INGEN MÄRKTE NÅT', 0],
  // the stairs, the tunnel and the parking under the buses
  [-81.47, -.85, -40.03, .709, -.706, 1.6, INK, 'SPRING INTE I TRAPPAN|JO FÖRRESTEN SPRING', 0],
  [-79.41, -2.2, -50.54, -.709, .706, 1.4, BLACK, 'DET LUKTADE SÅ HÄR|INNAN OCKSÅ', 0],
  [-101.93, -1.32, -60.58, .709, -.706, 1.1, INK, 'BAKOM DIG', 'arrow'],
  [-116.81, -1.32, -88.1, -.709, .706, 1.3, INK, 'HA HA|DU VÄNDE DIG OM', 0],
  [-115.38, -2.6, -92.34, -.706, -.709, 1.6, INK, 'NÅN SNODDE MIN CYKEL|HOPPAS DU BLEV UPPÄTEN', 'bike'],
  [-107.59, -2.6, -100.11, -.706, -.709, 1.3, BLACK, 'P-BÖTER 900 KR|KOM OCH TA DEM', 0],
  // Solursgången
  [62.33, -2.5, -88.69, -.68, -.733, 1.5, INK, 'MAMMA SA DET BLIR BÄTTRE|MAMMA LJUGER', 0],
  [72.05, -2.5, -97.7, -.68, -.733, 1.4, BLACK, 'JAG SMAKAR BROCCOLI|ÄT NÅN ANNAN', 'tongue'],
  [69.99, -2.5, -108.75, .68, .733, 1.6, CHALK, 'JAG ÄR BÄST I VÄLLINGBY|RESTEN ÄR DÖDA', 'star'],
  [92.73, -2.9, -129.82, .68, .733, 1.2, CHALK, 'SNART HELG|VAD DET NU ÄR', 0] ];
export const SCRIBBLES = L;
const COLS = 4, CW = 512, CH = 288;
// the hand: no two letters alike, the line wanders, and some strokes are gone over twice
function write(g, i, lines, col, pic) {
  let q = i * 7919 + 13; const r = () => (q = (q * 16807) % 2147483647) / 2147483647, j = a => (r() - .5) * a, chalk = col === CHALK, wide = l => [...l].reduce((w, c) => w + F[c][0] + .2, 0), h = Math.min(58, 462 / Math.max(...lines.map(wide))); g.strokeStyle = col; g.lineCap = g.lineJoin = 'round';
  const stroke = (s, X, Y, k, a, n) => { const curve = s.at(-1) === 'c', p = []; for (let m = 0; m + 1 < s.length; m += 2) p.push([X + (s[m] + j(n)) * k + a * (1 - s[m + 1]) * k, Y + (s[m + 1] + j(n)) * k]); for (let t = r() < .35 ? 2 : 1; t; t--) { g.lineWidth = chalk ? 4.8 : 4.5; g.globalAlpha = t > 1 ? .6 : chalk ? .88 : .95; const e = t > 1 ? 1.6 : 0; g.beginPath(); g.moveTo(p[0][0] + e, p[0][1] - e); for (let m = 1; m < p.length; m++) if (curve && m < p.length - 1) g.quadraticCurveTo(p[m][0] + e, p[m][1], (p[m][0] + p[m + 1][0]) / 2, (p[m][1] + p[m + 1][1]) / 2); else g.lineTo(p[m][0] + e, p[m][1]); g.stroke(); } };
  const lean = j(.3), rise = j(.07); let y = 34 + h * .4; for (const l of lines) { let x = 18 + r() * Math.min(60, 470 - wide(l) * h); const x0 = x; for (const c of l) { const k = h * (1 + j(.2)), [w, ...S] = F[c], Y = y + (x - x0) * rise + j(h * .16); for (const s of S) stroke(s, x, Y, k, lean + j(.12), .07); x += (w + .2) * h; } y += h * 1.62; }
  if (pic) { const k = Math.min(84, CH - y - 6), X = 60 + r() * 300; for (const s of D[pic]) stroke(s, X, y - h * .1, k, 0, .05); }
  if (chalk) { g.globalCompositeOperation = 'destination-out'; g.globalAlpha = .8; for (let n = 0; n < 1500; n++) g.fillRect(r() * CW, r() * CH, 1.5, 1.5); g.globalCompositeOperation = 'source-over'; } g.globalAlpha = 1;
}
// Gabbe was here: fat round letters blown up like balloons and squeezed together, pink to yellow, all that Micke's sharp blue one is not
const RUND = { G: [.98, [.8, .22, .52, .06, .2, .24, .17, .7, .5, .94, .84, .84, .84, .58, 'c'], [.6, .58, .84, .58]], A: [.9, [.14, .92, .4, .12, .5, .1, .8, .92], [.3, .66, .66, .66]], B: [.88, [.2, .1, .2, .9], [.2, .1, .62, .06, .68, .28, .52, .48, .2, .48, 'c'], [.2, .5, .68, .46, .8, .72, .6, .94, .2, .9, 'c']], E: [.9, [.76, .1, .22, .1, .19, .9, .8, .9], [.22, .5, .66, .5]] };
const SMA = { w: [.8, [0, .4, .14, .98, .38, .5, .56, .98, .76, .38]], a: [.62, [.52, .5, .24, .36, .04, .66, .2, 1, .5, .8, .52, .42, 'c'], [.52, .42, .54, .98]], s: [.5, [.46, .44, .2, .36, .1, .58, .44, .74, .34, 1, .02, .92, 'c']], h: [.58, [.06, 0, .04, 1], [.05, .66, .3, .34, .5, .56, .5, 1, 'c']], e: [.58, [.06, .7, .5, .64, .4, .36, .1, .44, .04, .8, .24, 1.04, .54, .88, 'c']], r: [.46, [.06, .4, .08, 1], [.08, .62, .24, .4, .46, .44, 'c']] };
function gabbe(g) {
  g.lineCap = g.lineJoin = 'round'; let x = 70; const L = [...'GABBE'].map((c, i) => { const h = [270, 236, 250, 262, 240][i], k = { c, x, y: [92, 122, 104, 84, 112][i], h, a: [-.09, .06, -.05, .07, .03][i] }; x += RUND[c][0] * h * .725; return k; });
  const line = (q, k) => { const c = q.at(-1) === 'c', n = c ? q.length - 1 : q.length; g.beginPath(); g.moveTo(q[0] * k, q[1] * k); for (let i = 2; i < n; i += 2) if (c && i < n - 2) g.quadraticCurveTo(q[i] * k, q[i + 1] * k, (q[i] + q[i + 2]) / 2 * k, (q[i + 1] + q[i + 3]) / 2 * k); else g.lineTo(q[i] * k, q[i + 1] * k); g.stroke(); }, one = (k, dx, dy, w, col) => { g.save(); g.translate(k.x + dx, k.y + dy); g.rotate(k.a); g.lineWidth = k.h * .27 + w; g.strokeStyle = col; for (const q of RUND[k.c].slice(1)) line(q, k.h); g.restore(); }, dot = (c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  for (const [u, v, r] of [[90, 330, 60], [230, 70, 66], [420, 370, 76], [560, 66, 64], [740, 350, 80], [900, 110, 70], [960, 280, 46]]) dot('#35d6b4', u, v, r); for (let i = 0; i < 46; i++) dot(i % 3 ? '#35d6b4' : '#ffd23e', 20 + i * 197 % 984, 26 + i * 131 % 400, 2 + i % 5 * 1.7); // a cloud of mint behind, and what came out of the can beside it
  for (const k of L) one(k, 0, 6, 62, '#fff6e6'); for (let d = 22; d > 0; d -= 2) for (const k of L) one(k, d, d, 24, d > 18 ? '#22061f' : '#7a1466'); // the pale edge and the depth, down to the right
  for (const k of L) { one(k, 0, 0, 24, '#22061f'); const f = g.createLinearGradient(0, 0, 0, k.h); for (const [o, c] of [[0, '#ffe84a'], [.42, '#ff9a2e'], [.72, '#ff4a8e'], [1, '#e81f8c']]) f.addColorStop(o, c); one(k, 0, 0, 0, f); g.save(); g.translate(k.x - k.h * .055, k.y - k.h * .065); g.rotate(k.a); g.lineWidth = 9; g.strokeStyle = 'rgba(255,255,255,.92)'; g.setLineDash([k.h * .26, k.h * .12, 1, k.h * 4]); line(RUND[k.c][1], k.h); g.restore(); }
  // it has run, he wears a crown, and the rest is written with a fat pen
  for (const [u, v, l] of [[150, 366, 46], [470, 366, 60], [716, 356, 38]]) { g.strokeStyle = '#e81f8c'; g.lineWidth = 9; g.beginPath(); g.moveTo(u, v - 26); g.lineTo(u, v + l); g.stroke(); dot('#e81f8c', u, v + l, 7); }
  g.save(); g.translate(150, 74); g.rotate(-.16); g.beginPath(); [[-62, 20], [-74, -46], [-34, -14], [0, -62], [34, -14], [74, -46], [62, 20]].forEach(([u, v], i) => g[i ? 'lineTo' : 'moveTo'](u, v)); g.closePath(); g.lineWidth = 13; g.strokeStyle = '#22061f'; g.stroke(); g.fillStyle = '#ffd23e'; g.fill(); g.restore();
  const pen = (w, c) => { let u = 470; g.lineWidth = w; g.strokeStyle = c; for (const ch of 'was here') { if (ch === ' ') { u += 34; continue; } g.save(); g.translate(u, 398 - (u - 470) * .05); g.transform(1, 0, -.12, 1, 6, 0); for (const q of SMA[ch].slice(1)) line(q, 88); g.restore(); u += (SMA[ch][0] + .14) * 88; } }; pen(27, '#22061f'); pen(13, '#fff6e6');
}
const near = [], FAR = 32;
// only what you could read is drawn: close by, on your level and seen from the front
export function showKlotter(c) { for (const q of near) { const X = c.x - q.x, Z = c.z - q.z; q.m.visible = X * X + Z * Z < (q.far || FAR) ** 2 && Math.abs(c.y - q.y) < 7 && X * q.nx + Z * q.nz > 0; } }
export const GABBE = [-74.8, 6.75, 59.46, -.7, .714, 4.1];
// the middle of each, which way the wall looks, how wide
export const NICLAS = [-98.85, 5, -11.3, -.4987, -.8668, 2.4], HAMPUS = [164.65, 1.42, -93.8, .681, .7325, 5.3], BIG = [[gabbe, GABBE], [niclas, NICLAS], [hampus, HAMPUS], [danne, DANNE], [stefan, STEFAN], [erik, ERIK]];
export function buildKlotter(scene, Batch) {
  for (const [draw, at] of BIG) { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; draw(c.getContext('2d')); const map = tex(c, { repeat: false }), [x, y, z, nx, nz, w] = at, X = x + nx * .02, Z = z + nz * .02, a = nz * w / 2, b = -nx * w / 2, h = w / 2, B = new Batch(); B.quad([X - a, y - h / 2, Z - b], [X + a, y - h / 2, Z + b], [X + a, y + h / 2, Z + b], [X - a, y + h / 2, Z - b], 0, 0, 1, 1, [nx, 0, nz]); const m = B.mesh(new THREE.MeshLambertMaterial({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: .25, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), false); m.renderOrder = 1; m.visible = false; m.name = 'malning'; scene.add(m); near.push({ m, x, y, z, nx, nz, far: 70 }); }
  const rows = Math.ceil(L.length / COLS), c = document.createElement('canvas'), W = CW * COLS, H = CH * rows; c.width = W; c.height = H; const g = c.getContext('2d');
  const map = tex(c, { repeat: false }), mat = new THREE.MeshLambertMaterial({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: .22, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  L.forEach(([x, y, z, nx, nz, w, col, text, pic], i) => { const B = new Batch(); const u = i % COLS * CW, v = (i / COLS | 0) * CH, h = w * CH / CW, X = x + nx * .014, Z = z + nz * .014, a = nz * w / 2, b = -nx * w / 2; g.save(); g.beginPath(); g.rect(u, v, CW, CH); g.clip(); g.translate(u, v); write(g, i, text.split('|'), col, pic); g.restore(); B.quad([X - a, y - h / 2, Z - b], [X + a, y - h / 2, Z + b], [X + a, y + h / 2, Z + b], [X - a, y + h / 2, Z - b], u / W, 1 - (v + CH) / H, (u + CW) / W, 1 - v / H, [nx, 0, nz]); const m = B.mesh(mat, false); m.renderOrder = 1; m.visible = false; scene.add(m); const q = { m, x, y, z, nx, nz }; near.push(q); m.userData.rise = lift => { const d = y > 0 ? lift(x + nx, z + nz) : 0; if (d) { const p = m.geometry.attributes.position; for (let k = 0; k < p.count; k++) p.setY(k, p.getY(k) + d); m.geometry.boundingSphere = null; q.y = L[i][1] = y + d; } }; });
}
