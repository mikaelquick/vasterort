import { noteBar, liftBars } from './racken.js';
import * as THREE from 'three';
import { andas } from './andas.js';
import MAP from '../data/map.json';
import { makeTextures, signTexture, rng, tex } from './textures.js';
import { logoTexture, SHOPS, LOGO } from './logos.js';
import { planRooms, gapsOf, buildRooms, nearFront, ROOMS, DOOR_H } from './rooms.js';
import { T, trenchLocal, trenchWorld, metroY, metroGaps, metroHoles, buildMetro, METRO } from './metro.js';
import { buildKlotter } from './klotter.js';
import { buildGrillen } from './grillen.js';
import { roofOf, roofEdge, ahlensGaps, buildPajala } from './pajala.js';
import { gangY, gangHoles, gangTaken, buildGang } from './gangen.js';
import { garY, garHoles, GARAGE, FRONT, BASE, buildGarage, garSigns, garGround, garGroundAt, garIsles } from './garage.js';
import { walkY, onRoad, buildGator, corners } from './gator.js';
import { solGround, buildSolgard } from './solgard.js';
import { SOL, SOLBASE, klarFacade, grandGround, driveGround, buildSolgrand } from './solgrand.js';
import { KOL, kolY, kolTaken, kolHole, buildKol } from './kolgrillen.js';
import { KAPPA, setBack, arkFront, arkSigns, arkGround, buildArkaden } from './arkaden.js';
import { parkTaken, parkPaved, parkGround, buildPark, planParkWays } from './park.js';
import { korY, korTaken, korHole, buildKor } from './kortunnel.js';
import { buildTorget, onStair, stairY, stairTaken, TRAPPAN, FONTANEN, TRAPP_Y, trappWall } from './torget.js';
import { buildVittplan, drawVittplan, wallTex, HUS as VHUS, NOROOF } from './vittplan.js';
import { aronssonGround, buildAronsson } from './aronsson.js';
import { buildTomas, drawTomas } from './tomas.js';
import { buildFaren } from './faren.js';
import { kirWorld, kirGround, BUSES, buildKirunaplan, buildLakarhus } from './kirunaplan.js';
import { kindAt, rowV, FOOD, buildSigns } from './fronts.js';
import { MCD, shutFront, mcdSigns, buildMcd } from './mcdonalds.js';
import { buildShades } from './shades.js';
import { buildVitrines } from './vitrines.js';
import { buildWindows } from './windows.js';
import { buildPaving } from './paving.js';
import { LANGA, HIGH, RUST, vittFacades, vittFace, buildVittangi } from './vittangi.js';
import { buildFoton } from './foton.js';
import { frame, liktFacades, liktFace, liktRoof, noRoof, liktBare, liktGround, liktSkip, DARKLAMPS, OLDLAMPS, LAMPTO, KTAK, liktSkin, streetLamps, buildLikt, buildLikt2 } from './likt.js';
import { buildMark, buildBands, buildCurb, slabbed, inSlabs, arcTex, slabTex, under, over, LAT } from './mark.js';
import { RUINS, planRuin, buildRuins } from './ruins.js';
import { KONTOR, HILL, backY, backHole, backGround, onHill, kontorFacade, buildBacken } from './backen.js';
import { inside, FENCE, HALLS } from './stangsel.js';
import { onOst, ostY, ostHole, ostGround, ostCut, ostSink, buildOster } from './oster.js';
import { onPit, onKir, onDeck, bracY, bracHoles, bracGround, bracCut, bracSink, buildBracke } from './bracke.js';
import { vag } from './bilvag.js';
import { plan, level, raise, feet, hillY, lift, sank } from './hojd.js';
import { solPaint, drawSol } from './solhojd.js';
import { thin, squares } from './latt.js';
import { drawLaga, tint } from './lagahus.js';
import { TAR, rim, buildTaken } from './taken.js';
import { addRoof, addTent, addTop, addSlope, overHead, roofCorners } from './rorelse.js';
import { planEntre, buildEntre, entreY, VITT } from './entre.js';
import { COOP, LOW, buildCoop, coopFacades, coopFront, coopRim, coopRoof, coopSigns } from './coophuset.js';
import { tegY } from './tegel.js';
import { bioY, buildBio } from './fontanen.js';
import { tjuY, gardGaps, buildTju } from './tjugosju.js';
import { buildGrimsta } from './grimsta.js';
import { onLan, lanY, lanEdge, lanFace, lanGround, lanSink, buildLan } from './langan.js';
import { HALLEN, TEGEL, GLAS, areY, areEdgeLine, areDeep, areGround, onAre, areTrees, sink, hallFacade, glasFacade, buildAre } from './arevagen.js';
import { hallGaps, hallSolid } from './hallen.js';
import { storeZone, storeY, storeHole, storeCollision, storeWorld, DOORS } from './store.js';

// the map has drawn the edge of Kfem's roof. The wall along Vittangigatan stands nine metres further in, with a broad pavement under the roof
{ const b = MAP.buildings.find(b => b.id === 63968); b.p.splice(7, 3, [120.8, 154.7], [72, 105.9]); planEntre(MAP); }
// the piece of the map that the town is sown and drawn on. How far you can walk is decided in stangsel.js
// the fourth fountain, between V-Grillen and the metro, half of it in under the glass roof: OpenStreetMap 8600519050, the satellite picture and a photograph of Mikael's. 9.5 m across from rim to rim, the pillar close up to it and four benches in a bow towards the grill: where they stand round it is worked out from the photograph, how far out from the satellite picture
const GRILLF = [4.8, -51, 4.6], GRILLP = [2.97, -56.03];
export const BOUNDS = { x0: -232, x1: 248, z0: -232, z1: 262, north: -256 };
export { trenchLocal, trenchWorld };
export function groundY(x, z, y = 0) { const e = entreY(x, z), g = marken(x, z, y); return e === null ? g : Math.max(e, g); }
function marken(x, z, y) { return x > -50 && x < 66 && z > -164 && z < -62 && storeZone(x, z, y) ? storeY(x, z, y) : onStair(x, z) ? stairY(x, z) : metroY(x, z, y) || gangY(x, z, y) || korY(x, z, y) || kolY(x, z) || garY(x, z, y) || backY(x, z) + areY(x, z) + lanY(x, z) + bracY(x, z) + ostY(x, z) + walkY(x, z) + hillY(x, z) + tegY(x, z) + bioY(x, z) + tjuY(x, z, y); }
let dug = false; // the walk under the street is dug when all else has its place, so that nothing in the town moves

// ---------------------------------------------------------------- collision (2D segments with a height range)
const CELL = 8, segGrid = new Map(), circGrid = new Map();
const key = (i, j) => i * 4096 + j;
const cellOf = v => Math.floor((v + 400) / CELL);
export function addSeg(ax, az, bx, bz, y0, y1, cam = true) {
  const s = { ax, az, bx, bz, y0, y1, cam, on: true };
  for (let i = cellOf(Math.min(ax, bx)); i <= cellOf(Math.max(ax, bx)); i++) for (let j = cellOf(Math.min(az, bz)); j <= cellOf(Math.max(az, bz)); j++) { const k = key(i, j); (segGrid.get(k) || segGrid.set(k, []).get(k)).push(s); }
  return s;
}
export function addCircle(x, z, r, h = 2, lo = false) { // lo: stands on the platforms, under the street
  const c = { x, z, r, h, lo };
  for (let i = cellOf(x - r); i <= cellOf(x + r); i++) for (let j = cellOf(z - r); j <= cellOf(z + r); j++) { const k = key(i, j); (circGrid.get(k) || circGrid.set(k, []).get(k)).push(c); }
  return c;
}
let knuff = 0; // how much he was pushed in all. Between two walls the pushes take each other out, and it looks as if there were room
export const trangt = (x, z, y, r) => { collide({ x, y, z }, r, false, 1); return knuff > .06; };
export function collide(p, r, wallsOnly, doors = 0, air = 0) { // air: how high over the ground, so that low things pass underneath; doors: 0 opens all, 1 is stopped by the doors of small rooms, 2 by sliding doors too
  let hit = false; knuff = 0;
  for (let it = 0; it < 2; it++) for (let i = cellOf(p.x - r); i <= cellOf(p.x + r); i++) for (let j = cellOf(p.z - r); j <= cellOf(p.z + r); j++) {
    for (const s of segGrid.get(key(i, j)) || []) {
      if (!s.on || (s.rack && !p.me) || (s.door && !(s.port ? doors : doors > 1)) || p.y + air + 1.2 < s.y0 || p.y + air + .3 > s.y1) continue;
      const dx = s.bx - s.ax, dz = s.bz - s.az, t = Math.max(0, Math.min(1, ((p.x - s.ax) * dx + (p.z - s.az) * dz) / (dx * dx + dz * dz)));
      const ex = p.x - s.ax - dx * t, ez = p.z - s.az - dz * t, d = Math.hypot(ex, ez);
      if (d < r && d > 1e-5) { p.x += ex / d * (r - d); p.z += ez / d * (r - d); knuff += r - d; hit = true; }
    }
    if (!wallsOnly) for (const c of circGrid.get(key(i, j)) || []) { if (c.lo !== p.y - sank(p.x, p.z) < -2 || ((air || p.high) && air + (p.high || 0) + .3 >= c.h)) continue; const ex = p.x - c.x, ez = p.z - c.z, d = Math.hypot(ex, ez), R = r + c.r; if (d < R && d > 1e-5) { p.x += ex / d * (R - d); p.z += ez / d * (R - d); knuff += R - d; hit = true; } }
  }
  return hit;
}
// a long way in one picture, on a slow computer or when it hiccups, is gone in pieces, so that nobody is past the middle of a wall before it is felt. The last piece is left for him who asks to collide
export function glida(p, X, Z, r, ...how) { const n = Math.ceil(Math.hypot(X, Z) / (r * .8)); for (let i = 1; i < n; i++) { p.x += X / n; p.z += Z / n; collide(p, r, ...how); } const k = Math.max(1, n); p.x += X / k; p.z += Z / k; }
export const allSegs = () => [...new Set([...segGrid.values()].flat())];
// the nearest wall to run on, exactly: how far off it is and which way it lies, whatever way it stands. y0 and y1: his feet and his hips. Doors count, but not those that stand open. (dx, dz) and turn: only those that go nearly the same way, so that he keeps to the wall he is on
export function nearWall(x, z, y0, y1, r, dx = 0, dz = 0, turn = 0) {
  let b = null, m = r; for (let i = cellOf(x - r); i <= cellOf(x + r); i++) for (let j = cellOf(z - r); j <= cellOf(z + r); j++) for (const s of segGrid.get(key(i, j)) || []) {
    if (!s.on || s.y0 > y0 + .5 || s.y1 < y1) continue; const ex = s.bx - s.ax, ez = s.bz - s.az, L = Math.hypot(ex, ez); if (L < .05 || Math.abs(ex * dx + ez * dz) < turn * L) continue; const t = Math.max(0, Math.min(1, ((x - s.ax) * ex + (z - s.az) * ez) / (L * L))), X = s.ax + ex * t - x, Z = s.az + ez * t - z, d = Math.hypot(X, Z); if (d < m && d > 1e-4) { m = d; b = { d, x: X / d, z: Z / d, s, end: t === 0 || t === 1 }; }
  } return b;
}
// somebody pushes him aside, but never through a wall: once past the middle of it he would be put right on the inside
export function shove(p, dx, dz) { const l = Math.hypot(dx, dz); if (l < 1e-5) return; const k = (l + .1) / l, y = p.y + 1; if (rayWalls(p.x, y, p.z, p.x + dx * k, y, p.z + dz * k) < 1) return; p.x += dx; p.z += dz; }
// fraction (0..1) along a ray where a wall is hit, 1 = clear
let stamp = 0;
export function rayWalls(ax, ay, az, bx, by, bz, camOnly = false) {
  const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz), n = Math.ceil(L / 3) + 1, w = L > 9 ? 0 : 1; let best = 1; stamp++;
  for (let k = 0; k <= n; k++) { const ci = cellOf(ax + dx * k / n), cj = cellOf(az + dz * k / n); for (let i = ci - w; i <= ci + w; i++) for (let j = cj - w; j <= cj + w; j++) { const cell = segGrid.get(key(i, j)); if (!cell || cell.q === stamp) continue; cell.q = stamp; for (const s of cell) {
    if (s.q === stamp) continue; s.q = stamp; if (!s.on || s.rack || (s.door && !(camOnly && s.port)) || (camOnly && !s.cam)) continue;
    const ex = s.bx - s.ax, ez = s.bz - s.az, D = dx * ez - dz * ex; if (Math.abs(D) < 1e-9) continue;
    const t = ((s.ax - ax) * ez - (s.az - az) * ex) / D, u = ((s.ax - ax) * dz - (s.az - az) * dx) / D;
    if (t > 1e-4 && t < best && u >= 0 && u <= 1) { const y = ay + (by - ay) * t; if (y > s.y0 && y < s.y1) best = t; }
  } } }
  return best;
}
export function inPoly(x, z, P) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
for (const b of MAP.buildings) { if (b.id === 77711) b.s = 'grek'; if (b.id === TEGEL) b.s = 'redbrick'; if (b.id === KAPPA) setBack(b); b.bb = [Math.min(...b.p.map(p => p[0])), Math.min(...b.p.map(p => p[1])), Math.max(...b.p.map(p => p[0])), Math.max(...b.p.map(p => p[1]))]; }
// the houses near a place, looked up in squares of sixteen metres
const HUS = new Map(), addHouse = b => { for (let i = Math.floor(b.bb[0] / 16); i <= Math.floor(b.bb[2] / 16); i++) for (let j = Math.floor(b.bb[1] / 16); j <= Math.floor(b.bb[3] / 16); j++) { const k = i * 4096 + j; (HUS.get(k) || HUS.set(k, []).get(k)).push(b); } }; MAP.buildings.forEach(addHouse);
export const inBuilding = (x, z) => { const l = HUS.get(Math.floor(x / 16) * 4096 + Math.floor(z / 16)); if (l) for (const b of l) if (x > b.bb[0] && x < b.bb[2] && z > b.bb[1] && z < b.bb[3] && inPoly(x, z, b.p)) return true; return false; };
export function isFree(x, z, r) {
  if ((dug ? !inside(x, z, 3) : x < BOUNDS.x0 + 3 || x > BOUNDS.x1 - 3 || z < BOUNDS.z0 + 3 || z > BOUNDS.z1 - 3) || inBuilding(x, z) || nearFront(x, z) || stairTaken(x, z) || (dug && (gangTaken(x, z) || korTaken(x, z) || kolTaken(x, z) || onPit(x, z, 1)))) return false; const [mt, ms] = trenchLocal(x, z); if (Math.abs(ms) < 10.5 && mt > T.open - 2 && mt < T.len + 2) return false; if (Math.abs(ms) < 4 && mt > T.a - 5 && mt < T.b + 5) return false;
  const p = { x, y: groundY(x, z), z }; collide(p, r); return Math.hypot(p.x - x, p.z - z) < .02;
}
export function place(x, z, r = 1) { // nearest free spot
  for (let R = 0; R < 40; R += .8) for (let a = 0, n = Math.max(1, R * 6 | 0); a < n; a++) { const X = x + Math.cos(a / n * 6.283) * R, Z = z + Math.sin(a / n * 6.283) * R; if (isFree(X, Z, r)) return [X, Z]; }
  return [x, z];
}

