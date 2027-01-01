// Four of the living who dare to be out: each with a gun, on the way from one shop to another. They go in, talk for a while with somebody in there, and go on.
// Far away one of them is only a point on a line and costs nothing. The figure exists when you are near, and the ways are looked for a little at a time, never all in one picture.
import { sank } from './hojd.js';
import { human, figure, retire, animate, weapon } from './characters.js';
import { ROOMS, roomWorld } from './rooms.js';
import { collide, isFree as outdoors, groundY, shove } from './world.js';
import { T, trenchLocal } from './metro.js';
import { inCar } from './lures.js';
import { folk } from './people.js';
import { ARMED } from './prat.js';
import { sistaTips } from './bosstips.js';
import { gabbing } from './gab.js';
import { livGang, livKropp } from './liv.js';
import { duel, duelStep, updDuel, endDuel, fresh } from './duell.js';
import { G, P, scene, inter, enemies, ui, manner } from './game.js';
const R = Math.random, D = q => ['DU', q], col = (coat, pants, skin, hair, o = {}) => ({ coat, pants, shirt: coat, belt: '#1c1a18', metal: '#8a8a80', skin, hair, boots: '#1c1814', ...o });
export const WHO = [
  { name: 'JÄGAREN', gun: 'rifle', skin: { col: col('#7a4a2a', '#3f4632', '#dcb298', '#8a7a64', { hat: '#ff7a1a' }), hat: 'skärm', beard: 1, face: 1 } },
  { name: 'MORMODERN', gun: 'shotgun', skin: { col: col('#5a6f9a', '#4a4250', '#e6c4ac', '#dcd8d2', { scarf: '#c84a5a' }), bun: 1, kjol: 1, glas: 1, scarf: 1, scale: .93, face: 1 } },
  { name: 'VÄKTAREN', gun: 'revolver', skin: { col: col('#23262e', '#23262e', '#8a5a3c', '#17100c', { stripe: '#e4f030', hat: '#17181c', badge: '#e8e8e0' }), reflex: 1, badge: 1, lang: 1, hat: 'keps', face: 1, thin: .94 } },
  { name: 'BUDET', gun: 'revolver', skin: { col: col('#18a8a0', '#23252c', '#c98a68', '#2a1a10', { stripe: '#f0f0ea', hat: '#e8e8e0', lace: '#18a8a0', boots: '#f0f0ea' }), track: 1, hat: 'hjälm', face: 1, thin: .9 } }
];
// what they say the first time after you have helped them out, and who comes when one of them is dead: after a long while, and never while you look
const THANKS = [['Jag hade läget under kontroll.', D('Du sprang.'), 'Taktiskt.'], ['Den där var min.', D('Den höll på att äta dig.'), 'Vi umgicks.'], ['Ska du ha dricks?', D('Gärna.'), 'Ät inte gul snö.'], ['Det där skriver vi inte upp.', D('Att jag räddade dig?'), 'Att jag skrek.']];
const HEIR = [
  { name: 'JÄGARENS BROR', skin: { col: col('#4a5a3a', '#4a3a2c', '#dcb298', '#5a4030', { hat: '#c8d020' }), hat: 'skärm', beard: 1, face: 1 } },
  { name: 'FARMODERN', skin: { col: col('#8a4a5c', '#3a3f4a', '#e6c4ac', '#b8b4b0', { scarf: '#4a8a6a' }), bun: 1, kjol: 1, glas: 1, scarf: 1, scale: .95, face: 1 } },
  { name: 'VIKARIEN', skin: { col: col('#2c3a30', '#23262e', '#e0b89a', '#c89a4a', { stripe: '#e4f030', hat: '#17181c', badge: '#e8e8e0' }), reflex: 1, badge: 1, hat: 'keps', face: 1 } },
  { name: 'NYA BUDET', skin: { col: col('#d8547a', '#23252c', '#f0c8a8', '#1a1210', { stripe: '#f0f0ea', hat: '#e8e8e0', lace: '#d8547a', boots: '#f0f0ea' }), track: 1, hat: 'hjälm', face: 1, thin: .92 } } ];
