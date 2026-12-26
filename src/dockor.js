// The dummies at Åhléns. They stand by the windows in what is on sale, and never move while you look at them. When you turn your back, one of them has.
import * as THREE from 'three';
import { G, P, W, enemies, spawn, drop_, hurtPlayer } from './game.js';
import { rayWalls, groundY } from './world.js';
import { animate } from './characters.js';
import { sfx } from './audio.js';
// [edge of the house, metres along it, metres out from the wall, what it wears]
const HUS = 63795, WHERE = [[7, 7.2, .75, 0], [7, 9.3, .8, 1], [7, 17.4, .75, 2], [7, 21, .75, 1], [7, 23.4, .8, 0], [3, 3.8, .8, 2], [3, 6.2, .8, 0]], POSE = [{ wind: .25 }, { wave: 0 }, { swing: .35, combo: 1 }], R = Math.random, D = new THREE.Vector3(), angd = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
let L = [], step = 0, t = 0, wait = 0, chk = 0; // step 0 only dolls, 1 one has turned round, 2 it has got down, 3 it comes, and in time the rest
export const dolls = () => ({ list: L, step, lead });
export function clearDolls() { L = []; step = 0; t = 0; wait = 0; }
let spots = null; const places = () => spots ||= WHERE.map(([i, m, o, k]) => { const F = W.fronts.find(f => f.id === HUS && f.i === i), l = Math.hypot(F.q[0] - F.a[0], F.q[1] - F.a[1]); return { x: F.a[0] + (F.q[0] - F.a[0]) * m / l + F.n[0] * o, z: F.a[1] + (F.q[1] - F.a[1]) * m / l + F.n[1] * o, a: Math.atan2(F.n[0], F.n[1]), k }; });
// is it on the screen, in front of him, with nothing in between? The camera hangs behind his back, and what is there he does not see
export function seen(e) {
  const c = G.cam; c.getWorldDirection(D); const x = e.p.x - c.position.x, z = e.p.z - c.position.z, d = Math.hypot(x, z); if (d < .3) return true; const half = Math.atan(Math.tan(c.fov * Math.PI / 360) * c.aspect) + .5 / Math.max(1, d) + .04; if (Math.abs(angd(Math.atan2(D.x, D.z), Math.atan2(x, z))) > half || Math.abs(angd(Math.atan2(D.x, D.z), Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z))) > 1.4) return false;
  for (const h of [1.6, .8]) if (rayWalls(c.position.x, c.position.y, c.position.z, e.p.x, e.p.y + h, e.p.z) === 1) return true; return false;
}
const pose = (e, o, n = 12) => { for (let i = 0; i < n; i++) animate(e.r, { speed: 0, dt: .05, ...o }); };
function doll(e, dt, d, route) {
  e.st = e.go_ ? 'chase' : 'idle'; e.det = 0; e.cd = Math.max(0, e.cd || 0); const eye = seen(e); e.eye = eye; if (eye) e.met = Math.min(1, (e.met || 0) + dt); e.blindT = eye ? 0 : (e.blindT || 0) + dt;
  // stiff and hard: you walk into it, not through it
  if (d < .72 && d > .01 && Math.abs(P.p.y - e.p.y) < 1.5 && !P.roll) { P.p.x += (P.p.x - e.p.x) / d * (.72 - d); P.p.z += (P.p.z - e.p.z) / d * (.72 - d); }
  if (e.kb.lengthSq() > .02) { e.p.addScaledVector(e.kb, dt); e.kb.multiplyScalar(Math.exp(-dt * 7)); }
  const still = () => { e.r.root.position.copy(e.p); e.r.root.rotation.y = e.a; return null; };
  if (!e.go_ || eye || G.mode !== 'play' || P.dead || P.hid || P.room || G.boss || d > 46 || Math.abs(P.p.y - e.p.y) > 2.5) return still();
  if (d < 1.25) { e.a += angd(e.a, Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z)); if (e.cd <= 0) { pose(e, { swing: .45, combo: 3 }, 8); e.cd = 1.7; sfx('swing', 1); hurtPlayer(2, e.p); } return still(); }
  const g = route(e, P.p); e.a += angd(e.a, Math.atan2(g.x - e.p.x, g.z - e.p.z) + (e.stuck > 0 ? e.side || 0 : 0)) * Math.min(1, dt * 12); if ((e.tap = (e.tap || 0) - dt) < 0) { e.tap = .24; sfx('heel', d); } return [e.sp, d < 6 ? .85 : .3, 0]; // hard heels on the stones are all you hear
}
export function updDolls(dt) {
  const q = G.S.q; if ((chk -= dt) < 0) { chk = .5; const [a] = places(), d = Math.hypot(a.x - P.p.x, a.z - P.p.z); if (L.length && (d > 85 || G.boss || G.hunt)) { for (const e of L) if (enemies.includes(e) && e.st !== 'dead') drop_(e); clearDolls(); } else if (!L.length && d < 55 && !q.dolls && !G.boss && !G.hunt && !(G.manual && !G.scenes)) dollScene(); }
  if (!L.length) return; const live = L.filter(e => e.st !== 'dead' && enemies.includes(e)); if (!live.length) { q.dolls = 1; G.save(); return clearDolls(); }
  t += dt; for (const e of live) if (e.hp < e.max && !e.go_) { e.go_ = 1; step = 3; t = 0; } // hit one and the game is on
  const near = live.filter(e => e.met > .3 && e.p.distanceTo(P.p) < 13); if (step === 0) { const e = near.filter(e => e.blindT > .7).sort((a, b) => a.p.distanceTo(P.p) - b.p.distanceTo(P.p))[0]; if (e) { lead = e; turn(e); step = 1; t = 0; sfx('heel', e.p.distanceTo(P.p)); } return; }
  if (!live.includes(lead)) { if (step < 3) step = 3; } else if (step < 3) { if (lead.eye) { if ((lead.look = (lead.look || 0) + dt) > .35) lead.ok = 1; } else if (lead.ok ? lead.blindT > .6 : lead.blindT > 4.5) { lead.blindT = 0; /* and the one you never look at again comes anyway */ lead.ok = lead.look = 0; if (step === 1) { const k = Math.min(2.6, lead.p.distanceTo(P.p) - 1.8); if (k > .4) { const a = Math.atan2(P.p.x - lead.p.x, P.p.z - lead.p.z), x = lead.p.x + Math.sin(a) * k, z = lead.p.z + Math.cos(a) * k; if (rayWalls(lead.p.x, .8, lead.p.z, x, .8, z) === 1) { lead.p.x = x; lead.p.z = z; lead.p.y = groundY(x, z, lead.p.y); } } turn(lead, { wind: .8 }); step = 2; sfx('heel', 3); } else { step = 3; lead.go_ = 1; t = 0; } } return; }
  // the others lose their patience, one every fourth second and only behind your back
  if ((wait -= dt) < 0 && t > 6) { const e = live.find(e => !e.go_ && !e.eye); if (e) { e.go_ = 1; wait = 4; turn(e); } }
}
let lead = null;
const turn = (e, o = { wind: .35 }) => { e.a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z); pose(e, o); };
export function dollScene() { places().forEach((s, i) => { const e = spawn('docka', s.x, s.z, { raw: 1, skin: s.k }); e.a = s.a + (i % 3 - 1) * .3; e.own = doll; e.sp = 5.6; pose(e, POSE[s.k]); L.push(e); }); }
