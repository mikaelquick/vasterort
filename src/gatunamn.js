// The name of the street he stands on, for whoever wants to say where something looks wrong. Off until it is switched on in the pause menu. The numbers after it are the same x and z as in data/gator.md.
import MAP from '../data/map.json';
import { G, P } from './game.js';
const S = MAP.roads.filter(q => q.n && q.p.length > 1), PLACES = [['Solursparken', 140, -198, 48], ['Parkeringen vid Willys', 150, 236, 34]], ZONES = { coop: 'Coop', hemkop: 'Hemköp', metro: 'Tunnelbanan' };
// the street whose edge is nearest: a broad one reaches further than a narrow one
export function street(x, z) {
  let n = '', best = 1e9; for (const q of S) for (let i = 0; i + 1 < q.p.length; i++) { const [a, b] = [q.p[i], q.p[i + 1]], u = b[0] - a[0], v = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * v) / (u * u + v * v || 1))), d = Math.max(0, Math.hypot(a[0] + u * t - x, a[1] + v * t - z) - (q.w || 5) / 2); if (d < best) { best = d; n = q.n; } }
  return { n, d: best };
}
export function where(p = P.p) {
  const s = street(p.x, p.z), place = ZONES[G.zoneOf?.(p)] || PLACES.find(q => Math.hypot(q[1] - p.x, q[2] - p.z) < q[3])?.[0], name = s.d < 4 ? s.n : 'nära ' + s.n; /* on it, or on its pavement */
  return `${place ? place + ', ' : ''}${name} · ${Math.round(p.x)}, ${Math.round(p.z)}`;
}
