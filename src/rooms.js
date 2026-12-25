// Small places to slip into when hunted: stairwells ("portar") in the blocks of flats and the front room of real shops.
// Local axes: u along the wall from the middle of the door, v into the building.
import * as THREE from 'three';
import { sketch } from './textures.js';
import { SHOPS } from './logos.js';
import { rng } from './textures.js';
import { METRO } from './metro.js';
import { GARAGE, doorOk } from './garage.js';
import { planBaron, buildBaron } from './baronen.js';
import { buildOlearys } from './olearys.js';
// O'Learys has the whole ground floor under the box of teak: the door is by one end, and the windows go on along the next wall
const HALL = { lo: -20.3, hi: 3.1, w: 23.4, d: 11, far: 600, also: [1, 2.6, 18.9] };
export const ROOMS = [], DOOR_H = 2.5; const H = 2.9;
export const roomAt = (x, z) => { for (const R of ROOMS) { const dx = x - R.x, dz = z - R.z; if (dx * dx + dz * dz > (R.far || 60)) continue; const v = -(dx * R.nx + dz * R.nz), u = dx * R.ux + dz * R.uz; if (v > 0 && v < R.d && u > (R.lo ?? -R.w / 2) && u < (R.hi ?? R.w / 2)) return R; } return null; };
export const roomWorld = (R, u, v) => [R.x + R.ux * u - R.nx * v, R.z + R.uz * u - R.nz * v];
export const roomLocal = (R, x, z) => { const dx = x - R.x, dz = z - R.z; return [dx * R.ux + dz * R.uz, -(dx * R.nx + dz * R.nz)]; };
export const nearFront = (x, z) => ROOMS.some(R => Math.hypot(R.x + R.nx * 1.8 - x, R.z + R.nz * 1.8 - z) < 2.1);

