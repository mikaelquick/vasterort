import * as THREE from 'three';

export function rng(seed) { let s = seed >>> 0 || 1; return () => { s = Math.imul(s ^ (s >>> 15), 1 | s); s ^= s + Math.imul(s ^ (s >>> 7), 61 | s); return ((s ^ (s >>> 14)) >>> 0) / 4294967296; }; }
const cv = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
export function tex(c, { smooth = true, repeat = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = smooth ? THREE.LinearFilter : THREE.NearestFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const shade = (h, k) => { const c = hex(h); return `rgb(${c.map(v => Math.max(0, Math.min(255, v * k | 0))).join()})`; };
// ---- everything in town is drawn with a pen: a flat wash of colour, then ink. Nothing is filtered afterwards, so what is drawn here is what you see.
const INK = '#17131f', TAU = Math.PI * 2;
export function penOf(g, r, k = 1) {
  g.lineCap = g.lineJoin = 'round';
  const line = (x0, y0, x1, y1, w = 1.4, c = INK, wob = 1) => { const l = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.min(6, l / 40 | 0)); g.strokeStyle = c; g.lineWidth = w * k; g.beginPath(); g.moveTo(x0, y0); for (let i = 1; i <= n; i++) { const t = i / n, o = i < n ? (r() - .5) * 2 * wob * k : 0; g.lineTo(x0 + (x1 - x0) * t + o, y0 + (y1 - y0) * t + o); } g.stroke(); };
  const box = (x, y, w, h, t = 1.6, c = INK, over = 2) => { const o = () => r() * over * k; line(x - o(), y, x + w + o(), y, t, c); line(x + w, y - o(), x + w, y + h + o(), t, c); line(x + w + o(), y + h, x - o(), y + h, t, c); line(x, y + h + o(), x, y - o(), t, c); };
  // strokes at an angle inside a rectangle, as one path
  const hatch = (x, y, w, h, step = 7, t = .9, c = INK, a = .45, lean = 1) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.globalAlpha *= a; g.strokeStyle = c; g.lineWidth = t * k; g.beginPath(); for (let d = -h; d < w; d += step * k * (.8 + r() * .4)) { const o = r() * 3 * k; if (lean > 0) { g.moveTo(x + d, y + h - o); g.lineTo(x + d + h, y + o); } else { g.moveTo(x + d, y + o); g.lineTo(x + d + h, y + h - o); } } g.stroke(); g.restore(); };
  const fill = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, dot = (x, y, s, c = INK) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, s * k, 0, TAU); g.fill(); }, curve = (p, w = 1.2, c = INK) => { g.strokeStyle = c; g.lineWidth = w * k; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 4) g.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]); g.stroke(); };
  const crack = (x, y, l, c = INK) => { g.strokeStyle = c; g.lineWidth = 1.1 * k; g.beginPath(); g.moveTo(x, y); let a = r() * TAU; for (let i = 0; i < 6; i++) { a += (r() - .5) * 1.3; x += Math.cos(a) * l / 6; y += Math.sin(a) * l / 6; g.lineTo(x, y); if (i === 2 || i === 4) { g.lineTo(x + Math.cos(a + 1) * l * .14, y + Math.sin(a + 1) * l * .14); g.moveTo(x, y); } } g.stroke(); };
  return { line, box, hatch, fill, dot, curve, crack };
}
// thin washes of colour that make a flat wall look painted by hand
function wash(g, w, h, r, base, n = 14, a = .09) { g.fillStyle = base; g.fillRect(0, 0, w, h); g.globalAlpha = a; for (let i = 0; i < n; i++) { g.fillStyle = shade(base, r() < .5 ? .72 : 1.3); const x = r() * w, y = r() * h, R = w * (.06 + r() * .16); for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) { if (x + ox + R < 0 || x + ox - R > w || y + oy + R < 0 || y + oy - R > h) continue; g.beginPath(); g.ellipse(x + ox, y + oy, R, R * (.4 + r() * .4), r() * 3, 0, TAU); g.fill(); } } g.globalAlpha = 1; }
// brick by brick: each with its own tone, some with ink around them, and a few hatched
function bricks(g, w, h, r, base, bh, ink = .3) {
  const p = penOf(g, r, bh / 18), bw = bh * 2; g.fillStyle = shade(base, .5); g.fillRect(0, 0, w, h);
  for (let y = 0, k = 0; y < h; y += bh, k++) for (let x = k % 2 ? -bh : 0; x < w; x += bw) { g.fillStyle = shade(base, .86 + r() * .34); g.fillRect(x + 1, y + 1, bw - 2, bh - 2); const q = r(); if (q < ink) p.box(x + 1, y + 1, bw - 2, bh - 2, 1, INK, 0); else if (q < ink + .06) p.hatch(x + 1, y + 1, bw - 2, bh - 2, 4, .8, INK, .6); else if (q < ink + .12) p.line(x + 4, y + bh * .5, x + bw * .6, y + bh * .5, .7); }
}
// which windows are lit is fixed, since the shadows in them and the creatures behind them stand there
const LIT = { brown: '0000000000100000', yellow: '0010010100000001', redbrick: '0101000000000110', tower: '1100000010000111', towerwhite: '0001000100000111', towerpink: '0000110101000000', white: '0000000000000000', shop: '0011011100100000', cream: '0010011101000000', bronze: '0011001001100001', lakar: '0001010100010001', tbana: '0000100100100100', cinema: '0000000000000000', darkbrick: '1111000000010001', hall: '1001000000000000' };

