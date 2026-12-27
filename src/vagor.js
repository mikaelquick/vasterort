// What Stinsen does to the ground. A stamp sends a low wall of fire and dust out from him: jump it, roll through it or meet the stamp itself. His staff straight down opens a crack towards you that glows first and bursts afterwards, so be anywhere but in it.
// Everything is made once and hidden; nothing of it costs anything between the blows.
import * as THREE from 'three';
import { groundY } from './world.js';
import { G, P, burst, hurtPlayer, sfx_ as sfx } from './game.js';
const waves = [], cracks = [], R = Math.random, SPEED = 11, HIGH = .25, LONG = 13, GLOW = .6, FAST = 30, WIDE = .95, N = 48; let nw = 0, nc = 0;
export function buildVagor(scene) {
  const mat = () => new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: 2, fog: false }), geo = (p, c, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 4)); g.setIndex(i); return g; };
  { const p = [], c = [], q = []; for (let i = 0; i <= N; i++) { const a = i / N * 6.2832, x = Math.sin(a), z = Math.cos(a), l = .75 + .25 * Math.sin(i * 2.6); p.push(x * .82, .02, z * .82, x, .05, z, x * 1.01, l, z * 1.01); c.push(1.6, .5, .1, 0, 4, 1.9, .5, .95, 2.4, .5, .08, 0); if (i < N) for (const k of [0, 1]) { const a = i * 3 + k; q.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } } const g = geo(p, c, q); for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(g, mat()); m.visible = m.frustumCulled = false; m.renderOrder = 6; scene.add(m); waves.push({ m, r: 0, R: 0 }); } }
  { const p = [], c = [], q = []; for (let i = 0; i < 27; i++) { const z = i / 26, x = Math.sin(i * 2.3) * .22 + Math.sin(i * 1.1) * .12, w = (.2 + .16 * Math.abs(Math.sin(i * 3.7))) * (1 - z * .5); p.push(x - w, 0, z, x, 0, z, x + w, 0, z); c.push(.9, .15, .03, 0, 4, 1.7, .4, 1, .9, .15, .03, 0); if (i < 26) for (const k of [0, 1]) { const a = i * 3 + k; q.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); } } const g = geo(p, c, q); for (let i = 0; i < 2; i++) { const m = new THREE.Mesh(g, mat()); m.visible = m.frustumCulled = false; m.renderOrder = 6; scene.add(m); cracks.push({ m, t: -1 }); } }
}
// dmg 0: only to be seen, when steel meets steel. past: you got away from the stamp itself, so what comes of it does not get you either
export function wave(x, y, z, far, dmg, past = false) { const w = waves[nw = (nw + 1) % waves.length]; Object.assign(w, { x, y: groundY(x, z, y), z, r: .8, R: far, dmg, hit: past }); w.m.visible = true; if (dmg) sfx('burst'); }
export function crack(x, y, z, a) { const c = cracks[nc = (nc + 1) % cracks.length]; Object.assign(c, { x, y: groundY(x, z, y), z, a, t: 0, at: 0, hit: false }); c.m.position.set(x, c.y + .07, z); c.m.rotation.y = a; c.m.visible = true; sfx('drag'); }
export const calm = () => { for (const w of waves) w.R = 0; for (const c of cracks) c.t = -1; };
// one of them is on its way to you, or is about to be: then a jump goes before the blow you are in the middle of
export const coming = p => waves.some(w => w.R > 0 && w.dmg && !w.hit && Math.hypot(p.x - w.x, p.z - w.z) > w.r - .3 && Math.hypot(p.x - w.x, p.z - w.z) < w.r + 6);
export const vagor = () => ({ waves: waves.filter(w => w.R > 0), cracks: cracks.filter(c => c.t >= 0) });
export function updVagor(dt) {
  for (const w of waves) { if (!(w.R > 0)) { w.m.visible = false; continue; } const was = w.r; w.r += SPEED * dt; const q = w.r / w.R; if (q >= 1) { w.R = 0; w.m.visible = false; continue; }
    w.m.position.set(w.x, w.y + .03, w.z); w.m.scale.set(w.r, w.dmg ? .75 * (1 - q * .4) : .3, w.r); w.m.material.opacity = Math.min(1, (1 - q) * 2.5) * (w.dmg ? 1 : .6); if (w.dmg) for (let i = 0; i < 4; i++) { const a = R() * 6.2832; burst(P.p.clone().set(w.x + Math.sin(a) * w.r, w.y + .1, w.z + Math.cos(a) * w.r), 1, i % 2 ? '#8a7a68' : [3, 1.1, .2], 2, .13, 3, .5, 9); }
    const d = Math.hypot(P.p.x - w.x, P.p.z - w.z); if (w.dmg && !w.hit && d > was - .3 && d < w.r + .3) { if ((P.hop || 0) > HIGH || P.roll > 0 || P.leap > 0 || Math.abs(P.p.y - w.y) > 1.2) { if (d < w.r - .1) w.hit = true; } else { w.hit = true; hurtPlayer(w.dmg); } } }
  for (const c of cracks) { if (c.t < 0) { c.m.visible = false; continue; } c.t += dt; const g = Math.min(1, c.t / (GLOW * .7)); c.m.scale.set(1 + g * .5, 1, LONG * (1 - (1 - g) ** 2)); const b = c.t - GLOW; c.m.material.opacity = b < 0 ? .5 + .5 * Math.sin(c.t * 34) ** 2 : Math.max(0, 1 - b * 1.4); if (b > .8) { c.t = -1; c.m.visible = false; continue; } if (b < 0) continue;
    const s = Math.sin(c.a), k = Math.cos(c.a); for (; c.at < Math.min(LONG, b * FAST); c.at += 1.3) { const x = c.x + s * c.at, z = c.z + k * c.at, p = P.p.clone().set(x, c.y + .1, z); if (!c.at) { sfx('burst'); G.quake(.5); } burst(p, 9, [4, 1.5, .3], 3, .13, 11, .7, 16); burst(p, 6, '#5a5660', 4, .2, 8, .8, 18); }
    const x = P.p.x - c.x, z = P.p.z - c.z, l = x * s + z * k, o = Math.abs(x * k - z * s); if (!c.hit && b < LONG / FAST + .12 && l > -.4 && l < c.at + .3 && l > c.at - 5 && o < WIDE && !(P.roll > 0) && !(P.leap > 0) && (P.hop || 0) < 1) { c.hit = true; hurtPlayer(3); } }
}
