// The manager of Coop. A few steps in the grille comes down and the lights go out, and he stands chopping behind the counter with the post, out on the open floor. Nobody has to go to him at once:
// the others are among the shelves and can be taken one by one in the dark. Come near and he climbs over the counter. While you fight, the others only watch (respekt.js).
// When he has lost half his life it goes all black, there is nothing but his eyes, and then he stands in front of you with a cleaver in each hand. What you have parried still counts.
import * as THREE from 'three';
import { addSeg, rayWalls, isFree, Batch } from './world.js';
import { storeWorld, storeLocal, DEEP } from './store.js';
import { sfx } from './audio.js';
import { announce, spela, look, lens, clear, unseen } from './film.js';
import { animate, reach } from './characters.js';
import { coopScene } from './scener.js';
import { G, scene, P, W, enemies, spawn, burst, drop, drop_, ui } from './game.js';
const US = [61, 65, 69, 73, 77], VS = [14.5, 27.2, 40.5], N = US.flatMap(u => VS.map(v => [u, v])), Y = DEEP + .6; let e = null, seg, grille, spot;
const DISK = [47.2, 42.95], FRAM = [47.2, 38.5], GOLV = [50.5, 33.5]; // behind the counter, in front of it, and the middle of the floor
const S = q => (q = Math.max(0, Math.min(1, q))) * q * (3 - 2 * q), L = (a, b, q) => a + (b - a) * q, V = (x, y, z) => new THREE.Vector3(x, y, z);
export const chef = () => e; const KALL = 0xcfe0ff, ROD = 0xff3018;
const see = (a, b) => { const p = storeWorld(...a), q = storeWorld(...b); return rayWalls(p[0], Y, p[1], q[0], Y, q[1]) === 1; }, man = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
export function buildChef() {
  const a = storeWorld(24.2, 26), b = storeWorld(24.2, 35); seg = addSeg(...a, ...b, DEEP - .5, DEEP + 4.2); seg.on = false; const B = new Batch(), ang = -Math.atan2(b[1] - a[1], b[0] - a[0]);
  for (let i = 0; i <= 18; i++) { const k = i / 18; B.box(a[0] + (b[0] - a[0]) * k, DEEP + 1.6, a[1] + (b[1] - a[1]) * k, .06, 3.3, .06, ang, [.5, .52, .56]); } for (let y = .2; y < 3.3; y += .5) B.box((a[0] + b[0]) / 2, DEEP + y, (a[1] + b[1]) / 2, 9, .05, .05, ang, [.5, .52, .56]); grille = B.mesh(new THREE.MeshLambertMaterial({ vertexColors: true }), false); grille.visible = false; scene.add(grille);
  const [x, z] = storeWorld(52.6, 42.9), S = new Batch(), q = storeWorld(52.6, 41.9), f = Math.atan2(q[0] - x, q[1] - z); S.box(0, .62, 0, 1, 1.24, .8, 0, [.24, .27, .3]); S.box(0, .64, .41, .86, 1.06, .03, 0, [.34, .38, .42]); S.geom(new THREE.CylinderGeometry(.13, .13, .07, 12).rotateX(Math.PI / 2).translate(-.12, .72, .45), null, [.8, .7, .3]); S.box(.26, .7, .45, .06, .26, .07, 0, [.8, .8, .82]); const m = S.mesh(new THREE.MeshLambertMaterial({ vertexColors: true }), false); m.position.set(x, DEEP, z); m.rotation.y = f; scene.add(m);
  const C = [[-.5, -.45], [.5, -.45], [.5, 1.1], [-.5, 1.1]] /* all the way to the wall: in the crack behind it he was squeezed out through the wall */.map(p => storeWorld(52.6 + p[0], 42.9 + p[1])); C.forEach((p, i) => addSeg(...p, ...C[(i + 1) % 4], DEEP - .3, DEEP + 1.2, false));
  G.chefSafe = { x: q[0], y: DEEP, z: q[1], fn: start };
  for (const [u, v] of [[46, 27], [63, 14.5], [75, 27.2], [63, 40.5], [30, 31]]) { const [x, z] = storeWorld(u, v); W.lamps.push({ x, y: DEEP + 2.9, z, c: 0xff2a1a, i: 5, lum: .12, f: u, in: 1, dark: 1 }); } // emergency lighting
  { const [x, z] = storeWorld(...GOLV); W.lamps.push(spot = { x, y: DEEP + 6, z, c: KALL, i: 85, lum: .1, f: 3, in: 1, dark: 1 }); } // and one lamp that still burns, over the floor where it is to be settled
}
export function blackout(on) {
  if (!!G.blackout === on) return; G.blackout = on; G.relight = 1; const done = new Set(); G.shop3d.traverse(o => { const m = o.material; if (!m || done.has(m)) return; done.add(m); if (m.isMeshBasicMaterial) { m.userData.c ||= m.color.clone(); m.color.copy(m.userData.c).multiplyScalar(on ? .07 : 1); } else if (m.emissiveMap) { m.userData.e ??= m.emissiveIntensity; m.emissiveIntensity = m.userData.e * (on ? .06 : 1); } });
}
// the same man out in the open, for the boss hunt: no dark shop round him
export function chefHunt(x, z) { endChef(); e = spawn('chef', x, z, { raw: 1 }); ogon(e); return e; }
const shop = p => G.zoneOf(p) === 'coop';
function start() { if (e) return; sfx('pa'); blackout(true); seg.on = grille.visible = true; spot.c = KALL; const [x, z] = storeWorld(...DISK); e = spawn('chef', x, z, { raw: 1, zone: 'coop' }); e.a = Math.atan2(storeWorld(...FRAM)[0] - x, storeWorld(...FRAM)[1] - z); e.st = 'chase'; e.last = P.p.clone(); e.home.set(...at3(FRAM)); e.disk = 1; e.own = vantar; ogon(e); setTimeout(() => sfx('door'), 700); }
export function endChef() { if (e && enemies.includes(e) && e.st !== 'dead') drop_(e); e = null; if (seg) seg.on = grille.visible = false; G.svart = 0; blackout(false); }
// ---- behind the counter: chop, chop, chop, and a breath. Sparks fly, so that he can be seen from far off
const at3 = ([u, v]) => { const [x, z] = storeWorld(u, v); return [x, DEEP, z]; };
function vantar(e, dt, d) {
  const l = storeLocal(P.p.x, P.p.z), near = shop(P.p) && P.p.y < DEEP + 1.5 && G.mode === 'play' && !P.dead; e.cd = 1; e.last = P.p.clone(); e.hack = (e.hack ?? 1) - dt; e.r.head.rotation.x = .3;
  if (e.hack < 0) { e.hn = ((e.hn || 0) + 1) % 4; e.hack = e.hn ? .4 : 1.5; const [x, y, z] = at3([DISK[0], 41.5]); burst(V(x, y + 1.2, z), 8, [4, 2.8, 1.2], 4, .03, 3, .4, 7); sfx('klang', 3 + d * .6); }
  if ((near && (l[0] > 44.6 || d < 10.5)) || e.hp < e.max) { if (unseen(e)) { e.own = null; announce(e, true); } else { e.kl = 0; e.own = kliver; } }
  return [0, 0, 0];
}
// up on the counter, over it and down on the floor. k: how far he has come
export function kliv(e, k) { const a = at3(DISK), b = at3(FRAM), h = 1.12 * S((k - .04) / .16) * (1 - S((k - .52) / .13)) + .35 * Math.sin(Math.max(0, Math.min(1, (k - .5) / .17)) * Math.PI); e.p.set(L(a[0], b[0], k), DEEP + h, L(a[2], b[2], k)); if (k > .66 && !e.ner) { e.ner = 1; sfx('thud'); G.quake(.4); burst(V(e.p.x, DEEP + .1, e.p.z), 22, '#8a8c94', 4, .13, 1.8, .9, 3); } if (k > .16 && !e.upp) { e.upp = 1; sfx('thud', 2); } return k < .2 || (k > .52 && k < .72); }
// he has already said who he is: then he just comes
function kliver(e, dt) { e.kl += dt / 1.1; const low = kliv(e, Math.min(1, e.kl)); animate(e.r, { speed: 3.4, dt, combo: 3, crouch: low }); e.r.root.position.copy(e.p); e.r.root.rotation.y = e.a; if (e.kl >= 1) { e.p.y = DEEP; e.own = null; e.disk = 0; e.cd = .5; sfx('roar'); } return null; }
// ---- his eyes: they burn in the dark, and flare up while he winds himself up
let glow; const glowArt = () => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.18, 'rgba(255,120,60,.8)'); q.addColorStop(.5, 'rgba(255,40,10,.22)'); q.addColorStop(1, 'rgba(255,20,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); };
function ogon(e) { glow ||= new THREE.SpriteMaterial({ map: glowArt(), color: new THREE.Color(2.6, 1.5, 1.1), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); e.ogon = [-.06, .06].map(x => { const s = new THREE.Sprite(glow); s.position.set(x, .158, .175); s.scale.setScalar(.2); e.r.head.add(s); return s; }); }
// ---- half his life gone
const TVA = { slack: .8, fram: 2, slut: 3.3 };
function dubbel(e) { if (e.fas) return; e.fas = 1; const w = e.r.hand.children[0]; if (w) { e.r.yxa = w.clone(); e.r.handL.add(e.r.yxa); } }
function klar(e) { const [x, z] = plats(e); if (!e.flyttad) { e.p.x = x; e.p.z = z; } dubbel(e); G.svart = 0; if (shop(e.p)) spot.c = ROD; e.a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z); e.st = 'chase'; e.cd = .8; e.last = P.p.clone(); e.rush = false; P.inv = Math.max(P.inv, .8); lens(62); G.relight = 1; }
// where he comes out of the dark: in front of you, a few steps off, with nothing in between. Otherwise where he is
function plats(e) { const a = Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z); for (const d of [4, 3.4]) for (const o of [0, .5, -.5, 1, -1, 1.6, -1.6]) { const x = P.p.x + Math.sin(a + o) * d, z = P.p.z + Math.cos(a + o) * d; if ([.45, 1.5].every(h => [-.6, 0, .6].every(w => rayWalls(P.p.x + Math.cos(a + o) * w, P.p.y + h, P.p.z - Math.sin(a + o) * w, x + Math.sin(a + o) * .8 + Math.cos(a + o) * w, P.p.y + h, z + Math.cos(a + o) * .8 - Math.sin(a + o) * w) === 1))) return [x, z]; } return [e.p.x, e.p.z]; }
function morker(e) {
  const from = e.p.clone(); e.flyttad = 0; e.st = 'chase'; e.open = 0; sfx('growl');
  spela(e, (F, dt) => {
    const t = F.t += dt, r = e.r, one = k => F[k] ? false : (F[k] = 1); if (t < TVA.slack) G.svart = t > .5 && Math.sin(t * 60) > -.2 ? 1 : 0; // a flicker, and out
    if (t >= TVA.slack && one('ut')) { G.svart = 1; sfx('door', 3); const [x, z] = plats(e); from.set(e.p.x, e.p.y, e.p.z); e.p.x = x; e.p.z = z; e.flyttad = 1; } if (t >= TVA.fram && one('in')) { G.svart = 0; if (shop(e.p)) spot.c = ROD; G.relight = 1; dubbel(e); sfx('roar'); sfx('klang'); F.shake = .8; }
    const to = e.a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), fx = Math.sin(to), fz = Math.cos(to), n = t < TVA.slack ? 0 : t < TVA.fram ? 1 : 2, q = n === 1 ? (t - TVA.slack) / (TVA.fram - TVA.slack) : (t - TVA.fram) / (TVA.slut - TVA.fram), back = n === 1 ? 3.2 * (1 - S(q)) : 0;
    P.a = to + Math.PI; P.r.root.rotation.y = P.a; animate(P.r, { speed: 0, dt, idle: 1 }); P.r.root.visible = true; for (const o of enemies) if (o !== e && o.p.distanceTo(P.p) < 9) o.r.root.visible = n < 1;
    r.root.visible = true; r.root.position.set(e.p.x - fx * back, e.p.y, e.p.z - fz * back); r.root.rotation.y = e.a; animate(r, { speed: n === 1 ? 2.4 : 0, dt, jaw: n === 2 ? .7 * S(q * 4) * (1 - S(q * 3 - 2)) : 0, combo: 3 });
    if (n === 2) { const k = S(q / .22) * (1 - S((q - .8) / .2)), u = Math.sin(Math.min(1, q / .55) * Math.PI * 3) * .13; r.torso.rotation.x = .22 * k; reach(r.aR, V(.1 + u, .62, .5), -1, k); reach(r.aL, V(-.1 - u, .7, .44), 1, k); r.head.rotation.x = -.25 * k; if (q < .55 && Math.random() < dt * 60) { const y = e.p.y + 2.05; burst(V(e.p.x + fx * .75, y, e.p.z + fz * .75), 6, [4, 2.6, 1], 6, .03, 4, .45, 8); if (Math.random() < .3) sfx('klang', 5); } } r.dirty = true;
    F.shake = Math.max(0, (F.shake || 0) - dt * 1.4); const j = () => (Math.random() - .5) * F.shake * .3, sx = Math.cos(to) * F.side, sz = -Math.sin(to) * F.side; let c, m;
    if (n === 0) { c = V(P.p.x + fx * 2.3 + sx * 1.1, P.p.y + 1.5, P.p.z + fz * 2.3 + sz * 1.1); m = V(e.p.x, e.p.y + 1.5, e.p.z); lens(50); } // over your shoulder
    else if (n === 1) { c = V(e.p.x + fx * 2.7 + sx * .3, e.p.y + 1.7, e.p.z + fz * 2.7 + sz * .3); m = V(e.p.x, e.p.y + 1.95, e.p.z); lens(38); } // nothing but the eyes
    else { const d = L(3.3, 2.5, S(q)); c = V(e.p.x + fx * d + sx * .8, e.p.y + .75, e.p.z + fz * d + sz * .8); m = V(e.p.x, e.p.y + 1.6, e.p.z); lens(L(50, 56, q)); }
    c = clear(m, c); c.x += j(); c.y = Math.max(DEEP - 9, c.y + j()); look(c, m, n === 2 ? F.side * .07 : 0); return t < TVA.slut;
  }, () => klar(e), .5);
}
export function chefDead() { G.svart = 0; if (G.hunt || !e) { e = null; return; } G.S.q.chef = 1; delete G.S.q.fallen; const p = e.p.clone(); e = null; seg.on = grille.visible = false; blackout(false); sfx('secret'); coopScene(); for (let i = 0; i < 40; i++) drop('kr', p); if (!G.S.q.win) { G.S.hpMax += 2; ui.title('kr kr kr heart +1', '', 3); } /* only the first time */ P.hp = G.S.hpMax; G.save(); }
// patrol: from crossing to crossing, leaning towards where you are
export function patrol(e) { if (!shop(e.p)) return new THREE.Vector3(e.home.x + (Math.random() - .5) * 14, 0, e.home.z + (Math.random() - .5) * 14); const a = storeLocal(e.p.x, e.p.z), l = storeLocal(P.p.x, P.p.z), i = N.reduce((b, n, j) => man(n, a) < man(N[b], a) ? j : b, 0), [u, v] = [i / 3 | 0, i % 3], c = [[u + 1, v], [u - 1, v], [u, v + 1], [u, v - 1]].filter(q => q[0] >= 0 && q[0] < 5 && q[1] >= 0 && q[1] < 3).map(q => q[0] * 3 + q[1]).filter(j => j !== e.prev); c.sort((a, b) => man(N[a], l) - man(N[b], l)); e.prev = i; const [x, z] = storeWorld(...N[Math.random() < .55 ? c[0] : c[Math.random() * c.length | 0]]); return new THREE.Vector3(x, 0, z); }
// a way around the shelves and the tills: shortest path over crossings that see each other with room to spare
const M = [...N, [57, 14.5], [57, 8], [61, 5], [56.5, 29.7], [56.5, 37], [56.5, 20], [48, 29.7], [48, 37], [48, 20], [48, 9], [48, 15], [53, 15.5], [26.2, 31.3], [24.7, 29.9], [24.7, 32.6], [27.4, 29.9], [30.5, 30], [33.4, 36.5], [40, 30], [40, 41.6], [46, 41], [40.5, 15.6], [45.5, 27], [35.6, 27], [35.6, 15], [35.2, 10], [35, 4.6], [46.4, 5], [26, 27.2], [26, 15], [35, 22], [52.5, 40], [77, 5.5], [82.2, 5.5], [77, 20.5], [82.2, 20.5], [77, 37.8], [82.2, 37.8], [69, 11]]; let D = null, E;
const wide = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / l * .5, y = (b[0] - a[0]) / l * .5; return see([a[0] + x, a[1] + y], [b[0] + x, b[1] + y]) && see([a[0] - x, a[1] - y], [b[0] - x, b[1] - y]); };
function graph() { D = M.map((a, i) => M.map((b, j) => i === j ? 0 : wide(a, b) ? Math.hypot(a[0] - b[0], a[1] - b[1]) : 1e6)); E = D.map(r => [...r]); for (let k = 0; k < M.length; k++) for (let i = 0; i < M.length; i++) for (let j = 0; j < M.length; j++) D[i][j] = Math.min(D[i][j], D[i][k] + D[k][j]); }
export function nav(e, g) {
  const a = storeLocal(e.p.x, e.p.z), b = storeLocal(g.x, g.z); if (wide(a, b)) { e.nv = null; return g; } if (e.nv && (e.nt -= 1) > 0 && Math.hypot(a[0] - e.nv.n[0], a[1] - e.nv.n[1]) > .5) return e.nv; e.nt = 40; if (!D) graph();
  const far = (n, q) => Math.hypot(n[0] - q[0], n[1] - q[1]), to = M.map(n => wide(n, b) ? far(n, b) : see(n, b) ? 90 /* in sight, but he does not fit through there */ : 1e6); if (Math.min(...to) >= 1e6) { const i = M.reduce((m, n, j) => far(n, b) < far(M[m], b) ? j : m, 0); to[i] = 40; } // in a nook that no crossing sees into: as near as he can get
  const left = M.map((n, i) => Math.min(...to.map((q, j) => D[i][j] + q))); let best = -1, m = 1e9; M.forEach((n, i) => { const d = far(n, a); if (!see(a, n)) return; const k = d * (wide(a, n) ? 1 : 1.5) + left[i]; if (k < m) { m = k; best = i; } }); if (best < 0) return g;
  // he stands on it: on to the next one along the way, never back to the one he came from
  if (far(M[best], a) < .55) { let nx = -1, w = to[best]; E[best].forEach((q, j) => { if (j !== best && q < 1e6 && q + left[j] < w) { w = q + left[j]; nx = j; } }); if (nx < 0) { e.nv = null; return g; } if (see(a, M[nx]) || far(M[best], a) < .2) best = nx; }
  const [x, z] = storeWorld(...M[best]); return e.nv = { x, z, n: M[best] };
}
// past the tills and a few steps in among the shelves: the grille comes down behind you and he puts the lights out
const IN = 35; export const chefWaits = () => !e && !G.S.q.chef && !G.hunt && !G.noChef && G.mode === 'play' && !P.dead && P.p.y < DEEP + 1.5 && shop(P.p) && storeLocal(P.p.x, P.p.z)[0] > IN;
export function updChef(lights) {
  if (chefWaits()) start(); if (!e || e.st === 'dead') return; const f = e.r.head;
  if (!e.fas && e.hp <= e.max / 2) e.vill ??= G.t; const brad = G.t - (e.vill ?? G.t) > .7; // he waits for a good moment, but not for long: whoever hammers away would otherwise have him down before it came
  if (!e.fas && !e.own && !e.only && e.hp > 0 && e.hp <= e.max / 2 && (e.st === 'chase' || (brad && (e.st === 'stun' || e.st === 'wind'))) && G.mode === 'play' && !P.dead && !e.dying && !(e.kneel > 0) && !(e.tired > 0) && !(P.leap > 0) && !(P.swing > 0 && !brad) && !P.strike && !P.tire && !P.grab) { if (G.manual && !G.films) klar(e); else morker(e); }
  const w = e.st === 'wind' ? Math.min(1, e.t / e.wind) : e.st === 'swing' ? .7 : 0, k = .17 + .13 * w + (G.svart ? .05 : 0) + Math.random() * .015; e.ogon?.forEach(s => s.scale.setScalar(k));
  if (!shop(e.p) || !e.r.root.visible) return; const l = lights[4]; f.getWorldPosition(l.position); l.position.x += Math.sin(e.a) * .5; l.position.z += Math.cos(e.a) * .5; l.color.setHex(0xff2a14); l.intensity = (.35 + 1.5 * w) * (1 - .8 * (G.svart || 0)); // a little of it falls on what he has in front of him
}