// ---------------------------------------------------------------- geometry batching
const F = Math.fround, NM = new THREE.Matrix3(), BOX = (g => ({ i: g.index.array, p: g.attributes.position.array, n: g.attributes.normal.array, u: g.attributes.uv.array }))(new THREE.BoxGeometry(1, 1, 1)); // one box, that all the others are made from
class Batch {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; }
  tri(a, b, c, ua, ub, uc, n, col) { this.p.push(...a, ...b, ...c); this.u.push(...ua, ...ub, ...uc); for (let i = 0; i < 3; i++) { this.n.push(...n); this.c.push(...col); } }
  quad(a, b, c, d, u0, v0, u1, v1, n, col = [1, 1, 1]) { this.tri(a, b, c, [u0, v0], [u1, v0], [u1, v1], n, col); this.tri(a, c, d, [u0, v0], [u1, v1], [u0, v1], n, col); }
  geom(g, m, col = [1, 1, 1], uv = 1) { const A = g.attributes; this.put(g.index?.array, A.position.array, A.normal.array, A.uv?.array, 1, 1, 1, m, col, uv); }
  // every corner straight into the lists, moved and turned on the way: no copies of the shape are made. I: which corners, or all of them in turn. w, h, d: how large
  put(I, P, N, U, w, h, d, m, col, uv) {
    const n = I ? I.length : P.length / 3, e = m && m.elements, k = e && NM.getNormalMatrix(m).elements, { p, n: q, u, c } = this, [r, g, b] = col;
    for (let i = 0; i < n; i++) {
      const j = I ? I[i] : i, x = F(P[j * 3] * w), y = F(P[j * 3 + 1] * h), z = F(P[j * 3 + 2] * d), X = N[j * 3], Y = N[j * 3 + 1], Z = N[j * 3 + 2];
      if (e) { const v = 1 / (e[3] * x + e[7] * y + e[11] * z + e[15]); p.push(F((e[0] * x + e[4] * y + e[8] * z + e[12]) * v), F((e[1] * x + e[5] * y + e[9] * z + e[13]) * v), F((e[2] * x + e[6] * y + e[10] * z + e[14]) * v)); const a = k[0] * X + k[3] * Y + k[6] * Z, f = k[1] * X + k[4] * Y + k[7] * Z, o = k[2] * X + k[5] * Y + k[8] * Z, l = 1 / (Math.sqrt(a * a + f * f + o * o) || 1); q.push(F(a * l), F(f * l), F(o * l)); } else { p.push(x, y, z); q.push(X, Y, Z); }
      if (U) u.push(U[j * 2] * uv, U[j * 2 + 1] * uv); else u.push(0, 0); c.push(r, g, b);
    }
  }
  box(x, y, z, w, h, d, ry = 0, col = [1, 1, 1], uv = 1, rx = 0, rz = 0) { const m = mat4(x, y, z, rx, ry, rz); if (this.stad && h < .15 && Math.min(w, d) < .7 && Math.max(w, d) > .5) noteBar(x, y, z, w, h, d, m); this.put(BOX.i, BOX.p, BOX.n, BOX.u, w, h, d, m, col, uv); }
  cyl(x, y, z, r0, r1, h, n = 7, col, rx = 0, ry = 0, rz = 0) { this.geom(new THREE.CylinderGeometry(r0, r1, h, n), mat4(x, y, z, rx, ry, rz), col, 1); }
  // some of its triangles as a batch of their own. The room is laid out at once: number by number it took most of a second when the town was built
  part(l) { const b = new Batch(); for (const [q, w] of [['p', 9], ['n', 9], ['c', 9], ['u', 6]]) { const a = this[q], f = new Float32Array(l.length * w); let o = 0; for (const t of l) for (let i = t * w, e = i + w; i < e; i++) f[o++] = a[i]; b[q] = f; } return b; }
  // the same thing cut into squares, so that what is behind you, and what throws no shadow here, is never sent to the graphics card
  tiles(mat, shadow = true, size = 160) {
    if (this.p.length < 60000) return [this.mesh(mat, shadow)]; // small things are cheaper in one go
    const T = new Map(); for (let i = 0; i < this.p.length; i += 9) { const k = Math.floor((this.p[i] + this.p[i + 3] + this.p[i + 6]) / 3 / size) * 1000 + Math.floor((this.p[i + 2] + this.p[i + 5] + this.p[i + 8]) / 3 / size); (T.get(k) || T.set(k, []).get(k)).push(i / 9); }
    const out = [...T.values()].map(l => this.part(l).mesh(mat, shadow)); this.p = this.n = this.u = this.c = null; return out;
  }
  // small things by themselves, in squares that are drawn only when you are near enough to see them (list: { m, x, z, r }). What is large stays as it is
  near(mat, shadow, list, all = false, cell = 110, edge = 1.5) {
    const big = [], T = new Map(), e2 = edge * edge, P = this.p, E = (a, b) => (P[a] - P[b]) ** 2 + (P[a + 1] - P[b + 1]) ** 2 + (P[a + 2] - P[b + 2]) ** 2;
    for (let i = 0; i < P.length; i += 9) { if (!all && Math.max(E(i, i + 3), E(i + 3, i + 6), E(i, i + 6)) > e2) { big.push(i / 9); continue; } const k = Math.floor(P[i] / cell) * 1000 + Math.floor(P[i + 2] / cell); let l = T.get(k); if (!l) T.set(k, l = []); l.push(i / 9); }
    for (const [k, l] of T) if (l.length < 600 && !all) { for (const t of l) big.push(t); T.delete(k); } // too little to be worth a call of its own
    const rest = this.part(big), parts = [...T.values()].map(l => this.part(l));
    this.p = this.n = this.u = this.c = null; const out = big.length ? rest.tiles(mat, shadow) : []; for (const b of parts) { const m = b.mesh(mat, shadow); m.geometry.computeBoundingSphere(); const s = m.geometry.boundingSphere; list.push({ m, x: s.center.x, z: s.center.z, r: s.radius }); out.push(m); } return out;
  }
  mesh(mat, shadow = true) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    { const a = g.attributes; this.p = a.position.array; this.n = a.normal.array; this.u = a.uv.array; this.c = a.color.array; } // finished: let go of the long lists it was built from, they weigh more than twice as much and used to stay for good
    const m = new THREE.Mesh(g, mat); m.castShadow = shadow; m.receiveShadow = true; m.matrixAutoUpdate = false; return m;
  }
}
const NOTOP = [GARAGE]; // it has a yard of its own up there
class Stad extends Batch { constructor() { super(); this.stad = 1; } } // what is drawn into the town at its true height, see racken.js
export const mat4 = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(s, s, s));