// A facade covers 4 bays x 4 floors, with a matching glow map. Measures are in 32 units to a bay.
function facade(name, seed, { base, brick, win = [16, 16], frame = '#efe8d6', ribbon, balcony, corrugated, pillar, spandrel, bands }) {
  const r = rng(seed), S = 768, u = S / 128, [c, g] = cv(S), [e, q] = cv(S / 2), p = penOf(g, r, 1.25), lamps = [[], [], [], []], b = 32 * u; q.scale(.5, .5); q.fillStyle = '#000'; q.fillRect(0, 0, S, S);
  if (brick) bricks(g, S, S, r, base, 12, .16); else wash(g, S, S, r, base, 20);
  if (corrugated) { for (let x = 0; x < S; x += 12) { g.fillStyle = shade(base, .8); g.fillRect(x, 0, 4, S); g.fillStyle = shade(base, 1.18); g.fillRect(x + 7, 0, 2, S); } for (let x = 0; x < S; x += 24) p.line(x, 0, x, S, .7, INK, .3); }
  if (bands) for (let j = 0; j < 4; j++) { p.fill(bands, 0, (j * 32 + 24) * u, S, 8 * u); p.line(0, (j * 32 + 24) * u, S, (j * 32 + 24) * u, 1.6, INK, .4); p.line(0, (j * 32 + 31.6) * u, S, (j * 32 + 31.6) * u, 1.6, INK, .4); }
  if (!brick && !corrugated) { for (let j = 0; j < 4; j++) { p.line(0, j * b + 2, S, j * b + 2, .9, shade(base, .55), .5); for (let n = 0; n < 7; n++) { const x = r() * S, y = j * b + r() * b; p.hatch(x, y, 14 + r() * 26, 9 + r() * 12, 5, .8, INK, .3); } } for (let n = 0; n < 5; n++) p.crack(r() * S, r() * S, 40 + r() * 50); for (let n = 0; n < 60; n++) p.dot(r() * S, r() * S, .8, shade(base, .5)); }
  if (pillar) for (let i = 0; i < 4; i++) { p.fill(pillar, i * b, 0, 4 * u, S); p.line(i * b + 1, 0, i * b + 1, S, 1.4, INK, .5); p.line(i * b + 4 * u, 0, i * b + 4 * u, S, 1.8, INK, .5); p.hatch(i * b, 0, 1.6 * u, S, 6, .8, INK, .5); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const w = (ribbon ? 28 : win[0]) * u, h = win[1] * u, x = i * b + (b - w) / 2, y = (j * 32 + 7) * u, on = lamps[j][i] = LIT[name][j * 4 + i] === '1', tall = h > 9 * u, F = 1.3 * u;
    if (spandrel) { p.fill(shade(spandrel, .9 + r() * .25), x, y + h + u, w, 6 * u); p.box(x, y + h + u, w, 6 * u, 1.2); p.hatch(x, y + h + u, w, 6 * u, 9, .8, INK, .4); }
    g.fillStyle = 'rgba(20,14,34,.28)'; g.fillRect(x - F, y + h + F, w + F * 2, 2.4 * u); p.fill(frame, x - F, y - F, w + F * 2, h + F * 2); // shadow under the window, then the frame
    const warm = ['#f4a63c', '#f7c566', '#ee8a34'][r() * 3 | 0]; if (on) { const k = g.createLinearGradient(0, y, 0, y + h); k.addColorStop(0, shade(warm, 1.12)); k.addColorStop(1, shade(warm, .74)); g.fillStyle = k; g.fillRect(x, y, w, h); q.globalAlpha = .82; q.fillStyle = k; q.fillRect(x, y, w, h); q.globalAlpha = 1; } else { p.fill(['#26344c', '#2f3f5a', '#1f2a40'][r() * 3 | 0], x, y, w, h); g.fillStyle = 'rgba(190,215,240,.28)'; g.beginPath(); g.moveTo(x + w * .12, y + h); g.lineTo(x + w * .42, y); g.lineTo(x + w * .58, y); g.lineTo(x + w * .28, y + h); g.fill(); p.hatch(x + w * .55, y + h * .3, w * .45, h * .7, 6, .8, '#0c1020', .7); }
    const both = f => { f(g); f(q); }, dark = '#2a1512';
    if (tall) { const m = r(), cw = w * (.14 + r() * .08); // curtains, blinds, plants, a cat, a lamp, somebody's bookshelf
      if (m < .5) for (const s of [0, 1]) { const X = s ? x + w - cw : x, col = ['#d8d0bc', '#a8443a', '#4a6a5a', '#c89a4a'][i + j & 3]; both(k => { k.fillStyle = k === q ? (on ? shade(col, .45) : '#000') : shade(col, on ? .95 : .55); k.fillRect(X, y, cw, h); }); for (let n = 1; n < 4; n++) p.line(X + cw * n / 4, y, X + cw * n / 4 + (s ? 2 : -2), y + h, .8); }
      else if (m < .72) { const n = 3 + r() * 6 | 0; for (let a = 0; a < n; a++) both(k => { k.fillStyle = k === q ? (on ? '#5a4020' : '#000') : '#cfc8b4'; k.fillRect(x, y + a * 7, w, 5); }); for (let a = 0; a < n; a++) p.line(x, y + a * 7 + 5.5, x + w, y + a * 7 + 5.5, .7, INK, .2); }
      const o = r(), X = x + w * (.2 + r() * .5), Y = y + h; if (o < .3) { both(k => { k.fillStyle = k === q ? '#1a0c06' : '#a8512e'; k.fillRect(X, Y - 10, 13, 10); k.strokeStyle = k === q ? '#0a1206' : '#3f7a3a'; k.lineWidth = 3; k.beginPath(); for (let n = 0; n < 6; n++) { k.moveTo(X + 6, Y - 10); k.quadraticCurveTo(X + 6 + (n - 2.5) * 3, Y - 24, X + 6 + (n - 2.5) * 7, Y - 20 - (n % 3) * 5); } k.stroke(); }); p.box(X, Y - 10, 13, 10, 1, INK, 0); }
      else if (o < .4) both(k => { k.fillStyle = dark; k.beginPath(); k.ellipse(X + 8, Y - 8, 7, 9, 0, 0, TAU); k.arc(X + 8, Y - 20, 5.5, 0, TAU); k.moveTo(X + 3, Y - 22); k.lineTo(X + 4, Y - 30); k.lineTo(X + 8, Y - 24); k.lineTo(X + 12, Y - 30); k.lineTo(X + 13, Y - 22); k.fill(); });
      else if (o < .55) { both(k => { k.fillStyle = dark; k.beginPath(); k.moveTo(X, y + 22); k.lineTo(X + 7, y + 10); k.lineTo(X + 17, y + 10); k.lineTo(X + 24, y + 22); k.fill(); k.fillRect(X + 11, y, 2, 11); }); }
      else if (o < .66 && !on) { for (const s of [-1, 1]) { g.save(); g.translate(x + w / 2, y + h / 2 + s * h * .16); g.rotate(s * .16); p.fill('#8a6238', -w * .56, -8, w * 1.12, 16); p.box(-w * .56, -8, w * 1.12, 16, 1.4); p.line(-w * .5, -2, w * .5, 1, .8); p.dot(-w * .48, 0, 1.6); p.dot(w * .48, 0, 1.6); g.restore(); } } // boarded up
      else if (o < .74 && !on) { for (let n = 0; n < 7; n++) p.line(X, y + h * .4, X + Math.cos(n * .9) * 26, y + h * .4 + Math.sin(n * .9) * 24, .9, '#cfe0f0'); } } // a hole in the glass
    const bars = ribbon ? [.25, .5, .75] : [.5]; for (const t of bars) { p.fill(frame, x + w * t - 3, y, 6, h); q.fillStyle = '#000'; q.fillRect(x + w * t - 3, y, 6, h); p.line(x + w * t - 3, y, x + w * t - 3, y + h, .8, INK, .3); p.line(x + w * t + 3, y, x + w * t + 3, y + h, 1.1, INK, .3); } if (tall && !ribbon) { p.fill(frame, x, y + h * .28, w, 4); q.fillStyle = '#000'; q.fillRect(x, y + h * .28, w, 4); p.line(x, y + h * .28 + 4, x + w, y + h * .28 + 4, .9, INK, .3); }
    p.box(x, y, w, h, 1.3, INK, 0); p.box(x - F, y - F, w + F * 2, h + F * 2, 1.9, INK, 3); if (tall) { p.fill(frame, x - F * 1.7, y + h + F, w + F * 3.4, 6); p.box(x - F * 1.7, y + h + F, w + F * 3.4, 6, 1.3); p.hatch(x - F, y + h + F + 8, w * (.4 + r() * .6), 10, 5, .8, INK, .6); }
    if (balcony && i % 2) { const X = x - 5 * u, Y = y + h - 4 * u, W = w + 10 * u, H = 9 * u; g.fillStyle = 'rgba(20,14,34,.35)'; g.fillRect(X, Y + H, W, 14); p.fill(shade(balcony, 1.05), X, Y, W, H); for (let k = X + 8; k < X + W - 2; k += 10) p.line(k, Y + 5, k, Y + H, .9, INK, .3); p.line(X, Y + 5, X + W, Y + 5, 1.2); p.box(X, Y, W, H, 2, INK, 2); const m = r(); if (m < .4) for (let n = 0; n < 5; n++) { p.dot(X + 14 + n * 12, Y - 5, 5, '#3f7a3a'); p.dot(X + 12 + n * 12, Y - 8, 2.2, ['#e2453a', '#f3c23c'][n & 1]); } else if (m < .65) { p.line(X, Y - 16, X + W, Y - 12, .9); for (let n = 0; n < 4; n++) { p.fill(['#e8e4d8', '#b8403a', '#3a66a8', '#e0b040'][n], X + 12 + n * 26, Y - 15, 17, 22); p.box(X + 12 + n * 26, Y - 15, 17, 22, .9, INK, 0); } } else if (m < .8) { p.fill('#d8d8d4', X + W - 30, Y - 22, 20, 20); g.beginPath(); g.arc(X + W - 20, Y - 14, 10, 0, TAU); g.fill(); g.strokeStyle = INK; g.stroke(); p.line(X + W - 20, Y - 14, X + W - 28, Y - 22, 1); } }
  }
  if (!ribbon) { const x = 3.6 * b + b * .36; p.line(x, 0, x, S, 5, shade(base, .5), 0); p.line(x - 3, 0, x - 3, S, 1, INK, 0); p.line(x + 3, 0, x + 3, S, 1.3, INK, 0); for (let y = 40; y < S; y += 128) { p.fill(shade(base, .6), x - 6, y, 12, 6); p.box(x - 6, y, 12, 6, 1, INK, 0); } } // a drainpipe
  return { map: tex(c), glow: tex(e), on: lamps, win: ribbon ? [28, win[1]] : win };
}
// tall windows with a wall between them: Åhlénshuset's teak and Kulturhuset Trappan's white plaster
function tall(seed, base, frame, boards, top, hh, litAt) {
  const r = rng(seed), W = 1024, H = 384, [c, g] = cv(W, H), [e, q] = cv(W / 2, H / 2), p = penOf(g, r, 1.2); q.scale(.5, .5); q.fillStyle = '#000'; q.fillRect(0, 0, W, H); wash(g, W, H, r, base, 14);
  if (boards) for (let x = 0; x < W; x += 16) { g.fillStyle = shade(base, .82 + r() * .4); g.fillRect(x, 0, 15, H); p.line(x, 0, x, H, 1.1, INK, .4); if (r() < .6) p.curve([x + 5, 0, x + 9, H * .3, x + 5, H * .5, x + 3, H * .8, x + 8, H], .6, shade(base, .5)); if (r() < .3) { const y = r() * H; p.curve([x + 4, y, x + 8, y - 5, x + 11, y, x + 8, y + 5, x + 4, y], .8); } } else for (let i = 0; i < 26; i++) p.hatch(r() * W, r() * H, 26, 16, 5, .8, INK, .3);
  for (let i = 0; i < 8; i++) { const x = i * 128 + 20, w = 88, y = top, on = litAt[i] === '1', k = g.createLinearGradient(0, y, 0, y + hh); p.fill(frame, x - 8, y - 8, w + 16, hh + 16); if (on) { k.addColorStop(0, '#ffd88a'); k.addColorStop(1, '#d9883c'); } else { k.addColorStop(0, '#5c7fa6'); k.addColorStop(1, '#22304a'); } g.fillStyle = k; g.fillRect(x, y, w, hh); if (on) { q.globalAlpha = .75; q.fillStyle = k; q.fillRect(x, y, w, hh); q.globalAlpha = 1; } else { g.fillStyle = 'rgba(210,230,250,.3)'; g.beginPath(); g.moveTo(x + 8, y + hh); g.lineTo(x + 50, y); g.lineTo(x + 70, y); g.lineTo(x + 28, y + hh); g.fill(); }
    if (on) for (const [t, n] of [[.3, 3], [.62, 4], [.98, 3]]) { const Y = y + hh * t; for (const a of [g, q]) { a.fillStyle = '#3a1c12'; a.fillRect(x, Y - 3, w, 3); for (let m = 0; m < n * 2; m++) a.fillRect(x + 6 + m * 13, Y - 8 - (m * 7 + i * 5) % 22, 7, 8 + (m * 7 + i * 5) % 22); } }
    for (const t of [.36, .7]) { p.fill(frame, x, y + hh * t, w, 6); q.fillStyle = '#000'; q.fillRect(x, y + hh * t, w, 6); p.line(x, y + hh * t + 6, x + w, y + hh * t + 6, 1, INK, .3); } p.fill(frame, x + w / 2 - 3, y, 6, hh); q.fillRect(x + w / 2 - 3, y, 6, hh); p.line(x + w / 2 + 3, y, x + w / 2 + 3, y + hh, 1, INK, .3); p.box(x, y, w, hh, 1.4, INK, 0); p.box(x - 8, y - 8, w + 16, hh + 16, 2, INK, 4); p.hatch(x - 8, y + hh + 10, w + 16, 14, 6, .9, INK, .6); }
  p.line(0, H - 4, W, H - 4, 3, INK, .4); return { map: tex(c), glow: tex(e) };
}
// the shop windows, 8 bays: clothes on dummies, shoes, lamps, vases, books and price tags
function shopfront() {
  const r = rng(77), W = 2048, H = 320, [c, g] = cv(W, H), [e, q] = cv(W / 2, H / 2), p = penOf(g, r, 1.3), lit = [...'01111110'].map(v => v === '1'); q.scale(.5, .5); q.fillStyle = '#000'; q.fillRect(0, 0, W, H); p.fill('#2a2532', 0, 0, W, H);
  for (let x = 0; x < W; x += 128) p.hatch(x, 0, 128, 44, 9, .9, '#0d0a14', .6); p.line(0, 8, W, 8, 1.6, '#4c4560', .4);
  const cl = ['#d2434b', '#3f74c4', '#efe6d2', '#454252', '#4f9a76', '#eeb23c', '#8a5ab0'];
  for (let i = 0; i < 8; i++) {
    const x = i * 256 + 16, y = 56, w = 224, h = 224, on = lit[i], k = g.createLinearGradient(0, y, 0, y + h); if (on) { k.addColorStop(0, '#ffe4ac'); k.addColorStop(1, i % 3 ? '#e0a45e' : '#c9b48a'); } else { k.addColorStop(0, '#3c5470'); k.addColorStop(1, '#18202f'); } g.fillStyle = k; g.fillRect(x, y, w, h); if (on) { q.globalAlpha = .72; q.fillStyle = k; q.fillRect(x, y, w, h); q.globalAlpha = 1; for (let n = 0; n < 3; n++) { const X = x + 40 + n * 72; p.line(X, y, X, y + 16, 1.2); g.fillStyle = q.fillStyle = '#fff3cc'; for (const a of [g, q]) { a.beginPath(); a.arc(X, y + 21, 6, 0, TAU); a.fill(); } } }
    const floor = y + h, put = (col, f) => { for (const a of [g, q]) { a.fillStyle = a === q ? shade(col, on ? .5 : .04) : shade(col, on ? 1 : .55); a.beginPath(); f(a); a.fill(); } g.strokeStyle = INK; g.lineWidth = 1.7; g.beginPath(); f(g); g.stroke(); };
    p.fill(on ? '#a8703c' : '#151a26', x, floor - 14, w, 14); p.line(x, floor - 14, x + w, floor - 14, 1.6);
    for (let n = 0; n < 4; n++) { const X = x + 30 + n * 54, Y = floor - 14, col = cl[r() * 7 | 0], col2 = cl[r() * 7 | 0], m = r();
      if (m < .5) { const t = 86 + r() * 26; put('#d9c8b0', a => a.ellipse(X, Y - t - 13, 7, 9, 0, 0, TAU)); if (r() < .5) put(col, a => { a.moveTo(X - 5, Y - t); a.lineTo(X + 5, Y - t); a.lineTo(X + 17, Y - t * .74); a.lineTo(X + 9, Y - t * .55); a.lineTo(X + 21, Y - t * .16); a.lineTo(X - 21, Y - t * .16); a.lineTo(X - 9, Y - t * .55); a.lineTo(X - 17, Y - t * .74); a.closePath(); }); else { put(col2, a => { a.moveTo(X - 10, Y - t * .5); a.lineTo(X + 10, Y - t * .5); a.lineTo(X + 11, Y - 4); a.lineTo(X + 2, Y - 4); a.lineTo(X, Y - t * .4); a.lineTo(X - 2, Y - 4); a.lineTo(X - 11, Y - 4); a.closePath(); }); put(col, a => { a.moveTo(X - 6, Y - t); a.lineTo(X + 6, Y - t); a.lineTo(X + 18, Y - t * .84); a.lineTo(X + 15, Y - t * .5); a.lineTo(X - 15, Y - t * .5); a.lineTo(X - 18, Y - t * .84); a.closePath(); }); p.line(X, Y - t, X, Y - t * .52, .9); } p.hatch(X + 3, Y - t * .8, 9, t * .5, 5, .8, INK, .6); p.line(X, Y - 4, X, Y, 1.6); p.line(X - 9, Y, X + 9, Y, 1.6); }
      else if (m < .68) { put('#8a5a34', a => a.rect(X - 20, Y - 34, 40, 34)); put(col, a => { a.moveTo(X - 15, Y - 35); a.lineTo(X - 14, Y - 48); a.lineTo(X - 5, Y - 46); a.quadraticCurveTo(X, Y - 41, X + 14, Y - 40); a.lineTo(X + 14, Y - 35); a.closePath(); }); p.line(X - 15, Y - 37, X + 14, Y - 37, 1); p.hatch(X - 20, Y - 34, 40, 34, 8, .8, INK, .4); }
      else if (m < .84) { put(col, a => { a.moveTo(X - 6, Y); a.quadraticCurveTo(X - 22, Y - 22, X - 5, Y - 40); a.lineTo(X + 5, Y - 40); a.quadraticCurveTo(X + 22, Y - 22, X + 6, Y); a.closePath(); }); for (let s = -2; s < 3; s++) { p.curve([X, Y - 40, X + s * 4, Y - 58, X + s * 10, Y - 70 - (s & 1) * 8], 1.3, '#2f6a35'); p.dot(X + s * 10, Y - 71 - (s & 1) * 8, 4.5, col2); } p.curve([X - 12, Y - 20, X, Y - 15, X + 12, Y - 20], 1); }
      else { for (let s = 0; s < 5; s++) put(cl[(s + n) % 7], a => a.rect(X - 20 + s * 8, Y - 34 - (s * 5 % 11), 7, 34 + (s * 5 % 11))); p.line(X - 22, Y, X + 22, Y, 1.4); }
      if (r() < .5) { p.fill('#fff6d8', X - 9, Y + 1, 18, 9); p.box(X - 9, Y + 1, 18, 9, .8, INK, 0); p.line(X - 6, Y + 5, X + 5, Y + 5, 1, '#c22a2a', 0); } }
    g.fillStyle = `rgba(230,240,255,${on ? .13 : .2})`; g.beginPath(); g.moveTo(x + 20, floor); g.lineTo(x + 110, y); g.lineTo(x + 150, y); g.lineTo(x + 60, floor); g.fill(); p.box(x, y, w, h, 1.6, INK, 0);
    g.strokeStyle = '#d8bd84'; g.lineWidth = 6; g.strokeRect(x - 5, y - 5, w + 10, h + 10); p.box(x - 9, y - 9, w + 18, h + 18, 1.6, INK, 3); if (i % 4 === 2) p.crack(x + w * .7, y + 60, 90, '#f4f8ff');
  }
  p.fill('#3a3444', 0, 292, W, 28); p.line(0, 292, W, 292, 2, INK, .4); for (let x = 0; x < W; x += 64) { p.line(x, 292, x, H, 1.1, INK, .3); p.hatch(x + 30, 298, 26, 18, 6, .8, INK, .6); } return { map: tex(c), glow: tex(e), lit };
}
const brickwall = (seed, base) => { const r = rng(seed), [c, g] = cv(512); bricks(g, 512, 512, r, base, 16, .22); const p = penOf(g, r); for (let i = 0; i < 4; i++) p.crack(80 + r() * 350, 80 + r() * 350, 90); return tex(c); };
// overlapping tiles, each a little scale with a shadow under it
const scales = (seed, base, n, round) => { const r = rng(seed), S = 512, [c, g] = cv(S), k = S / n, p = penOf(g, r, k / 40); p.fill(shade(base, .55), 0, 0, S, S); for (let j = 0; j < n; j++) for (let i = -1; i < n; i++) { const x = (i + (j % 2) * .5) * k, y = j * k; g.fillStyle = shade(base, .84 + r() * .36); g.beginPath(); if (round) { g.moveTo(x + 1, y); g.lineTo(x + k - 1, y); g.lineTo(x + k - 1, y + k * .62); g.quadraticCurveTo(x + k / 2, y + k * 1.16, x + 1, y + k * .62); } else g.rect(x + 1, y + 1, k - 2, k - 2); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.3 * k / 40; g.stroke(); if (r() < .3) p.hatch(x + 2, y + 2, k - 4, k * .4, 6, .9, INK, .6); else if (r() < .2) p.line(x + k * .3, y + k * .3, x + k * .3, y + k * .7, 1); } return tex(c); };
const planks = (seed, base) => { const r = rng(seed), S = 512, [c, g] = cv(S), p = penOf(g, r, 1.2); for (let y = 0; y < S; y += 64) { p.fill(shade(base, .85 + r() * .35), 0, y, S, 64); for (let n = 0; n < 5; n++) { const Y = y + 8 + n * 11; p.curve([0, Y, S * .25, Y + 6 * (r() - .5), S * .5, Y, S * .75, Y + 9 * (r() - .5), S, Y], .8, shade(base, .5)); } const X = 60 + r() * 380; for (const q of [4, 8, 12]) p.curve([X - q * 1.8, y + 32, X, y + 32 - q * 1.5, X + q * 1.8, y + 32, X, y + 32 + q * 1.5, X - q * 1.8, y + 32], .9); p.line(0, y + 1, S, y + 1, 2, INK, .5); const J = r() * S; p.line(J, y, J, y + 64, 1.6); for (const s of [-9, 9]) for (const q of [14, 50]) p.dot(J + s, y + q, 2.2); } return tex(c); };
// a quiet surface: plaster, concrete, tar, stone. Faint enough to repeat
const wall = (seed, base, { n = 12, cracks = 3, slabs, dots = 90, S = 512 } = {}) => { const r = rng(seed), [c, g] = cv(S), p = penOf(g, r, 1.2); wash(g, S, S, r, base, 16, .1); if (slabs) for (let i = 0; i < slabs; i++) { p.line(0, i * S / slabs + 1, S, i * S / slabs + 1, 1.4, shade(base, .4), .6); p.line(i * S / slabs + 1, 0, i * S / slabs + 1, S, 1.4, shade(base, .4), .6); } for (let i = 0; i < n; i++) p.hatch(r() * (S - 60), r() * (S - 40), 26 + r() * 34, 14 + r() * 22, 6, .9, shade(base, .3), .5, r() < .7 ? 1 : -1); for (let i = 0; i < cracks; i++) p.crack(70 + r() * (S - 140), 70 + r() * (S - 140), 60 + r() * 60, shade(base, .28)); for (let i = 0; i < dots; i++) p.dot(r() * S, r() * S, .7 + r(), shade(base, r() < .7 ? .5 : 1.35)); return tex(c); };
const sheet = (seed, base) => { const r = rng(seed), S = 256, [c, g] = cv(S), p = penOf(g, r, 1); p.fill(base, 0, 0, S, S); for (let x = 0; x < S; x += 32) { p.fill(shade(base, .74), x, 0, 11, S); p.fill(shade(base, 1.2), x + 20, 0, 5, S); p.line(x, 0, x, S, 1.3, INK, .2); p.dot(x + 6, 24, 2); p.dot(x + 6, 152, 2); } return tex(c); };
// white with pen strokes, for things that get their colour elsewhere
const strokes = (seed, kind) => { const r = rng(seed), S = 256, [c, g] = cv(S), p = penOf(g, r, 1.1); p.fill('#f2eee6', 0, 0, S, S);
  if (kind === 'leaf') for (let i = 0; i < 230; i++) { const x = r() * S, y = r() * S, a = r() * TAU, l = 9 + r() * 7, X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l, nx = -Math.sin(a) * l * .42, ny = Math.cos(a) * l * .42; g.fillStyle = shade('#d8d4cc', .72 + r() * .5); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + X) / 2 + nx, (y + Y) / 2 + ny, X, Y); g.quadraticCurveTo((x + X) / 2 - nx, (y + Y) / 2 - ny, x, y); g.fill(); g.strokeStyle = 'rgba(20,24,20,.75)'; g.lineWidth = 1; g.stroke(); }
  else if (kind === 'needle') for (let i = 0; i < 420; i++) { const x = r() * S, y = r() * S; p.line(x, y, x + (r() - .5) * 12, y + 11 + r() * 8, 1.3, `rgba(16,20,22,${.35 + r() * .5})`, 0); }
  else if (kind === 'bark') for (let i = 0; i < 26; i++) { const x = i * 10; p.curve([x, 0, x + (r() - .5) * 16, S * .25, x, S * .5, x + (r() - .5) * 16, S * .75, x, S], 1.2 + r(), '#5a5048'); if (r() < .5) p.hatch(x, r() * 200, 9, 30, 4, 1, INK, .6); }
  else { p.box(3, 3, S - 6, S - 6, 1.6, 'rgba(23,19,31,.55)', 0); p.hatch(S * .72, 8, S * .24, S - 16, 11, 1.2, INK, .3); p.hatch(8, S * .8, S * .5, S * .17, 10, 1.1, INK, .28); for (let i = 0; i < 3; i++) { const x = 40 + i * 48, y = 40 + r() * 100; p.curve([x, y, x + 14, y + 26, x + 4, y + 50 + r() * 20], 1.3, 'rgba(23,19,31,.45)'); } }
  return tex(c); };
