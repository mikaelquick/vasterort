// While you fight one of the great ones, the others keep out of it: they come and stand in a ring round the two of you and watch. Those the boss has called himself fight as before, and whoever you hit hits back for a while. When it is over they wait a breath, and then come one after the other.
import { G, P } from './game.js';
const R = { b: null, t: -9 }, live = e => (e.boss || e.mini) && !e.gom && !e.own && e.st !== 'dead' && e.st !== 'idle' && e.st !== 'foe' && Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z) < 26 && Math.abs(e.p.y - P.p.y) < 5 && (e.boss || (e.lost || 0) < 4);
// once a frame, before they move
export function respekt(enemies, dt) {
  let b = R.b && enemies.includes(R.b) && live(R.b) ? R.b : enemies.find(live) || null; if (R.b && !b && R.b.st === 'dead') R.t = G.t + 1.6; R.b = b; /* the middle of it follows calmly: a boar runs to and fro */ if (b) { const q = Math.hypot(b.p.x - P.p.x, b.p.z - P.p.z) || 1, k = Math.min(3.5, q / 2) / q, x = P.p.x + (b.p.x - P.p.x) * k, z = P.p.z + (b.p.z - P.p.z) * k, f = R.at && Math.hypot(R.at[0] - x, R.at[1] - z) < 14 ? 1 - Math.exp(-dt * 1.5) : 1; R.at = f === 1 ? [x, z] : [R.at[0] + (x - R.at[0]) * f, R.at[1] + (z - R.at[1]) * f]; } R.ring = b || G.t < R.t + 3 ? enemies.filter(watches) : [];
}
export const watches = e => (R.b ? true : G.t < R.t + (e.lag_ ??= Math.random() * 3)) && e.st === 'chase' && !e.boss && !e.mini && !e.kallad && !e.own && !e.lurk && !e.hopp && !e.zone && !(e.arg > G.t) && Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z) < 34;
const turn = (a, b) => { const d = (b - a) % 6.2832; return d > Math.PI ? d - 6.2832 : d < -Math.PI ? d + 6.2832 : d; };
// a place in the ring and the way there: how fast he goes. He keeps the side he came from, a little further along if somebody stands there already
export function ring(e, dt, d, { free, clear, route }) {
  const b = R.b?.p || P.p, [x, z] = R.at, r = Math.min(10, Math.max(7.5, Math.hypot(b.x - P.p.x, b.z - P.p.z) / 2 + 5.5)), at = Math.atan2(e.p.x - x, e.p.z - z), to = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z), face = (a, k = 6) => { e.a += turn(e.a, a) * Math.min(1, dt * k); }; e.cd = Math.max(e.cd, .4 + (e.lag_ || 0) * .4); e.lost = 0; e.last = P.p.clone();
  if (d < 3.6 || (R.b && Math.hypot(b.x - e.p.x, b.z - e.p.z) < 3.4)) { face(to); return d < 3.6 ? -2.6 : -e.sp * .7; } // out of the way
  if (Math.hypot(e.p.x - x, e.p.z - z) > r + 5) { const w = route(e, P.p); face(Math.atan2(w.x - e.p.x, w.z - e.p.z) + (e.stuck > 0 ? e.side : 0)); return e.sp * .8; }
  if ((e.rt = (e.rt || 0) - dt) < 0) { e.rt = .35; let push = 0; for (const o of R.ring) if (o !== e) { const q = turn(Math.atan2(o.p.x - x, o.p.z - z), at), room = Math.min(.9, 6.2832 / R.ring.length * .85); if (Math.abs(q) < room) push += (Math.sign(q) || (R.ring.indexOf(e) & 1 ? 1 : -1)) * (room - Math.abs(q)); } const a = at + Math.max(-.7, Math.min(.7, push)); e.plats = null; for (const k of [r, r - 1.6, r + 1.8]) { const X = x + Math.sin(a) * k, Z = z + Math.cos(a) * k; if (free(X, Z, e.p.y) && clear(e.p, X, Z)) { e.plats = [X, Z]; break; } } }
  if (e.plats) { const gx = e.plats[0] - e.p.x, gz = e.plats[1] - e.p.z, l = Math.hypot(gx, gz); if (l > (e.star ? 1.5 : .5)) { e.star = 0; face(Math.atan2(gx, gz)); return Math.min(e.sp * .75, l * 2); } } e.star = 1; face(to); return 0;
}
