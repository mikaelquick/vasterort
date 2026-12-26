// What the great ones leave behind when they strike: the air closes after the weapon, the ground cracks where it goes in, and small stones lift while he gathers himself. Nothing of it exists between the blows.
import * as THREE from 'three';
import { groundY } from './world.js';
import { raHit, raHeavy, raGround, raRow, raMark, longArm } from './skogsra.js';
import { G, P, enemies, burst, quake } from './game.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), N = 22, DUST = '#8a7a68', R = Math.random;
// the weapon in the hand: from here to there. Skogsrået has nothing but his claws, and both of them count
const EDGE = { polis: [[0, -.3, .12], [0, -.73, .28]], chef: [[0, -.2, .08], [0, -.6, .24]], stins: [[0, -.55, .44], [0, -1.24, .98]], ra: [[0, .12, 0], [0, -.2, .06]], vagnvakt: [[0, -.45, .17], [0, -1.4, .54]] };
const ribbons = [], cracks = []; let next = 0;
function crackArt() {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.lineCap = g.lineJoin = 'round'; let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, go = (x, y, a, l, w) => { g.beginPath(); g.moveTo(x, y); for (let k = 0; k < l && w > .5; k++) { a += (r() - .5) * .9; const n = 7 + r() * 9; x += Math.cos(a) * n; y += Math.sin(a) * n; g.lineTo(x, y); if (r() < .3) { const p = g; p.lineWidth = w; p.stroke(); go(x, y, a + (r() < .5 ? .8 : -.8), l - k - 2, w * .6); g.beginPath(); g.moveTo(x, y); } } g.lineWidth = w; g.stroke(); };
  g.strokeStyle = 'rgba(14,12,22,.92)'; for (let i = 0; i < 9; i++) go(128, 128, i * .698 + r() * .4, 8, 5.5); g.fillStyle = 'rgba(14,12,22,.92)'; g.beginPath(); for (let i = 0; i < 11; i++) { const a = i * .571, d = 12 + r() * 12; g.lineTo(128 + Math.cos(a) * d, 128 + Math.sin(a) * d); } g.fill(); return new THREE.CanvasTexture(c);
}
export function buildSvep(scene) {
  for (let i = 0; i < 2; i++) { const g = new THREE.BufferGeometry(), idx = []; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(N * 8), 4).setUsage(THREE.DynamicDrawUsage)); for (let k = 0; k < N - 1; k++) idx.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 1, k * 2 + 3, k * 2 + 2); g.setIndex(idx); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: 2, fog: false })); m.frustumCulled = m.visible = false; m.renderOrder = 7; scene.add(m); ribbons.push({ m, l: [], e: null }); }
  const map = crackArt(), geo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2); for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 })); m.visible = false; scene.add(m); cracks.push({ m, t: 0 }); }
}
// it has come all the way. Into the ground, or past you: then only the wind of it
export function impact(e, d) {
  if (e.blk) return; const s = Math.sin(e.a), c = Math.cos(e.a), l = e.rad + (e.kind === 'stins' ? 2.2 : e.kind === 'vagnvakt' ? 1.9 : 1.3), x = e.p.x + s * l, z = e.p.z + c * l, y = groundY(x, z, e.p.y), far = 1 / (1 + d * .05);
  if (!raGround(e)) { quake((raHeavy(e) ? .28 : .13) * far); burst(V(e.p.x + s, y + .15, e.p.z + c), raHeavy(e) ? 14 : 6, DUST, 6, .09, 1, .5, 2); return; }
  e.slam = true; raMark(e, d); quake((e.kind === 'stins' ? .75 : .55) * far); const q = cracks[next = (next + 1) % cracks.length], w = e.kind === 'stins' ? 6.5 : 4.4; q.t = 9; q.m.position.set(x, y + .03, z); q.m.rotation.y = R() * 6.28; q.w = w; q.m.visible = true;
  for (let i = 0; i < 10; i++) { const a = i * .628; burst(V(x + Math.sin(a) * 1.1, y + .1, z + Math.cos(a) * 1.1), 4, DUST, 7, .17, 1.4, .8, 3); } burst(V(x, y + .1, z), 16, '#6a6670', 7, .13, 9, 1, 17);
}
const hands = e => e.kind === 'ra' ? [e.r.hand, e.r.handL] : [e.r.hand], A = V(), B = V();
export function updSvep(dt) {
  let near = 0, k = 0; for (const e of enemies) { if (!raRow(e) || e.st === 'dead' || e.frozen || !e.r.root.visible) continue; const d = e.p.distanceTo(P.p); if (d > 40) continue; const st = e.boss ? e.act : e.st; if (d < 11 && st !== 'idle') near = 1; if (st !== 'wind' && st !== 'swing') continue;
    if (st === 'wind') { if (e.rush) continue; if (raHeavy(e) && R() < dt * 26) { const a = R() * 6.28, l = e.rad + R() * 1.6; burst(V(e.p.x + Math.sin(a) * l, e.p.y + .05, e.p.z + Math.cos(a) * l), 1, '#6a6670', .4, .08, 2.6, .5, 1); } if (e.snap && !e.cued) { e.cued = true; const h = e.r.hand; h.updateWorldMatrix(true, false); burst(h.localToWorld(V(...EDGE[e.kind][1])), 5, [4, 3.4, 2], 1.4, .035, .8, .22, 1); } continue; }
    if (!longArm(e) || e.t > raHit(e) + .16) continue; for (const h of hands(e)) { const r = ribbons[k++]; if (!r) break; if (r.e !== e || r.n !== e.n || e.t < r.t) { r.l.length = 0; r.e = e; r.n = e.n; } r.t = e.t; r.on = 1; h.updateWorldMatrix(true, false); r.l.unshift([h.localToWorld(A.set(...EDGE[e.kind][0])).clone(), h.localToWorld(B.set(...EDGE[e.kind][1])).clone(), 0]); if (r.l.length > N) r.l.pop(); if (e.heat > .15) burst(r.l[0][1], 1 + (R() < e.heat ? 1 : 0), [4, 1.5, .3], 1.6, .06, 1.2, .6, 4); } }
  G.big = (G.big || 0) + (near - (G.big || 0)) * Math.min(1, dt * 2.5);
  for (const r of ribbons) { for (const q of r.l) q[2] += dt; while (r.l.length && r.l.at(-1)[2] > .2) r.l.pop(); const n = r.l.length; r.m.visible = n > 2; if (n < 3) { if (!r.on) r.e = null; r.on = 0; continue; } r.on = 0; const p = r.m.geometry.attributes.position, c = r.m.geometry.attributes.color; r.l.forEach(([a, b, t], i) => { const w = 1 - t / .2; A.copy(a).lerp(b, 1 - w); p.setXYZ(i * 2, A.x, A.y, A.z); p.setXYZ(i * 2 + 1, b.x, b.y, b.z); const h = r.e?.heat || 0; c.setXYZW(i * 2, 1 + h, .93 - h * .5, .8 - h * .72, h * .15 * w); c.setXYZW(i * 2 + 1, 1 + h * 2.6, .95 + h * .3, .86 - h * .6, (.5 + h * .45) * w * w); }); p.needsUpdate = c.needsUpdate = true; r.m.geometry.setDrawRange(0, (n - 1) * 6); }
  for (const q of cracks) if (q.t > 0) { q.t -= dt; const o = Math.min(1, (9 - q.t) * 9); q.m.scale.setScalar(q.w * (.5 + .5 * o)); q.m.material.opacity = Math.min(1, q.t * .5); q.m.visible = q.t > 0; }
}
