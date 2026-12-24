import * as THREE from 'three';

export function rng(seed) { let s = seed >>> 0 || 1; return () => { s = Math.imul(s ^ (s >>> 15), 1 | s); s ^= s + Math.imul(s ^ (s >>> 7), 61 | s); return ((s ^ (s >>> 14)) >>> 0) / 4294967296; }; }
const cv = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
export function tex(c, { smooth = false, repeat = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = smooth ? THREE.LinearFilter : THREE.NearestFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const shade = (h, k) => { const c = hex(h); return `rgb(${c.map(v => Math.max(0, Math.min(255, v * k | 0))).join()})`; };
// pixel noise over what has been painted already
function grit(g, w, h, r, amt = 26, dens = 1) {
  const d = g.getImageData(0, 0, w, h), a = d.data;
  for (let i = 0; i < a.length; i += 4) if (r() < dens) { const n = (r() - .5) * amt; a[i] += n; a[i + 1] += n; a[i + 2] += n; }
  g.putImageData(d, 0, 0);
}
function stains(g, w, h, r, n, col) { for (let i = 0; i < n; i++) { const x = r() * w | 0, y = r() * h | 0, l = 4 + r() * h * .25; g.fillStyle = col; g.globalAlpha = .08 + r() * .16; g.fillRect(x, y, 1 + r() * 3 | 0, l); } g.globalAlpha = 1; }
function bricks(g, w, h, r, base, mortar) {
  g.fillStyle = mortar; g.fillRect(0, 0, w, h);
  for (let y = 0, k = 0; y < h; y += 4, k++) for (let x = -4; x < w; x += 8) { g.fillStyle = shade(base, .72 + r() * .5); g.fillRect(x + (k % 2) * 4, y, 7, 3); }
}

// A facade texture covers 4 bays x 4 floors, with a matching glow map.
function facade(seed, { base, brick, win = [16, 16], frame = '#c9c0a8', lit = .2, ribbon, balcony, corrugated, pillar, spandrel, bands }) {
  const r = rng(seed), S = 128, [c, g] = cv(S), [e, q] = cv(S), b = 32, lamps = [[], [], [], []];
  q.fillStyle = '#000'; q.fillRect(0, 0, S, S);
  if (brick) bricks(g, S, S, r, base, shade(base, .5)); else { g.fillStyle = base; g.fillRect(0, 0, S, S); }
  if (corrugated) for (let x = 0; x < S; x += 4) { g.fillStyle = shade(base, .78); g.fillRect(x, 0, 2, S); }
  if (bands) for (let j = 0; j < 4; j++) { g.fillStyle = bands; g.fillRect(0, j * b + 24, S, 8); }
  if (pillar) for (let i = 0; i < 4; i++) { g.fillStyle = pillar; g.fillRect(i * b, 0, 4, S); }
  grit(g, S, S, r, brick ? 18 : 22);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
    const w = ribbon ? 28 : win[0], h = win[1], x = i * b + (b - w >> 1), y = j * b + 7, on = lamps[j][i] = r() < lit;
    g.fillStyle = frame; g.fillRect(x - 1, y - 1, w + 2, h + 2);
    g.fillStyle = on ? '#e08a30' : ['#141a1c', '#1b2526', '#0e1213'][r() * 3 | 0]; g.fillRect(x, y, w, h);
    if (on) { const lc = r() < .2 ? '#a02412' : r() < .5 ? '#b8651c' : '#94602a'; for (let k = 0; k < h; k += 3) { q.fillStyle = shade(lc, 1.1 - k / h * .6); q.fillRect(x, y + k, w, Math.min(3, h - k)); } if (r() < .3) { g.fillStyle = q.fillStyle = '#1a0a04'; const p = x + 3 + r() * (w - 9) | 0; for (const k of [g, q]) { k.fillRect(p, y + h - 9, 5, 9); k.fillRect(p + 1, y + h - 12, 3, 3); } } }
    else { g.fillStyle = 'rgba(150,190,180,.16)'; g.fillRect(x, y, w, 3); }
    g.fillStyle = frame; g.fillRect(x + (w >> 1), y, 1, h); q.fillStyle = '#000'; q.fillRect(x + (w >> 1), y, 1, h);
    if (spandrel) { g.fillStyle = shade(spandrel, .85 + r() * .3); g.fillRect(x, y + h + 1, w, 6); }
    if (balcony && i % 2) { g.fillStyle = shade(balcony, .9); g.fillRect(x - 5, y + h - 4, w + 10, 9); g.fillStyle = shade(balcony, .55); for (let k = x - 5; k < x + w + 5; k += 3) g.fillRect(k, y + h - 3, 1, 8); g.fillRect(x - 5, y + h + 5, w + 10, 1); }
    g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x - 1, y + h + 1, w + 2, 2);
  }
  stains(g, S, S, r, 22, '#180c06');
  return { map: tex(c), glow: tex(e), on: lamps, win: ribbon ? [28, win[1]] : win };
}
// Åhlénshuset's teak storey: upright boards with one tall window band
function teak() {
  const r = rng(54), W = 256, H = 96, [c, g] = cv(W, H), [e, q] = cv(W, H); q.fillStyle = '#000'; q.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 4) { g.fillStyle = shade('#b5662c', .78 + r() * .4); g.fillRect(x, 0, 3, H); g.fillStyle = '#5a2f14'; g.fillRect(x + 3, 0, 1, H); }
  for (let i = 0; i < 8; i++) { const x = i * 32 + 4, on = r() < .5; g.fillStyle = '#7a4018'; g.fillRect(x - 2, 14, 28, 58); for (let k = 0; k < 14; k++) { g.fillStyle = on ? shade('#e0b070', 1 - k * .03) : shade('#4a6a88', 1.2 - k * .06); g.fillRect(x, 16 + k * 4, 24, 4); if (on) { q.fillStyle = shade('#b87a38', 1 - k * .05); q.fillRect(x, 16 + k * 4, 24, 4); } } g.fillStyle = '#e8e0d0'; g.fillRect(x, 42, 24, 1); q.fillStyle = '#000'; q.fillRect(x, 42, 24, 1); g.fillStyle = '#8a4c1e'; g.fillRect(x - 5, 6, 3, 78); }
  grit(g, W, H, r, 16); return { map: tex(c), glow: tex(e) };
}
// Kulturhuset Trappan: white plaster and tall windows in thin brass frames
function trappan() {
  const r = rng(72), W = 256, H = 96, [c, g] = cv(W, H), [e, q] = cv(W, H); g.fillStyle = '#d6d2c8'; g.fillRect(0, 0, W, H); q.fillStyle = '#000'; q.fillRect(0, 0, W, H);
  for (let i = 0; i < 8; i++) { const x = i * 32 + 5, on = r() < .6; g.fillStyle = '#8a6a34'; g.fillRect(x - 2, 10, 26, 78); for (let k = 0; k < 19; k++) { g.fillStyle = on ? shade('#d8b078', 1 - k * .02) : shade('#4a6a88', 1.25 - k * .04); g.fillRect(x, 12 + k * 4, 22, 4); if (on) { q.fillStyle = shade('#a87038', .55 + k * .025); q.fillRect(x, 12 + k * 4, 22, 4); } } for (const y of [34, 62]) { g.fillStyle = '#8a6a34'; g.fillRect(x, y, 22, 2); q.fillStyle = '#000'; q.fillRect(x, y, 22, 2); } g.fillStyle = '#8a6a34'; g.fillRect(x + 10, 12, 1, 76); }
  g.fillStyle = '#8a8478'; g.fillRect(0, 90, W, 6); grit(g, W, H, r, 12); return { map: tex(c), glow: tex(e) };
}
function shopfront() {
  const r = rng(77), W = 256, H = 40, [c, g] = cv(W, H), [e, q] = cv(W, H), lit = [];
  g.fillStyle = '#17120f'; g.fillRect(0, 0, W, H); q.fillStyle = '#000'; q.fillRect(0, 0, W, H);
  for (let i = 0; i < 8; i++) {
    const x = i * 32 + 2, m = r();
    const on = m > .3; lit.push(on); g.fillStyle = on ? '#c99a62' : '#1c2830'; g.fillRect(x, 7, 28, 28); if (on) { for (let k = 0; k < 7; k++) { q.fillStyle = shade(m > .7 ? '#a87a48' : '#a88f70', 1.1 - k * .12); q.fillRect(x, 7 + k * 4, 28, 4); } }
    // goods and mannequins in the window
    const cl = ['#7a2430', '#2a4a7a', '#d8d0c0', '#2c2c30', '#4a7a5a']; for (let n = 0; n < 4; n++) { const X = x + 2 + n * 7, hh = 8 + r() * 6 | 0, c1 = cl[r() * 5 | 0]; for (const k of [g, q]) { k.fillStyle = shade(c1, k === q ? (on ? .45 : .05) : .9); k.fillRect(X, 33 - hh, 4, hh); if (r() < .5) k.fillRect(X + 1, 31 - hh, 2, 2); } }
    g.fillStyle = '#b8a070'; g.fillRect(x - 1, 6, 1, 29); g.fillRect(x + 28, 6, 1, 29); if (!on) { g.fillStyle = 'rgba(170,200,220,.22)'; g.fillRect(x, 7, 28, 5); }
  }
  g.fillStyle = '#0c0908'; g.fillRect(0, 35, W, 5); grit(g, W, H, r, 14);
  return { map: tex(c), glow: tex(e), lit };
}
function plain(seed, base, { brick, planks, tiles, corr, amt = 30, S = 64 } = {}) {
  const r = rng(seed), [c, g] = cv(S);
  g.fillStyle = base; g.fillRect(0, 0, S, S);
  if (brick) bricks(g, S, S, r, base, shade(base, .45));
  if (planks) for (let y = 0; y < S; y += 8) { g.fillStyle = shade(base, .7 + r() * .5); g.fillRect(0, y, S, 7); g.fillStyle = shade(base, .3); g.fillRect(0, y + 7, S, 1); g.fillRect(r() * S | 0, y, 1, 7); }
  if (tiles) for (let y = 0; y < S; y += 8) for (let x = 0; x < S; x += 8) { g.fillStyle = shade(base, .65 + r() * .55); g.fillRect(x + (y / 8 % 2) * 4, y, 7, 7); g.fillStyle = shade(base, .35); g.fillRect(x, y + 7, 8, 1); }
  if (corr) for (let x = 0; x < S; x += 8) { g.fillStyle = shade(base, .7); g.fillRect(x, 0, 3, S); }
  grit(g, S, S, r, amt);
  return tex(c);
}
function cobble() {
  const r = rng(5), S = 128, [c, g] = cv(S); g.fillStyle = '#211d20'; g.fillRect(0, 0, S, S);
  for (let y = 0; y < S; y += 8) for (let x = 0; x < S; x += 8) { const k = .6 + r() * .55; g.fillStyle = shade('#5d565c', k); g.fillRect(x + (y / 8 % 2) * 4, y, 7, 7); if (x + 4 >= S - 4) g.fillRect(x + (y / 8 % 2) * 4 - S, y, 7, 7); g.fillStyle = shade('#7a7076', k); g.fillRect(x + (y / 8 % 2) * 4, y, 6, 1); }
  grit(g, S, S, r, 18); return c;
}
function dirt(seed, base, blades) {
  const r = rng(seed), S = 128, [c, g] = cv(S); g.fillStyle = base; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 260; i++) { g.fillStyle = shade(base, .6 + r() * .8); g.globalAlpha = .5; const s = 1 + r() * 5 | 0; g.fillRect(r() * S | 0, r() * S | 0, s, blades ? 1 + r() * 6 | 0 : s); } g.globalAlpha = 1;
  if (!blades) for (let i = 0; i < 7; i++) { g.strokeStyle = 'rgba(10,8,8,.5)'; g.beginPath(); let x = r() * S, y = r() * S; g.moveTo(x, y); for (let k = 0; k < 6; k++) g.lineTo(x += (r() - .5) * 26, y += (r() - .5) * 26); g.stroke(); }
  grit(g, S, S, r, 30); return c;
}
// The famous paving circles of Vällingby: pale ring, grey-brown cobbles in concentric rows.
function ring() {
  const S = 256, r = rng(9), [c, g] = cv(S);
  for (let R = 122, k = 0; R > 2; R -= 8, k++) {
    const pale = R > 102, n = Math.max(3, Math.round(2 * Math.PI * R / 9));
    for (let i = 0; i < n; i++) { const a = (i + (k % 2) * .5) / n * 6.2832, a2 = a + 6.2832 / n * .84; g.fillStyle = shade(pale ? '#c9c3b4' : '#8b7f76', .68 + r() * .45); g.beginPath(); g.arc(128, 128, R + 3.4, a, a2); g.arc(128, 128, R - 3.4, a2, a, true); g.fill(); }
  }
  stains(g, S, S, r, 20, '#1c1512');
  g.globalCompositeOperation = 'destination-in'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill();
  return tex(c, { repeat: false });
}
function kfem() {
  const r = rng(3), W = 128, H = 128, [c, g] = cv(W, H), [e, q] = cv(W, H); q.fillStyle = '#000'; q.fillRect(0, 0, W, H);
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { // glass tiles fading from red at the top to white
    const t = Math.max(0, Math.min(1, 1 - (y + r() * 1.4) / 5)); const sh = .84 + r() * .14, col = [238 - 40 * t, 236 - 205 * t, 234 - 200 * t].map(v => v * sh | 0); q.fillStyle = `rgb(${[70 + 40 * t, 70 - 62 * t, 74 - 64 * t].map(v => v * sh | 0)})`; q.fillRect(x * 16, y * 16, 16, 16);
    g.fillStyle = `rgb(${col})`; g.fillRect(x * 16, y * 16, 16, 16); g.fillStyle = 'rgba(20,8,8,.55)'; g.fillRect(x * 16, y * 16, 16, 1); g.fillRect(x * 16, y * 16, 1, 16);
  }
  stains(g, W, H, r, 10, '#30060a'); grit(g, W, H, r, 14); return { map: tex(c), glow: tex(e) };
}
function radial(inner, outer) { const [c, g] = cv(64); const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, inner); q.addColorStop(1, outer); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return tex(c, { smooth: true, repeat: false }); }

