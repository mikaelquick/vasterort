// The neighbour lives in the tall house on the yard at Solursgränd. She looks like any of the dead, with a pink bow in her hair, and she has an axe as long as herself.
// The axe is what fights: it is too heavy for her. It drags along the ground behind her, it takes her with it round and round until she is dizzy, and when it goes down in the asphalt it stays there.
// Until you come up on the yard nothing is seen of her. Then the lit windows round it go dark, one after the other, and when the last is out her door opens.
import * as THREE from 'three';
import { groundY } from './world.js';
import { ROOMS, roomWorld } from './rooms.js';
import { rng } from './textures.js';
import { animate, reach } from './characters.js';
import { BLOWS } from './skogsra.js';
import { G, P, burst, sfx_ as sfx } from './game.js';
import { announce, unseen } from './film.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), R = Math.random, PI = Math.PI, L = (a, b, t) => a + (b - a) * t, sm = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t);
export const HUS = 63917, MID = [136, -84.5], U = [.676, .737], N = [.737, -.676], DARK = 2.5, WALK = 1.9; let D = null, mask = null, count = 0, lit = 0;
const yard = (x, z) => [(x - MID[0]) * U[0] + (z - MID[1]) * U[1], (x - MID[0]) * N[0] + (z - MID[1]) * N[1]];
// ---- the windows: a dark pane in front of every one that is lit on the walls that face the yard. All of them are one mesh, and how much of it is drawn says how many are out
export function buildFrun(W, scene, facades) {
  const h = ROOMS.find(r => r.b === HUS && r.kind === 'port'); D = { R: h, a: Math.atan2(h.nx, h.nz) }; const q = [], r = rng(148), F = facades.towersol;
  for (const b of W.bays) { if (b.k !== 'f_towersol') continue; const [mu, mv] = yard((b.a[0] + b.b[0]) / 2, (b.a[1] + b.b[1]) / 2); if (Math.abs(mu) > 62 || Math.abs(mv) > 40 || (MID[0] - (b.a[0] + b.b[0]) / 2) * b.n[0] + (MID[1] - (b.a[1] + b.b[1]) / 2) * b.n[2] < 1) continue; /* only what can be seen from the yard */
    const l = Math.hypot(b.b[0] - b.a[0], b.b[1] - b.a[1]), w = l / b.c, dx = (b.b[0] - b.a[0]) / l, dz = (b.b[1] - b.a[1]) / l; for (let f = 0; f < b.f; f++) for (let c = 0; c < b.c; c++) { const i = Math.floor((b.o + (b.c - c - .5) / 4) * 4 + 8) % 4, j = 3 - Math.floor((b.ov + (f + .5) / 4) * 4 + 8) % 4; if (!F.on[j][i]) continue; const t = (c + .5) * w, y1 = b.y0 + (b.y0 < 4 ? D.R.y0 || 0 : 0) /* the tall ones are lifted afterwards (hojd.js), the long one is not */ + (f + 1) * b.fh - b.fh * 7 / 32; q.push({ x: b.a[0] + dx * t + b.n[0] * .05, z: b.a[1] + dz * t + b.n[2] * .05, dx, dz, w: w * F.win[0] / 64, y0: y1 - b.fh * F.win[1] / 32, y1, k: r() }); } }
  q.sort((a, b) => a.k - b.k); count = q.length; const p = [], ix = []; q.forEach((o, i) => { for (const [s, y] of [[-1, o.y0], [1, o.y0], [1, o.y1], [-1, o.y1]]) p.push(o.x + o.dx * o.w * s, y, o.z + o.dz * o.w * s); ix.push(...[0, 1, 2, 0, 2, 3].map(k => k + i * 4)); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); mask = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x0b1020, transparent: true, forceSinglePass: true, opacity: .9, depthWrite: false, side: 2, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); mask.renderOrder = 1; mask.visible = false; scene.add(mask); D.win = q;
}
const dark = n => { lit = Math.max(0, Math.min(count, n)); mask.visible = lit > 0; mask.geometry.setDrawRange(0, lit * 6); };
export const frunHome = () => D && roomWorld(D.R, 0, -3.4), frunState = () => ({ count, out: lit, D });
export const nyFrun = () => mask && dark(0);
// ---- hidden, and how she comes. e.gom: 1 waits, 2 the lights go out, 3 the picture is about to begin, 4 out through her door
export function gomFru(e) { dark(0); e.gom = 1; e.gone = 1; e.lurk = 1; e.gt0 = 0; const [x, z] = roomWorld(D.R, 0, 2.6); e.p.set(x, D.R.y0 || 0, z); e.a = D.a; e.r.root.visible = false; e.r.root.position.copy(e.p); }
function klar(e) { e.gom = 0; e.bock = 0; e.gone = 0; e.lurk = 0; e.p.copy(e.home).y = groundY(e.home.x, e.home.z, D.R.y0); e.r.root.visible = true; e.r.root.position.copy(e.p); dark(count); }
export const slappFru = e => { if (e.gom) klar(e); };
// one more, and one more, and faster. Every one of them is heard
function slack(t) { const n = Math.floor(count * Math.min(1, t / DARK) ** 1.8); if (n > lit) { const w = D.win[n - 1]; sfx('click', Math.min(20, Math.hypot(w.x - P.p.x, w.z - P.p.z) * .35)); if (n === count) sfx('thud'); dark(n); } }
// out of the door with the axe after her
function ut(e, t, dt) { const k = Math.min(1, t / WALK), [x, z] = roomWorld(D.R, 0, L(2.6, -3.4, k)); D.R.pass = .6; e.p.set(x, groundY(x, z, D.R.y0), z); e.a = D.a; e.r.root.visible = true; e.r.root.position.copy(e.p); e.r.root.rotation.y = e.a; if (e.r.bk) sjunk(e.r, -e.r.bk); animate(e.r, { speed: k < 1 ? 6 / WALK : 0, dt }); const v = L(2.6, -3.4, k); e.bock = sm((1.7 - v) / .8) * (1 - sm((-1.1 - v) / 1)); /* the door is made for shorter people */ yxan(e, dt, k < 1 ? 3 : 0); return k; }
export function frun(e, dt) {
  if (!e.gom) return false; e.gone = 1; e.r.root.visible = false; if (G.mode !== 'play') return true; const t = e.gt0 += dt;
  if (e.gom === 1) { e.gt0 = 0; const [u, v] = yard(P.p.x, P.p.z); if (P.dead || P.room || P.grab || P.p.y < 1.8 || Math.abs(u) > (P.crouch ? 9 : 17) || v < -9.5 || v > 17) return true; e.gom = 2; sfx('thud', 8); return true; }
  if (e.gom === 2) { const film = unseen(e); slack(t); if (t < (film ? DARK * .62 : DARK)) return true; if (film) { e.gom = 3; e.gt1 = t; e.gt0 = 0; announce(e, true); } else { e.gom = 4; e.gt0 = 0; } return true; }
  if (e.gom === 3) { slack(e.gt1 + t); if (t > 1.6) { e.gom = 4; e.gt0 = 0; } return true; }
  dark(count); if (ut(e, t, dt) < 1) { e.r.root.visible = true; return true; } klar(e); e.a = D.a; e.st = 'chase'; e.det = 1; e.lost = 0; e.see = true; e.last = P.p.clone(); e.cd = .7; sfx('roar'); return false;
}
// the first picture: the whole house from the yard while the last lights go out, and then her door
export const SHOT = 4.3, CUT = 1.35;
export function frunFilm(F, dt) {
  const e = F.e, t = F.t, at = (n, s, y) => { const [x, z] = roomWorld(D.R, s, -n); return V(x, (D.R.y0 || 0) + y, z); };
  if (t < CUT) { e.r.root.visible = false; slack((e.gt1 || DARK * .62) + t * 1.05); return [at(19, F.side * 5, 1.1), at(0, F.side * -2 , 5.5 - t), 66]; }
  dark(count); const k = ut(e, t - CUT - .25, dt); if (t < CUT + .3) e.r.root.visible = false; const q = sm((t - CUT) / (SHOT - CUT)); if (k === 1) e.a = D.a + Math.atan2(Math.sin(F.to - D.a), Math.cos(F.to - D.a)) * sm((t - CUT - .25 - WALK) / .5); e.r.root.rotation.y = e.a;
  return [at(L(8.4, 7.2, q), F.side * 2.3, .55), at(L(.5, 2.6, q), 0, L(1, 1.7, q)), 46];
}
// ---- the axe. It belongs to her whole body and not to a hand: which way it points round her, up or down, how high and how far out she holds it, which way the edge is turned, how far to the side, and where on the shaft the left hand is
const REST = [-2.85, -.5, .76, .06, 0, -.37, .3], ROW = {
  y: { u: [0, 2.3, 1.7, .22, 0, 0, .42], m: [0, -.2, 1, .42, 0, 0, .42], b: [0, -.44, .68, .46, 0, 0, .42] },
  G: { u: [0, 2.6, 1.74, .26, 0, 0, .42], m: [0, -.22, 1, .46, 0, 0, .42], b: [0, -.5, .62, .5, 0, 0, .42] },
  x: { u: [-1.5, .02, .98, .3, PI / 2, 0, .4], m: [0, 0, .98, .46, PI / 2, 0, .4], b: [1.1, -.05, .95, .4, PI / 2, 0, .4] },
  w: { u: [-1.5, .02, .98, .3, PI / 2, 0, .4], m: [0, 0, .98, .46, PI / 2, 0, .4], b: [1.1, .1, 1, .4, PI / 2, 0, .4] },
  l: { u: [1.35, .3, 1.08, .26, -PI / 2, 0, .4], m: [0, 0, 1, .46, -PI / 2, 0, .4], b: [-1.2, .15, 1, .34, -PI / 2, 0, .4] }, m: { u: [-1.35, .3, 1.08, .26, PI / 2, 0, .4], m: [0, 0, 1, .46, PI / 2, 0, .4], b: [1.2, .15, 1, .34, PI / 2, 0, .4] },
  s: { u: [-2.7, -.5, .72, .12, PI, -.3, .36], m: [-.12, .02, .85, .44, PI, 0, .4], b: [.3, 1.35, 1.35, .3, PI, 0, .4] },
  p: { u: [1.5, .3, 1.05, .2, 0, -.42, .85], m: [1.5, .3, 1.12, .66, 0, -.42, .85], b: [1.5, .3, 1.1, .6, 0, -.42, .85] },
  c: { u: [-1.35, .28, 1.2, .24, PI / 2, 0, .42], m: [.02, -.08, 1.05, .62, PI / 2, 0, .42], b: [.12, -.12, 1, .02, PI / 2, 0, .42] }
}, FELL = [.5, .02, .06, .5, PI / 2, -.4, .3], LAGD = [-2.75, .02, .06, .1, PI / 2, -.62, .3], HEAD = 1.42;
const QA = new THREE.Quaternion(), QM = new THREE.Quaternion(), X = V(1), Y = V(0, 1), Z = V(0, 0, 1), C = V(), T = V(), INV = new THREE.Matrix4(), tip = V();
const turn = (q, o) => q.setFromAxisAngle(Y, o[0]).multiply(QA.setFromAxisAngle(X, -o[1])).multiply(QA.setFromAxisAngle(Z, o[4]));
// from one way of holding it to another. Each number for itself, so that the axe goes round in front of her or past her right side, and never the short way through her back
const satt = (q, o) => { for (let i = 0; i < 7; i++) q.s[i] = o[i]; ror(q); }, ror = q => { const o = q.s; turn(q.q, o); q.p.set(Math.sin(o[0]) * o[3] + o[5], o[2], Math.cos(o[0]) * o[3]); q.l = o[6]; }, place = (o, q, k) => { for (let i = 0; i < 7; i++) q.s[i] += (o[i] - q.s[i]) * k; ror(q); };
// a nod and a little down in the knees; taken back before the next picture, or it would grow
const sjunk = (r, k) => { r.bk = (r.bk || 0) + k; r.head.rotation.x += k * .5; r.body.position.y -= k * .06; for (const l of [r.lL, r.lR]) { l.rotation.x -= k * .35; l.f.rotation.x += k * .7; } };
// the axe is never inside her. Her body is four cones and a ball that follow her as she bends and turns (to: how far along d a point of the axe has to go to be outside), and the axe is moved out in front of her, or out to the side when it is behind her
const KON = [['torso', .03, .2, .6, .25], ['body', -.53, .29, .03, .19], ['lL', -.45, .09, 0, .11], ['lR', -.45, .09, 0, .11], ['fL', -.42, .07, 0, .09], ['fR', -.42, .07, 0, .09]], PKT = [[.1, 1.42], [-.33, 1.05], [-.33, 1.4], [-.33, 1.7], [-.44, 1.42]], MAT = KON.map(() => new THREE.Matrix4()), HM = new THREE.Matrix4(), DIR = V(), PT = V(), LP = V(), LR = V(), KOLL = .06; for (let z = -.15; z < 1.5; z += .09) PKT.push([0, z]);
const del = (r, n) => n === 'fL' ? r.lL.f : n === 'fR' ? r.lR.f : r[n], ut2 = (x, z, dx, dz, R) => { const a = dx * dx + dz * dz, b = x * dx + z * dz, c = x * x + z * z - R * R, d = b * b - a * c; return a < 1e-4 || d <= 0 || (c >= 0 && b > 0) ? 0 : (-b + Math.sqrt(d)) / a * Math.min(1, (R - Math.abs(x * dz - z * dx) / Math.sqrt(a)) / .09); }; // also when it is behind her: she throws herself forward and would run past it
function utanfor(e, q, ax, dt) {
  const r = e.r; r.root.updateWorldMatrix(true, true); INV.copy(r.root.matrixWorld).invert(); KON.forEach((k, i) => MAT[i].multiplyMatrices(INV, del(r, k[0]).matrixWorld).invert()); HM.multiplyMatrices(INV, r.head.matrixWorld).invert();
  const k = sm((Math.abs(q.s[0]) - 1.7) / .7); DIR.set(-k, 0, 1 - k).normalize(); let t = 0;
  for (let n = 0; n < 3; n++) { let m = 0; for (const [y, z] of PKT) { PT.set(0, y, z).applyQuaternion(ax.quaternion).add(ax.position).addScaledVector(DIR, t); KON.forEach((o, i) => { LP.copy(PT).applyMatrix4(MAT[i]); if (LP.y < o[1] - .03 || LP.y > o[3] + .03) return; LR.copy(DIR).transformDirection(MAT[i]); m = Math.max(m, ut2(LP.x, LP.z, LR.x, LR.z, o[2] + (o[4] - o[2]) * (LP.y - o[1]) / (o[3] - o[1]) + KOLL)); });
    LP.copy(PT).applyMatrix4(HM); LP.y -= .14; const h = .16 + KOLL, d = h * h - LP.y * LP.y; if (d > 0) { LR.copy(DIR).transformDirection(HM); m = Math.max(m, ut2(LP.x, LP.z, LR.x, LR.z, Math.sqrt(d))); } } t += m; if (m < .004) break; }
  q.o ||= V(); q.o.lerp(C.copy(DIR).multiplyScalar(Math.min(1, t)), t > q.o.length() ? 1 : 1 - Math.exp(-dt * 12)); ax.position.add(q.o);
}
// where on the shaft a hand can hold: where it should, or as near that as the arm is long. The right one never above the left
const grepp = (r, ax, arm, l, s) => { arm.getWorldPosition(LP); ax.worldToLocal(LP); const h = .68 * .68 - LP.x * LP.x - LP.y * LP.y, k = h > 0 ? Math.sqrt(h) : 0; return Math.max(s < 0 ? -.1 : .12, Math.min(s < 0 ? .55 : .9, Math.max(LP.z - k, Math.min(LP.z + k, l)))); };
// while something is done to her she has let go of it: it drops beside her, pointing away from whoever stands in front of her, and is not in his way
export function slappYxan(e, t) { const r = e.r, q = r.yx ||= { s: [...REST], s0: [...REST], q: new THREE.Quaternion(), p: V(), l: .3, both: 0 }, k = Math.min(1, t / .3); satt(q, LAGD); q.key = ''; q.both = 0; q.o?.set(0, 0, 0); r.rad.position.copy(q.p); r.rad.position.y += .7 * (1 - k * k); r.rad.quaternion.copy(q.q); }
export function yxan(e, dt, speed = 0) {
  const r = e.r, ax = r.rad, bo = e.bock || 0; if (e.pull > 0) dra(e, dt); if (!ax) return; const st = e.st, now = st === 'wind' || st === 'swing' ? e.mv?.[e.n] : '', B = ROW[now], low = st === 'dead' || e.kneel > 0 || st === 'held', q = r.yx ||= { s: [...REST], s0: [...REST], q: new THREE.Quaternion(), p: V(), l: .3, both: 0 }; if (!Number.isFinite(q.p.y)) r.yx = null;
  // the last of a row goes down in the ground whether it hit anything or not, unless it hit you
  if ((now === 'y' || now === 'G') && st === 'swing' && e.boom && !e.done && !e.blk && !e.fastnat && e.n + 1 >= e.mv.length && (e.fastnat = 1) && (e.only || (e.mv.length > 2 && (e.fastn = (e.fastn || 0) + 1) % 2))) { /* only after a long row, and every other time */ e.fast = now === 'G' ? 1.9 : 1.25; e.tug = 0; e.open = Math.max(e.open || 0, e.fast + .45); } if (st === 'wind') e.fastnat = 0;
  const key = B ? st + e.n + e.mv : ''; if (key !== q.key) { q.key = key; q.s0 = [...q.s]; } let skak = 0;
  if (e.kar > G.t) place(ROW.x.m, q, 1); /* he hangs in the shaft, see egna.js */ else if (B && st === 'swing') { const h = BLOWS[now].hit, z = Math.min(1, e.t / h), by = 1 - (1 - sm((e.t - h) / .26)) ** 1.4; if (e.t < h) { satt(q, q.s0); place(B.m, q, now === 'x' || now === 'w' ? sm(z * 3) : z ** 1.6); } else if (!(now === 'x' && e.mv[e.n + 1] === 'x')) { satt(q, B.m); if (e.blk) place(B.u, q, by * .4); else place(B.b, q, by); if (e.fast > 0) skak = Math.sin(G.t * 50) * .012; } }
  else if (B && now === 'x' && e.n) place(B.m, q, 1); else place(B ? B.u : low ? (st === 'dead' && e.brutal ? LAGD : FELL) : REST, q, 1 - Math.exp(-dt * (B ? 5 + 7 * Math.min(1, e.t / e.wind) : 9)));
  ax.position.copy(q.p); ax.quaternion.copy(q.q); if (skak) ax.quaternion.multiply(QM.setFromAxisAngle(X, skak)); if (B && st === 'wind' && e.snap && now !== 'x') ax.quaternion.multiply(QM.setFromAxisAngle(X, Math.sin(e.t * 46) * .012));
  q.both = Math.max(0, Math.min(1, q.both + (B ? dt * 8 : -dt * 4))); if (!B && !low && !now) { r.torso.rotation.x = L(r.torso.rotation.x, .2 + bo * .3, .7); if (bo) sjunk(r, bo); r.torso.rotation.y = L(r.torso.rotation.y, -.28, .7); r.torso.rotation.z = L(r.torso.rotation.z, -.08, .7); }
  if ((!low || st === 'stun') && !(e.kar > G.t)) utanfor(e, q, ax, dt); // both hands on the shaft when she strikes, only the right one while it drags after her
  if (!low) { r.root.updateWorldMatrix(true, true); INV.copy(r.torso.matrixWorld).invert(); for (const [arm, s, w, l] of [[r.aR, -1, 1, 0], [r.aL, 1, sm(q.both), q.l]]) if (w > .01) { T.set(0, 0, grepp(r, ax, arm, l, s)).applyQuaternion(ax.quaternion).add(ax.position).applyMatrix4(r.root.matrixWorld).applyMatrix4(INV); reach(arm, T, s, w); } }
  // iron against asphalt
  const drag = (!B && !low && speed > .6) || (now === 's' && st === 'wind') || (now === 's' && st === 'swing' && e.t < BLOWS.s.hit * .6), d = e.p.distanceTo(P.p); if (drag && d < 40 && r.root.visible) { r.root.updateWorldMatrix(true, true); tip.set(0, -.12, HEAD); ax.localToWorld(tip); const hot = now === 's' ? 3 : 1; if (R() < dt * (hot * 26)) burst(tip.setY(groundY(tip.x, tip.z, e.p.y) + .06), hot, [4, 2.3, .6], hot * 1.6, .035, 2.2, .4, 9); if ((q.sl = (q.sl || 0) - dt) < 0) { q.sl = hot > 1 ? .13 : .34; sfx('gfDrag', d * .5 + (hot > 1 ? 0 : 3)); } }
  if (e.yr > 0) { e.yr -= dt; const w = Math.min(1, e.yr * 1.5); r.body.rotation.z += Math.sin(G.t * 5.2) * .16 * w; r.torso.rotation.y += Math.sin(G.t * 3.7) * .3 * w; r.head.rotation.z += Math.sin(G.t * 6.1) * .3 * w; }
  r.dirty = true;
}
// she has been round too many times: she stands there and sways
export const snurrig = e => e.kind === 'grannfru' && e.mv?.endsWith('x') && e.mv.length > 1;
export function yr(e) { e.st = 'stun'; e.t = e.yr = 1.9; e.open = 1.9; e.cd = Math.max(e.cd, .5); e.leap = false; sfx('pant', e.p.distanceTo(P.p) * .3); }
// what the hook and the shaft do to whoever is hit: to her, and away from her
export function drar(e) { const k = e.mv?.[e.n]; if (k === 'c' || k === 'p') { e.pull = .3; e.pk = k; } }
function dra(e, dt) { e.pull -= dt; if (P.leap > 0 || P.roll > 0 || P.dead || e.st === 'dead') { e.pull = 0; return; } const x = P.p.x - e.p.x, z = P.p.z - e.p.z, d = Math.hypot(x, z) || 1, v = e.pk === 'c' ? d > 1.5 ? -8 : 0 : 8; P.v.x = x / d * v; P.v.z = z / d * v; }
// the lights come back when she is gone
export function updFrun(dt) { if (!mask || !lit || !G.S?.dead.grannfru) return; D.on = (D.on || 0) + dt * 14; if (D.on > 1) { const n = Math.floor(D.on); D.on -= n; dark(lit - n); } }