const OPEN = ['pressbyran', 'espresso', 'kjell', 'gina', 'hemtex', 'interflora', 'synsam', 'lindex', 'specsavers', 'tiger', 'stadium', 'normal', 'handelsbanken', 'kicks', 'olearys', 'nostalgi', 'clas', 'flugger', 'hjartat'];
// how each shop looks inside: walls, shelves and the colours of the goods
const LOOK = { hjartat: [[.74, .8, .75], [.84, .87, .84], ['#ffffff', '#1f9a4c', '#8fd0a8', '#e8eef0', '#4aa8d0', '#f0b0c0']], interflora: [[.72, .82, .66], [.42, .3, .2], ['#d02040', '#f0c020', '#e070b0', '#f0f0ea', '#3a8a3c', '#7a3ab0']], pressbyran: [[.9, .86, .7], [.2, .3, .62], ['#f0c020', '#1c3f8c', '#d02030', '#f0f0ea']], espresso: [[.62, .46, .34], [.3, .19, .12], ['#5a3a20', '#e8dcc8', '#a03020', '#c88a3c']], olearys: [[.2, .34, .26], [.26, .16, .1], ['#c88a3c', '#1f6a3c', '#e8dcc8', '#a03020']] };
const HOUSES = ['yellow', 'redbrick', 'lakar', 'tower', 'towerwhite', 'towerpink', 'white', 'brown', 'darkbrick'];
export function planRooms(MAP, ids, inPoly, inBuilding, ok) {
  const fits = (b, i, t, w, d) => { const a = b.p[i], q = b.p[(i + 1) % b.p.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]); if (t - w / 2 < .3 || t + w / 2 > l - .3 || (b.id === GARAGE && !doorOk(i, t, w > 6))) return null; const ux = (q[0] - a[0]) / l, uz = (q[1] - a[1]) / l, R = { b: b.id, i, t, w, d, ux, uz, nx: uz, nz: -ux, x: a[0] + ux * t, z: a[1] + uz * t };
    for (let u = -1; u <= 1; u += .5) for (let v = .06; v <= 1.05; v += .19) if (!inPoly(...roomWorld(R, u * (w / 2 + .15), v * d), b.p)) return null; for (const v of [-.8, -2, -3.5]) for (const u of [-.9, .9]) { const p = roomWorld(R, u, v); if (inBuilding(...p) || !ok(...p)) return null; } return ROOMS.some(o => Math.hypot(o.x - R.x, o.z - R.z) < 10) ? null : R; };
  const byId = Object.fromEntries(MAP.buildings.map(b => [b.id, b])), add = (R, o) => { ROOMS.push(Object.assign(R, o, { n: ROOMS.length, open: 0, shake: 0, hp: 7, broken: false })); };
  for (const k of OPEN) { const s = SHOPS.findIndex(s => s[0] === k), [, x, z, sw] = SHOPS[s]; let best = null, bd = 16; for (const id of ids) { const b = byId[id]; if (!b || id === 77704) continue; b.p.forEach((a, i) => { const q = b.p[(i + 1) % b.p.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]); for (let t = 3.4; t < l - 3.3; t += 1) { const X = a[0] + (q[0] - a[0]) * t / l, Z = a[1] + (q[1] - a[1]) * t / l, d = Math.hypot(X - x, Z - z); if (d >= bd) continue; const R = fits(b, i, t, 6.2, 5.8); if (R) { bd = d; best = R; } } }); } if (best && k === 'olearys') Object.assign(best, HALL); if (best) add(best, { kind: 'shop', logo: k, s, sw, dw: 2.4 }); }
  for (const b of MAP.buildings) { if (!HOUSES.includes(b.s) || b.h < 5) continue; const c = []; b.p.forEach((a, i) => { const q = b.p[(i + 1) % b.p.length], l = Math.hypot(q[0] - a[0], q[1] - a[1]); for (let t = 3.1; t < l - 3; t += 2) { const X = a[0] + (q[0] - a[0]) * t / l, Z = a[1] + (q[1] - a[1]) * t / l; if (ok(X, Z)) c.push([Math.hypot(X, Z + 20), i, t]); } }); c.sort((x, y) => x[0] - y[0]);
    let n = 0; for (const [, i, t] of c) { if (n >= 2) break; const R = fits(b, i, t, 5.4, 5.8); if (R && !ROOMS.some(o => o.kind === 'port' && Math.hypot(o.x - R.x, o.z - R.z) < 26)) { add(R, { kind: 'port', dw: 1.9 }); n++; } } }
  planBaron(byId[METRO], SHOPS.findIndex(s => s[0] === 'baron')); return ROOMS; // last, so that the others keep their numbers
}
// door openings along one wall, as [from, to]
export const gapsOf = (id, i, glass) => ROOMS.filter(R => R.b === id && (R.i === i || (glass && R.also?.[0] === i))).map(R => { if (glass && R.also) return R.i === i ? [R.t - 2.95, R.t + 2.95] : R.also.slice(1); if (glass && R.lo) return [R.t + R.lo, R.t + R.hi]; const w = (glass && R.logo && R.b !== METRO ? R.w - .3 : R.dw) / 2; return [R.t - w, R.t + w]; }).sort((a, b) => a[0] - b[0]);