function cobble() {
  const r = rng(5), S = 1024, [c, g] = cv(S), p = penOf(g, r, 1.3), n = 16, k = S / n; p.fill('#2c2834', 0, 0, S, S);
  for (let j = 0; j < n; j++) for (let i = 0; i <= n; i++) { const v = .86 + ((i % n) * 7 + j * 13) % 11 / 11 * .34, x = (i - (j % 2) * .5) * k, y = j * k, m = ((i % n) * 5 + j * 3) % 9; g.fillStyle = shade('#837c8a', v); g.beginPath(); g.roundRect(x + 3, y + 3, k - 6, k - 6, 9); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.8; g.stroke(); g.strokeStyle = shade('#c4bcc4', v); g.lineWidth = 2; g.beginPath(); g.moveTo(x + 11, y + 8); g.lineTo(x + k * .62, y + 8); g.stroke(); if (i < n || j % 2 === 0) { if (m < 2) p.hatch(x + k * .45, y + k * .4, k * .42, k * .46, 6, .9, INK, .7); else if (m === 4 && i && i < n) p.crack(x + k * .3, y + k * .4, 26); } }
  return tex(c);
}
function ground(seed, base, kind) {
  const r = rng(seed), S = 1024, [c, g] = cv(S), p = penOf(g, r, 1.3), all = f => { const x = r() * S, y = r() * S; for (const a of x < 60 ? [0, S] : x > S - 60 ? [0, -S] : [0]) for (const b of y < 60 ? [0, S] : y > S - 60 ? [0, -S] : [0]) f(x + a, y + b); }; wash(g, S, S, r, base, 26, .1);
  if (kind === 'grass') { for (let i = 0; i < 1500; i++) { const h = 10 + r() * 16, t = (r() - .5) * 12, col = r() < .3 ? INK : shade(base, .6 + r() * 1.1), w = 1 + r() * 1.2; all((x, y) => p.curve([x, y, x + t * .2, y - h * .6, x + t, y - h], w, col)); } for (let i = 0; i < 26; i++) { const col = ['#f4efe0', '#f0c43c', '#d86a8a'][r() * 3 | 0]; all((x, y) => { for (let n = 0; n < 5; n++) p.dot(x + Math.cos(n * 1.257) * 4, y + Math.sin(n * 1.257) * 4, 2, col); p.dot(x, y, 1.6, '#7a5a1a'); }); } }
  else { const stone = kind === 'dust' ? 420 : 170; for (let i = 0; i < stone; i++) { const s = 4 + r() ** 2 * (kind === 'dust' ? 22 : 13), a = r() * 3, v = .8 + r() * .6; all((x, y) => { g.fillStyle = shade(base, v); g.strokeStyle = INK; g.lineWidth = 1.3; g.beginPath(); g.ellipse(x, y, s, s * .65, a, 0, TAU); g.fill(); g.stroke(); p.line(x - s * .2, y + s * .75, x + s * .9, y + s * .75, 1); }); } for (let i = 0; i < 420; i++) { const s = .8 + r() * 1.4, v = r() < .6 ? .55 : 1.4; all((x, y) => p.dot(x, y, s, shade(base, v))); } for (let i = 0; i < 60; i++) p.hatch(60 + r() * (S - 200), 60 + r() * (S - 140), 40 + r() * 70, 16 + r() * 34, 9, 1.4, INK, .55); for (let i = 0; i < 9; i++) for (let k = 0; k < 2; k++) p.crack(200 + r() * (S - 400), 200 + r() * (S - 400), 200 + r() * 180); }
  return tex(c);
}
// The famous paving circles of Vällingby: a pale ring, then cobbles in concentric rows, every stone drawn for itself.
function ring() {
  const S = 1024, r = rng(9), [c, g] = cv(S), p = penOf(g, r, 1.3), o = S / 2; g.fillStyle = '#38323e'; g.beginPath(); g.arc(o, o, 504, 0, TAU); g.fill();
  for (let R = 488, k = 0; R > 8; R -= 32, k++) { const pale = R > 408, n = Math.max(3, Math.round(TAU * R / 36)); for (let i = 0; i < n; i++) { const a = (i + (k % 2) * .5) / n * TAU, a2 = a + TAU / n - 5 / R, v = .88 + r() * .26; g.fillStyle = shade(pale ? '#ece4d2' : '#a79aa0', v); g.beginPath(); g.arc(o, o, R + 14, a, a2); g.arc(o, o, R - 14, a2, a, true); g.closePath(); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.7; g.stroke(); const m = r(), t = (a + a2) / 2, x = o + Math.cos(t) * R, y = o + Math.sin(t) * R; if (m < .16) p.hatch(x - 9, y - 8, 18, 16, 5, .9, INK, .7); else if (m < .24) p.crack(x - 6, y, 20); else if (m < .34) { p.dot(x, y, 1.2); p.dot(x + 5, y + 4, .9); } } }
  g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.arc(o, o, 504, 0, TAU); g.fill(); return tex(c, { repeat: false });
}
function kfem() { // glass tiles fading from red at the top to white
  const r = rng(3), S = 768, [c, g] = cv(S), [e, q] = cv(192), p = penOf(g, r, 1.2), k = S / 8; q.scale(.25, .25);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const t = Math.max(0, Math.min(1, 1 - (y + r() * 1.4) / 5)), sh = .92 + r() * .12, X = x * k, Y = y * k; g.fillStyle = `rgb(${[242 - 26 * t, 240 - 190 * t, 238 - 186 * t].map(v => v * sh | 0)})`; g.fillRect(X, Y, k, k); q.fillStyle = `rgb(${[70 + 40 * t, 70 - 58 * t, 74 - 60 * t].map(v => v * sh | 0)})`; q.fillRect(X, Y, k, k); p.box(X, Y, k, k, 1.5, INK, 0); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.moveTo(X + 12, Y + k - 6); g.lineTo(X + 56, Y + 6); g.lineTo(X + 70, Y + 6); g.lineTo(X + 26, Y + k - 6); g.fill(); if ((x * 3 + y * 5) % 7 === 0) p.hatch(X + k * .5, Y + k * .5, k * .46, k * .46, 8, .9, INK, .5); for (const s of [8, k - 8]) p.dot(X + s, Y + 8, 2); }
  return { map: tex(c), glow: tex(e) };
}
function radial(inner, outer) { const [c, g] = cv(64); const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, inner); q.addColorStop(1, outer); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return tex(c, { smooth: true, repeat: false }); }