export async function buildWorld(scene) {
  const TX = await makeTextures(); await andas('bilder0'); const r = rng(1954), W = { small: [], bays: [], tex: TX, lamps: [], update: [], fountains: [], rings: [], map: MAP };
  const batches = {}, scrap = new Batch(); let mute = false; const B = k => mute ? scrap : batches[k] ||= new Stad(), ring = (...a) => { if (!mute) addCircle(...a); };
  const L = (map, o = {}) => new THREE.MeshLambertMaterial({ map, vertexColors: true, ...o });
  const byId = Object.fromEntries(MAP.buildings.map(b => [b.id, b]));

  // ---- buildings
  const SHOPWALLS = [63795, 63800, 77704, 77712, 77713, 77711, 21556, 63794, 68190, 63968, 14349, 77715, GARAGE];
  planRooms(MAP, SHOPWALLS, inPoly, inBuilding, (x, z) => { const [t, s] = trenchLocal(x, z); return !stairTaken(x, z) && x > BOUNDS.x0 + 6 && x < BOUNDS.x1 - 6 && z > BOUNDS.z0 + 6 && z < BOUNDS.z1 - 6 && !(t > T.open - 5 && t < T.len + 5 && Math.abs(s) < 11.7) && !(t > T.a - 6 && t < T.b + 6 && Math.abs(s) < 13.5); });
  plan(); level(MAP, ROOMS); for (const R of ROOMS) if (onPit(R.x + R.nx * 1.4, R.z + R.nz * 1.4) || (R.b === TEGEL && R.z > 200) /* over the bank down to Årevägen */) R.gone = true; // the street is dug away under this door, it would hang a storey up
  for (const R of ROOMS) if (!R.gone && R.kind === 'port' && inside(R.x + R.nx * 1.4, R.z + R.nz * 1.4) && !inside(R.x - R.nx * (R.d - .3), R.z - R.nz * (R.d - .3))) HALLS.push(R);
  // one face of a wall from a to b, leaving out the doorways
  let gaps = [], cuts = [];
  const face = (k, a, b, y0, y1, u0, v0, u1, v1, n, col, own) => { const gs = own || gaps; const l = Math.hypot(b[0] - a[0], b[1] - a[1]), at = t => [a[0] + (b[0] - a[0]) * t / l, a[1] + (b[1] - a[1]) * t / l], put = (t0, t1, y, Y = y1) => { if (t1 - t0 < .01 || y >= Y) return; const p = at(t0), q = at(t1), U = t => u1 + (u0 - u1) * t / l; B(k).quad([q[0], y, q[1]], [p[0], y, p[1]], [p[0], Y, p[1]], [q[0], Y, q[1]], U(t1), v0 + (v1 - v0) * (y - y0) / (y1 - y0), U(t0), v0 + (v1 - v0) * (Y - y0) / (y1 - y0), n, col); }; let t = 0; if (y0 < DOOR_H) for (const [g0, g1, lo, hi] of cuts.length ? [...gs, ...cuts].sort((a, b) => a[0] - b[0]) : gs) { put(t, g0, y0); if (lo) put(g0, g1, y0, lo); put(g0, g1, hi || DOOR_H); t = g1; } put(t, l, y0); };
  const wall = (k, a, b, y0, y1, bay, fh, style, col) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / len, 0, -(b[0] - a[0]) / len], f = Math.max(1, Math.round((y1 - y0) / fh)), c = Math.max(1, Math.round(len / bay));
    const o = style === 'kfem' ? 0 : (r() * 4 | 0) / 4, ov = style === 'kfem' ? 0 : (r() * 4 | 0) / 4;
    // short walls get blank plaster so windows are never squeezed
    if (len < 1.7 && style !== 'plain') { B(k).quad([b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], .01, 0, .03, f / 4, n, col); return; }
    face(k, a, b, y0, y1, o, ov, o + c / 4, ov + f / 4, n, col); W.bays.push({ k, a, b, y0, f, c, o, ov, n, fh: (y1 - y0) / f });
  };
  const flat = (k, P, y, uv, col = [1, 1, 1], up = 1) => { const V = P.map(p => new THREE.Vector2(p[0], p[1])); for (const t of THREE.ShapeUtils.triangulateShape(V, [])) { let [a, b, c] = t.map(i => P[i]); const s = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (s * up > 0) [b, c] = [c, b]; B(k).tri([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [a[0] * uv, a[1] * uv], [b[0] * uv, b[1] * uv], [c[0] * uv, c[1] * uv], [0, up, 0], col); } };
  const inset = (P, d) => P.map((p, i) => { const a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length], n1 = nrm(a, p), n2 = nrm(p, b); let k = 1 + n1[0] * n2[0] + n1[1] * n2[1]; k = Math.max(k, .35); return [p[0] - (n1[0] + n2[0]) / k * d, p[1] - (n1[1] + n2[1]) / k * d]; });
  const nrm = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; };
  const hip = (P, y, d, h, k = 'rooftile') => { const O = inset(P, -.5), Q = inset(P, d); P.forEach((_, i) => { const j = (i + 1) % P.length, a = O[i], b = O[j], c = Q[j], e = Q[i], n = nrm(a, b), l = Math.hypot(b[0] - a[0], b[1] - a[1]), s = Math.hypot(d, h); B(k).quad([b[0], y - .15, b[1]], [a[0], y - .15, a[1]], [e[0], y + h, e[1]], [c[0], y + h, c[1]], 0, 0, l / 3, s / 3, [n[0] * h / s, d / s, n[1] * h / s]); }); flat(k, Q, y + h, .3); };

  W.facades = TX.facades; byId[GLAS].h = 1.7; byId[70670].h = 16; for (const id of [73759, 77710, 68146]) byId[id].h = 28; for (const id of [14043, 14052]) byId[id].h = 36.4; byId[KONTOR].h = 11.4; byId[KONTOR].tile = false; byId[42179].h = 36; TX.facades.kontor = kontorFacade(); TX.facades.hallen = hallFacade(); TX.facades.glas = glasFacade(); TX.facades.klar = klarFacade(); Object.assign(TX.facades, liktFacades()); byId[HALLEN].h = 7.2; byId[COOP].h = LOW; Object.assign(TX.facades, coopFacades()); byId[GLAS].tile = false; for (const id in HIGH) byId[id].h = HIGH[id]; Object.assign(TX.facades, vittFacades());
  for (const id of SOL) byId[id].s = 'towersol'; for (const id of [14035, 14036, 14038]) byId[id].s = 'towerochre'; for (const id of [30394, 30404, 30411, 30440]) Object.assign(byId[id], { s: 'flats', tile: false, h: 12.4 }); // round Solursparken, after the picture taken there in 2019
  const plans = [], SB = 63794;
  for (const b of MAP.buildings) {
    const ruin = RUINS[b.id] && planRuin(b.p, 0, b.h, RUINS[b.id]); if (ruin) plans.push({ ...ruin, style: 'f_' + b.s, tint: i => tint(b.id, i), skin: (i, len) => liktSkin(b.id, i, len) });
    const P = b.p, k = 'f_' + b.s, shop = ['shop', 'shopflats', 'cinema', 'tbana', 'cream', 'grek', 'bronze'].includes(b.s), y00 = shop ? 3.8 : 0;
    const per = P.reduce((s, p, i) => s + Math.hypot(p[0] - P[(i + 1) % P.length][0], p[1] - P[(i + 1) % P.length][1]), 0), area = Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2);
    P.forEach((a, i) => {
      const q = P[(i + 1) % P.length], len = Math.hypot(q[0] - a[0], q[1] - a[1]), n = nrm(a, q), y0 = b.id === GARAGE ? BASE : b.s === 'towersol' ? SOLBASE : y00, blind = b.id === FONTANEN && i !== 1 && i !== 2; // only the front of Fontänen has windows
      let segs; const gap = b.id === 77704 && DOORS[i], at = t => [a[0] + (q[0] - a[0]) * t / len, a[1] + (q[1] - a[1]) * t / len];
      if (gap) { addSeg(...a, ...at(gap[0]), -.5, b.h); addSeg(...at(gap[1]), ...q, -.5, b.h); addSeg(...at(gap[0]), ...at(gap[1]), 3.1, b.h); for (const [t0, t1] of coopFront(i, len, [[0, gap[0]], [gap[1], len]])) { const u = at(t0), v = at(t1), c = Math.max(1, Math.round((t1 - t0) / 4)); B('shopfront').quad([v[0], 0, v[1]], [u[0], 0, u[1]], [u[0], 3.8, u[1]], [v[0], 3.8, v[1]], .25, rowV(FOOD)[0], .25 + c / 8, rowV(FOOD)[1], [n[0], 0, n[1]]); } const u = at(gap[0]), v = at(gap[1]); B('concrete').quad([v[0], 3.1, v[1]], [u[0], 3.1, u[1]], [u[0], 3.8, u[1]], [v[0], 3.8, v[1]], 0, 0, 1, .2, [n[0], 0, n[1]], [.2, .2, .22]); }
      else if (b.id === GARAGE && i >= FRONT - 1) { gaps = []; addSeg(...a, ...q, BASE - .6, b.h); } // the ground floor is built in garage.js
      else { gaps = b.id === METRO ? [...gapsOf(b.id, i), ...metroGaps(i, len)].sort((a, b) => a[0] - b[0]) : b.id === HALLEN ? [...gapsOf(b.id, i), ...hallGaps(i)] : b.id === LANGA ? [...gapsOf(b.id, i), ...gardGaps(i)].sort((a, b) => a[0] - b[0]) : gapsOf(b.id, i); segs = []; let t = 0; for (const [g0, g1] of gaps) { if (g0 > t) segs.push([t, g0, addSeg(...at(t), ...at(g0), -.5, b.h)]); addSeg(...at(g0), ...at(g1), DOOR_H, b.h); t = g1; } if (t < len - .01) segs.push([t, len, addSeg(...at(t), ...q, -.5, b.h)]); }
      gaps = (gaps.length || b.id === 63795 || b.id === FONTANEN) && b.id !== LANGA && ROOMS.some(R => R.b === b.id && (R.i === i || R.also?.[0] === i) && R.logo) ? [...gapsOf(b.id, i, true), ...(b.id === METRO ? metroGaps(i, len) : [])].sort((a, b) => a[0] - b[0]) : gaps;
      if (blind) { r(); face('churchbrick', a, q, 0, b.h, 0, 0, len / 3, b.h / 3, [n[0], 0, n[1]]); }
      if (shop && !blind) {
        const c = Math.max(1, Math.round(len / 4)), o = (r() * 8 | 0) / 8; if (!gap && !(b.id === COOP && i === 2)) (W.fronts ||= []).push({ id: b.id, i, a, q, n, c, o, gaps, segs });
        const under = b.id === COOP ? coopRoof(i, len) : b.id === VHUS && NOROOF.includes(i) || noRoof(b.id, i) ? null : b.id === VHUS && i === 0 ? [len - 4, len] /* the hill along the stairs is soon as high as the canopy */ : [0, len]; if ((len > 7 || b.s === 'tbana') && under) { const [A, Z] = [at(under[0]), at(under[1])], R = liktRoof(b.id, i) || roofOf(b.id, i), d = b.s === 'tbana' ? 4 : R.d, m = b.s === 'tbana' ? 'metal' : R.m; addRoof(b.id, i, A, Z, n, d); for (const up of [1, -1]) flat(m, [A, Z, [Z[0] + n[0] * d, Z[1] + n[1] * d], [A[0] + n[0] * d, A[1] + n[1] * d]], 3.75 + up * .06, .25, [1, 1, 1], up);
          if (b.s !== 'tbana') roofEdge(B, R, A, Z, n, under[1] - under[0]); else B('concrete').box((a[0] + q[0]) / 2 + n[0] * d, 3.75, (a[1] + q[1]) / 2 + n[1] * d, len, .22, .12, -Math.atan2(q[1] - a[1], q[0] - a[0]), [.35, .3, .28]); }
      }
      if (b.s === 'towersol' && !(b.id === GARAGE && i >= FRONT - 1)) face('solbase', a, q, 0, y0, 0, 0, len / 3, 1, [n[0], 0, n[1]]);
      if (b.s === 'church') { const c = len / 3; B('churchbrick').quad([q[0], 0, q[1]], [a[0], 0, a[1]], [a[0], b.h, a[1]], [q[0], b.h, q[1]], 0, 0, c, b.h / 3, [n[0], 0, n[1]]); }
      else if (b.s === 'pink') B('pinkwall').quad([q[0], 0, q[1]], [a[0], 0, a[1]], [a[0], b.h + (i % 2 ? 0 : 3), a[1]], [q[0], b.h + (i % 2 ? 3 : 0), q[1]], 0, 0, len / 3, 4, [n[0], 0, n[1]]);
      else if (b.s === 'log') B('planks').quad([q[0], 0, q[1]], [a[0], 0, a[1]], [a[0], b.h, a[1]], [q[0], b.h, q[1]], 0, 0, len / 2.4, b.h / 2.4, [n[0], 0, n[1]]);
      else if (b.s === 'kfem' && i === 6) { // towards Årevägen it is shut, white glass from the pavement up with one steel door, and shop windows only in the last corner (Street View 2019 and July 2026)
        const N = [n[0], 0, n[1]], g = len - 18, C = at(g), w = g / 14, v = .336, ry = -Math.atan2(q[1] - a[1], q[0] - a[0]), out = (t, d) => { const [x, z] = at(t); return [x + n[0] * d, z + n[1] * d]; }, box = (k, t, y, d, W, H, D, c) => { const [x, z] = out(t, d); B(k).box(x, y, z, W, H, D, ry, c); };
        face('f_kfem', C, q, 0, b.h, 0, 0, 1.2, 1, N); face('f_kfem', a, C, -2.7, b.h * v, 0, v, w, .58, N); face('f_kfem', a, C, b.h * v, b.h, 0, v, w, 1, N); for (let t = 1; t < g; t += 2) box('dark', t, .16 + vag(...out(t, .5)), .02, 2, .5, .06, [.5, .5, .6]); const dt = 22 - VITT, D = vag(...out(dt, .5));
        box('dark', dt, 1.3 + D, .03, 3, 2.6, .08, [.5, .52, .6]); for (const s of [-.62, .62]) { box('metal', dt + s, 1.2 + D, .07, 1.16, 2.3, .06, [.62, .64, .7]); box('dark', dt + s * .25, 1.1 + D, .12, .05, .26, .05, [.4, .4, .45]); } }
      else if (b.s === 'kfem' && i > 2 && i < 6) ; // entre.js
      else if (b.s === 'kfem') face(i > 0 && i < 6 ? 'f_kfemdark' : 'f_kfem', a, q, 0, b.h, 0, 0, len > 7 ? Math.max(1, Math.round(len / 2.8)) / 5 : len / 14, 1, [n[0], 0, n[1]]);
      else if (b.id === COOP) { r(); r(); } // coophuset.js
      else if (b.id === SB && i < 3) { r(); r(); } // the tall house stands here
      else if (liktFace(face, b, i, a, q, n, len, ruin ? ruin.low : b.h)) { r(); r(); }
      else if (b.id === KONTOR) { r(); r(); face('f_kontor', a, q, 0, b.h, 0, 0, len / 27, 1, [n[0], 0, n[1]]); }
      else if (b.id === HALLEN) { r(); r(); face('f_hallen', a, q, 0, b.h, 0, 0, len / 32, 1, [n[0], 0, n[1]]); }
      else if (b.id === 77712 && (i === 4 || i === 5)) { r(); r(); face('f_klar', a, q, y0, b.h, 0, 0, Math.round(len / 2) / 6, 1, [n[0], 0, n[1]]); }
      else if (b.id === GLAS) { r(); r(); face('f_glas', a, q, 0, b.h, 0, 0, len / 12, 1, [n[0], 0, n[1]]); }
      else if (b.id === TRAPPAN) { r(); r(); const [m, vs, us, c] = trappWall(i); face(m, a, q, 0, TRAPP_Y, 0, 0, c ? len / us : Math.max(1, Math.round(len / 1.75)) / 8, TRAPP_Y / vs, [n[0], 0, n[1]], c); }
      else if (b.id === FONTANEN) { r(); r(); if (!blind) { B('mosaic').quad([q[0], y0, q[1]], [a[0], y0, a[1]], [a[0], b.h, a[1]], [q[0], b.h, q[1]], 0, 0, len / 2, 2.6, [n[0], 0, n[1]]); B('dark').box((a[0] + q[0]) / 2 + n[0] * .3, b.h - .35, (a[1] + q[1]) / 2 + n[1] * .3, len + .5, 1.3, .8, -Math.atan2(q[1] - a[1], q[0] - a[0]), [1.2, 1.1, 1.1], 1); } }
      else if (HIGH[b.id]) { r(); r(); vittFace(face, b, i, a, q, n, len, gaps); }
      else if (lanFace(b.id, i)) { const [k, n] = lanFace(b.id, i); wall(k, a, q, -b.h / 3 * n, b.h, 3.4, 3.1); }
      else wall('f_' + (b.s === 'shopflats' ? 'white' : b.s), a, q, y0, ruin ? ruin.low : b.h, 3.4, ['shop', 'cream', 'grek', 'bronze', 'tbana', 'cinema'].includes(b.s) ? 5.2 : 3.1, undefined, tint(b.id, i));
    });
    if (ruin) continue;
    if (b.tile) hip(P, b.h, Math.min(5, 2 * area / per * .46), b.s === 'log' ? 1.9 : 2.8, b.s === 'log' ? 'planks' : b.id === 83854 ? 'teal' /* the nursery school behind the long house has a green roof */ : 'rooftile');
    else if (b.id !== TRAPPAN) { if (b.h < 12 && !NOTOP.includes(b.id)) addTop(b.id, P, b.h); flat('rooftar', P, b.h - .3, .2, TAR[b.id] || [1, 1, 1]); P.forEach((a, i) => { const q = P[(i + 1) % P.length], len = Math.hypot(q[0] - a[0], q[1] - a[1]); const [o0, o1] = b.id === COOP ? coopRim(i, len) : [0, len], f = (o0 + o1) / 2 / len; if (o1 - o0 > .8) B('concrete').box(a[0] + (q[0] - a[0]) * f, b.h, a[1] + (q[1] - a[1]) * f, o1 - o0 + .3, .35, .4, -Math.atan2(q[1] - a[1], q[0] - a[0]), rim(b.id)); }); }
    if (b.s.startsWith('tower') && b.h > 25) { const cx = P.reduce((s, p) => s + p[0], 0) / P.length, cz = P.reduce((s, p) => s + p[1], 0) / P.length; B('concrete').box(cx, b.h + 1.4, cz, 6, 3, 5, .78, [.6, .55, .5]); B('concrete').box(cx + 1, b.h + 5, cz, .12, 6, .12, 0, [.2, .2, .2]); }
  }
  await andas();
  // the grey house of five floors that rises out of the back of the shops along Vännäsgången, with its name on the gable
  { const p = byId[SB].p, d = [(p[3][0] - p[1][0]), (p[3][1] - p[1][1])], Q = [p[0], p[1], p[3], [p[0][0] + d[0], p[0][1] + d[1]]], y1 = 17.5, ang = -Math.atan2(p[1][1] - p[0][1], p[1][0] - p[0][0]), cx = (Q[0][0] + Q[2][0]) / 2, cz = (Q[0][1] + Q[2][1]) / 2; gaps = []; Q.forEach((a, i) => { const b = Q[(i + 1) % 4], n = nrm(a, b), l = Math.hypot(b[0] - a[0], b[1] - a[1]); addSeg(...a, ...b, 9.2, y1); face('f_sb', a, b, i === 2 ? 9.5 : 3.8, y1, 0, 0, Math.round(l / 2.9) / 4, (i === 2 ? 2 : 4) / 4, [n[0], 0, n[1]]); B('concrete').box((a[0] + b[0]) / 2, y1, (a[1] + b[1]) / 2, l + .3, .35, .4, -Math.atan2(b[1] - a[1], b[0] - a[0]), [.5, .48, .46]); }); flat('rooftar', Q, y1 - .1, .2); B('concrete').box(cx, y1 + 1.4, cz, 44, 2.8, 5, ang, [.95, .94, .92]); for (const k of [-9, 4, 15]) B('metal').box(cx + Math.cos(ang) * k, y1 + 3.2, cz - Math.sin(ang) * k, 2.4, 1, 2, ang, [.8, .8, .84]); B('dark').box(cx, y1 + 5.6, cz, .1, 6, .1, 0); for (const y of [6.6, 7.6, 8.4]) B('dark').box(cx, y1 + y - .2, cz, 1.8, .05, .05, ang + y); }
  roofCorners((p, R) => { const m = byId[R.id].s === 'tbana' ? 'metal' : (liktRoof(R.id, R.i) || roofOf(R.id, R.i)).m; for (const up of [1, -1]) flat(m, p, 3.75 + up * .06, .25, [1, 1, 1], up); for (const [a, q] of [[p[1], p[2]], [p[2], p[3]]]) B('concrete').box((a[0] + q[0]) / 2, 3.8, (a[1] + q[1]) / 2, Math.hypot(q[0] - a[0], q[1] - a[1]) + .1, .26, .12, -Math.atan2(q[1] - a[1], q[0] - a[0]), [.2, .2, .24]); });
  gaps = []; buildCoop(byId[COOP].p, { B, face, flat, nrm, addSeg }); buildTaken(B, byId, addSeg);
  // tower block on top of the bank building beside Fontänen
  { const c = [-60, 47], q = [[-10, 0], [0, -10], [9, 0], [0, 10]].map(p => [c[0] + p[0], c[1] + p[1]]); let a = q; const s = a.reduce((v, p, i) => { const n = a[(i + 1) % 4]; return v + p[0] * n[1] - n[0] * p[1]; }, 0); if (s < 0) a = a.reverse(); const u = planRuin(a, 7.6, 37, RUINS.square); plans.push({ ...u, style: 'f_tower' }); a.forEach((p, i) => addSeg(...p, ...a[(i + 1) % 4], 7.2, u.low)); a.forEach((p, i) => wall('f_tower', p, a[(i + 1) % 4], 7.6, u.low, 3.4, 3.1)); }
  await andas();
  // Åhlénshuset towards the square: two teak boxes with a balcony between them
  { const O = [-31.6, 2.3], U = [.714, .7], V = [.698, -.717], at = (u, v) => [O[0] + U[0] * u + V[0] * v, O[1] + U[1] * u + V[1] * v];
    const teak = (c) => { let P = c.map(([u, v, h]) => [...at(u, v), h]); if (P.reduce((s, p, i) => { const q = P[(i + 1) % 4]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) < 0) P.reverse(); P.forEach((a, i) => { const b = P[(i + 1) % 4], n = nrm(a, b), l = Math.hypot(b[0] - a[0], b[1] - a[1]); B('f_teak').quad([b[0], 3.85, b[1]], [a[0], 3.85, a[1]], [a[0], a[2], a[1]], [b[0], b[2], b[1]], 0, 0, Math.max(1, Math.round(l / 1.75)) / 8, 1, [n[0], 0, n[1]]); B('concrete').box((a[0] + b[0]) / 2, (a[2] + b[2]) / 2 + .08, (a[1] + b[1]) / 2, l + .1, .2, .25, -Math.atan2(b[1] - a[1], b[0] - a[0]), [.9, .88, .84], 1, 0, Math.atan2(b[2] - a[2], l)); addSeg(a[0], a[1], b[0], b[1], 3.9, Math.min(a[2], b[2]) - .05); }); addSlope('teak', P);
      const [p, q, r2, s] = P.map(p => [p[0], p[2], p[1]]), uv = [0, 0]; for (const [a, b, c2] of [[p, r2, q], [p, s, r2]]) B('rooftar').tri(a, b, c2, uv, [3, 0], [3, 3], [0, 1, 0], [1, 1, 1]); };
    teak([[-2.2, -2.2, 11.2], [17, -2.2, 10.4], [17, 19, 9.5], [-2.2, 19, 9.7]]); teak([[35, -2.2, 10.2], [44, -2.2, 10.6], [44, 8, 10], [35, 8, 10]]);
    const ang = -Math.atan2(U[1], U[0]), [bx, bz] = at(26, -1.1), [rx, rz] = at(26, -2.1); B('concrete').box(bx, 3.95, bz, 18, .25, 2.3, ang, [1.1, 1.08, 1]); B('dark').box(rx, 5.05, rz, 18, .07, .07, ang); for (let u = 17.4; u < 35; u += .6) { const [x, z] = at(u, -2.1); B('dark').box(x, 4.55, z, .04, 1, .04, ang); }
    B('concrete').box(bx, 9.1, bz, 18, .16, 3.2, ang, [1.25, 1.22, 1.12]); for (let u = 18; u < 35; u += 1.7) { const [x, z] = at(u, -1.1); B('dark').box(x, 8.95, z, .12, .14, 3, ang); }
    // lattice mast with the red neon sign
    const [mx, mz] = at(27, 13); for (const [a, b] of [[-.9, -.6], [.9, -.6], [-.9, .6], [.9, .6]]) B('metal').box(mx + a, 13.5, mz + b, .14, 10, .14, 0, [.8, .84, .9]); for (let y = 9; y < 18; y += 1.8) for (const b of [-.6, .6]) for (const s of [-1, 1]) B('metal').box(mx, y + .9, mz + b, .08, 2.5, .08, 0, [.8, .84, .9], 1, 0, s * .78); W.mast = [mx, mz]; }
  await andas();
  // Kfem's red floating roof
  { const o = KTAK, wedge = (P, up, dn) => { const T = P.map((p, i) => [p[0], up[i], p[1]]), D = P.map((p, i) => [p[0], dn[i], p[1]]), t = p => [p[0] * .25, p[2] * .25], tri = (a, b, c, u) => { if (((b[0] - a[0]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[0] - a[0])) * u > 0) [b, c] = [c, b]; B('redglass').tri(a, b, c, t(a), t(b), t(c), [0, u, 0], [1, 1, 1]); }; for (let i = 1; i + 1 < P.length; i++) { tri(T[0], T[i], T[i + 1], 1); tri(D[0], D[i], D[i + 1], -1); }
      const m = [0, 1].map(k => P.reduce((s, p) => s + p[k], 0) / P.length); P.forEach((p, i) => { const j = (i + 1) % P.length, q = P[j]; let n = nrm(p, q), a = i, b = j; if ((p[0] - m[0]) * n[0] + (p[1] - m[1]) * n[1] < 0) { n = n.map(v => -v); [a, b] = [j, i]; } const l = Math.hypot(q[0] - p[0], q[1] - p[1]) / 4; B('redglass').tri(D[b], D[a], T[a], [0, 0], [l, 0], [l, .3], [n[0], 0, n[1]], [1, 1, 1]); B('redglass').tri(D[b], T[a], T[b], [0, 0], [l, .3], [0, .3], [n[0], 0, n[1]], [1, 1, 1]); }); };
    wedge(o, [16, 16, 14.3, 13.6], [15.2, 13.7, 12.6, 12.6]); /* high towards the square, low at the crossing (Street View July 2026) */ wedge([[116.4, 165.6], [118, 157.5], [172.3, 99.3], [173.6, 100.6], [126.4, 156.2]], [13.6, 14.3, 14.3, 14.2, 13.7], [12.6, 12.8, 13.7, 13.7, 12.9]); /* and out over the street on the other side */ { const e = [[80.8, 97.8], [77.9, 94.9], [123.3, 48.6], [126.6, 50.2]]; for (const u of [1, -1]) flat('redglass', e, 10.4 + u * .12, .25, [1, 1, 1], u); B('redglass').box((e[1][0] + e[2][0]) / 2, 10.4, (e[1][1] + e[2][1]) / 2, 64.8, .5, .16, -Math.atan2(e[2][1] - e[1][1], e[2][0] - e[1][0])); } }
  await andas();
  let roofAt; // the two beams of the glass roof on either side of a spot, for the pillar that carries them
  // glass roof over Pajalagatan: its true outline (OpenStreetMap 25336), 14 m up as in the city's plan. Where the map lets it in over the corner of Hemköp it stops at the wall instead
  { const P = [[-10.2, -88.6], [-12.7, -86], [-22.7, -75.9], [-11.8, -65.3], [11.6, -42.1], [76.3, 21.5], [90.2, 35.2], [107.3, 17.8], [93.1, 3.9], [25.5, -62.6], [21.5, -66.5], [17, -62.3]], Y = 14, a = [11.6, -42.1], b = [76.3, 21.5], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l, rot = -Math.atan2(uz, ux), col = [.75, .72, .62], at = (t, s) => [a[0] + ux * t + uz * s, a[1] + uz * t - ux * s], Q = P.map(p => [(p[0] - a[0]) * ux + (p[1] - a[1]) * uz, (p[0] - a[0]) * uz - (p[1] - a[1]) * ux]);
    const bars = (i, step, off, f) => { const j = 1 - i, v = Q.map(q => q[i]); for (let c = Math.min(...v) + off; c < Math.max(...v); c += step) { const h = []; Q.forEach((p, k) => { const q = Q[(k + 1) % Q.length]; if (p[i] > c !== q[i] > c) h.push(p[j] + (q[j] - p[j]) * (c - p[i]) / (q[i] - p[i])); }); h.sort((a, b) => a - b); for (let k = 0; k + 1 < h.length; k += 2) f(c, (h[k] + h[k + 1]) / 2, h[k + 1] - h[k]); } };
    bars(0, 4.2, 1, (t, s, d) => { const [x, z] = at(t, s); B('concrete').box(x, Y - .3, z, .2, .4, d, rot, col); }); bars(1, 3.1, .8, (s, t, d) => { const [x, z] = at(t, s); B('concrete').box(x, Y - .18, z, d, .14, .14, rot, col); });
    P.forEach((p, i) => { const q = P[(i + 1) % P.length]; B('concrete').box((p[0] + q[0]) / 2, Y - .2, (p[1] + q[1]) / 2, Math.hypot(q[0] - p[0], q[1] - p[1]), .45, .16, -Math.atan2(q[1] - p[1], q[0] - p[0]), col); });
    for (let t = 3; t < l; t += 12) { const [x, z] = at(t, -.7); B('concrete').box(x, (8.6 + Y) / 2, z, .22, Y - 8.6, .22, rot, col); } // it stands on the roofs on both sides
    { const c = [24.9, -56.1], d = [87.3, 3.4], m = Math.hypot(d[0] - c[0], d[1] - c[1]), vx = (d[0] - c[0]) / m, vz = (d[1] - c[1]) / m; for (let t = 4; t < m; t += 12) B('concrete').box(c[0] + vx * t + vz * .7, (8.6 + Y) / 2, c[1] + vz * t - vx * .7, .22, Y - 8.6, .22, rot, col); }
    W.glass = { P, Y }; roofAt = (x, z) => { const T = (x - a[0]) * ux + (z - a[1]) * uz, s = (x - a[0]) * uz - (z - a[1]) * ux, t0 = Math.min(...Q.map(q => q[0])) + 1, i = Math.floor((T - t0) / 4.2); return { at, s, T, rot, t: [t0 + i * 4.2, t0 + i * 4.2 + 4.2] }; }; flat('awning', P, Y, .2, [1, 1, 1], -1); }

  await andas('hus');
  // ---- ground: a splat map picks asphalt, cobbles, dead grass and dust
  const S = 2048, G = 680, cvs = document.createElement('canvas'); cvs.width = cvs.height = S; const g = cvs.getContext('2d', { willReadFrequently: true });
  // the whole picture read once, then asked point by point
  const reader = g => { const d = g.getImageData(0, 0, S, S).data; return (x, z) => { const i = ~~px(x), j = ~~px(z), k = (j * S + i) * 4; return i < 0 || j < 0 || i >= S || j >= S ? [0, 0, 0, 0] : [d[k], d[k + 1], d[k + 2], d[k + 3]]; }; };
  const px = v => (v + G / 2) / G * S, path = P => { g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](px(p[0]), px(p[1]))); };
  /* painted twice: g as it has always been, for what grows and lies about (the order of the dice hangs on it), and g2 for the eye */
  const top = document.createElement('canvas'); top.width = top.height = S; const g2 = top.getContext('2d', { willReadFrequently: true });
  const both = [[g, 0], [g2, 1]]; for (const [g, real] of both) { const path = P => { g.beginPath(); P.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](px(p[0]), px(p[1]))); }, area = (c, P) => { g.fillStyle = c; path(P); g.closePath(); g.fill(); };
  g.fillStyle = '#803000'; g.fillRect(0, 0, S, S); g.lineJoin = g.lineCap = 'round'; if (real) under(area, (c, P, w) => { g.strokeStyle = c; g.lineWidth = w / G * S; path(P); g.closePath(); g.stroke(); }, MAP.buildings.map(b => b.p), FENCE);
  for (const p of MAP.green) { path(p.p); g.closePath(); g.fillStyle = '#ff0000'; g.fill(); }
  for (const p of MAP.plaza) { path(p); g.closePath(); g.fillStyle = '#0000ff'; g.fill(); }
  for (const k of ['path', 'park', 'ped', 'road']) for (const q of MAP.roads) if (q.k === k) { path(q.p); g.strokeStyle = g.fillStyle = k === 'ped' ? '#0000ff' : k === 'path' ? '#000000' : '#00ff00'; if (q.c) { g.closePath(); g.fill(); } else { g.lineWidth = q.w / G * S; g.stroke(); } }
  await andas();
  // torget and Kirunaplan are always cobbled
  g.fillStyle = '#0000ff'; path([[-95, -45], [-60, -85], [-20, -40], [45, 60], [60, 108], [30, 102], [-45, 34], [-52, 14], [-78, -12]]); g.fill();
  for (const ground of [kirGround, garGround, backGround, areGround, bracGround, ostGround]) ground((c, P) => { g.fillStyle = c; path(P); g.closePath(); g.fill(); });
  if (real) { aronssonGround(area); grandGround(area); solPaint(area); solGround((c, P) => area(c, P)); liktGround(area); over(area); area('#0000ff', KOL.lot); /* the parking on Vällingbyplan is small stones, not grass */ driveGround(area); lanGround(area); corners(g, px, G / S); } }
  const splat = new THREE.CanvasTexture(top); splat.flipY = false; splat.minFilter = splat.magFilter = THREE.LinearFilter; splat.generateMipmaps = false;
  const gm = new THREE.MeshLambertMaterial({ map: TX.asphalt });
  gm.onBeforeCompile = s => {
    W.ground = s.uniforms; Object.assign(s.uniforms, { tS: { value: splat }, tG: { value: TX.grass }, tC: { value: arcTex() }, tO: { value: TX.cobble }, tD: { value: TX.dust }, tP: { value: slabTex() } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = position.xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vW; uniform sampler2D tS,tG,tC,tD,tO,tP;
      float hh(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} float nn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}`)
      .replace('#include <map_fragment>', `
      vec3 s = texture2D(tS, vW/${G.toFixed(1)}+.5).rgb; float n = nn(vW*.9)*.5+nn(vW*2.7)*.3+nn(vW*.13)*.5;
      /* only what shows here is read. In patches the picture is turned round, so that nobody sees it repeat */
      vec2 X = dFdx(vW), Y = dFdy(vW), w2 = vec2(vW.y, -vW.x)*.73 + 3.7, X2 = vec2(X.y, -X.x)*.73, Y2 = vec2(Y.y, -Y.x)*.73; float alt = smoothstep(.47,.53, nn(vW*.16+31.));
      float kb = smoothstep(.4,.6,s.b), kg = smoothstep(.47,.53,s.r + (n-.65)*.5), ka = smoothstep(.45,.55,s.g), ks = smoothstep(.55,.7,min(s.g,s.b)), kd = smoothstep(.84,.9,n)*(1.-.7*max(s.b,s.g)); vec3 a = vec3(0.), gr = a, co = a, du = a;
      if (kd > 0. || (ka < 1. && kb < 1. && kg < 1.)) du = textureGrad(tD, vW/4.5, X/4.5, Y/4.5).rgb;
      if (ka > 0. && kb < 1. && kg < 1.) { if (alt < 1.) a = textureGrad(map, vW/5., X/5., Y/5.).rgb*(1.-alt); if (alt > 0.) a += textureGrad(map, w2/5., X2/5., Y2/5.).rgb*alt; }
      /* the squares: stones in circles round the points where the paving circles lie. Up in the west and by the houses they lie in straight rows */
      if (kb > 0. && kg < 1. && ks < 1.) { if (vW.y - vW.x > 104. || vW.x < -100.) co = textureGrad(tO, vW/6.4, X/6.4, Y/6.4).rgb; else { mat2 M = mat2(.70711/${LAT[0].toFixed(1)}, -.70711/${LAT[1].toFixed(1)}, .70711/${LAT[0].toFixed(1)}, .70711/${LAT[1].toFixed(1)}); co = textureGrad(tC, (M*(vW + vec2(44., 2.)))*vec2(1., -1.), (M*X)*vec2(1., -1.), (M*Y)*vec2(1., -1.)).rgb; } }
      if (ks > 0.) { mat2 Q = mat2(.070711, .070711, -.070711, .070711); co = mix(co, textureGrad(tP, vec2(Q*vW)*vec2(1.,1.), Q*X, Q*Y).rgb, ks); }
      if (kg > 0.) { if (alt < 1.) gr = textureGrad(tG, vW/4., X/4., Y/4.).rgb*(1.-alt); if (alt > 0.) gr += textureGrad(tG, w2/4., X2/4., Y2/4.).rgb*alt; }
      vec3 c = mix(mix(mix(mix(du*.8, a, ka), co, kb), gr, kg), du, kd); c *= .86+.3*nn(vW*.05+7.);
      diffuseColor.rgb *= c;`);
  };
  { const sh = new THREE.Shape([[-340, -340], [340, -340], ...areEdgeLine(lanEdge())].map(p => new THREE.Vector2(...p)));
    sh.holes.push(...[...metroHoles(), ...gangHoles(), ...garHoles(), korHole(), kolHole(), backHole(), ostHole(), ...bracHoles()].map(h => new THREE.Path(h.map(p => new THREE.Vector2(...p)))), new THREE.Path(storeHole().map(p => new THREE.Vector2(...p))));
    const gg = new THREE.ShapeGeometry(sh), P = gg.attributes.position; for (let i = 0; i < P.count; i++) P.setXYZ(i, P.getX(i), 0, P.getY(i)); const ix = gg.index.array; for (let i = 0; i < ix.length; i += 3) [ix[i + 1], ix[i + 2]] = [ix[i + 2], ix[i + 1]];
    const N = gg.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, 0, 1, 0); const m = new THREE.Mesh(gg, gm); m.receiveShadow = true; scene.add(m); W.flat = m; }

  await andas('v297');
  buildMark(W, scene); buildCurb(B, addCircle);
  await andas();
  // ---- paving circles (the pattern of the squares)
  { const [fx, fz] = GRILLF, R = 5.1, geo = new THREE.PlaneGeometry(R * 2, R * 2).rotateX(-Math.PI / 2), list = [], c = Math.SQRT1_2;
    const area = [[-97, -47], [-58, -92], [-14, -48], [-31, 2], [8, 40], [44, 76], [62, 104], [34, 100], [-4, 76], [-14, 46], [-29, 61], [-44, 46], [-60, 26], [-54, 12], [-80, -12]];
    for (let i = -20; i < 20; i++) for (let j = -20; j < 20; j++) { const u = i * 10.9 + (j % 2) * 5.4, v = j * 9.7, x = (u - v) * c - 44, z = (u + v) * c - 2; if (inPoly(x, z, area) && !inBuilding(x, z)) list.push([x, z]); }
    const noRing = ([x, z]) => (x + z) * c < -85 || (x + z) * c > 52 || korTaken(x, z, 4.6); // they belong to the square with the fountains, not to Kirunaplan or the parking by Grekiska Kolgrillsbaren
    const turn = list.map(() => r() * 6); for (const p of list) { const X = p[0] - fx, Z = p[1] - fz, d = Math.hypot(X, Z); if (d < 9.9) { p[0] = fx + X / d * 9.9; p[1] = fz + Z / d * 9.9; } } /* the ones beside the fountain by the grill make room: up to its rim the stones are dark */ [TX.ring, TX.ring2].forEach((map, k) => { const L = list.map((p, i) => [p, turn[i]]).filter(([p], i) => i % 2 === k && !noRing(p)), mat = new THREE.MeshLambertMaterial({ map, alphaTest: .5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), m = new THREE.InstancedMesh(geo, mat, L.length); L.forEach(([p, a], i) => m.setMatrixAt(i, mat4(p[0], .015, p[1], 0, a))); m.receiveShadow = true; scene.add(m); }); W.rings = list.filter(p => !noRing(p)); }

  await andas();
  // ---- signs
  const mats = {}, sign = (x, y, z, ry, w, text, o = {}) => { const { t, a } = o.logo ? logoTexture(o.logo) : signTexture(text, o); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w / a), o.neon ? new THREE.MeshBasicMaterial({ map: t, transparent: true, forceSinglePass: true, color: new THREE.Color(o.neon), side: 2, depthWrite: false }) : new THREE.MeshLambertMaterial({ map: t, color: o.logo ? 0x8c8c8c : 0xffffff, transparent: !o.bg, alphaTest: o.logo ? .3 : 0, side: o.bg ? 0 : 2, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: o.em ?? .22 })); m.position.set(x, y, z); m.rotation.y = ry; scene.add(m); return m; };
  const signOn = (id, x, z, y, w, text, o = {}) => { let best, bd = 1e9; const P = byId[id].p; P.forEach((a, i) => { const b = P[(i + 1) % P.length], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); if (l < w * .8) return; const m = w / 2 / l, t = Math.max(Math.min(m, .5), Math.min(Math.max(1 - m, .5), ((x - a[0]) * dx + (z - a[1]) * dz) / l / l)), X = a[0] + dx * t, Z = a[1] + dz * t, d = Math.hypot(X - x, Z - z); if (d < bd) { bd = d; best = [X, Z, dz / l, -dx / l]; } }); if (!best) return; const [X, Z, nx, nz] = best, off = o.off ?? .2; const s = sign(X + nx * off, y, Z + nz * off, Math.atan2(nx, nz), w, text, o); return { s, x: X, z: Z, nx, nz }; };
  W.sign = sign; W.signOn = signOn; W.signs ||= [];
  const wood = { bg: '#1d3fa5', fg: '#f4f4f0' }, bone = { bg: '#e6e8ea', fg: '#0c0f18' };
  { const f = (y, w, t, o, d) => sign(-63.6 + .74 * d, y, 5 - .67 * d, Math.atan2(.74, -.67), w, t, o); // the cinema front faces the square
    f(10.9, 13, 'Fontänen', { font: '150px Yellowtail', fg: '#ffeec0', edge: '#3a0a04', neon: '#ffffff' }, -.5).material.color.set(1.5, 1.35, 1.05);
    f(6.7, 11, 'I KVÄLL: DE LEVANDE DÖDA', { bg: '#d8481e', fg: '#fff1d0', em: .6 }, .35); f(4.15, 14, 'FILMSTADEN VÄLLINGBY · SALONGER 1–5', { bg: '#e8e6de', fg: '#14161c', em: .6 }, 2.5);
    { const P = (d, k) => [-63.6 + .74 * d + .67 * k, 5 - .67 * d + .74 * k], ry = Math.atan2(.74, -.67), s = sign(P(.5, -5.2)[0], 3, P(.5, -5.2)[1], ry, 3.6, '', { logo: 'filmstaden', bg: 1, em: .8 }); s.renderOrder = 1;
      for (const k of [-6, 0, 6]) { const [x, z] = place(...P(6.5, k), .5); B('metal').cyl(x, 5, z, .05, .08, 10, 6, [1.2, 1.2, 1.2]); B('cloth').box(x + .62, 8.5, z, 1.2, 2.3, .04, .3, [.95, .08, .12]); B('cloth').box(x + .62, 8.6, z, .5, .5, .06, .3, [1.2, 1.2, 1.2]); addCircle(x, z, .12, 3).pole = 1; } } }
  signOn(77716, -128, 22, 4.2, 6, 'BIBLIOTEK', wood); signOn(77715, -98, 45, 4.2, 6, 'TEGELHÖGEN', wood);
  let undre; for (const [x, z] of [[-79, -56], [-46, -22]]) { const q = place(x, z, 1.5), up = x === -79; /* that one stands on the canopy over the way down to the trains */ B('dark').cyl(q[0], up ? 4.5 : 2.6, q[1], .07, .07, up ? 1.4 : 5.2); addCircle(q[0], q[1], .15).pole = up ? 0 : 1; if (up) undre = q; for (const f of [0, Math.PI]) sign(q[0] + Math.sin(-2.35 + f) * .1, 5.2, q[1] + Math.cos(-2.35 + f) * .1, -2.35 + f, 1.5, '', { logo: 't', em: .4 }); }
  await andas();
  // the real shops, each on the wall nearest its mapped position; neighbours are nudged apart
  { const used = { '77704:5:false': [[11.2, 18.8]], '63795:1:false': [[0, 99]] }, ids = SHOPWALLS; garSigns(used); mcdSigns(used); arkSigns(used); for (const [i, n] of [[0, 21.1], [1, 32], [2, 20.4], [3, 19.4], [4, 32.4], [5, 26.4], [6, 21.9]]) used[`${METRO}:${i}:false`] = metroGaps(i, n).map(([a, b]) => [a - 2, b + 2]); for (const R of ROOMS) if (R.logo === 'pressbyran') used[`${METRO}:1:false`].push(R.also.slice(1)); else if (R.logo) (used[R.b + ':' + R.i + ':false'] ||= []).push(R.also ? [R.t - 3, R.t + 4.5] : R.lo ? [R.t + R.lo, R.t + R.hi] : [R.t - R.sw / 2, R.t + R.sw / 2]);
    const shop = (logo, x, z, w, y = 3.13, max = .95) => { const a = LOGO[logo][0]; if (w / a > max) w = max * a; let best, bd = 1e9; for (const id of ids) { const P = byId[id].p; P.forEach((p, i) => { const q = P[(i + 1) % P.length], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz); if (l < w + .6) return; const lo = w / 2 + .3, hi = l - lo, t0 = Math.min(hi, Math.max(lo, ((x - p[0]) * dx + (z - p[1]) * dz) / l)), k = id + ':' + i + ':' + (y > 4), U = used[k] ||= [];
        for (let o = 0; o < 14; o += .5) for (const s of o ? [1, -1] : [1]) { const t = t0 + o * s; if (t < lo || t > hi || U.some(([a0, b0]) => t + w / 2 + .3 > a0 && t - w / 2 - .3 < b0)) continue; const X = p[0] + dx / l * t, Z = p[1] + dz / l * t, nx = dz / l, nz = -dx / l, d = Math.hypot(X - x, Z - z); if (d < bd && !inBuilding(X + nx * 1.5, Z + nz * 1.5)) { bd = d; best = { X, Z, nx, nz, t, U, id }; } o = 99; break; } }); }
      if (!best) return; const { X, Z, nx, nz, t, U } = best; U.push([t - w / 2, t + w / 2]); W.signs.push({ k: logo, x: X, z: Z, nx, nz, w, out: best.id === METRO ? 4 : [63968, 14349].includes(best.id) ? 0 : 2.3 }); };
    SHOPS.forEach(([k, x, z, w], i) => { if (k !== 'mcdText' && k !== 'forex' && !ROOMS.some(R => R.s === i)) shop(k, x, z, w); });
    shop('pallas', 3, 60, 6); 
    W.signs.push({ k: 'meliva', x: 8.45, z: -38.75, nx: -.728, nz: -.686, w: 2.3, out: 2.3 }); signOn(77711, 19.7, 104.4, 4.85, 5, '', { logo: 'fastighet', em: .45, off: .22 }); // over the door that leads up to it; the estate agent has the floor above the canopy
    W.signs.push({ k: 'kawa', x: 126.6, z: 50, nx: -.7146, nz: -.6995, w: 2.6, out: 0 }); // it lies in the passage through Kfem; the sign hangs on the glass between the corner and Kicks
    // the big ones on the upper storey
    const big = (id, x, z, y, w, logo, o = {}) => signOn(id, x, z, y, w, '', { logo, em: .6, off: .3, ...o });
    /* the corner by the fountain, after Mikael's photograph: from the corner and in, on both sides of it */ big(77704, 14.1, -65.7, 8.45, 5, 'sats'); big(77704, 8.9, -70.7, 8.45, 5.6, 'apotekica'); big(77704, 14.4, -65.4, 4.75, 4.6, 'waynesv', { off: 2.36 }); big(77704, 10.6, -69, 4.75, 4.2, 'hemkopr', { off: 2.36 }); big(77704, 7.4, -72.2, 4.75, 3.2, 'coop', { off: 2.36 }); big(77704, 20.1, -65.8, 8.45, 5, 'sats'); big(77704, 19.8, -65.5, 4.75, 4.6, 'waynesv', { off: 2.36 }); big(77704, 23.6, -69.1, 4.75, 4.2, 'hemkopr', { off: 2.36 }); big(63800, -13.5, -63.6, 3.45, 4.6, 'espresso'); big(77704, -8.7, -158.9, 4.9, 4.2, 'hemkopr'); big(77704, -4.2, -154.6, 4.95, 3.8, 'coop'); coopSigns(byId[COOP].p, { sign, B, nrm }); big(77712, 45, -36, 6.6, 6, 'kappahl'); big(77712, 60, -78, 6.5, 8, 'systembolaget'); big(77712, 82, -8, 6.5, 6, 'systembolaget');
    signOn(68190, 142.7, 21, 6.9, 10, '', { logo: 'mcdBig', em: .7, off: .25 }); signOn(63794, 63, 95, 15.6, 3.6, '', { logo: 'sb', em: .5, off: .25 }); big(63968, 140, 42, 9, 7, 'jysk'); big(63968, 96, 82, 9, 7, 'stadium'); big(63968, 132, 143, 7, 4, 'hm'); big(63968, 114, 148, 5.5, 5, 'stadium'); big(63968, 106.6, 140.6, 5.5, 2.4, 'hm'); big(63968, 80, 114, 5.4, 4, 'kicks'); }
  for (const f of [0, Math.PI]) { const m = sign(W.mast[0] + Math.sin(-.79 + f) * 1.1, 17.2, W.mast[1] + Math.cos(-.79 + f) * 1.1, -.79 + f, 9, '', { logo: 'neon', neon: '#ffffff' }).material; m.color.set(1.9, 1.5, 1.5); m.side = 0; }
  { const { s, nx, nz } = signOn(63968, 168, 104, 11, 12, '', { logo: 'neon', neon: '#ffffff' }); s.material.color.set(1.8, 1.4, 1.4); s.position.x += nz * VITT; s.position.z -= nx * VITT; } // out on the corner that hangs over the entrance
  signOn(73882, 35, 233, 2.3, 2.6, 'JAN-PERS STUGA', { ...wood, font: '40px Spartan' }); signOn(33753, 183, 8, 6, 3.5, 'VÄSTERORTS\nKYRKAN', bone);

  await andas();
  // ---- props
  const lampM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.15, .5) }), globes = [], olds = [], news = [];
  const lamp = (x, z, two = true) => { const key0 = x + ',' + z, none = DARKLAMPS.some(p => p[0] === x && p[1] === z), old = OLDLAMPS.some(p => p[0] === x && p[1] === z); [x, z] = place(x, z, .4); if (old && !parkTaken(x, z)) { olds.push(addCircle(x, z, .2)); return void (r(), r()); } /* its place is kept until all is sown */ if (parkTaken(x, z) || none) return void (r(), r()); /* the park has its own */ const to = LAMPTO[key0]; if (to !== undefined) { olds.push(addCircle(x, z, .2)); if (!to) { r(); W.lamps.push({ x, y: 3.1, z, c: 0xffb066, i: 26, f: r() * 9 }); return; } [x, z] = to; news.push(to); } const y = groundY(x, z); B('dark').cyl(x, y + 2.6, z, .07, .11, 5.2, 6); if (!to) addCircle(x, z, .2).pole = 1; const a = r() * 6; for (let i = 0, n = two ? 6 : 1; i < n; i++) { const b = a + i * 2.4, R = two ? .55 + (i % 3) * .28 : .6, gx = x + Math.cos(b) * R, gz = z + Math.sin(b) * R, gy = y + 5.1 + (two ? (i % 3) * .3 + (i > 2 ? .25 : 0) : 0), l = Math.hypot(R, .8); B('dark').box((x + gx) / 2, gy - .5, (z + gz) / 2, l, .05, .05, -b, [1, 1, 1], 1, 0, Math.atan2(.8, R)); globes.push([gx, gy, gz]); } W.lamps.push({ x, y: y + 4.9, z, c: 0xff9a45, i: 34, f: r() * 9 }); };
  for (const p of [[-52, -30], [-30, -28], [-66, -22], [-48, 12], [-24, 22], [-6, 36], [14, 60], [30, 80], [-20, 52], [-89, -49], [-72, -72], [-100, -60], [-8, -58], [18, -48], [46, -22], [72, 2], [96, 22], [50, 104], [-116, 14], [-140, 22], [-160, 14], [-162, -40], [-105, -40], [-75, 88], [-30, 108], [38, 146], [70, 175], [95, 186], [120, 184], [130, 240], [100, 215], [185, 30], [172, -20], [140, -60], [100, -95], [72, -122], [35, -150], [5, -178], [100, -180], [128, -215], [80, -215], [-60, -128], [-112, -82], [-150, -90], [-185, 20], [-190, -60], [-100, 100], [-60, 170], [20, 215], [58, 240], [160, 110], [190, 90], [205, -60], [-20, -200], [-205, -90], [-30, 235]]) lamp(...p, r() < .8);
  // two lamp posts with a bin between them right outside Coop, and which way everything is on small white signs: where they stand is taken from two photographs. No dice here
  { const A = [12.9, -53.6], C = [14.4, -54.3], steps = [[0, .55, 4.35], [2.4, .75, 4.75], [4.6, .6, 5.1]]; for (const [k, [x, z]] of [A, C].entries()) { B('dark').cyl(x, 2.6, z, .06, .09, 5.2, 6); B('dark').cyl(x, .3, z, .12, .14, .6, 8); addCircle(x, z, .2); for (const [b, R, y] of steps) { const w = b + k * 1.1, gx = x + Math.cos(w) * R, gz = z + Math.sin(w) * R; globes.push([gx, y, gz]); B('dark').box((x + gx) / 2, y - .3, (z + gz) / 2, R, .05, .05, -w); B('dark').cyl(gx, y - .24, gz, .03, .05, .16, 5); } }
    W.lamps.push({ x: 13.6, y: 4.5, z: -53.9, c: 0xffb066, i: 26, f: 3 }); const x = (A[0] + C[0]) / 2, z = (A[1] + C[1]) / 2; B('dark').cyl(x, .5, z, .3, .28, 1, 10); B('dark').cyl(x, 1.06, z, .2, .33, .14, 10); addCircle(x, z, .34, 1.1);
    for (const [[x, z], y, dx, t] of [[A, 2.75, -.5, '← Rosetorget'], [A, 3, .1, 'Butiker Ångermannagatan →'], [A, 3.25, .1, 'P  Solursgaraget →'], [C, 2.75, .3, 'Butiker Årevägen →'], [C, 3.5, -.1, '← Tunnelbana'], [C, 3.75, 0, 'WC']]) { const s = sign(x + dx, y, z + .1, 0, t.length * .052 + .12, t, { bg: '#f2f2ee', fg: '#17181c', font: 'bold 44px Arial', pad: 10 }); s.material.side = 0; const q = sign(x + dx, y, z - .1, Math.PI, t.length * .052 + .12, t.replace('←', '#').replace('→', '←').replace('#', '→'), { bg: '#f2f2ee', fg: '#17181c', font: 'bold 44px Arial', pad: 10 }); } }
  { const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.24, 1), lampM, globes.length); globes.forEach((p, i) => m.setMatrixAt(i, mat4(...p))); scene.add(m); W.globes = m; }

  await andas();
  // fountains
  const water = new THREE.MeshLambertMaterial({ color: 0x5a7a80, emissive: 0x142a30, transparent: true, opacity: .85 }), jet = new THREE.MeshBasicMaterial({ color: 0xdfeef5, transparent: true, opacity: .55, depthWrite: false });
  for (const [x, z, R, X = x, Z = z] of [[-59, -11, 4.1], [-45, -13, 3], [-44, -2, 3], GRILLF]) { const mine = R === GRILLF[2]; /* throws no dice, or everything after it would stand somewhere else */ B('stone').geom(new THREE.CylinderGeometry(R + .15, R + .15, .6, 28, 1, true), mat4(x, .3, z), [1.7, 1.68, 1.6]); B('stone').geom(new THREE.CylinderGeometry(R - .5, R - .5, .6, 28, 1, true).scale(-1, 1, 1), mat4(x, .3, z), [1.3, 1.28, 1.2]); B('stone').geom(new THREE.RingGeometry(R - .5, R + .15, 28).rotateX(-Math.PI / 2), mat4(x, .6, z), [1.8, 1.78, 1.7]); const m = new THREE.Mesh(new THREE.CircleGeometry(R, 22).rotateX(-Math.PI / 2), water); m.position.set(x, .4, z); scene.add(m); addCircle(x, z, R + .15); W.fountains.push({ x, z, R }); { const j = new THREE.Mesh(new THREE.CylinderGeometry(.05, .2, 2.4, 7).translate(0, 1.2, 0), jet), k = new THREE.Mesh(new THREE.ConeGeometry(.55, .5, 9, 1, true).translate(0, .25, 0), jet), f = mine ? 4 : r() * 9; let T0 = f; j.position.set(X, .4, Z); k.position.set(X, .4, Z); scene.add(j, k); W.update.push(dt => { T0 += dt; j.scale.y = 1 + Math.sin(T0 * 7) * .06 + Math.sin(T0 * 2.3) * .1; k.scale.setScalar(1 + Math.sin(T0 * 11) * .12); }); } W.lamps.push({ x, y: 1.4, z, c: 0xbfe4ff, i: 12, f: mine ? 5 : r() * 9 }); }
  { const [x, z] = GRILLP; B('concrete').cyl(x, 6.55, z, .3, .32, 13.1, 14, [1.02, 1.04, .92]); addCircle(x, z, .34);
    const R = roofAt(x, z), c = [.75, .72, .62], [t0, t1] = R.t, [mx, mz] = R.at((t0 + t1) / 2, R.s), k = 1.15; B('concrete').cyl(x, 12.5, z, .36, .36, .1, 14, c); B('concrete').cyl(x, 13.06, z, .44, .32, .16, 14, c); // it ends in a collar and a head of steel under a girder that reaches from beam to beam
    B('concrete').box(mx, 13.32, mz, t1 - t0 + .3, .36, .3, R.rot, c); for (const t of [t0, t1]) { const [u, v] = R.at(t, R.s); B('concrete').box(u, 13.36, v, .34, .46, .5, R.rot, c); }
    for (const q of [-1, 1]) { const [u, v] = R.at(R.T + q * (.28 + k / 2), R.s); B('concrete').box(u, 12.82, v, Math.hypot(k, .68), .12, .14, R.rot, c, 1, 0, q * Math.atan2(.68, k)); } } // the pale round pillar right behind it, that carries the glass roof
  // a lantern by every save point; the women themselves are placed in game.js
  const lantern = (x, z) => { B('stone').box(x, .03, z, .24, .06, .24, .4, [.2, .2, .22]); B('stone').box(x, .4, z, .22, .05, .22, .4, [.2, .2, .22]); B('stone').box(x, .47, z, .05, .1, .05, .4, [.2, .2, .22]); const e = new THREE.Mesh(new THREE.CylinderGeometry(.075, .09, .28, 7), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.9, .8) })); e.position.set(x, .21, z); scene.add(e); };
  W.totems = [[-36, 26, 2.4], [72, 188, .6], [96, -108, 4], [-158.6, 15.2, -.5]].map(([x, z, a], i) => { [x, z] = place(x, z, 2.2); const X = Math.sin(a), Z = Math.cos(a); const c = addCircle(x, z, .6), o = { c, x, z, a, sx: x + X * 2.3, sz: z + Z * 2.3 }; if (!i) { o.x2 = x + Z * 1.5; o.z2 = z - X * 1.5; o.c2 = addCircle(o.x2, o.z2, .6); } lantern(x - Z * .8 + X * .3, z + X * .8 + Z * .3); W.lamps.push({ x: x + X * 2 - Z * .5, y: 2.5, z: z + Z * 2 + X * .5, c: 0xffcf9a, i: 11, f: r() * 9 }); return o; });
  for (const t of W.totems) [t.sx, t.sz] = place(t.sx, t.sz, .6);

  await andas();
  { const q = place(-27, 8, 1); olds.push(addCircle(...q, .25)); } // here stood a town clock that the square does not have; its place is kept until all is sown
  // the churchyard that was here is gone (tomas.js), but its throws of the dice are not, or the rest of the town would move
  for (let i = 0; i < 26; i++) { r(); r(); r(); if (r() < .5) r(); }

  // trees: leafy in the streets, pines in the forests, pollarded lindens by the church
  const bark = [.62, .5, .42], branch = (x, y, z, a, tilt, l, w, d) => { const dx = Math.sin(tilt) * Math.cos(a), dz = Math.sin(tilt) * Math.sin(a), dy = Math.cos(tilt), ex = x + dx * l, ey = y + dy * l, ez = z + dz * l; const m = new THREE.Matrix4().compose(new THREE.Vector3((x + ex) / 2, (y + ey) / 2, (z + ez) / 2), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx, dy, dz)), new THREE.Vector3(1, 1, 1)); B('bark').geom(new THREE.CylinderGeometry(w * .62, w, l, 5, 1, true), m, bark); if (d > 0) for (let i = 0, n = d > 2 ? 3 : 2; i < n; i++) branch(ex, ey, ez, a + (i / n) * 6.28 + r() * 1.4, Math.min(1.5, tilt * .6 + .35 + r() * .5), l * (.6 + r() * .2), w * .6, d - 1); };
  const leafTree = (x, z, s = 1) => { ring(x, z, .32 * s, 5); branch(x, -.1, z, r() * 6, r() * .1, 2.3 * s, .2 * s, 1); for (let i = 0; i < 5; i++) { const a = i * 1.57 + r(), q = i === 4 ? 0 : 1.15 * s, R = (1.25 + r() * .45) * s, c = .75 + r() * .5; B('leaves').geom(new THREE.IcosahedronGeometry(R, 1), mat4(x + Math.cos(a) * q, (i === 4 ? 4.9 : 3.6 + r() * .7) * s, z + Math.sin(a) * q, r(), r() * 6), [c, c * 1.05, c * .8]); } };
  const pine = (x, z, s = 1) => { ring(x, z, .3, 6); B('bark').cyl(x, 4 * s, z, .1, .26, 8 * s, 6, bark); for (let i = 0; i < 4; i++) B('needles').geom(new THREE.ConeGeometry((2.5 - i * .5) * s, 2.7 * s, 7, 1), mat4(x, (4 + i * 1.65) * s, z, (r() - .5) * .15, r() * 6), [.6 + r() * .4, .8, .6]); };
  const pollard = (x, z) => { addCircle(x, z, .25, 4); B('bark').cyl(x, 1.3, z, .13, .2, 2.6, 6, bark); for (let i = 0; i < 7; i++) { const a = i * .9 + r() * .3; branch(x, 2.5, z, a, .9 + r() * .4, 1, .1, 0); } B('leaves').geom(new THREE.IcosahedronGeometry(1.15, 1), mat4(x, 3.3, z, r(), r()), [.9, 1, .75]); };
  for (const p of [[-70, -34], [-77, -28], [-84, -24], [-92, -30], [-98, -38]]) { const q = place(...p, .5); pollard(...q); }
  for (let i = 0; i < 6; i++) { const q = place(-168 + i * 7, 12 + i * 2.2, .5); pollard(...q); }
  for (const p of [[-34, 14], [-24, 34], [-14, 30], [4, 50], [12, 88], [22, 92], [-46, 26], [-50, -22]]) leafTree(...place(...p, 1), .85 + r() * .3);
  let n = 0; for (const f of MAP.green) { const xs = f.p.map(p => p[0]), zs = f.p.map(p => p[1]), x0 = Math.max(-300, Math.min(...xs)), x1 = Math.min(300, Math.max(...xs)), z0 = Math.max(-300, Math.min(...zs)), z1 = Math.min(300, Math.max(...zs)), A = (x1 - x0) * (z1 - z0); for (let i = 0; i < A / (f.k === 'forest' ? 110 : 330) && n < 420; i++) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0); if (!inPoly(x, z, f.p) || Math.hypot(x - 112, z + 195) < 24 || (isInB(x, z) && !isFree(x, z, 1.6)) || inBuilding(x, z, 2)) continue; const pt = g.getImageData(px(x), px(z), 1, 1).data; if (pt[0] < 200) continue; n++; mute = gangTaken(x, z, 1.6) || parkTaken(x, z) || onLan(x, z, 2.6); r() < (f.k === 'forest' ? .6 : .3) ? pine(x, z, .8 + r() * .7) : leafTree(x, z, .9 + r() * .5); mute = false; } }
  function isInB(x, z) { return x > BOUNDS.x0 && x < BOUNDS.x1 && z > BOUNDS.z0 && z < BOUNDS.z1; }

  await andas();
  // rusty Volvos (240-ish boxes)
  const cols = [[.55, .2, .14], [.6, .55, .45], [.25, .32, .36], [.5, .42, .2], [.3, .36, .28]];
  const volvo = (x, z, a) => { [x, z] = place(x, z, 1.7); const c = cols[r() * 5 | 0], cs = Math.cos(a), sn = Math.sin(a), q = (dx, dz) => [x + dx * cs + dz * sn, z - dx * sn + dz * cs], bx = (dx, y, dz, w, h, d, col, k = 'rust', rx = 0) => { const [X, Z] = q(dx, dz); B(k).box(X, y, Z, w, h, d, a, col, 1, rx); }; bx(0, .68, 0, 1.75, .55, 4.7, c); bx(0, 1.15, -.35, 1.5, .5, 2.5, [.09, .1, .1]); bx(0, 1.43, -.35, 1.45, .1, 2.1, c); for (const s of [-.72, .72]) for (const d of [-1.45, -.35, .75]) bx(s, 1.16, d, .07, .52, .1, c); bx(0, .5, 2.4, 1.8, .2, .12, [.1, .1, .1]); bx(0, .5, -2.4, 1.8, .2, .12, [.1, .1, .1]); bx(0, .78, 2.37, 1, .26, .06, [.12, .12, .12]); bx(0, .78, 2.41, .07, .36, .03, [.7, .7, .7], 'rust'); for (const s of [-.68, .68]) { bx(s, .78, 2.37, .34, .22, .06, [.8, .75, .6]); for (const d of [-1.45, 1.45]) if (r() < .85) { const [X, Z] = q(s * 1.15, d); B('dark').geom(new THREE.CylinderGeometry(.32, .32, .22, 9).rotateZ(Math.PI / 2), mat4(X, .32, Z, 0, a)); } } for (const d of [-1.5, 0, 1.5]) addCircle(...q(0, d), .95, 1.5); };
  for (const p of [[110, 205, .8], [116, 211, .8], [128, 222, 2.36], [104, 232, .8], [140, 238, 2.36], [118, 245, .8], [79, 203, 2.4], [-10, 104, .7], [-22, 88, .8], [27, 105.5, .78], [130, -110, .8], [165, -86, .75], [112, -112.5, .8], [175, -45, .8], [-108, -115, 2.2], RUST[0], RUST[1], [-175, -80, 1.6], [-28, 60, .7], [40, 170, .4], [200, 40, 1.2], [-55, 105, .8], [-215, 40, 0]]) volvo(...p);
  await andas();
  // litter bins, plastic crates and boomboxes
  const losa = W.losa = [], barrel = (x, z) => { [x, z] = place(x, z, .5); losa.push(['tunna', x, z, 0]); const y = groundY(x, z); B('green').cyl(x, y + .45, z, .32, .26, .9, 9, [.07, .08, .1]); B('dark').cyl(x, y + .91, z, .27, .27, .04, 9); B('green').cyl(x, y + .72, z, .325, .315, .07, 9, [.3, .31, .34]); addCircle(x, z, .32, 1); };
  const boombox = (x, y, z, a) => { const q = (dx, dz) => [x + dx * Math.cos(a) + dz * Math.sin(a), z - dx * Math.sin(a) + dz * Math.cos(a)]; B('green').box(x, y + .19, z, .84, .38, .2, a, [.16, .17, .2]); for (const s of [-.27, .27]) { const [X, Z] = q(s, .1); B('green').geom(new THREE.CylinderGeometry(.13, .13, .03, 10).rotateX(Math.PI / 2), mat4(X, y + .17, Z, 0, a), [.75, .77, .82]); B('dark').geom(new THREE.CylinderGeometry(.08, .08, .05, 8).rotateX(Math.PI / 2), mat4(X, y + .17, Z, 0, a)); } const [X, Z] = q(0, .1); B('green').box(X, y + .17, Z, .2, .14, .03, a, [.7, .12, .12]); B('green').box(x, y + .5, z, .7, .035, .05, a, [.7, .72, .76]); for (const s of [-.34, .34]) { const [U, V] = q(s, 0); B('green').box(U, y + .44, V, .035, .15, .05, a, [.7, .72, .76]); } };
  const crate = (x, z) => { [x, z] = place(x, z, .7); losa.push(['låda', x, z, 0]); const a = r() * 3, s = .7 + r() * .4, y = groundY(x, z), col = r() < .5 ? [.14, .27, .72] : [.7, .13, .13]; B('green').box(x, y + s / 2, z, s, s, s, a, col); for (const k of [.3, .5, .7]) B('dark').box(x, y + s * k, z, s + .02, s * .07, s + .02, a); if (r() < .6) boombox(x, y + s, z, a); addCircle(x, z, s * .6, 1.4); };
  // the bins in the centre are black and stand one by one at the lamp posts, as in Street View 2016. 0: none there (Pajalagatan has its own in pajala.js)
  const BY = { '-30,3': [-22.6, 23.4], '-26,2': 0, '10,38': [-4.6, 37.4], '36,66': [31.4, 81.4], '-88,-44': [-87.6, -47.6], '-66,-48': [-64.6, -20.6], '15.6,75': [15.6, 75], '22,-42': 0, '50,-16': 0, '84,14': 0 }; // two steps from the posts, so that he can still swing round them
  for (const p of [[-30, 3], [-26, 2], [10, 38], [36, 66], [-60, 24], [-88, -44], [-66, -48], [22, -42], [50, -16], [84, 14], [102, 200], [92, 220], [136, 204], [-150, 8], [-166, -10], [64, -121], [150, -40], [32, 232], [-94, 40], [106, 172], [-120, -90], [15.6, 75]]) { const at = BY[p]; if (at !== 0) barrel(...(at || p)); if (r() < .7 && at === undefined) barrel(p[0] + 1, p[1] + .6); if (r() < .6) crate(p[0] - 1.3, p[1] + 1); }
  // a pair of sneakers thrown over a post
  const kicks = (x, z) => { [x, z] = place(x, z, .4); B('metal').cyl(x, 1.7, z, .05, .06, 3.4, 6, [.7, .72, .76]); B('metal').box(x + .3, 3.35, z, .7, .05, .05, 0, [.7, .72, .76]); for (const s of [0, 1]) { const X = x + .42 + s * .16, y = 2.55 - s * .16; B('canvas').box(X, (3.35 + y) / 2, z, .015, 3.35 - y, .015, 0, [1, 1, 1]); B('canvas').box(X, y - .08, z + .05, .12, .11, .34, 0, [1.2, 1.2, 1.2], 1, .5); B('canvas').box(X, y, z - .05, .11, .14, .15, 0, [1.2, 1.2, 1.2], 1, .5); for (let i = -1; i < 2; i++) B('dark').box(X, y - .07 - i * .02, z + .04 + i * .05, .13, .1, .02, 0, [1, 1, 1], 1, .9); } addCircle(x, z, .12, 1.8); };
  for (const p of [[-88, -110], [-98, -100], [75, -126], [92, 176], [84, 192], [-40, 40], [178, 26], [-156, 0], [20, 226], [130, -170], [94, -216]]) kicks(...p);
  { const [x, z] = place(158, -20, 2.5); B('dark').cyl(x, 1.9, z, .1, .13, 3.8, 8); B('dark').box(x, 3.6, z + .4, .1, .1, .9); B('canvas').box(x, 3.75, z + .85, 1.9, 1.2, .07, 0, [1.2, 1.2, 1.2]); for (const s of [-1, 1]) B('canvas').box(x + s * .3, 3.55, z + .9, .05, .5, .02, 0, [.9, .1, .1]); for (const y of [3.3, 3.8]) B('canvas').box(x, y, z + .9, .65, .05, .02, 0, [.9, .1, .1]); B('canvas').geom(new THREE.TorusGeometry(.28, .025, 5, 14).rotateX(Math.PI / 2), mat4(x, 3.25, z + 1.2), [1.2, .35, .1]); B('canvas').geom(new THREE.CylinderGeometry(.27, .17, .42, 9, 1, true), mat4(x, 3.03, z + 1.2), [.9, .9, .9]); addCircle(x, z, .3, 4); W.hoop = [x, z]; } // basketball hoop at Solursgränd
  await andas();
  // wide concrete bowls full of flowers
  const bowl = (x, z) => { [x, z] = place(x, z, 1.1); losa.push(['kruka', x, z, 0]); B('stone').cyl(x, .32, z, 1.15, .6, .6, 14, [1.35, 1.3, 1.2]); addCircle(x, z, 1.05, .8); const fc = [[1.1, 1.1, 1.15], [.45, .35, .95], [1.1, .8, .2], [.95, .2, .3]]; for (let i = 0; i < 26; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * 1, s = .12 + r() * .1; B(i % 3 ? 'cloth' : 'leaves').box(x + Math.cos(a) * q, .68 + (1 - q) * .22, z + Math.sin(a) * q, s, s, s, r() * 3, i % 3 ? fc[(r() * 4) | 0] : [.8, 1, .7]); } };
  // two bowls by the corner of O'Learys, as in the photographs. There were ten more that nobody has seen: their dice are thrown all the same, so that nothing else in the town moves
  for (let i = 0; i < 9 * 121; i++) r(); bowl(-24, 14); bowl(-28, 20); for (let i = 0; i < 121; i++) r();
  // slatted teak benches
  const bench = (x, z, a, m = 'planks', c = [1.6, 1.3, 1]) => { [x, z] = place(x, z, 1.1); losa.push(['bänk', x, z, a]); const q = (dx, dz) => [x + dx * Math.cos(a) + dz * Math.sin(a), z - dx * Math.sin(a) + dz * Math.cos(a)]; for (let i = 0; i < 4; i++) { const [X, Z] = q(0, -.2 + i * .13); B(m).box(X, .46, Z, 2.4, .05, .1, a, c); } for (let i = 0; i < 3; i++) { const [X, Z] = q(0, -.3 - i * .04); B(m).box(X, .62 + i * .14, Z, 2.4, .1, .04, a, c); } for (const s of [-.95, .95]) { const [X, Z] = q(s, 0); B('dark').box(X, .22, Z, .07, .44, .5, a); } for (const s of [-.7, 0, .7]) addCircle(...q(s, 0), .4, .8); };
  // after Street View 2016 and 2022 and the picture from the air: round the fountains with their backs to the square and their faces to the water, a long green one by O'Learys, one under the tree by Pallas, two white ones under the tree on Vällingbyplan
  { const green = ['green', [.2, .44, .28]], white = ['green', [.8, .84, .76]], F = W.fountains; for (const [i, dx, dz, k] of [[0, 51, -17], [0, 63, 45, green], [1, -31, -41], [1, -24, 50, green], [2, 9, -48], [2, 48, 3]]) { const f = F[i], l = Math.hypot(dx, dz), d = f.R + 2 /* room to get up on the rim behind them, see check154 */; bench(f.x + dx / l * d, f.z + dz / l * d, Math.atan2(-dx, -dz), ...(k || [])); }
    for (const a of [-0.95, -0.58, 0.05, 0.46]) { const f = F[3], d = f.R + 1.35; bench(f.x + Math.sin(a) * d, f.z - Math.cos(a) * d, -a, 'dark', [1.1, 1.15, 1.2]); }
    bench(-17.8, 26.2, 2.356, ...green); bench(-16, 28, 2.356, ...green); bench(-9, 34, -2.356); bench(18, 78, 2.356, ...white); bench(19.8, 79.8, 2.356, ...white); }
  await andas();
  // market stalls between the metro and Åhlénshuset
  const tent = (x, z, col, a = .78) => { [x, z] = place(x, z, 2.1); for (const [i, j] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const X = x + (i * Math.cos(a) + j * Math.sin(a)) * 1.5, Z = z + (-i * Math.sin(a) + j * Math.cos(a)) * 1.5; B('metal').box(X, 1.15, Z, .06, 2.3, .06, a); addCircle(X, Z, .08, 2); } B('cloth').geom(new THREE.ConeGeometry(2.45, 1.1, 4, 1, true).rotateY(Math.PI / 4), mat4(x, 2.8, z, 0, a), col); addTent(x, z, a, 1.732, 1.732, 2.25, 3.35); const bx = x - Math.sin(a) * .8, bz = z - Math.cos(a) * .8; B('cloth').box(bx, .5, bz, 2.6, 1, .8, a, col); for (let i = -3; i < 4; i++) { const c = [[.9, .25, .15], [.95, .65, .15], [.3, .65, .2], [.75, .15, .4]][(r() * 4) | 0]; B('cloth').box(bx + Math.cos(a) * i * .35, 1.08, bz - Math.sin(a) * i * .35, .28, .18, .6, a, c); } for (const s of [-.8, 0, .8]) addCircle(bx + Math.cos(a) * s, bz - Math.sin(a) * s, .5, 1); };
  for (const p of [[-24, -34, [1.15, 1.13, 1.08]], [-21.5, -36.5, [1.15, 1.13, 1.08]], [-12.5, -44.5, [1.15, 1.13, 1.08]], [-9.5, -47.5, [.25, .75, .65]], [-30, -28, [1.15, 1.13, 1.08]]]) tent(...p);
  buildGrillen(W, scene, B, Batch, addSeg, addCircle);
  // café tables in the square, in a row along the house as in Street View 2016. None before the doors of the hall: there it is open (2016), nor any ping-pong by the doors of the houses
  const table = (x, z) => { [x, z] = place(x, z, 1.1); B('dark').cyl(x, .37, z, .04, .2, .74, 6); B('metal').box(x, .75, z, .8, .05, .8, .785, [.9, .88, .84]); addCircle(x, z, .45, .9); for (const a of [.785, 2.356, 3.927, 5.498]) { const X = x + Math.cos(a) * .8, Z = z + Math.sin(a) * .8; B('planks').box(X, .44, Z, .42, .06, .42, -a, [1.5, 1.2, .8]); B('planks').box(X + Math.cos(a) * .2, .7, Z + Math.sin(a) * .2, .05, .5, .42, -a, [1.5, 1.2, .8]); B('dark').box(X, .22, Z, .32, .44, .32, -a, [.5, .5, .5]); } };
  for (const p of [[-8, 42], [-5, 45], [-2, 48], [-11, 39]]) table(...p);
  await andas();
  // red SL buses on Kirunaplan
  const bus = (x, z, a, no) => { [x, z] = place(x, z, 3.4); const q = (dx, dz) => [x + dx * Math.cos(a) + dz * Math.sin(a), z - dx * Math.sin(a) + dz * Math.cos(a)], bx = (dx, y, dz, w, h, d, c, k = 'cloth') => { const [X, Z] = q(dx, dz); B(k).box(X, y, Z, w, h, d, a, c); }; bx(0, 1.65, 0, 2.5, 2.6, 11.8, [.78, .07, .1]); bx(0, 2.98, 0, 2.3, .12, 11.4, [.85, .85, .85]); for (const s of [-1, 1]) { bx(s * 1.24, 2.05, .3, .06, 1, 10.4, [.5, .55, .6], 'dark'); bx(s * 1.24, 1.05, 0, .05, .1, 11.8, [1.1, 1.1, 1.1]); for (const d of [-3.6, 3.7]) { const [X, Z] = q(s * 1.1, d); B('dark').geom(new THREE.CylinderGeometry(.5, .5, .35, 12).rotateZ(Math.PI / 2), mat4(X, .5, Z, 0, a)); } } bx(0, 1.95, 5.9, 2.3, 1.4, .06, [.5, .55, .6], 'dark'); for (let i = -5; i <= 5; i += 1.25) addCircle(...q(0, i), 1.3, 3); addTop('buss', [[-1.2, -5.85], [1.2, -5.85], [1.2, 5.85], [-1.2, 5.85]].map(p => q(...p)), 3.04, true); for (const e of [1, -1]) { const [X, Z] = q(0, 5.96 * e); sign(X, 2.78, Z, a + (e < 0 ? Math.PI : 0), 1.7, no, { bg: '#0c0c0c', fg: '#ffb020', font: 'bold 44px Arial', em: 1 }); } };
  BUSES.forEach(([t, s, no]) => bus(...kirWorld(t, s), Math.PI * .75, no));

  await andas();
  // ---- grass
  { const list = [], look = reader(g); for (let i = 0; i < 60000 && list.length < 11000; i++) { const x = BOUNDS.x0 - 20 + r() * 520, z = BOUNDS.z0 - 20 + r() * 534, q = look(x, z); if (q[0] > 200 && q[2] < 40 && !inBuilding(x, z)) list.push([x, z]); }
    const geo = new THREE.BufferGeometry(), v = [], c = []; for (let i = 0; i < 5; i++) { const a = i * 1.26, w = .05, h = .45 + (i % 3) * .16, dx = Math.cos(a) * .14, dz = Math.sin(a) * .14; v.push(dx - w, 0, dz, dx + w, 0, dz, dx * 2.4, h, dz * 2.4); c.push(.13, .22, .12, .13, .22, .12, .5, .75, .38); } geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(v.map((_, i) => i % 3 === 1 ? 1 : 0), 3));
    const mt = new THREE.MeshLambertMaterial({ vertexColors: true, side: 2 }), tU = { value: 0 }; mt.onBeforeCompile = s => { s.uniforms.uT = tU; s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.x += sin(uT*2.+instanceMatrix[3].x*.4+instanceMatrix[3].z*.3)*.16*position.y;'); }; W.update.push((dt) => tU.value += dt);
    const T = {}; for (const p of list) { const q = [mat4(p[0], 0, p[1], 0, r() * 6, 0, .7 + r() * 1), new THREE.Color().setHSL(.25 + r() * .08, .3 + r() * .2, .5 + r() * .25)]; if (!liktBare(p[0], p[1]) && !gangTaken(p[0], p[1], .3) && !parkPaved(p[0], p[1]) && !(parkTaken(p[0], p[1]) && Math.abs(p[0] * 7.31 % 1) > .14)) (T[Math.floor(p[0] / 130) + ',' + Math.floor(p[1] / 130)] ||= []).push(q); } for (const l of Object.values(T)) { const m = new THREE.InstancedMesh(geo, mt, l.length); l.forEach(([a, c], i) => { m.setMatrixAt(i, a); m.setColorAt(i, c); }); m.receiveShadow = true; scene.add(m); } }

  await andas('v418');
  dug = true; arkGround((c, P) => { g.fillStyle = c; path(P); g.closePath(); g.fill(); }); parkGround((c, P) => { g.fillStyle = c; path(P); g.closePath(); g.fill(); }, (c, P, w) => { g.strokeStyle = c; g.lineWidth = w / G * S; path(P); g.stroke(); }); buildPark(W, scene, B, addSeg, addCircle, (x, z) => inBuilding(x, z, .6) || gangTaken(x, z, .8)); buildKor(W, scene, B, Batch, addSeg); buildKol(W, scene, B, Batch, addSeg, addCircle);
  await andas('v420');
  for (const p of news) addCircle(...p, .2).pole = 1; areTrees(leafTree); lanSink(scene, batches, new Set([...circGrid.values()].flat()), W.lamps); sink(scene, batches, new Set([...circGrid.values()].flat()), W.lamps); bracSink(scene, batches, new Set([...circGrid.values()].flat()), new Set([...segGrid.values()].flat()), W.lamps); ostSink(scene, batches, new Set([...circGrid.values()].flat()), W.lamps);
  await andas('v421');
  { // streets: not where Kirunaplan has its own, and no pavement in walls, holes and stairs or on the squares
    const kir = []; kirGround((c, P) => c === '#00ff00' && kir.push(P)); const inKir = (x, z, m) => { const t = (x - z) * Math.SQRT1_2, s = (x + z) * Math.SQRT1_2; return t > -53 - m && t < 58 + m && s > -140 && s < -90; }, plaza = (x, z) => MAP.plaza.some(p => inPoly(x, z, p));
    buildGator(W, scene, B, Batch, { sett: TX.cobble, isles: garIsles(), skip: q => liktSkip(q) || q.w < 5 && q.p.every(p => plaza(...p)), keep: (x, z, m) => bracCut(x, z, m * .5) || ostCut(x, z) || kir.some(P => inPoly(x, z, P)) || kolTaken(x, z, m - .5) || gangTaken(x, z, .2),
      clear: (x, z) => { const [t, s] = trenchLocal(x, z); return inKir(x, z, 0) || inBuilding(x, z, .15) || (Math.abs(s) < 11 && t > T.open - 4 && t < T.len + 4) || garGroundAt(x, z) || stairTaken(x, z) || korTaken(x, z, .2) || kolTaken(x, z, -.05); } }); }
  await andas('v426');
  const look = reader(g); buildBands(scene, { groundY, free: (k, x, z) => !inBuilding(x, z) && !slabbed(x, z) && !onRoad(x, z) && (k === 'vit' || look(x, z)[2] > 200) && !korTaken(x, z, .3) && !onPit(x, z, .5) && !W.rings.some(q => Math.hypot(q[0] - x, q[1] - z) < 5.1) });
  await andas('v428');
  buildKlotter(scene, Batch); buildGang(W, scene, B, Batch, addSeg, addCircle); buildGarage(W, scene, B, Batch, addSeg, addCircle); for (const [x, z, y, w, logo, off = .25] of [[50, -101.4, 8.4, 6, 'sats'], [51.6, -99.8, 4.75, 4.4, 'hemkopr', 2.36], [46.4, -104.8, 4.75, 3.4, 'coop', 2.36], [49.6, -93.4, 8.4, 5, 'sats'], [50.6, -94.4, 4.75, 4.4, 'hemkopr', 2.36], [45.8, -89.9, 4.75, 3.4, 'coop', 2.36]]) signOn(77704, x, z, y, w, '', { logo, off });
  await andas('v430');
  for (const F of W.fronts) F.shut = shutFront(F) || arkFront(F); ahlensGaps(W); buildArkaden(W, scene, B, Batch, addSeg, addCircle, sign); buildMcd(W, scene, B, Batch, addCircle, byId, sign); buildKirunaplan(W, scene, B, Batch, addSeg, addCircle, sign); buildLakarhus(W, scene, B, Batch, byId);
  await andas('v432');
  buildTorget(W, scene, B, addSeg, addCircle, sign, place);
  await andas('v434');
  buildMetro(W, scene, Batch, addSeg, addCircle, B('bark'), sign); await andas('metro'); buildRooms(W, scene, Batch, addSeg, sign, addCircle);
  await andas('Are');
  buildAre(W, scene, B, Batch, { ground: gm, addSeg, addCircle, sign, signOn, isFree, inPoly, inBuilding });
  await andas('Lan');
  buildLan(W, scene, B, Batch, { ground: gm, addSeg, addCircle, sign });
  await andas('Backen');
  buildBacken(W, scene, B, Batch, { ground: gm, addSeg, addCircle, tree: leafTree, bare: (x, z, s) => branch(x, -.1, z, r() * 6, .06, 2.6 * s, .2 * s, 4) });
  await andas('Bracke');
  buildBracke(W, scene, B, Batch, { ground: gm, addSeg, addCircle }); buildOster(W, scene, B, Batch, { ground: gm, addSeg, addCircle });
  await andas('Ruins');
  buildRuins(W, scene, B, Batch, { addCircle, isFree, inPoly, inBuilding, trenchLocal, T, BOUNDS, plans, onHill: (x, z, m) => onHill(x, z, m) || onAre(x, z, m) || onLan(x, z, m) || onKir(x, z, m) || onOst(x, z, m) || onPit(x, z, m) || onDeck(x, z) }); await andas('shades'); buildShades(W, scene, TX.facades, { isFree, BOUNDS, inBuilding, rayWalls }); buildVitrines(W, scene, TX.shopfront.lit, { isFree, BOUNDS, inBuilding });
  await andas('Signs');
  buildSigns(W, scene, Batch);
  await andas('Windows');
  buildWindows(W, scene, Batch, TX.shopfront.lit, (F, holes) => { // window by window, each of the kind that the nearest shop has
    const { a, q, n, c, o } = F, len = Math.hypot(q[0] - a[0], q[1] - a[1]), bay = len / c, at = t => [a[0] + (q[0] - a[0]) * t / len, a[1] + (q[1] - a[1]) * t / len], clip = (l, t) => l.map(([g, h, ...e]) => [Math.max(0, g - t), Math.min(bay, h - t), ...e]).filter(([g, h]) => h - g > .01);
    for (let i = 0; i < c; i++) { const t = i * bay, [x, z] = at(t + bay / 2), [v0, v1] = rowV(kindAt(x, z, x, i)); gaps = clip(F.gaps, t); cuts = clip(holes, t); face('shopfront', at(t), at(t + bay), 0, 3.8, o + (c - 1 - i) / 8, v0, o + (c - i) / 8, v1, [n[0], 0, n[1]]); } gaps = cuts = []; }, { addSeg, isFree, inBuilding, inPoly, BOUNDS, ROOMS, byId, METRO });
  await andas('Pajala');
  buildFaren({ B, addCircle, losa });
  buildPajala(W, scene, B, Batch, addSeg, addCircle); buildSolgard(B, addSeg, addCircle); buildSolgrand(W, scene, B, addSeg, addCircle);
  await andas('Paving');
  buildPaving(W, scene, reader(g2), { isFree: (x, z, q) => !onAre(x, z, 1) && !onLan(x, z, 1) && !onKir(x, z, 1) && !onOst(x, z, 1) && isFree(x, z, q), BOUNDS });
  await andas('Vittangi');
  buildVittangi(B, byId, addSeg, addCircle, sign); buildAronsson(B, addCircle, sign); buildTomas(B, addCircle, addSeg); buildVittplan(B, addCircle, sign);
  buildLikt(W, scene, B, Batch, { byId, addSeg, addCircle, tree: leafTree }); buildLikt2(W, scene, B, Batch, { byId, addSeg, addCircle, tree: leafTree, car: volvo, doors: ROOMS }); buildFoton(W, scene, byId, frame); for (const l of circGrid.values()) for (const c of [...olds, ...l.filter(c => undre && c.x === undre[0] && c.z === undre[1] && c.r === .15)]) { const i = l.indexOf(c); if (i >= 0) l.splice(i, 1); } streetLamps(W, B, MAP.roads, { addCircle, isFree, onRoad, inBuilding, inPoly, covered: (x, z) => [[0, 0], [.4, 0], [-.4, 0], [0, .4], [0, -.4]].some(([a, b]) => overHead(x + a, z + b, 1) < 9), free: (x, z) => z < 205 && !onLan(x, z, 3) && !onKir(x, z, 3) && !onOst(x, z, 3) });
  await andas('mat');
  // ---- materials for all batches
  const M = { shopfront: L(TX.shopfront.map, { emissive: 0xffffff, emissiveMap: TX.shopfront.glow, emissiveIntensity: 1.1 }), awning: L(TX.concrete, { color: 0x7f9ed8, transparent: true, forceSinglePass: true, opacity: .42, depthWrite: false, emissive: 0x0e1830, side: 2 }), churchbrick: L(TX.churchbrick), mosaic: L(TX.mosaic, { emissive: 0x2a1c04 }), pinkwall: L(TX.pinkwall), planks: L(TX.planks), rooftile: L(TX.rooftile), rooftar: L(TX.rooftar), teal: L(TX.concrete, { color: 0x9ad0c4, emissive: 0x1c3430, side: 2 }), cream: L(TX.concrete, { color: 0xffeccc, emissive: 0x4a4234, side: 2 }), leaves: L(TX.leaf, { color: 0x6a9a48, flatShading: true }), cloth: L(TX.noise, { side: 2, emissive: 0x2a2826 }), granit: L(wallTex()), concrete: L(TX.concrete), solbase: L(TX.concrete, { color: 0x7a7c82 }), metal: L(TX.metal), redglass: L(TX.redglass, { emissive: 0x3a0503 }), stone: L(TX.stone), dark: L(TX.noise, { color: 0x2a2522 }), bark: L(TX.bark, { color: 0x4a3a30 }), needles: L(TX.needle, { color: 0x2c3a26, flatShading: true }), rust: L(TX.noise), canvas: L(TX.noise, { side: 2 }), green: L(TX.noise), dustm: L(TX.dust) };
  const whole = ['leaves', 'needles', 'bark', 'awning', 'shopfront', 'rooftile', 'rooftar']; for (const [k, b] of Object.entries(batches)) { await andas(); const f = k.startsWith('f_') && TX.facades[k.slice(2)], cut = f || whole.includes(k) || b.p.length < 45000 ? (m, s) => b.tiles(m, s) : (m, s) => b.near(m, s, W.small); for (const m of cut(f ? L(f.map, { emissive: 0xffffff, emissiveMap: f.glow, emissiveIntensity: .95 }) : M[k], k !== 'awning')) { if (k === 'awning') m.renderOrder = 3; scene.add(m); } }

  await andas('mesh');
  { const all = new Set([...circGrid.values()].flat()); W.poles = [...all].filter(c => c.pole); } // lamp posts and signs: something to swing round
  // while he is up on one of the great ones no crown of a tree may hang between him and the camera: x y z is where he is, w how wide the hole is (game.js). Ragged at the edge
  W.sikt = { value: new THREE.Vector4() }; W.siktB = { value: new THREE.Vector4() }; /* and the same round whoever of the great ones you are fighting */ M.leaves.onBeforeCompile = s => { s.uniforms.uSikt = W.sikt; s.uniforms.uSiktB = W.siktB; s.fragmentShader = s.fragmentShader.replace('void main() {', `uniform vec4 uSikt, uSiktB;
  bool iVagen(vec4 s, float bort) { if (s.w < .01) return false; vec3 q = (viewMatrix * vec4(s.xyz, 1.)).xyz, p = -vViewPosition; float t = dot(p, q) / dot(q, q); return t < bort && length(p - q * t) < s.w * (.45 + .55 * t) * (.82 + .18 * fract(sin(dot(floor(gl_FragCoord.xy / 3.), vec2(12.99, 78.23))) * 43758.5)); }
void main() {`).replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
    if (iVagen(uSikt, 1.12) || iVagen(uSiktB, 1.03)) discard;`); }; M.leaves.customProgramCacheKey = () => 'lov'; M.bark.onBeforeCompile = M.leaves.onBeforeCompile; M.bark.customProgramCacheKey = M.leaves.customProgramCacheKey; M.needles.onBeforeCompile = M.leaves.onBeforeCompile; M.needles.customProgramCacheKey = M.leaves.customProgramCacheKey;
  W.grows = new Set([M.leaves, M.needles, M.bark]); await raise(W, scene, { addSeg, segs: new Set([...segGrid.values()].flat()), lamps: W.lamps, ground: W.flat, onStreet: (x, z) => onRoad(x, z) || walkY(x, z) > 0 }); await andas(); liftBars(lift); feet(Stad, M, addSeg, scene); await andas(); drawVittplan(Stad, M, scene, W.flat, addSeg); await andas(); drawSol(Stad, M, scene, W.flat, addSeg, addCircle); await andas(); drawLaga(Stad, M, scene, MAP, addHouse, addSeg, addCircle, hillY, (x, z) => !onRoad(x, z)); drawTomas(Stad, M, TX, scene, groundY, addSeg); await andas(); buildEntre(W, scene, Batch, M, TX, addSeg, L); buildTju(W, scene, Batch, addSeg, addCircle, M); buildBio(W, scene, Batch, addSeg, addCircle); buildGrimsta(W, scene, Batch, TX, areDeep);
  await andas('raise');
  storeCollision(W); hallSolid(W); W.out = scene;
  // seen through the doors until the interior has been loaded
  { const b = new Batch(); for (const [u0, u1, v] of [[1.8, 9.8, .5], [9.5, 13.5, 50]]) { const a = storeWorld(u0, v), c = storeWorld(u1, v); b.quad([a[0], 0, a[1]], [c[0], 0, c[1]], [c[0], 3.8, c[1]], [a[0], 3.8, a[1]], 0, 0, 1, 1, [0, 1, 0], [.12, .11, .09]); } W.plug = b.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, side: 2 }), false); scene.add(W.plug); }
  // signs are one draw call each: skip those too far away to read
  { const L = scene.children.filter(m => m.isMesh && !m.isInstancedMesh && m.geometry.type === 'PlaneGeometry' && m.geometry.parameters.width < 20 && m !== W.plug).map(m => [m, 40 + m.geometry.parameters.width * 11]); W.cullSigns = p => { for (const [m, d] of L) m.visible = Math.hypot(m.position.x - p.x, m.position.z - p.z) < d; }; }
  squares(W.paving.stones, 60, W.small); squares(W.globes, 110); W.trees = []; W.thin = thin(scene, new Set([M.leaves]), W.trees);
  W.cullSmall = (p, D) => { W.grimsta.visible = p.z > 40 || p.y > 10; /* from the north there are houses in between, all of the way */ for (const s of W.small) s.m.visible = Math.hypot(s.x - p.x, s.z - p.z) - s.r < D;  for (const t of W.trees) { t.a.visible = Math.hypot(t.x - p.x, t.z - p.z) - t.r < D * .7; t.b.visible = !t.a.visible; } };
  W.batchFor = () => new Batch();
  planParkWays((x, z) => isFree(x, z, .6)); return W;
}
export { Batch, MAP };
