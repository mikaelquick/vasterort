// Two more friends who were here, in hands nobody else has used. Danne: letters cut out of a comic, yellow with red dots, in front of a blue bang, and the rest in a balloon.
// Stefan: one broad stripe in four colours that bends itself into letters, as on a van from 1976, runs on under the name and ends in an arrow.
// Erik: out of an old computer game. Square green letters with a side of their own, built of blocks, a little monster on each side and the rest on the line where the score would be.
// where: the middle, which way the wall looks, how wide
export const DANNE = [58.6, -1.04, 169.15, -1, 0, 2.6], STEFAN = [-133.23, -2.4, -85.6, .7086, -.7057, 2.7], ERIK = [158.285, 1.55, -31.22, .68, .7332, 2.7];
const INK = '#17101c';
export function danne(g) {
  let s = 91; const r = () => (s = s * 16807 % 2147483647) / 2147483647; g.lineJoin = 'round'; g.lineCap = 'round'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  // the bang: points all round, every other one long
  const burst = (k, c, dx = 0, dy = 0) => { let q = 5; const R = () => (q = q * 16807 % 2147483647) / 2147483647; g.fillStyle = c; g.beginPath(); for (let i = 0; i < 44; i++) { const a = i * Math.PI / 22 + .05, d = (i % 2 ? .76 : .95 + R() * .1) * k; g[i ? 'lineTo' : 'moveTo'](512 + dx + Math.cos(a) * 488 * d, 226 + dy + Math.sin(a) * 216 * d); } g.closePath(); g.fill(); };
  burst(1, INK); burst(.94, '#f6f1e2'); burst(.88, '#1f7fd6'); g.save(); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(10,40,120,.4)'; for (let y = 20, j = 0; y < 440; y += 19, j++) for (let x = (j % 2) * 9.5; x < 1024; x += 19) { const d = Math.hypot((x - 512) / 400, (y - 226) / 165); if (d > .8 && d < 1) { g.beginPath(); g.arc(x, y, 6 * (d - .55) * 2, 0, 7); g.fill(); } } g.restore();
  // the name: the first and the last letter are the big ones, and they all lean their own way
  const L = [['D', 190, 330, 290, -.1], ['A', 358, 312, 236, .06], ['N', 522, 306, 222, -.04], ['N', 690, 312, 232, .05], ['E', 848, 332, 286, .08]], put = (l, f) => { g.save(); g.translate(l[1], l[2]); g.rotate(l[4]); g.transform(1, 0, -.1, 1, 0, 0); g.font = `800 ${l[3]}px Spartan`; f(l); g.restore(); };
  for (let d = 24; d >= 0; d -= 2) for (const l of L) put(l, () => { g.translate(d * .8, d); g.lineWidth = 32; g.strokeStyle = INK; g.strokeText(l[0], 0, 0); });
  for (const l of L) put(l, () => { g.lineWidth = 15; g.strokeStyle = '#fffaf0'; g.strokeText(l[0], 0, 0); });
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const main = g, q = c.getContext('2d'); q.textAlign = 'center'; for (const l of L) { q.save(); q.translate(l[1], l[2]); q.rotate(l[4]); q.transform(1, 0, -.1, 1, 0, 0); q.font = `800 ${l[3]}px Spartan`; q.fillStyle = '#ffd91f'; q.fillText(l[0], 0, 0); q.restore(); }
  q.globalCompositeOperation = 'source-atop'; q.fillStyle = '#e8261c'; for (let y = 100, j = 0; y < 350; y += 13, j++) for (let x = (j % 2) * 7.5; x < 1024; x += 15) { const k = (y - 150) / 190; if (k > 0) { q.beginPath(); q.arc(x, y, 1.5 + Math.min(1, k) * 7.4, 0, 7); q.fill(); } } main.drawImage(c, 0, 0);
  for (const l of L) put(l, () => { g.lineWidth = 5; g.strokeStyle = INK; g.strokeText(l[0], 0, 0); });
  // the balloon with the rest, its tail up towards the name
  g.fillStyle = INK; g.beginPath(); g.ellipse(650, 440, 222, 62, -.03, 0, 7); g.fill(); g.beginPath(); g.moveTo(446, 356); g.lineTo(590, 420); g.lineTo(480, 462); g.fill(); g.fillStyle = '#fffaf0'; g.beginPath(); g.ellipse(650, 440, 211, 51, -.03, 0, 7); g.fill(); g.beginPath(); g.moveTo(462, 374); g.lineTo(590, 420); g.lineTo(494, 452); g.fill();
  g.save(); g.translate(652, 466); g.rotate(-.03); g.font = '800 66px Spartan'; g.fillStyle = INK; g.fillText('WAS HERE!', 0, 0, 350); g.restore();
  for (let i = 0; i < 40; i++) { const a = r() * 7, d = 1.02 + r() * .12; g.fillStyle = i % 3 ? '#1f7fd6' : '#ffd91f'; g.beginPath(); g.arc(512 + Math.cos(a) * 470 * d, 226 + Math.sin(a) * 205 * d, 1.5 + r() * 3.5, 0, 7); g.fill(); }
}
// strokes in a box one wide and one high. Corners are rounded off when they are drawn
const BAND = { S: [[1, 0, 0, 0, 0, .5, 1, .5, 1, 1, 0, 1]], T: [[-.04, 0, 1.04, 0], [.5, 0, .5, 1]], E: [[1, .5, 0, .5], [1, 0, 0, 0, 0, 1, 1, 1]], F: [[.9, .5, 0, .5], [1, 0, 0, 0, 0, 1]], A: [[0, .6, 1, .6], [0, 1, 0, 0, 1, 0, 1, 1]], N: [[0, 1, 0, 0, 1, 0, 1, 1]] };
export function stefan(g) {
  g.lineJoin = 'round'; g.lineCap = 'butt'; const W = 88, H = 212, Y = 62, paths = []; let x = 62; const L = [...'STEFAN'].map((c, i) => { const k = [c, x]; x += W + [88, 82, 74, 72, 74, 0][i]; return k; }), end = L[5][1] + W;
  for (const [c, X] of L) for (const q of BAND[c]) paths.push(q.map((v, i) => i % 2 ? Y + v * H : X + v * W)); const last = paths.at(-1); last[last.length - 1] = 372; last.push(150, 372); // the last leg runs on, round and back under the whole name
  const line = (q, R) => { g.beginPath(); g.moveTo(q[0], q[1]); for (let i = 2; i < q.length - 2; i += 2) g.arcTo(q[i], q[i + 1], q[i + 2], q[i + 3], R); g.lineTo(q.at(-2), q.at(-1)); g.stroke(); };
  g.lineCap = 'square'; for (const [w, c] of [[88, '#f4ead2'], [76, '#2a1420']]) { g.lineWidth = w; g.strokeStyle = c; for (const q of paths) line(q, 42); g.fillStyle = c; const k = (w - 64) / 2; g.beginPath(); g.moveTo(40 - k * 1.5, 372); g.lineTo(158, 306 - k * 1.5); g.lineTo(158, 438 + k * 1.5); g.closePath(); g.fill(); if (w === 88) { g.lineWidth = 8; g.strokeStyle = c; g.stroke(); } } g.lineCap = 'butt';
  for (const q of paths) for (const [w, c] of [[64, '#c8321f'], [48, '#f0812a'], [31, '#f8c64a'], [13, '#1f8f88']]) { g.lineWidth = w; g.strokeStyle = c; line(q, 42); }
  for (const [k, c] of [[1, '#c8321f'], [.72, '#f0812a'], [.46, '#f8c64a'], [.2, '#1f8f88']]) { g.fillStyle = c; g.beginPath(); g.moveTo(152 - 104 * k, 372); g.lineTo(152, 372 - 58 * k); g.lineTo(152, 372 + 58 * k); g.closePath(); g.fill(); }
  // the rest with a soft brush, over the end of the stripe
  g.save(); g.translate(560, 458); g.rotate(-.05); g.textAlign = 'center'; g.font = '400 128px Yellowtail'; g.lineJoin = 'round'; g.lineWidth = 20; g.strokeStyle = '#2a1420'; g.strokeText('was here', 0, 0); g.fillStyle = '#f8f0dc'; g.fillText('was here', 0, 0); g.restore();
}
// one character per pixel, five wide
const PIX = { e: ['#####', '##...', '##...', '####.', '##...', '##...', '#####'], r: ['####.', '##.##', '##.##', '####.', '###..', '##.##', '##.##'], i: ['####', '.##.', '.##.', '.##.', '.##.', '.##.', '####'], k: ['##.##', '##.##', '####.', '###..', '####.', '##.##', '##.##'] };
const SMALL = { W: ['#...#', '#...#', '#.#.#', '##.##', '#...#'], A: ['.###.', '#...#', '#####', '#...#', '#...#'], S: ['.####', '#....', '.###.', '....#', '####.'], H: ['#...#', '#...#', '#####', '#...#', '#...#'], E: ['#####', '#....', '####.', '#....', '#####'], R: ['####.', '#...#', '####.', '#..#.', '#...#'] };
const MONSTER = ['..#.....#..', '...#...#...', '..#######..', '.##.###.##.', '###########', '#.#######.#', '#.#.....#.#', '...##.##...'];
export function erik(g) {
  const grid = (rows, x, y, s, f) => rows.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') f(x + i * s, y + j * s, s, j, i); })), S = 30, X0 = 185, Y0 = 104, word = f => { let x = X0; for (const c of 'erik') { grid(PIX[c], x, Y0, S, f); x += (PIX[c][0].length + 1) * S - 10; } };
  const box = (c, d) => (x, y, s) => { g.fillStyle = c; g.fillRect(x - d, y - d, s + d * 2, s + d * 2); };
  // the edge round all of it, then the side, going down to the right in steps as pixels do
  for (let d = 30; d >= 0; d -= 6) word((x, y, s) => box('#0b1a14', 13)(x + d, y + d, s)); for (let d = 30; d > 0; d -= 6) word((x, y, s) => box(d > 18 ? '#0f5a3c' : '#178052', 0)(x + d, y + d, s));
  // the front: four greens in bands, light at the top, each block with a lit corner
  word((x, y, s, j) => { g.fillStyle = ['#eaffb0', '#c8f76a', '#9dea4a', '#9dea4a', '#62d048', '#3db64c', '#2a9a50'][j]; g.fillRect(x, y, s, s); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x, y, s, 5); g.fillRect(x, y, 5, s); g.fillStyle = 'rgba(0,40,20,.28)'; g.fillRect(x, y + s - 5, s, 5); g.fillRect(x + s - 5, y, 5, s); });
  // a monster on each side, the right one with its legs the other way
  for (const [x, c] of [[12, '#ff5a8a'], [882, '#ffb02e']]) { grid(MONSTER, x, 150, 12, box('#0b1a14', 8)); grid(MONSTER, x, 150, 12, (a, b, s) => { g.fillStyle = c; g.fillRect(a, b, s, s); }); }
  // and the rest, white on black blocks
  const small = f => { let x = 262; for (const c of 'WAS HERE') { if (c === ' ') { x += 42; continue; } grid(SMALL[c], x, 400, 11, f); x += 66; } }; small(box('#0b1a14', 10)); small((x, y, s) => { g.fillStyle = '#fdfbe8'; g.fillRect(x, y, s, s); });
}
