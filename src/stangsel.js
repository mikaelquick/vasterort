// The end of the town. It follows the backs of the houses, so that they are the wall, and a fence is only needed in the gaps between them.
// Clockwise from the hill in the north; a point inside a house is one where the wall takes over.
import { onAre } from './arevagen.js';
import { onLan } from './langan.js';
import { onKir, onPit } from './bracke.js';
import { onOst } from './oster.js';
import { onHall } from './hallen.js';
import { trenchLocal } from './metro.js';
export const VY = [-30, -182.2, -2, -196]; // the side with a view: nothing stands in the way of it (ruins.js)
export const FENCE = [
  [-2, -196], [4, -207], [14, -202], [31, -175], [46, -169], [91, -177], [97, -190], [104, -213], [172, -214], [187, -202], [195, -195], [174, -152], // north: across Ångermannagatan between the brown house and the dry cleaner's, where the street goes on down the hill (backen.js) and one only looks, past the ruin and across the meadow of the park: round Soluret it glows, so you see it from the grass but cannot go there
  [142, -130], [157, -112], [170, -98], [184, -83], [196, -72], [203, -63], [209, -57], [209, -17], [192, 8], [189, 22], [189, 62], [192, 72], [192, 88], [199, 106], [196, 122], [151, 159], // east: past the tall houses and the church, to the last house on Vittangigatan
  [206, 217], [200, 226], [208, 241], [150, 262], [48, 262], // south: Kfem, Willys and the car park
  [51, 248], [58, 216], [58.7, 185], [58.7, 157], [49, 157], [43.3, 160.2], [40.9, 162.9], [39.4, 164.6], [14, 163], [-4, 166], [-26, 148], [-37, 149], [-40, 138], [-57, 111], [-64, 109], [-94, 111], // between the towers. Vittangigatan is shut by the ruin, but the stairs beside it go down behind the long house (langan.js)
  [-112, 96], [-150, 61], [-180, 43.5], [-199, 21], // the long curved house
  [-207, -10], [-209, -20], [-204, -36], [-204, -58], [-200, -88], [-195, -86], [-165, -75.6], [-148, -83.6], [-137.5, -89.6], // west: the front of the pale house
  [-148, -119.5], [-129.6, -138], [-135.2, -143.6], [-119.9, -158.8], [-98, -157.4], [-82, -173], [-73, -182.6], [-62, -184], [-30, -182.2]]; // the edge of the deck, the open tracks, Läkarhuset, and the brown house
const E = FENCE.map((a, i) => { const b = FENCE[(i + 1) % FENCE.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return { a, b, l, d, n: [d[1], -d[0]] }; });
const within = (x, z) => { let c = false; for (const { a, b } of E) if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; return c; };
// the nearest point of the fence, how far off it is and which way is out
export function edge(x, z) { let m = 1e9, r = null; for (const e of E) { const t = Math.min(e.l, Math.max(0, (x - e.a[0]) * e.d[0] + (z - e.a[1]) * e.d[1])), X = e.a[0] + e.d[0] * t, Z = e.a[1] + e.d[1] * t, d = Math.hypot(x - X, z - Z); if (d < m) { m = d; r = { x: X, z: Z, d, n: e.n }; } } return r; }
const onTrack = (x, z) => { const [t, s] = trenchLocal(x, z); return t > 100 && t < 177 && Math.abs(s) < 10.6; }; // the platforms go on under the ground outside
// stairwells with an open door on this side of the line: the line runs through the house, but one can walk all the way in (filled by world.js)
export const HALLS = [], onStairs = (x, z) => HALLS.some(R => { const a = x - R.x, b = z - R.z, v = -(a * R.nx + b * R.nz), u = a * R.ux + b * R.uz; return v > -1 && v < R.d + .3 && Math.abs(u) < R.w / 2 + .3; });
export const inside = (x, z, m = 0) => onStairs(x, z) || onAre(x, z) || onLan(x, z) || onKir(x, z) || onOst(x, z) || onPit(x, z) || onHall(x, z) || onTrack(x, z) || (within(x, z) && (!m || edge(x, z).d > m));
export function hold(p) { if (inside(p.x, p.z)) return false; const e = edge(p.x, p.z); p.x = e.x - e.n[0] * .02; p.z = e.z - e.n[1] * .02; return true; }
export const sides = f => E.forEach(e => f(...e.a, ...e.b, ...e.n));
