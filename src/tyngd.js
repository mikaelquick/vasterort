// The weight of the great ones. skogsra.js says where the arms and legs go in a blow, this is what the rest of the body does with it: he sinks and winds himself up all the way until it snaps, throws his hips after the weapon, goes too far and has to find his feet again.
// It answers when you hit him, from the side it came. What he misses costs him something: the weapon stands fast in the ground, or he goes round with it and down on one knee. And whoever is in his way is swept off, friend or not.
// Nothing here changes when a blow lands or how far it reaches: only r.body moves, on springs, and the feet stay where they are.
import { G, P, enemies, burst, hurtE, quake, sfx_ as sfx } from './game.js';
import { rayWalls } from './world.js';
import { BLOWS, raHit, raHeavy, raGround, raRow, raReach, raArc, raHop, raCue, coil } from './skogsra.js';
import { send } from './kombo.js';
import { path } from './hugg.js';
const R = Math.random, DUST = '#8a7a68', STONE = '#6a6670', ang = a => Math.atan2(Math.sin(a), Math.cos(a)), lim = (v, m) => Math.max(-m, Math.min(m, v));
const CH = { lean: .5, roll: .4, fwd: .42, side: .3, dip: .3, twist: .7, nod: .6 }, KEYS = Object.keys(CH), HEFT = { chef: 1.35, ra: .86, polis: 1, vagnvakt: .95, stins: .85, styrelsen: .88, grannfru: 1.15, galt: .8 }; // how far each may go, and how quick he is: the big ones are slower to stop
const TAR = { chef: 1.45, vagnvakt: 1.4, stins: 1.35, grannfru: 1.2 }; // how much more of themselves some of them put into it: wound up further, and further through
const state = e => e.boss ? e.act : e.st, blowOf = e => e.mv?.[e.n], body = e => e.r.tw ||= { x: Object.fromEntries(KEYS.map(k => [k, 0])), v: Object.fromEntries(KEYS.map(k => [k, 0])), d: null, foot: 0, tired: 0 };
// what was put on him last time is taken off before his pose is worked out again
export function lighten(e) { const w = e.r.tw, r = e.r; if (!w?.d) return; const d = w.d; r.body.position.y -= d.y; r.torso.rotation.y -= d.tw; r.head.rotation.x -= d.nod; [r.lR, r.lL].forEach((l, i) => { const m = i === d.b ? .5 : 1; l.rotation.x -= d.lx * m; l.rotation.z -= d.lz; l.f.rotation.x -= d.kn * m; }); w.d = null; }
const aim = { lean: 0, roll: 0, fwd: 0, side: 0, dip: 0, twist: 0, nod: 0 };
export function weigh(e, dt, speed = 0) {
  const w = body(e), st = state(e), now = blowOf(e), on = now && !e.rush && e.st !== 'dead', T = Object.assign(aim, { lean: 0, roll: 0, fwd: 0, side: 0, dip: 0, twist: 0, nod: 0 }); let k = 70, c = 11;
  if (on && st === 'wind') { // deeper and deeper, never still, and one last pull when it snaps
    const q = Math.min(1, e.t / e.wind), u = q ** .7, h = (raHeavy(e) ? 1.35 : .9) * (TAR[e.kind] || 1), s = Math.sign(coil(e)), last = raCue(e) < .26 ? 1 : 0; T.fwd = -(.17 * u + .08 * last) * h; T.lean = -(.08 * u + .05 * last) * h; T.dip = (.06 * u + .06 * last) * h; T.twist = s * (.2 * u + .16 * last) * h; T.nod = .08 * u; k = last ? 120 : 60; c = last ? 14 : 12; w.tired = 0;
  } else if (on && st === 'swing') {
    const hit = e.leap ? .4 : BLOWS[now].hit, h = (raHeavy(e) ? 1.3 : 1) * (TAR[e.kind] || 1), s = Math.sign(coil(e)), air = raHop(e) || e.leap; k = 210; c = 15;
    if (e.t < hit) { if (!air) { T.fwd = .26 * h; T.lean = .15 * h; T.dip = .05 * h; T.twist = -s * .22; } if (!air && !w.foot && e.t > hit * .45 && now !== 'W') { w.foot = 1; const x = e.p.x + Math.sin(e.a) * e.rad, z = e.p.z + Math.cos(e.a) * e.rad; burst(e.p.clone().set(x, e.p.y + .08, z), e.kind === 'chef' ? 3 : 9, DUST, 2.6, .1, 1.2, .5, 3); sfx(e.kind === 'chef' ? 'step' : 'thud', 2 + e.p.distanceTo(P.p) * .5); } } // the front foot goes down before the arm does
    else { if (w.foot < 2) { w.foot = 2; if (air) w.v.dip += e.kind === 'stins' ? 1 : 4; if (raGround(e) && e.kind !== 'stins') w.v.dip += 2.2; } const o = Math.max(0, 1 - (e.t - hit) / .45); if (e.blk) { T.lean = -.26 * o; T.fwd = -.2 * o; T.nod = -.2 * o; } else { T.fwd = .24 * h * o; T.lean = (raGround(e) ? .26 : .17) * h * o; T.dip = .1 * h * o; T.twist = -s * .3 * o; } w.tired = raHeavy(e) ? 2.2 : 1.2; k = 95; c = 9; }
    if (e.fast > 0) { T.lean = -.12; T.fwd = -.24; T.dip = .16; k = 80; c = 10; } // both feet against the ground and pull
  } else { w.foot = 0; if (w.tired > 0 && e.st !== 'dead' && !(e.tired > 0)) { w.tired -= dt; const q = Math.min(1, w.tired), b = Math.sin(G.t * 7.5); T.lean = q * (.07 + .035 * b); T.dip = q * (.03 - .012 * b); T.nod = q * (.12 - .07 * b); } if (st === 'rush') { T.lean = .16; T.dip = .05; } }
  if (e.kind === 'stins' && st === 'swing') { T.lean = 0; T.dip = 0; T.fwd *= now === '#' ? 0 : .5; } /* his staff is so long that it would go into the ground */
  if (st !== 'swing' && st !== 'wind') w.foot = 0; if (st === 'wind') w.foot = 0;
  const f = HEFT[e.kind] || 1, n = dt > .02 ? 2 : 1, s = dt / n; for (const i of KEYS) for (let j = 0; j < n; j++) { w.v[i] += ((T[i] - w.x[i]) * k * f - w.v[i] * c * Math.sqrt(f)) * s; w.x[i] = lim(w.x[i] + w.v[i] * s, CH[i] * (TAR[e.kind] ? 1.2 : 1)); }
  // a heavy man is heard when he walks
  if (e.kind !== 'chef' && speed > 1 && e.st !== 'rush' && e.st !== 'dead') { const g = Math.sign(Math.sin(e.r.ph)); if (g !== w.g) { w.g = g; const d = e.p.distanceTo(P.p); if (d < 22) { sfx('thud', 5 + d); burst(e.p.clone().setY(e.p.y + .06), 3, DUST, 1.2, .09, .9, .5, 3); } } }
  const r = e.r, x = w.x, low = () => Math.min(...[r.lR, r.lL].map(l => { const t = l.rotation.x + r.body.rotation.x; return -Math.cos(t) - Math.cos(t + l.f.rotation.x); })) * .47, was = low(); const dip = Math.max(-.12, x.dip), bend = Math.sign(dip) * Math.acos(1 - Math.min(.35, Math.abs(dip))), d = w.d = { y: 0, tw: x.twist, nod: x.nod, lx: x.fwd / .9 - x.lean - (dip > 0 ? bend : 0), lz: -x.roll - x.side / .9, kn: dip > 0 ? bend * 2 : 0 };
  r.body.position.x = x.side; r.body.position.z = x.fwd; r.body.rotation.x += x.lean; r.body.rotation.z = x.roll; r.torso.rotation.y += d.tw; r.head.rotation.x += d.nod; d.b = r.lR.rotation.x > r.lL.rotation.x ? 0 : 1; [r.lR, r.lL].forEach((l, i) => { const m = i === d.b ? .5 : 1; l.rotation.x += d.lx * m; l.rotation.z += d.lz; l.f.rotation.x += d.kn * m; }); /* the leg behind him is far back as it is */ d.y = lim(was - low(), .3); r.body.position.y += d.y; /* as low as the feet need to be where they were */ r.dirty = true;
}
export const bulk = e => e.r.tw?.x;
// struck: away from where it came. by: a bullet is a sting, the blow after a perfect parry nearly takes him off his feet
export function jolt(e, from, d, by) {
  const w = body(e), a = ang(Math.atan2(from.x - e.p.x, from.z - e.p.z) - e.a), f = Math.cos(a), s = Math.sin(a), big = by !== 'gun' && P.hard === 1, k = (by === 'gun' ? 1 : Math.min(2.6, 1.2 + d * .3)) * (big ? 1.9 : 1) * (state(e) === 'wind' || state(e) === 'swing' ? .6 : 1);
  w.v.lean -= f * k * 1.5; w.v.roll += s * k * 1.7; w.v.fwd -= f * k * 1.1; w.v.side -= s * k * 1.1; w.v.nod -= k * 1.8 * (f > 0 ? 1 : -1); { const b = by === 'gun' ? null : path(P.look); w.v.twist += (b ? -b.side : P.combo === 2 ? 1 : -1) * k * 1.6; if (b?.up > 0) { w.v.dip -= k * .8; w.v.nod -= k * 1.6; } else if (b?.up < 0) { w.v.dip += k * .9; w.v.nod += k * 2.4; } } /* the way the blow went */ if (big) { w.v.dip += 2; burst(e.p.clone().setY(e.p.y + .08), 16, DUST, 3.6, .11, 1.4, .6, 3); }
}
// ---- he misses
const TUGS = [.82, .42], stands = e => 'PTHDOBdyLY'.includes(blowOf(e)), at = (e, l = e.rad + 1.3) => e.p.clone().set(e.p.x + Math.sin(e.a) * l, e.p.y + .1, e.p.z + Math.cos(e.a) * l);
// end: it was the last of the row. The last boss only shows it in his body, his fight has a clock of its own
export function missed(e, way, x, end, sit) {
  const w = body(e), k = blowOf(e); if (!raRow(e) || !k || e.st === 'dead') return; w.v.lean += 2.2; w.v.fwd += 1.6; if (!end || e.boss) return;
  if (stands(e) && !e.leap) { e.fast = 1.25; e.tug = 0; e.open = Math.max(e.open || 0, 1.7); return; }
  if (k === 'W') { e.sv = -x * 12; w.v.roll += x * 3; sit(e, 1.2, 1.2); } // round once more than he meant to
  else if (k === 'A' || e.leap) { e.kb.x += Math.sin(e.a) * 7; e.kb.z += Math.cos(e.a) * 7; w.v.lean += 2; sit(e, 1.2, 1.2); }
  else if (k === 'Z' || k === 'F') { e.sv = -x * 8; w.v.roll += x * 2.4; sit(e, .9, 0); }
}
// the weapon stands in the ground: he tears at it, and the third time it comes loose and he with it
export function stuck(e, dt) {
  if (!(e.fast > 0)) return; e.t = Math.min(e.t, raHit(e) + .2); const was = e.fast, w = body(e), p = at(e), d = e.p.distanceTo(P.p); e.fast -= dt;
  for (const t of TUGS) if (was > t && e.fast <= t) { w.v.lean -= 3.2; w.v.fwd -= 2.4; w.v.nod -= 2; sfx('rack', d * .3); burst(p, 9, STONE, 2.4, .09, 3, .6, 12); }
  if (e.fast <= 0) { e.fast = 0; w.v.lean -= 5; w.v.fwd -= 3; e.kb.x -= Math.sin(e.a) * 5; e.kb.z -= Math.cos(e.a) * 5; sfx('thud', d * .3); burst(p, 22, STONE, 5, .13, 7, .9, 15); burst(p, 14, DUST, 3, .13, 1.6, .7, 3); }
}
// ---- the others
const soft = o => !o.boss && !o.mini && o.kind !== 'mas' && o.st !== 'dead' && o.st !== 'held' && !o.own && !o.frozen;
export function sling(e, o, x, z, up = 4.2) {
  if (o.mown > G.t - .6) return; o.mown = G.t; const l = Math.hypot(x, z) || 1, d = o.p.distanceTo(P.p); hurtE(o, o.kind === 'jatte' ? 14 : 18, e.p, false, 'rush'); sfx('thud', d * .4); burst(o.p.clone().setY(o.p.y + 1), 8, DUST, 3, .1, 2, .5, 5); quake(.16 / (1 + d * .1));
  if (o.kind === 'jatte') { o.kb.x += x / l * 9; o.kb.z += z / l * 9; if (o.st !== 'dead') { o.st = 'stun'; o.t = 1.4; } return; } send(o, x / l * .8, z / l * .8); o.fly.met.add(e); o.hv = Math.max(o.hv || 0, up);
}
// he runs, leaps or rides into them. The trolley man has his whole row in front of him
export function mow(e) {
  const st = state(e), k = blowOf(e), run = e.st === 'rush' || (st === 'swing' && raRow(e) && (e.leap || ((BLOWS[k]?.fast || 0) >= 12 && e.t < raHit(e) + .1))); if (!run) return; const s = Math.sin(e.a), c = Math.cos(e.a), row = e.kind === 'vagnvakt' && (e.st === 'rush' || k === 'X') ? 3.2 + (e.fas ? .7 : 0) : 0;
  for (const o of [...enemies]) { if (o === e || !soft(o) || Math.abs(o.p.y - e.p.y) > 2) continue; const x = o.p.x - e.p.x, z = o.p.z - e.p.z, on = x * s + z * c, off = x * c - z * s; if (Math.hypot(x, z) < .8 + e.rad + o.rad * .5 || (row && on > 0 && on < row && Math.abs(off) < .75 + o.rad)) { const q = off < 0 ? -1 : 1; sling(e, o, s + c * q * .7, c - s * q * .7, 4.8); } } // to the side of him, or they would be in his way again
}
// an ordinary blow of his lands: everybody it goes through gets it, not only the one it was meant for
export function crush(e) {
  if (e.blk) return; const reach = raReach(e), arc = raArc(e), s = Math.sign(coil(e)) || 1, g = raGround(e) ? at(e) : null;
  for (const o of [...enemies]) { if (o === e || !soft(o) || Math.abs(o.p.y - e.p.y) > 1.8) continue; const x = o.p.x - e.p.x, z = o.p.z - e.p.z, d = Math.hypot(x, z), a = Math.abs(ang(Math.atan2(x, z) - e.a)), flat = g && Math.hypot(o.p.x - g.x, o.p.z - g.z) < 2; if (!flat && (g ? a > .45 : a > arc || d > reach + o.rad * .5)) continue; if (d > reach + 1.2 || rayWalls(e.p.x, e.p.y + 1, e.p.z, o.p.x, o.p.y + 1, o.p.z) < 1) continue;
    const u = d || 1; g ? sling(e, o, x, z, 5.5) : sling(e, o, x / u - z / u * s * -.9, z / u + x / u * s * -.9); } // a sweep takes them along the way it goes
}
// one of the small ones strikes at you and you are not there any more: he hits whoever stands beside you, and he stumbles himself. ev: which way you went
export function fooled(e, ev) {
  const mate = enemies.filter(o => o !== e && soft(o) && Math.abs(o.p.y - e.p.y) < 1.2 && o.p.distanceTo(e.p) < e.rng + 1 && Math.abs(ang(Math.atan2(o.p.x - e.p.x, o.p.z - e.p.z) - e.a)) < 1.1).sort((a, b) => a.p.distanceTo(P.p) - b.p.distanceTo(P.p))[0], s = Math.sin(e.a), c = Math.cos(e.a);
  if (mate) { hurtE(mate, 3 * e.dmg, e.p, false, 'slide'); mate.kb.x += s * 6; mate.kb.z += c * 6; if (mate.st !== 'dead') { mate.st = 'stun'; mate.t = 1.2; } sfx('thud', 1); }
  if (e.st !== 'stun') return; if (ev === 0) { e.kb.x += s * 6; e.kb.z += c * 6; } else if (ev === 1) { e.kneel = 1.2; e.t = Math.max(e.t, 1.3); } else e.sv = (R() < .5 ? -1 : 1) * 11;
}
