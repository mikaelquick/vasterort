// Three ways out of a blow that belong to one of the great ones only, and that take him up on whoever struck instead of away.
// skaft: the neighbour's axe stands in the ground, and the shaft is a ramp: a foot on the axe, one on the shaft, a boot in her face and a somersault back from there.
// karusell: the last time the axe comes round he takes hold of the shaft and goes with it, flat in the air, a whole lap, and lets go. It is she who gets dizzy.
// tretton: all three heads of the board are bent over their fists. Up on the fists, and then one foot on each of the heads.
import { G, P, burst, sfx_ as sfx } from './game.js';
import { isFree } from './world.js';
import { LUFT } from './parad.js';
import { skallar } from './styrelsen.js';
const S = q => (q = Math.max(0, Math.min(1, q))) * q * (3 - 2 * q), L = (a, b, q) => a + (b - a) * q, DUST = '#cdbfae';
export const LAP = .66, SPARK = .46, AV = .56, NER = 1.02, HUVUD = [.18, .36, .5, .64], VIA = 1.08;
export const EGNA = { skaft: NER, karusell: LAP + .3, tretton: VIA }, FAST = { skaft: 'sida', karusell: 'under', tretton: 'hjul' }; // FAST: what he does instead when there is no room for it
const last = e => !e.mv || e.n + 1 >= e.mv.length, up = (e, f, s, l = 0) => [e.p.x + Math.sin(f) * s + Math.cos(f) * l, e.p.z + Math.cos(f) * s - Math.sin(f) * l];
export function plats(k, e) {
  const f = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), d = Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z), ok = (...q) => isFree(...up(e, f, ...q), .4); if (!last(e) || d > 5.5) return false;
  if (k === 'skaft') return ok(2.9) && ok(3.4); if (k === 'tretton') return ok(0, 3.6) || ok(0, -3.6); for (let i = 0; i < 10; i++) for (const r of [2.4, 3.4]) if (!isFree(...up(e, f + i * .628, r), .4)) return false; return e.mv.length > 1;
}
const kick = (e, y, n, v = .3) => { sfx('thud'); G.quake(v); burst(P.p.clone().setY(P.p.y + y), n, DUST, 4, .1, 2, .5, 5); };
// g.u: seconds since the blow went by. Until then he only slips aside
export function egen(g, e, dt, B) {
  if (g.down) return; const f = g.f ??= Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), d0 = g.d0 ??= (d => { const w = LUFT[e.kind]; return d < w && isFree(...up(e, f, w), .4) ? w : d; })(Math.hypot(P.p.x - e.p.x, P.p.z - e.p.z)), side = -g.x * .75; if (B && B.hit < 0) { g.down = 1; g.h = 0; return; }
  P.go = 0; P.inv = Math.max(P.inv, .5); let q, h = 0, a = f + Math.PI; const n0 = g.n || 0;
  if (!(B?.hit > 0)) { P.leap = Math.min(P.leap, .6); q = g.k === 'skaft' ? up(e, f, d0, side * S(g.t / .2)) : up(e, f, d0); h = g.k === 'karusell' ? .12 * S(g.t / .3) : 0; }
  else { const u = g.u = (g.u || 0) + dt; P.leap = Math.min(P.leap, .74); G.wide = Math.max(G.wide || 0, .6);
    if (g.k === 'skaft') { const K = [[0, d0, side, 0], [.16, 2.5, .1, .5], [.31, 1.9, 0, 1.05], [SPARK, 1.45, 0, 1.2], [AV, 1.4, 0, 1.25], [NER, 3.1, 0, 0]], i = Math.min(K.length - 2, Math.max(0, K.findIndex(k => k[0] > u) - 1 + (u >= NER ? 9 : 0))), A = K[i], C = K[i + 1], z = Math.min(1, (u - A[0]) / (C[0] - A[0])); q = up(e, f, L(A[1], C[1], z), L(A[2], C[2], z)); h = L(A[3], C[3], z) + Math.sin(z * Math.PI) * (i === 4 ? 1.25 : .16);
      g.n = u < .16 ? 0 : u < .31 ? 1 : u < SPARK ? 2 : 3; if (g.n > n0) { if (g.n < 3) { sfx('klang', 6); sfx('step'); burst(P.p.clone().setY(P.p.y + h), 9, [3, 2.4, 1.4], 4, .03, 2, .4, 6); } else { kick(e, h + .9, 22, .5); sfx('bang', 3); e.stomp = 1; e.kb.x -= Math.sin(f) * 3; e.kb.z -= Math.cos(f) * 3; } } if (e.st === 'swing' && u < AV) e.fast = Math.max(e.fast || 0, .5); }
    else if (g.k === 'karusell') { const z = Math.min(1, u / LAP), w = f + (z * .75 + S(z) * .25) * Math.PI * 2, o = Math.max(0, (u - LAP) / .3); q = up(e, w, L(L(d0, 2.75, S(u / .12)), 3.7, o)); h = u < LAP ? L(.12, .8, S(u / .14)) : .8 * (1 - o * o); a = w + Math.PI; if (u < LAP) { e.a = w; e.kar = G.t + .1; if (e.st === 'swing') e.t = Math.min(e.t, .52); } g.n = Math.floor(z * 4) + (o ? 1 : 0); if (g.n > n0) sfx('swing'); if (!n0 && g.n) sfx('gfx', 3); }
    else { const p = g.p ||= (() => { const l = skallar(e), r = q => isFree(...up(e, f, 0, q), .4); /* from the side where there is room to the other */ const lat = q => (q.x - e.p.x) * Math.cos(f) - (q.z - e.p.z) * Math.sin(f); l.sort((a, b) => lat(a) - lat(b)); if (!r(3.6)) l.reverse(); return l; })(), l = skallar(e), top = i => { const c = p[i], n = l.reduce((a, b) => a.distanceTo(c) < b.distanceTo(c) ? a : b); return [n.x, n.z, n.y - P.p.y + .42]; }, v = lat3(e, f, p) * 3.6, K = [[P.x0 ?? 0, 0, 0]], s = up(e, f, d0), k = up(e, f, Math.min(d0, e.rad + 1.3)); K[0] = [s[0], s[1], 0]; K.push([k[0], k[1], .95], top(0), top(1), top(2), [...up(e, f, .6, v), 0]); const T = [0, ...HUVUD, VIA], i = Math.min(4, Math.max(0, T.findIndex(t => t > u) - 1 + (u >= VIA ? 9 : 0))), z = Math.min(1, (u - T[i]) / (T[i + 1] - T[i])); q = [L(K[i][0], K[i + 1][0], z), L(K[i][1], K[i + 1][1], z)]; h = L(K[i][2], K[i + 1][2], z) + Math.sin(z * Math.PI) * (i === 4 ? .9 : .28); g.n = i; a = i < 2 ? f + Math.PI : f + Math.PI / 2 * Math.sign(v); if (i > n0) { kick(e, h - .1, i > 1 ? 14 : 8, i > 1 ? .35 : .2); if (i > 1) { sfx('bones'); e.stomp = 1; } } if (e.st === 'swing' && i < 4) e.fast = Math.max(e.fast || 0, .5); }
    if (u >= EGNA[g.k]) { g.down = 1; h = 0; P.leap = .86; P.v.multiplyScalar(.25); kick(e, .08, 18, .25); g.h = 0; return; } }
  e.fri = G.t + .12; g.h = h; const x = q[0] - P.p.x, z = q[1] - P.p.z, k = Math.min(1 / Math.max(dt, .001), (g.u ? 42 : 9) / Math.max(.01, Math.hypot(x, z))); P.v.x = x * k; P.v.z = z * k; P.a += Math.atan2(Math.sin(a - P.a), Math.cos(a - P.a)) * Math.min(1, dt * 16);
}
const lat3 = (e, f, p) => Math.sign((p[2].x - p[0].x) * Math.cos(f) - (p[2].z - p[0].z) * Math.sin(f)) || 1;
// how he looks on the way. y, set, leg, wide come from parad.js; gives the lean of the whole of him, and whether it is a whole turn
export function egenPose(r, g, y, set, leg, wide) {
  const u = g.u || 0, st = g.st; let bx = 0; const steg = (k, s) => { y(.92); set(r.torso, .3, s * .25, 0); set(r.head, -.2, -s * .2, 0); leg(s > 0 ? r.lL : r.lR, L(-1.5, -.15, k), L(1.6, .2, k)); leg(s > 0 ? r.lR : r.lL, L(.15, .6, k), L(.3, 1.1, k)); wide(-.2, 1.25, -.35); }, volt = q => { const c = Math.sin(q * Math.PI); y(.92); set(r.torso, .55 * c, 0, 0); set(r.head, .3 * c, 0, 0); leg(r.lL, -1.7 * c - .1, 1.8 * c + .2, .05); leg(r.lR, -1.5 * c, 1.7 * c + .2, -.05); wide(-.8, .35 + .7 * (1 - c), -.7); };
  if (!u) { y(.7); set(r.torso, .35, 0, 0); set(r.head, -.25, 0, 0); leg(r.lL, -.8, 1.3, .12); leg(r.lR, -.1, 1.1, -.2); if (st === 'karusell') wide(-1.25, .15, -.3); else wide(-.3, .8, -.6); return [.05, 0]; }
  if (st === 'skaft') { if (u < SPARK) { const i = u < .16 ? 0 : u < .31 ? 1 : 2; steg(i ? ((u - (i > 1 ? .31 : .16)) / .15) : u / .16, i % 2 ? -1 : 1); return [.12, 0]; } if (u < AV) { const k = S((u - SPARK) / .05); y(.95); set(r.torso, -.3 * k, .15, 0); set(r.head, .3 * k, 0, 0); leg(r.lL, L(-1.9, -1.55, k), L(1.9, .05, k)); leg(r.lR, .25, .9); wide(.2, 1.2, -.4); return [-.3 * k, 0]; } const q = (u - AV) / (NER - AV - .06); volt(Math.min(1, q)); return [q < 1 ? -.3 - 5.98 * S(q) : 0, 1]; }
  if (st === 'karusell') { const k = S(u / .14) * (1 - S((u - LAP) / .26)), w = Math.sin(u * 26) * .1; y(.95); set(r.torso, .1 * k, 0, 0); set(r.head, -.7 * k, 0, 0); leg(r.lL, .12 + w, .3 * k, .22 * k); leg(r.lR, .12 - w, .35 * k, -.22 * k); wide(L(-1.2, -2.85, k), .1, -.12); return [1.38 * k, 0]; }
  const T = [0, ...HUVUD, VIA], i = Math.min(4, Math.max(0, T.findIndex(t => t > u) - 1 + (u >= VIA ? 9 : 0))), z = (u - T[i]) / (T[i + 1] - T[i]); if (i < 4) { steg(z, i % 2 ? -1 : 1); return [.1, 0]; } volt(Math.min(1, z)); bx = z < .94 ? 6.2832 * S(z / .94) : 0; return [bx, 1];
}
