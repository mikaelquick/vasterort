// One of the dead who is after you and has run into walls for a while without getting nearer looks for a way round. Nobody else does: the rest go straight at you, as before.
// The search feels its way with the same walls and the same ground that he walks on, so it finds stairs, gaps and slopes by itself. One at a time, a little in each picture.
import { collide, groundY } from './world.js';
import { G } from './game.js';
const WAIT = 2.5, FAR = 45, MOST = 3200, BUDGET = .3, STEP = .9; // seconds without getting nearer; how far off you may be; squares; milliseconds in a picture; how much the ground may rise in a metre
const p = { x: 0, y: 0, z: 0 }, free = (x, y, z, r) => { p.x = x; p.y = y; p.z = z; collide(p, r, false, 1); return Math.hypot(p.x - x, p.z - z) < .03; };
// can he go straight from a to b? Gives how high he stands when he is there, or null
function line(ax, ay, az, bx, bz, r, gap = .5) { const n = Math.ceil(Math.hypot(bx - ax, bz - az) / gap); let y = ay; for (let i = 1; i <= n; i++) { const x = ax + (bx - ax) * i / n, z = az + (bz - az) * i / n, h = groundY(x, z, y); if (Math.abs(h - y) > STEP * gap + .1 || !free(x, h, z, r)) return null; y = h; } return y; }
function* search(o) {
  const { x, y, z, gx, gz, r } = o, key = (i, j) => (i + 128) * 256 + j + 128, all = new Map([[key(0, 0), { i: 0, j: 0, y, c: 0, up: null }]]), heap = [[0, key(0, 0)]], done = new Set(); let end = null;
  const push = e => { let i = heap.push(e) - 1; while (i) { const q = i - 1 >> 1; if (heap[q][0] <= e[0]) break; heap[i] = heap[q]; i = q; } heap[i] = e; }, pop = () => { const top = heap[0], e = heap.pop(), n = heap.length; if (n) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= n) break; if (c + 1 < n && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= e[0]) break; heap[i] = heap[c]; i = c; } heap[i] = e; } return top; };
  while (heap.length && done.size < MOST) {
    const k = pop()[1], a = all.get(k); if (done.has(k)) continue; done.add(k); if (Math.hypot(x + a.i - gx, z + a.j - gz) < 1.3 && Math.abs(a.y - o.gy) < 1.2) { end = a; break; } yield;
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) {
      const I = a.i + i, J = a.j + j, q = key(I, J); if ((!i && !j) || Math.abs(I) > 100 || Math.abs(J) > 100 || done.has(q)) continue;
      const c = a.c + (i && j ? 1.414 : 1), b = all.get(q); if (b && b.c <= c) continue; const h = line(x + a.i, a.y, z + a.j, x + I, z + J, r); if (h === null) continue;
      all.set(q, { i: I, j: J, y: h, c, up: a }); push([c + Math.hypot(x + I - gx, z + J - gz), q]);
    }
  }
  if (!end) return null; const l = []; for (let a = end; a; a = a.up) l.unshift(a); const way = [];
  for (let i = 0; i < l.length - 1;) { let j = Math.min(l.length - 1, i + 14); while (j > i + 1 && line(x + l[i].i, l[i].y, z + l[i].j, x + l[j].i, z + l[j].j, r, .4) === null) { j--; yield; } way.push({ x: x + l[j].i, y: l[j].y, z: z + l[j].j }); i = j; }
  return way;
}
let job = null;
export function letaVag() { if (!job) return; if (job.S !== G.S || job.e.st !== 'chase') { job = null; return; } const t = performance.now(); do { const q = job.run.next(); if (q.done) { const e = job.e; e.om = q.value?.length ? { l: q.value, k: 0, gx: job.gx, gz: job.gz, t: 0, best: 1e9 } : null; e.omw = q.value ? 1 : 9; e.omd = undefined; job = null; return; } } while (performance.now() - t < BUDGET); }
// where he goes now: g as before, or the next corner on his way round. to: where he thinks you are
export function omvag(e, g, to, dt) {
  const d = Math.hypot(to.x - e.p.x, to.z - e.p.z), o = e.om;
  if (o) {
    const q = o.l[o.k], l = Math.hypot(q.x - e.p.x, q.z - e.p.z);
    if (l < .5) { o.k++; o.t = 0; o.best = 1e9; } else if (l < o.best - .3) { o.best = l; o.t = 0; } else o.t += dt;
    if (o.k >= o.l.length || o.t > 2 || Math.hypot(to.x - o.gx, to.z - o.gz) > 7) { e.om = null; e.omd = undefined; e.omw = 0; e.omt = o.k < o.l.length && o.t <= 2 ? WAIT - .6 : 0; return g; } // you are somewhere else by now
    e.stuck = Math.min(e.stuck || 0, 0); return o.l[o.k];
  }
  if ((e.omw = (e.omw || 0) - dt) > 0) return g; if (e.omd === undefined || d < e.omd - 1 || d > e.omd + 6) { e.omd = d; if (d < (e.omd0 ?? 1e9) - 1) e.omt = 0; e.omd0 = d; }
  if (e.stuck > -1.5) e.omt = (e.omt || 0) + dt; else if (d > 4) e.omt = (e.omt || 0) + dt * .4; /* to and fro without a wall: that too, but later */
  if (e.omt > WAIT && d > 2.5 && d < FAR && !job) { e.omt = 0; if (Math.abs(groundY(to.x, to.z, to.y) - to.y) > .8) { e.omw = 3; return g; } /* up on something: there is no way */ job = { S: G.S, e, gx: to.x, gz: to.z, run: search({ x: e.p.x, y: e.p.y, z: e.p.z, gx: to.x, gy: to.y, gz: to.z, r: Math.min(e.rad, .5) }) }; }
  return g;
}
