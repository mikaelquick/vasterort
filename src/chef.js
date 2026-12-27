// The manager of Coop: he puts the lights out and looks for you between the shelves with a torch.
import * as THREE from 'three';
import { addSeg, rayWalls, isFree, Batch } from './world.js';
import { storeWorld, storeLocal, DEEP } from './store.js';
import { sfx } from './audio.js';
import { announce } from './film.js';
import { coopScene } from './scener.js';
import { G, scene, P, W, enemies, spawn, burst, drop, drop_, ui } from './game.js';
const US = [61, 65, 69, 73, 77], VS = [14.5, 27.2, 40.5], N = US.flatMap(u => VS.map(v => [u, v])), Y = DEEP + .6; let e = null, seg, grille, cone, light, stage = 0;
export const chef = () => e;
const see = (a, b) => { const p = storeWorld(...a), q = storeWorld(...b); return rayWalls(p[0], Y, p[1], q[0], Y, q[1]) === 1; }, man = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
export function buildChef() {
  const a = storeWorld(24.2, 26), b = storeWorld(24.2, 35); seg = addSeg(...a, ...b, DEEP - .5, DEEP + 4.2); seg.on = false; const B = new Batch(), ang = -Math.atan2(b[1] - a[1], b[0] - a[0]);
  for (let i = 0; i <= 18; i++) { const k = i / 18; B.box(a[0] + (b[0] - a[0]) * k, DEEP + 1.6, a[1] + (b[1] - a[1]) * k, .06, 3.3, .06, ang, [.5, .52, .56]); } for (let y = .2; y < 3.3; y += .5) B.box((a[0] + b[0]) / 2, DEEP + y, (a[1] + b[1]) / 2, 9, .05, .05, ang, [.5, .52, .56]); grille = B.mesh(new THREE.MeshLambertMaterial({ vertexColors: true }), false); grille.visible = false; scene.add(grille);
  const [x, z] = storeWorld(52.6, 42.9), S = new Batch(), q = storeWorld(52.6, 41.9), f = Math.atan2(q[0] - x, q[1] - z); S.box(0, .62, 0, 1, 1.24, .8, 0, [.24, .27, .3]); S.box(0, .64, .41, .86, 1.06, .03, 0, [.34, .38, .42]); S.geom(new THREE.CylinderGeometry(.13, .13, .07, 12).rotateX(Math.PI / 2).translate(-.12, .72, .45), null, [.8, .7, .3]); S.box(.26, .7, .45, .06, .26, .07, 0, [.8, .8, .82]); const m = S.mesh(new THREE.MeshLambertMaterial({ vertexColors: true }), false); m.position.set(x, DEEP, z); m.rotation.y = f; scene.add(m);
  const C = [[-.5, -.45], [.5, -.45], [.5, .45], [-.5, .45]].map(p => storeWorld(52.6 + p[0], 42.9 + p[1])); C.forEach((p, i) => addSeg(...p, ...C[(i + 1) % 4], DEEP - .3, DEEP + 1.2, false));
  G.chefSafe = { x: q[0], y: DEEP, z: q[1], fn: start };
  const g = new THREE.ConeGeometry(3.6, 12, 18, 1, true).rotateX(-Math.PI / 2).translate(0, 0, 6); cone = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(1, .92, .7), transparent: true, opacity: .1, depthWrite: false, side: 2, blending: THREE.AdditiveBlending, fog: false })); cone.visible = false; cone.renderOrder = 6; scene.add(cone);
  for (const [u, v] of [[46, 27], [63, 14.5], [75, 27.2], [63, 40.5], [30, 31]]) { const [x, z] = storeWorld(u, v); W.lamps.push({ x, y: DEEP + 2.9, z, c: 0xff2a1a, i: 5, lum: .12, f: u, in: 1, dark: 1 }); } // emergency lighting
}
export function blackout(on) {
  if (!!G.blackout === on) return; G.blackout = on; G.relight = 1; const done = new Set(); G.shop3d.traverse(o => { const m = o.material; if (!m || done.has(m)) return; done.add(m); if (m.isMeshBasicMaterial) { m.userData.c ||= m.color.clone(); m.color.copy(m.userData.c).multiplyScalar(on ? .07 : 1); } else if (m.emissiveMap) { m.userData.e ??= m.emissiveIntensity; m.emissiveIntensity = m.userData.e * (on ? .06 : 1); } });
}
// the same man out in the open, for the boss hunt: no dark shop round him
export function chefHunt(x, z) { endChef(); stage = 0; return e = spawn('chef', x, z, { raw: 1 }); }
const shop = p => G.zoneOf(p) === 'coop';
function start() { if (e) return; sfx('pa'); blackout(true); seg.on = grille.visible = true; stage = 0; const [x, z] = storeWorld(77, 14.5); e = spawn('chef', x, z, { raw: 1, zone: 'coop' }); e.t = .5; e.a = Math.atan2(P.p.x - x, P.p.z - z); announce(e); cone.visible = false; setTimeout(() => sfx('door'), 700); }
export function endChef() { if (e && enemies.includes(e) && e.st !== 'dead') drop_(e); e = null; if (seg) seg.on = grille.visible = cone.visible = false; blackout(false); }
// each time he has lost a third of his health he disappears into the dark
export function chefHurt() { if (!e) return; const n = e.hp < e.max / 3 ? 2 : e.hp < e.max * 2 / 3 ? 1 : 0; if (n <= stage) return; stage = n; if (!shop(e.p)) { burst(e.p.clone().setY(e.p.y + 1), 40, '#50545c', 5, .22, 3, 1.4, 1); sfx('roar'); for (let i = 0; i < 60; i++) { const a = Math.random() * 6.283, d = 9 + Math.random() * 6, x = P.p.x + Math.sin(a) * d, z = P.p.z + Math.cos(a) * d; if (!isFree(x, z, .8) || rayWalls(P.p.x, 1.6, P.p.z, x, 1.6, z) < 1) continue; e.p.x = x; e.p.z = z; break; } e.st = 'idle'; e.det = 0; e.go = null; e.sus = P.p.clone(); e.srch = 9; e.sp += .5; e.see = false; return; } burst(e.p.clone().setY(e.p.y + 1), 40, '#50545c', 5, .22, 3, 1.4, 1); sfx('roar'); const l = storeLocal(P.p.x, P.p.z), far = [...N].sort((a, b) => man(b, l) - man(a, l))[Math.random() * 3 | 0], [x, z] = storeWorld(...far); e.p.x = x; e.p.z = z; e.st = 'idle'; e.det = e.srch = 0; e.go = null; e.last = null; e.t = .4; e.sp += .5; e.see = false; }
export function chefDead() { if (G.hunt) { e = null; cone.visible = false; return; } G.S.q.chef = 1; const p = e.p.clone(); e = null; seg.on = grille.visible = cone.visible = false; blackout(false); sfx('secret'); coopScene(); for (let i = 0; i < 40; i++) drop('kr', p); if (!G.S.q.win) { G.S.hpMax += 2; ui.title('kr kr kr heart +1', '', 3); } /* only the first time */ P.hp = G.S.hpMax; G.save(); }
// patrol: from crossing to crossing, leaning towards where you are
export function patrol(e) { if (!shop(e.p)) return new THREE.Vector3(e.home.x + (Math.random() - .5) * 14, 0, e.home.z + (Math.random() - .5) * 14); const a = storeLocal(e.p.x, e.p.z), l = storeLocal(P.p.x, P.p.z), i = N.reduce((b, n, j) => man(n, a) < man(N[b], a) ? j : b, 0), [u, v] = [i / 3 | 0, i % 3], c = [[u + 1, v], [u - 1, v], [u, v + 1], [u, v - 1]].filter(q => q[0] >= 0 && q[0] < 5 && q[1] >= 0 && q[1] < 3).map(q => q[0] * 3 + q[1]).filter(j => j !== e.prev); c.sort((a, b) => man(N[a], l) - man(N[b], l)); e.prev = i; const [x, z] = storeWorld(...N[Math.random() < .55 ? c[0] : c[Math.random() * c.length | 0]]); return new THREE.Vector3(x, 0, z); }
// a way around the shelves and the tills: shortest path over crossings that see each other with room to spare
const M = [...N, [57, 14.5], [57, 8], [61, 5], [56.5, 29.7], [56.5, 37], [56.5, 20], [48, 29.7], [48, 37], [48, 20], [48, 9], [48, 15], [53, 15.5], [26.2, 31.3], [24.7, 29.9], [24.7, 32.6], [27.4, 29.9], [30.5, 30], [33.4, 36.5], [40, 30], [40, 41.6], [46, 41], [40.5, 15.6], [45.5, 27], [35.6, 27], [35.6, 15], [35.2, 10], [35, 4.6], [46.4, 5], [26, 27.2], [26, 15], [35, 22], [52.5, 40], [77, 5.5], [82.2, 5.5], [77, 20.5], [82.2, 20.5], [77, 37.8], [82.2, 37.8], [69, 11]]; let D = null;
const wide = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l * .5, y = (b[0] - a[0]) / l * .5; return see([a[0] + x, a[1] + y], [b[0] + x, b[1] + y]) && see([a[0] - x, a[1] - y], [b[0] - x, b[1] - y]); };
function graph() { D = M.map((a, i) => M.map((b, j) => i === j ? 0 : wide(a, b) ? Math.hypot(a[0] - b[0], a[1] - b[1]) : 1e6)); for (let k = 0; k < M.length; k++) for (let i = 0; i < M.length; i++) for (let j = 0; j < M.length; j++) D[i][j] = Math.min(D[i][j], D[i][k] + D[k][j]); }
export function nav(e, g) {
  const a = storeLocal(e.p.x, e.p.z), b = storeLocal(g.x, g.z); if (wide(a, b)) { e.nv = null; return g; } if (e.nv && (e.nt -= 1) > 0 && Math.hypot(a[0] - e.nv.n[0], a[1] - e.nv.n[1]) > .5) return e.nv; e.nt = 40; if (!D) graph();
  const to = M.map(n => wide(n, b) ? Math.hypot(n[0] - b[0], n[1] - b[1]) : see(n, b) ? 20 : 1e6); let best = null, m = 1e9; M.forEach((n, i) => { const d = Math.hypot(n[0] - a[0], n[1] - a[1]); if (d < .7 || !see(a, n)) return; const k = d * (wide(a, n) ? 1 : 1.5) + Math.min(...to.map((q, j) => D[i][j] + q)); if (k < m) { m = k; best = n; } }); if (!best) return g; const [x, z] = storeWorld(...best); return e.nv = { x, z, n: best };
}
// past the tills and a few steps in among the shelves: the grille comes down behind you and he puts the lights out
const IN = 35; export const chefWaits = () => !e && !G.S.q.chef && !G.hunt && !G.noChef && G.mode === 'play' && !P.dead && P.p.y < DEEP + 1.5 && shop(P.p) && storeLocal(P.p.x, P.p.z)[0] > IN;
export function updChef(lights) {
  if (chefWaits()) start(); if (!e) return; if (e.st === 'dead') return; const on = cone.visible = !e.frozen && e.r.root.visible; if (!on) return; const s = Math.sin(e.a), c = Math.cos(e.a); cone.position.set(e.p.x + s * .5, e.p.y + 1.45, e.p.z + c * .5); cone.rotation.set(0, e.a, 0); cone.visible = true; const dx = G.cam.position.x - e.p.x, dz = G.cam.position.z - e.p.z, dc = Math.hypot(dx, dz) || 1, into = Math.max(0, (dx * s + dz * c) / dc - .75) * 4; cone.material.opacity = (.08 + Math.random() * .015) * (dc < 13 ? 1 - .93 * Math.min(1, into) : 1); // seen from inside it would only be a white fog
  const h = e.p.y + 1.2, f = rayWalls(e.p.x, h, e.p.z, e.p.x + s * 9, h, e.p.z + c * 9) * 9, l = lights[4]; l.position.set(e.p.x + s * Math.min(4, f * .7), e.p.y + 1.6, e.p.z + c * Math.min(4, f * .7)); l.color.setHex(0xfff0cc); l.intensity = G.mode === 'film' ? 2.2 : 13; cone.scale.set(Math.min(1, f / 9), Math.min(1, f / 9), Math.min(1, f / 9 + .05));
}