export function buildRooms(W, scene, Batch, addSeg, sign) {
  const S = new Batch(), SH = new Batch(), GL = new Batch(), G = new Batch(), r = rng(77), all = ['#c4122f', '#1d5fae', '#f0c51e', '#2e8b45', '#e8e4d8', '#e8791c', '#6a2a7a', '#18a0a8'].map(c => new THREE.Color(c).toArray());
  const doorM = new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, side: 2 }), geo = {};
  for (const [k, w, col] of [['port', 1.9, [.34, .2, .1]], ['shop', 2.4, [.13, .13, .14]]]) { // two leaves of glass in a frame; alpha is stored per vertex
    const g = new Batch(), A = [], bx = (x, y, z, a, b, c, col, al) => { const n = g.p.length; g.box(x, y, z, a, b, c, 0, col); for (let i = n; i < g.p.length; i += 3) A.push(al); }, L = w / 2;
    bx(L / 2, 1.25, 0, L - .24, 2.1, .02, k === 'port' ? [.3, .36, .36] : [.6, .72, .74], k === 'port' ? .42 : .16); for (const x of [.07, L - .07]) bx(x, 1.24, 0, .14, 2.46, .07, col, 1); for (const y of [.14, 2.4]) bx(L / 2, y, 0, L, .22, .07, col, 1); if (k === 'port') bx(L / 2, .95, 0, L, .12, .07, col, 1); bx(L - .16, 1.1, .07, .05, .4, .05, [.8, .7, .4], 1);
    const m = g.mesh(doorM, false).geometry, c = m.attributes.color, q = new Float32Array(A.length * 4); for (let i = 0; i < A.length; i++) q.set([c.getX(i), c.getY(i), c.getZ(i), A[i]], i * 4); m.setAttribute('color', new THREE.BufferAttribute(q, 4)); geo[k] = m; }
  // the door: always blocks the dead until it has been smashed
  const door = (R, ang, P) => { R.seg = addSeg(...P(-R.dw / 2, .02), ...P(R.dw / 2, .02), -.3, DOOR_H); R.seg.door = R.seg.port = true; R.leaf = [-1, 1].map(k => { const g = new THREE.Group(), m = new THREE.Mesh(geo[R.kind], doorM), [x, z] = P(k * R.dw / 2, .02); g.position.set(x, 0, z); g.rotation.y = ang; m.scale.x = -k * (R.lo ? R.dw / 2.4 : 1); m.renderOrder = 4; g.add(m); scene.add(g); return { g, m, k }; }); };
  for (const R of ROOMS) {
    const ang = -Math.atan2(R.uz, R.ux), P = (u, v) => roomWorld(R, u, v), port = R.kind === 'port', look = LOOK[R.logo] || [], glass = !port && R.b !== METRO, bx = (u, y, v, w, h, d, col, B = port ? S : SH) => { const [x, z] = P(u, v); B.box(x, y, z, w, h, d, ang, col); }, w = R.w / 2, seg = (a, b, c, d, y1 = 4, cam = true) => addSeg(...P(a, b), ...P(c, d), -.3, y1, cam), solid = (a, b, c, d, h) => { seg(a, b, c, b, h, h > 1.3); seg(c, b, c, d, h, h > 1.3); seg(c, d, a, d, h, h > 1.3); seg(a, d, a, b, h, h > 1.3); };
    if (R.logo === 'baron') { buildBaron(W, scene, Batch, addSeg); door(R, ang, P); continue; }
    if (R.logo === 'olearys') { buildOlearys(W, scene, Batch, addSeg, R); door(R, ang, P); continue; }
    const tone = port ? [[.36, .52, .44], [.6, .46, .26], [.36, .46, .6], [.62, .36, .3]][R.n % 4] : look[0] || [.86, .85, .82], upper = port ? [.84, .82, .74] : tone, f1 = port ? [.52, .5, .46] : [.62, .52, .4], f2 = port ? [.2, .2, .22] : [.56, .46, .35];
    const goods = (look[2] || []).map(c => new THREE.Color(c).toArray()); if (!goods.length) goods.push(...all);
    // shell
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) bx(-w + (i + .5) * R.w / 6, -.02, .02 + (j + .5) * R.d / 6, R.w / 6, .1, R.d / 6, (i + j) % 2 ? f1 : f2); bx(0, H + .05, R.d / 2 + .05, R.w, .1, R.d - .1, [.8, .8, .77]);
    const wal = (u, v, a, b) => { bx(u, .7, v, a, 1.4, b, tone); bx(u, 2.15, v, a, 1.5, b, upper); if (port) bx(u, 1.42, v, a + .02, .05, b + .02, [.16, .13, .1]); }; wal(-w - .04, R.d / 2 + .05, .1, R.d - .1); wal(w + .04, R.d / 2 + .05, .1, R.d - .1); wal(0, R.d + .04, R.w, .1); const s = w - R.dw / 2; for (const k of [-1, 1]) { const m = k * (R.dw / 2 + s / 2); if (!glass) { wal(m, .13, s, .1); continue; } // a window on each side of the door
      bx(m, .2, .08, s, .4, .2, [.16, .15, .16]); bx(m, (DOOR_H + H) / 2, .13, s, H - DOOR_H, .1, upper); bx(m, 1.45, .04, s, 2.1, .02, [.62, .74, .78], GL); bx(m, 1.45, .04, .05, 2.1, .07, [.16, .15, .16]); bx(k * (w - .06), 1.45, .06, .1, 2.1, .14, [.16, .15, .16]); } bx(0, (DOOR_H + H) / 2, .13, R.dw, H - DOOR_H, .1, upper);
    seg(-w, .1, -w, R.d); seg(w, .1, w, R.d); seg(-w, R.d, w, R.d); for (const k of [-1, 1]) bx(k * (R.dw / 2 + .05), DOOR_H / 2, .04, .1, DOOR_H, .3, port ? [.3, .18, .09] : [.12, .12, .13]); bx(0, DOOR_H + .05, .04, R.dw + .2, .1, .3, port ? [.3, .18, .09] : [.12, .12, .13]);
    if (port) { // stairs, lift, letter boxes, notice board, a pram left behind
      for (let i = 0; i < 9; i++) bx(w - .7, .16 + i * .16, 2 + i * .4, 1.4, .33 + i * .32, .42, [.5, .5, .48]); for (let i = 0; i < 9; i += 2) bx(w - 1.42, .75 + i * .32, 2 + i * .4, .04, .9, .04, [.1, .1, .1]); solid(w - 1.45, 1.75, w, R.d, 2.6);
      bx(-.9, 1.1, R.d - .06, 1.1, 2.2, .1, [.45, .47, .5]); bx(-.9, 1.1, R.d - .13, .03, 2.1, .02, [.1, .1, .1]); bx(-.15, 1.2, R.d - .1, .12, .2, .06, [1.4, .3, .1], G); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { bx(-w + .1, .95 + i * .3, 1.4 + j * .42, .16, .27, .39, [.55, .56, .58]); bx(-w + .19, 1 + i * .3, 1.4 + j * .42, .02, .03, .24, [.05, .05, .05]); }
      if (R.n % 2) { bx(-w + .55, .62, R.d - 1, .6, .35, .95, [.12, .16, .3]); bx(-w + .55, .9, R.d - .72, .62, .3, .4, [.1, .13, .26]); for (const a of [-.25, .25]) for (const b of [-.35, .35]) bx(-w + .55 + a, .15, R.d - 1 + b, .05, .3, .3, [.05, .05, .05]); solid(-w, R.d - 1.5, -w + .9, R.d, 1); } else { bx(-w + .4, .5, R.d - .8, .6, .95, .6, [.1, .32, .2]); solid(-w, R.d - 1.15, -w + .75, R.d, 1); }
      const [x, z] = P(0, -.55); bx(0, DOOR_H + .32, -.5, R.dw + .8, .1, 1.1, [.2, .2, .22]); bx(0, DOOR_H + .2, -.35, .5, .12, .2, [1.5, 1.2, .6], G); W.lamps.push({ x, y: 2.5, z, c: 0xffd890, i: 7, f: R.n });
    } else { // counter at the back and two rows of goods to duck behind
      bx(-w + 1.6, .52, R.d - 1.1, 2.4, 1.04, .6, look[1] || [.3, .24, .2]); bx(-w + 1.6, 1.07, R.d - 1.1, 2.5, .06, .7, [.75, .72, .66]); bx(-w + 2.3, 1.28, R.d - 1.1, .35, .3, .25, [.08, .08, .09]); solid(-w + .4, R.d - 1.4, -w + 2.8, R.d - .8, 1.05);
      for (const [u, v, l] of [[1.75, 2.9, 2], [-1.75, 2.5, 1.7]]) { bx(u, .75, v, l, 1.5, .12, look[1] || [.5, .48, .46]); for (let y = 0; y < 3; y++) { bx(u, .2 + y * .48, v, l, .04, .6, [.8, .78, .74]); for (const f of [-.17, .17]) for (let q = -l / 2 + .12; q < l / 2 - .05;) { const a = .1 + r() * .14, h = .16 + r() * .2; bx(u + q + a / 2, .22 + y * .48 + h / 2, v + f, a - .015, h, .2, goods[r() * goods.length | 0]); q += a + (r() < .15 ? .15 : 0); } } solid(u - l / 2, v - .32, u + l / 2, v + .32, 1.5); }
      for (let i = 0; i < 3; i++) { bx(w - .03, 1.75, 1 + i * 1.7, .06, .9, .7, goods[(R.n + i * 3) % goods.length]); }
      if (R.logo === 'hjartat') { const [x, z] = P(-w + 1.6, R.d - .1); sign(x, 2.45, z, Math.atan2(R.nx, R.nz), 2, 'RECEPT', { bg: '#1f9a4c', fg: '#ffffff', font: 'bold 60px Arial', em: .7 }); for (const [a, b] of [[.5, .16], [.16, .5]]) bx(w - .8, 2.2, R.d - .06, a, b, .06, [.1, 1.5, .5], G); for (let y = 0; y < 4; y++) { bx(-w + 1.6, .5 + y * .5, R.d - .16, 3, .04, .28, [.95, .97, .95]); for (let q = -1.4; q < 1.4; q += .2) bx(-w + 1.6 + q, .62 + y * .5, R.d - .16, .16, .2, .16, goods[r() * goods.length | 0]); } } bx(-w + .1, 1.7, 2.6, .1, 1.6, 2.6, [.4, .36, .33]);
      const [x, z] = P(0, -.14); (W.signs ||= []).push({ k: R.logo, x: x - R.nx * .14, z: z - R.nz * .14, nx: R.nx, nz: R.nz, w: R.sw, room: 5.9, out: R.b === METRO ? 4 : [63968, 14349].includes(R.b) ? 0 : 2.3, side: R.n % 2 ? 1 : -1 });
    }
    { const [x, z] = P(0, R.d * .55); bx(0, H - .05, R.d * .55, port ? .35 : 1.4, .08, .35, port ? [1.1, .95, .6] : [.9, .95, 1], G); W.lamps.push({ x, y: 2.3, z, c: port ? 0xffc890 : 0xcfe0ff, i: port ? 4.5 : 6, f: R.n * 3, flick: port, on: () => W.room === R }); }
    door(R, ang, P);
  }
  const M = new THREE.MeshLambertMaterial({ vertexColors: true, map: sketch() }); W.lit = { value: .32 }; const lit = new THREE.MeshLambertMaterial({ vertexColors: true, map: sketch() }); lit.onBeforeCompile = s => { s.uniforms.uLit = W.lit; s.fragmentShader = 'uniform float uLit;\n' + s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += vColor.rgb * vec3(1., .92, .78) * uLit;'); }; const pane = GL.mesh(new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: .15, depthWrite: false }), false); pane.renderOrder = 4; scene.add(...S.near(M, true, W.small, true, 90), ...SH.near(lit, true, W.small, true, 90), pane, G.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }), false));
}
export function moveRooms(dt, p, lock) { for (const R of ROOMS) { const d = Math.hypot(R.x - p.x, R.z - p.z), on = d < 62; for (const l of R.leaf) l.g.visible = on; if (d > 75 && R.broken) mend(R); if (!on) continue; R.pass = Math.max(0, (R.pass || 0) - dt); const o = R.broken || (d < 1.35 && !lock) || R.pass ? 1 : 0, was = R.open; R.open += Math.max(-dt * 3.4, Math.min(dt * 5, o - R.open)); R.shake = Math.max(0, R.shake - dt * 2.5); for (const l of R.leaf) l.m.rotation.y = l.k * R.open * 1.45 + Math.sin(R.shake * 60) * R.shake * .06; if ((was === 0 && R.open > 0) || (was > 0 && R.open === 0)) R.click = true; } }
export function mend(R) { R.broken = false; R.hp = 7; R.seg.on = true; }