for (const w of [...WHO, ...HEIR]) w.say = ARMED[w.name];
export const walkLines = [...WHO, ...HEIR, { say: THANKS }].flatMap(w => w.say.flat().map(l => Array.isArray(l) ? l[1] : l));
export const walkers = [];
// ---- the ways between the shops: a grid of one metre that is only looked at where somebody needs it
const X0 = -110, Z0 = -130, W = 330, H = 380, cell = new Uint8Array(W * H), ways = new Map(), at = (x, z) => { const i = Math.round(x - X0), j = Math.round(z - Z0); return i < 1 || j < 1 || i >= W - 1 || j >= H - 1 ? -1 : j * W + i; }, px = k => k % W + X0, pz = k => (k / W | 0) + Z0;
// on the street, or in the passage of the tunnelbana as far as Pressbyrån: that one lies inside a house, and nothing else in there is any of their business
const isFree = (x, z, r) => { if (outdoors(x, z, r)) return true; const [t, s] = trenchLocal(x, z); if (t < T.a - 6 || t > -20 || Math.abs(s) > 4) return false; const p = { x, y: 0, z }; collide(p, r); return Math.hypot(p.x - x, p.z - z) < .02; };
const open = k => k >= W && k < W * (H - 1) && k % W > 0 && k % W < W - 1 && /* over the edge the next row begins, on the other side of town */ (cell[k] ||= isFree(px(k), pz(k), .45) && isFree(px(k) + .11, pz(k) + .06, .4) /* right in the middle of a pole nothing pushes you away */ && !inCar(px(k), pz(k), .6) ? 1 : 2) === 1;
const room = (x, z) => isFree(x, z, .4) && !inCar(x, z, .55); // exactly here, not only in the middle of the square
// halfway between two squares. It is asked for over and over, so the answer is kept
const half = new Uint8Array(W * H * 4), between = (k, i, j) => { const a = (k % W) * 2 + i, b = (k / W | 0) * 2 + j, q = b * W * 2 + a; return (half[q] ||= room(px(k) + i / 2, pz(k) + j / 2) ? 1 : 2) === 1; };
const straight = (a, b) => { const dx = px(b) - px(a), dz = pz(b) - pz(a), n = Math.ceil(Math.hypot(dx, dz) * 4); for (let i = 1; i < n; i++) if (!room(px(a) + dx * i / n, pz(a) + dz * i / n)) return false; return true; };
const clear = (x, z, r) => { const p = { x, y: 0, z }; collide(p, r); return Math.hypot(p.x - x, p.z - z) < .02; };
// straight out through the door until there is room to turn
// where the dead are. One of them he sneaks past, but he goes a long way round a crowd: every step near them costs as much as many others
const CROWD = 3, NEARBY = 8; let foes = [];
const count = () => { const S = G.S, l = []; for (const e of enemies) if (e.st !== 'dead' && e.kind !== 'mas' && e.p.y - sank(e.p.x, e.p.z) > -2) l.push([e.p.x, e.p.z]); for (const s of G.spots) if (!s.e && !S.dead[s.id] && !s.zone && s.y - sank(s.x, s.z) > -2 && s.kind !== 'mas') l.push([s.x, s.z]); foes = l; };
export const crowd = (x, z, r = NEARBY) => { let n = 0; for (const f of foes) { const a = f[0] - x, b = f[1] - z; if (a * a + b * b < r * r) n++; } return n; };
const toll = (k, memo) => { let c = memo.get(k); if (c === undefined) { const n = crowd(px(k), pz(k), 9.5); c = n > 1 ? n * n * 1.3 : n * .8; memo.set(k, c); } return c; };
// how bad the worst place on a line is, for the next so many metres
const worst = (l, from, max = 1e9) => { let m = 0, d = 0, a = from; for (const b of l) { const s = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(s / 3); for (let i = 1; i <= n; i++) { if (d + s * i / n > max) return m; m = Math.max(m, crowd(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, 7)); } d += s; a = b; } return m; };
const outside = q => { if (q.gate !== undefined) return q.gate; for (let v = 3; v < 9; v += .5) for (const u of [0, .6, -.6]) { const k = at(...roomWorld(q, u, -v)); if (!open(k)) continue; const [a, b] = roomWorld(q, 0, -.9), n = 2 * v | 0; let ok = true; for (let i = 0; i <= n && ok; i++) ok = clear(a + (px(k) - a) * i / n, b + (pz(k) - b) * i / n, .3); if (ok) return q.gate = k; } return q.gate = -1; };
function* search(a, b) {
  const cost = new Map([[a, 0]]), from = new Map(), heap = [[0, a]], done = new Set(), memo = new Map(), left = k => Math.hypot(px(k) - px(b), pz(k) - pz(b));
  const push = e => { let i = heap.push(e) - 1; while (i) { const p = i - 1 >> 1; if (heap[p][0] <= e[0]) break; heap[i] = heap[p]; i = p; } heap[i] = e; }, pop = () => { const top = heap[0], e = heap.pop(), n = heap.length; if (n) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= n) break; if (c + 1 < n && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= e[0]) break; heap[i] = heap[c]; i = c; } heap[i] = e; } return top; };
  while (heap.length) {
    const k = pop()[1]; if (k === b) break; if (done.has(k)) continue; done.add(k); yield; const c = cost.get(k);
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const q = k + i + j * W; if ((!i && !j) || done.has(q) || !open(q) || (i && j && !(open(k + i) && open(k + j * W)))) continue; const n = c + (i && j ? 1.414 : 1) * (1 + toll(q, memo)); if (n < (cost.get(q) ?? 1e9) && between(k, i, j)) { cost.set(q, n); from.set(q, k); push([n + left(q), q]); } }
  }
  if (!from.has(b)) return null; const l = [b]; while (l[0] !== a) l.unshift(from.get(l[0])); const out = [a]; for (let i = 0; i < l.length - 1;) { let j = Math.min(l.length - 1, i + 24); while (j > i + 1 && (!straight(l[i], l[j]) || worst([[px(l[j]), pz(l[j])]], [px(l[i]), pz(l[i])]) > Math.max(1, ...l.slice(i, j + 1).map(k => crowd(px(k), pz(k), 7))))) { j--; yield; } out.push(l[j]); i = j; } return out.map(k => [px(k), pz(k)]);
}
let job = null; // one at a time, at most a third of a millisecond in each picture. The dead move about, so every way is looked for afresh
function look() { if (!job) return; const t = performance.now(); do { const r = job.run.next(); if (r.done) { job.w.found = r.value; if (r.value && job.key) ways.set(job.key, r.value); return job = null; } } while (performance.now() - t < .3); }
const ask = (w, a, b, key) => { if (job) return; w.found = undefined; count(); job = { w, key, run: search(a, b) }; };
function wayTo(w, a, b) { if (w.asked !== b) { const g = outside(a), h = outside(b); if (g < 0 || h < 0) return null; if (job) return; w.asked = b; ask(w, g, h, w.name); } return w.found; }
// the way from a shop out to a place in the open, for somebody else: undefined as long as it is looked for, null if there is none. It is kept for the shop and not for him: those who go between the shops are in another one next time
const utvag = new Map();
export function road(q, x, z) {
  const o = utvag.get(q);
  if (o) { if (o.found) return o.found; if (job?.w === o) return; utvag.delete(q); if (o.found === null) return null; }
  if (job) return; const g = outside(q), h = at(x, z); if (g < 0 || !open(h)) return null;
  const w = {}; utvag.set(q, w); ask(w, g, h);
}
// ---- where to stand in there, and with whom: somebody who is at home and not already busy
function visit(q) {
  const l = folk.filter(f => f.R === q && !f.rant && !f.to); if (!l.length) return null; const f = l[R() * l.length | 0], home = roomWorld(q, ...f.home), use = f.staff ? roomWorld(q, ...(f.desk || [-1.5, 4.1])) : home; let best = 9, spot = null;
  for (let u = -2.6; u < 2.7; u += .26) for (let v = 1.2; v < 4.7; v += .25) { const [x, z] = roomWorld(q, u, v), d = Math.hypot(x - use[0], z - use[1]), s = (f.staff ? d : Math.abs(d - 1.35) * 2) + (Math.abs(u) < .55 ? .5 : 0); if (s >= best || !clear(x, z, .32) || folk.some(o => o.R === q && Math.hypot(...roomWorld(q, ...o.home).map((c, i) => c - [x, z][i])) < .95)) continue; let ok = true; for (let i = 1; i < 14 && ok; i++) ok = clear(...roomWorld(q, u * i / 14, 1.2 + (v - 1.2) * i / 14), .28); if (ok) { best = s; spot = [u, v]; } }
  return spot && best < 2.4 ? { f, spot } : null;
}
const REACH = 130, close = (a, b) => a !== b && Math.hypot(a.x - b.x, a.z - b.z) < REACH, lonely = q => q.lonely ??= ROOMS.filter(o => close(o, q) && folk.some(f => f.R === o)).length < 5; // Clas Ohlson lies too far off: nobody would get away from there
const stands = q => q.logo && !q.broken && !lonely(q) && folk.some(f => f.R === q), taken = q => walkers.some(w => w.R === q || w.to === q);
const enter = (w, q, v) => { if (job?.w === w) job = null; Object.assign(w, { asked: null, found: undefined, re: null, stop: false, flee: false, R: q, at: 'in', path: null, to: null, plan: null, pal: v.f, stay: 35 + R() * 50, talk: 1 + R() * 2, turn: 0, spot: v.spot }); [w.x, w.z] = roomWorld(q, ...v.spot); w.y = .03; w.a = Math.atan2(v.f.x - w.x, v.f.z - w.z); };
const mobbed = q => { const g = outside(q); return g >= 0 && crowd(px(g), pz(g), 7) >= CROWD; }; // a crowd right outside the door
function choose(w) { count(); if (mobbed(w.R) && !w.r) { const l = ROOMS.filter(q => stands(q) && !taken(q) && !mobbed(q)), q = l[R() * l.length | 0], v = q && visit(q); if (v) enter(w, q, v); return; } /* shut in, and nobody sees him: then he got away while you were elsewhere */ const l = ROOMS.filter(q => stands(q) && !mobbed(q) && !taken(q) && q !== w.last && close(q, w.R)); if (!l.length) return; const q = l[R() * l.length | 0]; w.plan = q; w.to = q; }
function leave(w) { // as soon as the way is known
  const l = wayTo(w, w.R, w.plan); if (l === undefined) return; w.asked = null; const v = l && worst(l, l[0]) < CROWD && visit(w.plan); // a crowd in the way that nobody can get round: he stays in and thinks of another shop
  if (!v) { w.to = w.plan = null; w.stay = 6; return; }
  hushW(w); w.path = [...[[0, 1.2], [0, -.9]].map(p => roomWorld(w.R, ...p)), ...l, ...[[0, -.9], [0, 1.2], v.spot].map(p => roomWorld(w.plan, ...p))]; w.k = 0; w.next = v; w.last = w.R; w.at = 'out'; w.turned = 0;
}
const hushW = w => { if (w.g && w.gab === w.g) w.gab = null; if (w.g && w.pal?.gab === w.g) w.pal.gab = null; w.g = null; };
// small talk with whoever it is, only hands and faces, and only when you are close enough to see it, and never while somebody else is at it
function gossip(w, t) {
  if (!w.g && w.r && (w.pal?.at !== 'in' || w.pal.path)) { const o = folk.find(f => f.R === w.R && f.at === 'in' && !f.path && !f.rant); if (o) { w.pal = o; w.a = Math.atan2(o.x - w.x, o.z - w.z); } } // gone out for some air: then the next one
  const f = w.pal, ok = w.r && Math.hypot(P.p.x - w.x, P.p.z - w.z) < 13 && f?.r && f.at === 'in' && !f.path && !f.fear && !f.flag && !w.flag && G.mode === 'play' && !(gabbing() && !w.g); if (!ok) return hushW(w); if (w.g && G.t < w.g.t + w.g.len + .5) return; if (w.g) { hushW(w); w.talk = w.turn % 4 ? .1 : 7 + R() * 9; return; } if ((w.talk -= t) > 0 || f.gab) return;
  const mine = w.turn++ % 2 === 0; w.g = w.gab = f.gab = { who: mine ? w : f, to: mine ? f : w, i: R() * 90 | 0, t: G.t, len: 1.4 + R() * 2 };
}
const body = (key, w) => figure(key, () => { const h = human(w.skin), g = weapon[w.gun](); g.rotation.x = .6; h.hand.add(g); h.gun = g; return h; });
export const make = w => { const r = w.r = body('walk:' + w.i + (w.heir ? 'b' : ''), w); r.gun.rotation.x = .6; r.mesh.material.emissive.setRGB(.06, .055, .05); r.root.rotation.y = w.a; r.ph = w.i * 2.1; scene.add(r.root); return r; };
// one step along the way; true when he is in through the door
function stride(w, v, dt) { const [x, z] = w.path[w.k], l = Math.hypot(x - w.x, z - w.z), s = Math.min(l, v * dt); if (l > .01) { w.a = Math.atan2(x - w.x, z - w.z); w.x += (x - w.x) / l * s; w.z += (z - w.z) / l * s; } if (l - s < .05 && ++w.k >= w.path.length) { enter(w, w.plan, w.next); return true; } return false; }
// the dead stand in his way: back to the shop he came from, if nobody else has gone in there
function goBack(w) { const q = w.last; if (w.turned || !q || q.broken || w.k < 2 || walkers.some(o => o !== w && (o.R === q || o.to === q))) return; const v = visit(q); if (!v) return; w.path = [...w.path.slice(0, w.k).reverse(), roomWorld(q, ...v.spot)]; w.k = 0; w.last = w.plan; w.plan = w.to = q; w.next = v; w.turned = 1; }
// somebody new, in a shop far from you
function heir(w) { const l = ROOMS.filter(q => stands(q) && !taken(q) && Math.hypot(q.x - P.p.x, q.z - P.p.z) > 62), q = l[R() * l.length | 0], v = q && visit(q); if (!v) return void (w.back += 10); Object.assign(w, HEIR[w.i], { heir: 1, dead: 0, said: -1, saved: 0, last: null, turned: 0 }); fresh(w); enter(w, q, v); }
const drop = w => { hushW(w); if (G.with === w) G.with = null; scene.remove(w.r.root); retire(w.r); w.r = null; };
// out in the street: does a crowd stand where he is going, or come towards him? Then round it, or back where he came from, or to another door
const street = w => w.k > 1 && w.k < w.path.length - 3;
// where a new way can begin: the nearest open square he can walk straight to. Right outside a door that is a few steps off
const AROUND = []; for (let i = -4; i < 5; i++) for (let j = -4; j < 5; j++) if (Math.hypot(i, j) < 4.2) AROUND.push([i, j]); AROUND.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));
const free = (w, k) => { const dx = px(k) - w.x, dz = pz(k) - w.z, n = Math.ceil(Math.hypot(dx, dz) * 3); for (let i = 1; i <= n; i++) if (!clear(w.x + dx * i / n, w.z + dz * i / n, .3)) return false; return true; };
function beware(w, t) {
  if (w.re) { if (job?.w === w) return; const l = w.found, q = w.re; w.found = undefined; w.re = null; if (!l) { if (job) { w.re = q; return; } w.wary = 1; return; } const v = q === w.plan ? w.next : visit(q); if (!v || Math.hypot(l[0][0] - w.x, l[0][1] - w.z) > 4.5 /* he has been moved meanwhile */ || (crowd(w.x, w.z, 7) < CROWD && worst(l, l[0], 40) >= CROWD)) { w.no = (w.no || 0) + 1; w.wary = 1; return; } w.no = 0; w.stop = false; w.flee = crowd(w.x, w.z, 7) >= CROWD; /* they already stand round him: the best way out, and no stopping on it */ w.plan = w.to = q; w.next = v; w.path = [[w.x, w.z], [w.x, w.z], ...l, ...[[0, -.9], [0, 1.2], v.spot].map(p => roomWorld(q, ...p))]; w.k = 2; w.turned++; return; }
  if ((w.wary = (w.wary ?? 0) - t) > 0 || !street(w)) return; w.wary = .7; count(); const here = crowd(w.x, w.z, 7), on = worst(w.path.slice(w.k, -3), [w.x, w.z], 24); if (here < CROWD) w.flee = false; if (w.flee) return void (w.stop = false); w.stop = on >= CROWD && on > here; if (on < CROWD || on <= here) return; if (job) { if (job.w.at !== 'in' || here < CROWD) return; job.w.asked = null; job = null; } // whoever stands in the middle of them goes before one who waits indoors
 
  const a = AROUND.map(([i, j]) => at(w.x + i, w.z + j)).find(k => open(k) && free(w, k)), l = [w.plan, w.last, ...ROOMS.filter(q => stands(q) && !taken(q) && close(q, w.plan))], q = l[(w.no || 0) % l.length]; if (a === undefined || (q !== w.plan && walkers.some(o => o !== w && (o.R === q || o.to === q)))) { w.no = (w.no || 0) + 1; return; } const g = outside(q); if (g < 0) return; w.re = q; ask(w, a, g, w.name);
}
export function buildWalkers() {
  count(); for (const [i, q] of WHO.entries()) { const w = { ...q, i, walker: 1, y: 0 }, l = ROOMS.filter(s => stands(s) && !taken(s) && !mobbed(s)).sort(() => R() - .5); for (const s of l) { const v = visit(s); if (v) { enter(w, s, v); w.stay *= R(); break; } } if (!w.R) continue; walkers.push(w); fresh(w);
    w.use = { x: w.x, z: w.z, r: 2, folk: w, label: 'Prata', if: () => !!w.r && !w.fear && !w.flag && !w.duel && !w.dead, fn: () => { hushW(w); G.with = w; if (w.saved) { w.saved = 0; return ui.talk(w.name, THANKS[w.i]); } const S = sistaTips(w); if (S) return ui.talk(w.name, S); ui.talk(w.name, w.say[(w.said = (w.said ?? -1) + 1) % w.say.length]); } }; inter.push(w.use); }
  G.wayWorst = (a, b) => { const g = outside(a), h = outside(b); if (g < 0 || h < 0) return -1; count(); const s = search(g, h); let r; do r = s.next(); while (!r.done); return r.value ? worst(r.value, r.value[0]) : -1; }; G.shopsOut = () => ROOMS.filter(stands); G.walkers = walkers; G.walkWays = ways; G.crowd = (x, z, r) => { count(); return crowd(x, z, r); };
}
export const warmWalkers = () => { HEIR.forEach((h, i) => retire(body('walk:' + i + 'b', { ...WHO[i], ...h }))); for (const w of walkers) if (!w.r) { make(w); w.r.root.position.set(w.x, w.y, w.z); } };
// a new game: the first four again, all alive
export const renewWalkers = () => { endDuel(); for (const w of walkers) if (w.heir || w.dead || w.home_) { const v = ROOMS.filter(q => stands(q) && !taken(q)).sort(() => R() - .5).map(q => [q, visit(q)]).find(l => l[1]); if (!v) continue; if (w.r) drop(w); Object.assign(w, WHO[w.i], { heir: 0, dead: 0, said: -1, saved: 0, last: null, turned: 0, home_: 0 }); fresh(w); enter(w, ...v); } };
export const dropWalkers = () => { for (const w of walkers) if (w.r) drop(w); };
let n = 0;
export function updWalkers(dt, eye) {
  n++; if (G.hunt || G.getBoss?.()) { endDuel(); return dropWalkers(); } look(); const live = G.mode === 'play' || G.mode === 'title'; updDuel(dt, walkers.filter(w => !w.liv && w.at === 'out' && street(w)));
  for (const w of walkers) { if (w.fest) continue;
    const dx = P.p.x - w.x, dz = P.p.z - w.z, near = Math.hypot(dx, dz), level = Math.abs(P.p.y - w.y) < 1.5; let speed = 0;
    if (w.g && !live) hushW(w);
    // the feet: along the line, slower and crouching past the dead, and he waits a moment if you stand in the way
    if (w.dead) { if (G.mode === 'play' && (w.dead += dt) > w.back) heir(w); }
    else if (w.duel) { if (G.mode === 'play') { if (job?.w === w) job = null; speed = duelStep(w, dt, stride, goBack); } }
    else if (w.liv) { if (G.mode === 'play' && !(G.say && G.with === w)) speed = livGang(w, dt); }
    else if (live && !w.flag) {
      if (w.at === 'in') { if (!w.R.broken) { gossip(w, dt); if ((w.stay -= dt) < 0) { if (!w.plan) choose(w); if (w.plan) leave(w); else w.stay = 8; } } }
      else { beware(w, dt); const [x, z] = w.path[w.k], l = Math.hypot(x - w.x, z - w.z), ahead = near < 1.15 && level && (dx * (x - w.x) + dz * (z - w.z)) > 0; w.halt = ahead ? (w.halt || 0) + dt : 0; if ((!ahead || w.halt > 2.5) && !w.stop) { speed = w.fear ? .95 : 1.45; const s = Math.min(l, speed * dt); if (l > .01) { w.a = Math.atan2(x - w.x, z - w.z); w.x += (x - w.x) / l * s; w.z += (z - w.z) / l * s; } if (l - s < .05 && ++w.k >= w.path.length) enter(w, w.plan, w.next); }
        if (w.path && !w.stop) for (const q of [w.last, w.plan]) if (Math.hypot(w.x - q.x, w.z - q.z) < 1.5) q.pass = .5; }
    }
    // the body, only when you are near enough to see it
    const ex = eye.x - w.x, ez = eye.z - w.z, d = Math.hypot(ex, ez), q = w.at === 'in' ? w.R : null, seen = d < (q ? 38 : 58) && eye.y - sank(eye.x, eye.z) > -2 && (!q || (eye.x - q.x) * q.nx + (eye.z - q.z) * q.nz > -6.5); if (w.dead > 63) { if (w.r) drop(w); continue; } if (!w.r) { if (!seen) continue; make(w); } else if (d > 66) { drop(w); continue; }
    w.r.root.visible = seen; w.acc = (w.acc || 0) + dt; w.use.x = w.x; w.use.z = w.z; if (!seen) continue;
    if (w.dead) { const t = Math.min(.12, w.acc); w.acc = 0; w.r.root.rotation.y = w.a; w.r.root.position.set(w.x, w.y - Math.max(0, w.dead - 60) * .4, w.z); animate(w.r, { speed: 0, dt: t, dead: Math.min(1, w.dead * 2.4) }); continue; }
    if (near < .7 && near > .01 && level) { shove(P.p, dx / near * (.7 - near), dz / near * (.7 - near)); }
    if ((w.look = (w.look || 0) - dt) < 0) { w.look = .4; w.fear = !w.duel && !!(q ? q.broken : enemies.some(e => e.st !== 'dead' && Math.abs(e.p.y - w.y) < 2 && Math.hypot(e.p.x - w.x, e.p.z - w.z) < 9)); w.r.mesh.castShadow = !q && d < 30; if (!q) w.y = groundY(w.x, w.z); }
    const talk = G.say && G.with === w, role = w.gab ? w.gab.who === w ? 'say' : null : talk ? G.say.who !== 'DU' ? 'say' : 'gurn' : null; if (!role && !w.gab && !w.duel && (n + w.i) % (d < 14 ? 1 : d < 30 ? 2 : 4)) { w.r.root.position.set(w.x, w.y, w.z); continue; } const t = Math.min(.12, w.acc); w.acc = 0;
    let a = w.a; if (w.gab) { const g = w.gab.who === w ? w.gab.to : w.gab.who; a = Math.atan2(g.x - w.x, g.z - w.z); } else if (talk) a = Math.atan2(G.cam.position.x - w.x, G.cam.position.z - w.z); else if (w.halt > .3 || (q && near < 2.6)) a = Math.atan2(dx, dz);
    let k = (a - w.r.root.rotation.y) % 6.2832; if (k > Math.PI) k -= 6.2832; if (k < -Math.PI) k += 6.2832; w.r.root.rotation.y += k * Math.min(1, t * 7); w.r.root.position.set(w.x, w.y, w.z); const aim = !!w.duel && !w.run && !(w.rel > 0); w.r.gun.rotation.x = aim ? 1.5 : .6; animate(w.r, { speed, dt: t, crouch: w.fear && !role, aim, two: aim && w.gun !== 'revolver', hurt: w.duel && w.shook > 0 ? .6 : 0, ...manner(w, t, role) }); if (w.liv || w.dans?.w) livKropp(w, w.r, t);
  }
}