export function makeTextures() {
  return {
    facades: {
      brown: facade(11, { base: '#6d5338', frame: '#cfc4a6', win: [14, 15] }),
      yellow: facade(12, { base: '#8f7340', frame: '#cfc4a6', win: [14, 15], balcony: '#5f7048' }),
      redbrick: facade(13, { base: '#7c3524', brick: true, frame: '#cfc4a6', win: [14, 15] }),
      tower: facade(14, { base: '#958a78', frame: '#4a4038', win: [18, 14], balcony: '#a59a88', lit: .16 }),
      towerwhite: facade(15, { base: '#a89c88', frame: '#5b5148', win: [16, 14], balcony: '#b5a994', lit: .18 }),
      towerpink: facade(16, { base: '#9c6352', frame: '#40302a', win: [14, 14], lit: .16 }),
      white: facade(17, { base: '#9c9484', frame: '#2c2622', ribbon: true, win: [28, 13], lit: .15 }),
      shop: facade(18, { base: '#d2cfc6', frame: '#e6e3da', win: [25, 16], lit: .3, pillar: '#6f665d' }),
      cream: facade(23, { base: '#cdbd8e', frame: '#e8e2d0', win: [13, 12], lit: .25, spandrel: '#2f4568' }),
      bronze: facade(24, { base: '#5a5040', frame: '#2c2822', corrugated: true, ribbon: true, win: [30, 5], lit: .2 }),
      lakar: facade(25, { base: '#7a4634', brick: true, frame: '#2c1a16', ribbon: true, win: [28, 11], lit: .3, bands: '#d8321e' }),
      teak: teak(), trappan: trappan(),
      tbana: facade(19, { base: '#c4c4be', frame: '#5a5a56', ribbon: true, win: [28, 15], corrugated: true, lit: .25 }),
      cinema: facade(20, { base: '#efb02c', frame: '#3a2a14', ribbon: true, win: [28, 3], lit: 0 }),
      darkbrick: facade(21, { base: '#5e2b22', brick: true, frame: '#1b1210', ribbon: true, win: [28, 8], lit: .3 }),
      hall: facade(22, { base: '#77767a', frame: '#3a3a40', corrugated: true, ribbon: true, win: [28, 8], lit: .1 }),
      kfem: kfem()
    },
    shopfront: shopfront(),
    mosaic: plain(54, '#c08a22', { tiles: true, amt: 26 }), churchbrick: plain(31, '#59281f', { brick: true }), pinkwall: plain(32, '#a5604f', { amt: 18 }), planks: plain(33, '#6b4a2e', { planks: true }),
    rooftile: plain(34, '#9a4127', { tiles: true }), rooftar: plain(35, '#3a3533'), concrete: plain(36, '#7d776c'), metal: plain(37, '#77756e', { corr: true }),
    redglass: plain(38, '#a51f1a', { tiles: true, amt: 12 }), stone: plain(39, '#857d70', { amt: 40 }), noise: plain(40, '#c8c0b8', { amt: 90 }),
    cobble: tex(cobble()), asphalt: tex(dirt(6, '#4b4a4c')), grass: tex(dirt(7, '#3c5634', true)), dust: tex(dirt(8, '#5f5d5c')), ring: ring(),
    glow: radial('rgba(255,255,255,1)', 'rgba(255,255,255,0)')
  };
}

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