export function makeTextures() {
  const F = (n, s, o) => [n, facade(n, s, o)];
  return {
    facades: { ...Object.fromEntries([
      F('brown', 11, { base: '#a07a54', win: [14, 15] }), F('yellow', 12, { base: '#d3a95a', win: [14, 15], balcony: '#7f9a68' }), F('redbrick', 13, { base: '#a84e38', brick: 1, win: [14, 15] }),
      F('tower', 14, { base: '#bdb2a2', frame: '#5a5058', win: [18, 14], balcony: '#d8cdb8' }), F('towerwhite', 15, { base: '#d5cab6', frame: '#6a6068', win: [16, 14], balcony: '#e6dcc6' }), F('towerpink', 16, { base: '#cc8a78', frame: '#4c3a3c', win: [14, 14] }),
      F('white', 17, { base: '#cfc8ba', frame: '#3c3640', ribbon: 1, win: [28, 13] }), F('shop', 18, { base: '#ebe6da', frame: '#f6f2e8', win: [25, 16], pillar: '#8c8290' }), F('cream', 23, { base: '#ead9a6', frame: '#faf4e4', win: [13, 12], spandrel: '#3f629a' }),
      F('bronze', 24, { base: '#8a7a62', frame: '#3a3438', corrugated: 1, ribbon: 1, win: [30, 5] }), F('lakar', 25, { base: '#a25f48', brick: 1, frame: '#3c2628', ribbon: 1, win: [28, 11], bands: '#e2452f' }), F('tbana', 19, { base: '#dcdcd4', frame: '#6c6a74', ribbon: 1, win: [28, 15], corrugated: 1 }),
      F('cinema', 20, { base: '#f4bc40', frame: '#4a3820', ribbon: 1, win: [28, 3] }), F('darkbrick', 21, { base: '#8a4234', brick: 1, frame: '#2a1c20', ribbon: 1, win: [28, 8] }), F('hall', 22, { base: '#a2a0a8', frame: '#4a4852', corrugated: 1, ribbon: 1, win: [28, 8] })]),
      teak: tall(54, '#c9773a', '#8a4c22', 1, 64, 224, '10110010'), trappan: tall(72, '#efeade', '#b08a48', 0, 44, 300, '11011010'), kfem: kfem() },
    shopfront: shopfront(),
    mosaic: scales(54, '#e0a634', 16), churchbrick: brickwall(31, '#8a4334'), pinkwall: wall(32, '#d88a76', { n: 9 }), planks: planks(33, '#9a6c42'),
    rooftile: scales(34, '#cc5e3c', 10, 1), rooftar: wall(35, '#5c5562', { slabs: 2, n: 8 }), concrete: wall(36, '#a8a298', { cracks: 2, n: 6, dots: 40, S: 256 }), metal: sheet(37, '#a4a2a8'),
    redglass: scales(38, '#d83a32', 8), stone: wall(39, '#b4ab9c', { n: 9, cracks: 3 }), noise: strokes(40, 'cloth'), leaf: strokes(41, 'leaf'), needle: strokes(42, 'needle'), bark: strokes(43, 'bark'),
    cobble: cobble(), asphalt: ground(6, '#6d6a74'), grass: ground(7, '#57834a', 'grass'), dust: ground(8, '#8a8486', 'dust'), ring: ring(),
    glow: radial('rgba(255,255,255,1)', 'rgba(255,255,255,0)')
  };
}
let cloth; export const sketch = () => cloth ||= strokes(44, 'cloth'); // on people, cars and things

