// The end of the town. It follows the backs of the houses, so that they are the wall, and a fence is only needed in the gaps between them.
// Clockwise from the hill in the north; a point inside a house is one where the wall takes over.
import { onHill } from './backen.js';
import { onAre } from './arevagen.js';
import { onKir } from './bracke.js';
export const FENCE = [
  [-58, -242], [-53, -256], [-25, -256], [-23, -243], [-6, -243], [38, -248], [165, -253], [200, -234], [232, -180], [245, -153], [222, -114.5], // north, and the whole park
  [203, -70], [200, -17], [192, 8], [212, 14], [212, 66], [207, 75], [205, 88], [206, 106], [196, 122], [151, 159], // east: the last houses on Vittangigatan
  [206, 217], [200, 226], [208, 241], [150, 262], [48, 262], // south: Kfem, Willys and the car park
  [51, 248], [58, 216], [59, 192], [35.5, 204], [8, 210], [-26, 203], [-55, 183.5], [-78, 147], [-95, 124], [-103, 111], [-112, 96], [-150, 61], [-180, 43.5], [-199, 21], // the long curved house
  [-207, -10], [-209, -20], [-204, -36], [-204, -58], [-199, -92], [-203, -99], [-203, -143], [-199, -151], [-190, -175], [-172, -206], [-134, -231], [-129.5, -234.5]]; // west
const E = FENCE.map((a, i) => { const b = FENCE[(i + 1) % FENCE.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return { a, b, l, d, n: [d[1], -d[0]] }; });
const within = (x, z) => { let c = false; for (const { a, b } of E) if ((a[1] > z) !== (b[1] > z) && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; return c; };
// the nearest point of the fence, how far off it is and which way is out
export function edge(x, z) { let m = 1e9, r = null; for (const e of E) { const t = Math.min(e.l, Math.max(0, (x - e.a[0]) * e.d[0] + (z - e.a[1]) * e.d[1])), X = e.a[0] + e.d[0] * t, Z = e.a[1] + e.d[1] * t, d = Math.hypot(x - X, z - Z); if (d < m) { m = d; r = { x: X, z: Z, d, n: e.n }; } } return r; }
export const inside = (x, z, m = 0) => (onHill(x, z) && z > -300) || onAre(x, z) || onKir(x, z) || (within(x, z) && (!m || edge(x, z).d > m));
export function hold(p) { if (inside(p.x, p.z)) return false; const e = edge(p.x, p.z); p.x = e.x - e.n[0] * .02; p.z = e.z - e.n[1] * .02; return true; }
export const sides = f => E.forEach(e => f(...e.a, ...e.b, ...e.n));