export function signTexture(text, { font = '60px Spartan', fg = '#f4f4f0', bg = null, pad = 26, border, glow, edge, w, stripes } = {}) {
  const [m, mg] = cv(4); mg.font = font; const size = +/(\d+)px/.exec(font)[1];
  const lines = text.split('\n'), sw = stripes ? size * 1.5 : 0, W = w || Math.ceil(Math.max(...lines.map(l => mg.measureText(l).width)) + pad * 2 + sw), H = Math.ceil(size * 1.25 * lines.length + pad * .9);
  const [c, g] = cv(W, H); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, W, H); const r = rng(W); for (let i = 0; i < 200; i++) { g.fillStyle = `rgba(0,0,0,${r() * .3})`; g.fillRect(r() * W, r() * H, r() * 60, 2); } }
  if (border) { g.strokeStyle = border; g.lineWidth = 5; g.strokeRect(6, 6, W - 12, H - 12); }
  if (stripes) { g.fillStyle = stripes; const y0 = H * .78, h = size * .8; for (let i = 0; i < 3; i++) { const x = pad + i * size * .36, k = h * (.5 + i * .25), d = k * .45; g.beginPath(); g.moveTo(x, y0); g.lineTo(x + size * .24, y0); g.lineTo(x + size * .24 + d, y0 - k); g.lineTo(x + d, y0 - k); g.fill(); } g.translate(sw / 2, 0); }
  g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (glow) { g.shadowColor = glow; g.shadowBlur = 16; }
  if (edge) { g.strokeStyle = edge; g.lineWidth = 16; g.lineJoin = 'round'; lines.forEach((l, i) => g.strokeText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * size * 1.2 + size * .04)); }
  g.fillStyle = fg; lines.forEach((l, i) => g.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * size * 1.2 + size * .04));
  const t = tex(c, { smooth: true, repeat: false }); return { t, a: W / H };
}
