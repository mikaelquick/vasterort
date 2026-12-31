// The sheep of pale concrete in Vällingby, after close pictures in Street View (2016 and 2022) and the picture from the air: seven in a row across the way in from Vällingbyplan, all looking east,
// and two on the square that lie with their forelegs against each other, one looking south and one north. They rest on two low blocks each, so that there is a gap under them.
// They are cast in one piece: soft shapes that run into each other (dist), and one skin drawn over the lot (cast). The folds by the legs and the tail are darker, and the rain has left its marks.
import * as THREE from 'three';
const ROW = Array.from({ length: 7 }, (_, i) => [19.8 + i * 2.5, 73.6 - i * .42]), TWO = [[-24.15, 29.22, 0], [-24.45, 30.78, Math.PI]], PALE = [1.62, 1.62, 1.56];
const { hypot, min, max, abs, sin } = Math, mix = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k / 4; };
// a block with round corners, and a limb that is thicker in one end
const block = (x, y, z, w, h, d, r) => { const a = abs(x) - w + r, b = abs(y) - h + r, c = abs(z) - d + r; return hypot(max(a, 0), max(b, 0), max(c, 0)) + min(max(a, b, c), 0) - r; };
const limb = (x, y, z, [ax, ay, az, ra], [bx, by, bz, rb], flat = 1) => { const u = bx - ax, v = by - ay, w = bz - az, t = max(0, min(1, ((x - ax) * u + (y - ay) * v + (z - az) * w) / (u * u + v * v + w * w))); return hypot(x - ax - u * t, (y - ay - v * t) * flat, z - az - w * t) - ra - (rb - ra) * t; };
const egg = (x, y, z, a, b, c) => { const k = hypot(x / a, y / b, z / c); return (k - 1) * min(a, b, c) * (k > 1 ? 1 : 1); };
const TAIL = [[.03, .2, -.755, .042], [.03, .42, -.75, .045], [.04, .54, -.65, .046], [.07, .58, -.46, .046], [.13, .575, -.3, .046], [.2, .545, -.2, .044], [.25, .47, -.155, .042], [.265, .39, -.145, .034]];
// the folds, drawn thin upon the skin as everything else in the town is drawn: in front of the thigh, over the hind leg and over the foreleg
const FOLDS = [[[.24, .52, -.27], [.29, .42, -.15], [.3, .28, -.1], [.33, .17, -.06], [.33, .08, .02]], [[.3, .24, -.6], [.33, .255, -.42], [.33, .24, -.22], [.32, .2, -.08]], [[.3, .22, .02], [.32, .285, .12], [.3, .27, .28], [.25, .23, .44], [.2, .215, .58]]];
function dist(x, y, z) {
  const m = abs(x), sway = .5 + .5 * Math.cos(max(-1, min(1, (z + .05) / .55)) * Math.PI);
  let d = block(x * (1 + max(0, y - .3) * .55), y - .315 + sway * .012, z + .07, .272, .25, .69, .17); // the body: a loaf, narrower on top and a little hollow in the back
  d = mix(d, limb(x, y, z, [0, .42, .42, .2], [0, .6, .47, .135]), .14); d = mix(d, limb(x, y, z, [0, .6, .47, .135], [0, .74, .5, .118]), .06); // the neck
  let h = limb(x, y, z, [0, .77, .49, .108], [0, .7, .68, .078]); h = mix(h, block(x, y - .69, z - .72, .07, .066, .085, .05), .07); h = mix(h, egg(x, y - .8, z - .5, .1, .075, .1), .05); // skull and muzzle
  h = max(h, -(limb(m, y, z, [.02, .655, .812, .008], [.07, .672, .73, .006]))); h = mix(h, egg(m - .085, y - .772, z - .6, .03, .026, .042), .03); d = mix(d, h, .05); // the mouth, and the brow over the eye
  d = mix(d, limb(m, y, z, [.1, .825, .478, .032], [.148, .752, .49, .024]), .018); // the ears lie along the head
  d = mix(d, egg(m - .2, y - .29, z + .42, .115, .22, .25), .02); d = mix(d, limb(m, y, z, [.235, .16, -.5, .085], [.26, .14, -.03, .072]), .012); // thigh and hind leg
  d = mix(d, egg(m - .2, y - .26, z - .2, .1, .18, .16), .07); d = mix(d, limb(m, y, z, [.225, .17, .14, .1], [.15, .135, .74, .072]), .012); d = mix(d, block(m - .15, y - .13, z - .75, .068, .062, .07, .04), .02); // shoulder, foreleg and hoof
  let t = 9; for (let i = 0; i + 1 < TAIL.length; i++) t = min(t, limb(x, y, z, TAIL[i], TAIL[i + 1])); d = mix(d, t, .035);
  return max(d, .075 - y);
}
const grad = (x, y, z, h = .004) => { const g = [dist(x + h, y, z) - dist(x - h, y, z), dist(x, y + h, z) - dist(x, y - h, z), dist(x, y, z + h) - dist(x, y, z - h)], l = hypot(...g) || 1; return g.map(v => v / l); };
function line(K, s) {
  const k = new THREE.CatmullRomCurve3(K.map(([x, y, z]) => new THREE.Vector3(x * s, y, z))).getPoints(16).map(v => { let p = v.toArray(), g; for (let i = 0; i < 6; i++) { g = grad(...p); const d = dist(...p); p = p.map((u, m) => u - g[m] * d); } return [p, g]; }), P = [], I = [], N = [];
  k.forEach(([p, g], i) => { const a = k[max(0, i - 1)][0], b = k[min(16, i + 1)][0], t = [0, 1, 2].map(m => b[m] - a[m]), c = [t[1] * g[2] - t[2] * g[1], t[2] * g[0] - t[0] * g[2], t[0] * g[1] - t[1] * g[0]], l = hypot(...c) || 1, w = .0075 * sin((i + .6) / 17.2 * Math.PI) ** .5; for (const o of [-w, w]) { P.push(...p.map((u, m) => u + c[m] / l * o + g[m] * .006)); N.push(...g); } if (i) { const n = i * 2; I.push(n - 2, n - 1, n, n - 1, n + 1, n, n - 2, n, n - 1, n - 1, n, n + 1); } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(P.length / 3 * 2, 2)); g.setIndex(I); return g;
}
// the skin: one corner in every little cube the surface goes through, moved onto it, and a square over every edge it cuts
function cast(q = .042) {
  const O = [-.38, .04, -.88], n = [0, 0, 0].map((_, i) => Math.ceil(([.38, .96, .9][i] - O[i]) / q)), [a, b, c] = n, F = new Float32Array((a + 1) * (b + 1) * (c + 1)), id = (i, j, k) => i + (a + 1) * (j + (b + 1) * k), at = (i, j, k) => [O[0] + i * q, O[1] + j * q, O[2] + k * q];
  for (let k = 0; k <= c; k++) for (let j = 0; j <= b; j++) for (let i = 0; i <= a; i++) F[id(i, j, k)] = dist(...at(i, j, k));
  const V = new Int32Array(F.length).fill(-1), P = [], N = [], C = [], I = [];
  for (let k = 0; k < c; k++) for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) {
    const f = [0, 1, 2, 3, 4, 5, 6, 7].map(m => F[id(i + (m & 1), j + (m >> 1 & 1), k + (m >> 2))]); if (f.every(v => v < 0) || f.every(v => v >= 0)) continue;
    let s = [0, 0, 0], w = 0; for (let m = 0; m < 8; m++) for (const o of [1, 2, 4]) if (!(m & o) && f[m] < 0 !== f[m | o] < 0) { const t = f[m] / (f[m] - f[m | o]); s[0] += (m & 1) + (o === 1 ? t : 0); s[1] += (m >> 1 & 1) + (o === 2 ? t : 0); s[2] += (m >> 2) + (o === 4 ? t : 0); w++; }
    let p = [O[0] + (i + s[0] / w) * q, O[1] + (j + s[1] / w) * q, O[2] + (k + s[2] / w) * q]; for (let r = 0; r < 2; r++) { const g = grad(...p), v = max(-q * .5, min(q * .5, dist(...p))); p = p.map((u, m) => u - g[m] * v); }
    const g = grad(...p, .008), [x, y, z] = p, fold = max(0, min(1, dist(x + g[0] * .05, y + g[1] * .05, z + g[2] * .05) / .05)), under = max(0, min(1, (y - .06) / .16)); // how much sky a spot sees
    const rain = .5 + .5 * sin(z * 23 + x * 9) * sin(z * 7.3 - 1) * sin(x * 13 + 2), moss = max(0, sin(z * 5.1 + 1.3) * sin(z * 11 + x * 4)) * (1 - under);
    const l = (.34 + .66 * fold ** 1.2) * (.74 + .26 * under) * (.93 + .07 * rain) * (g[1] > .7 ? 1.03 : 1); V[id(i, j, k)] = P.length / 3; P.push(...p); N.push(...g); C.push(l * (1 - moss * .12), l, l * (.98 - moss * .16));
  }
  const D = [1, a + 1, (a + 1) * (b + 1)]; for (let k = 1; k < c; k++) for (let j = 1; j < b; j++) for (let i = 1; i < a; i++) { const o = id(i, j, k); for (let m = 0; m < 3; m++) { const s0 = F[o] < 0, s1 = F[o + D[m]] < 0; if (s0 === s1) continue; const u = D[(m + 1) % 3], v = D[(m + 2) % 3], Q = [V[o - u - v], V[o - v], V[o], V[o - u]]; if (Q.some(w => w < 0)) continue; I.push(...(s0 ? [Q[0], Q[1], Q[2], Q[0], Q[2], Q[3]] : [Q[0], Q[2], Q[1], Q[0], Q[3], Q[2]])); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(P.length / 3 * 2, 2)); g.setIndex(I); return { g, C };
}
export function buildFaren({ B, addCircle, losa }) {
  const S = B('stone'), { g, C } = cast(), ink = FOLDS.flatMap(K => [line(K, 1), line(K, -1)]), I = g.index.array, foot = new THREE.BoxGeometry(.34, .1, .13), eye = new THREE.SphereGeometry(1, 7, 5).scale(.009, .016, .022), east = Math.atan2(2.5, -.42);
  for (const [x, z, a = east] of [...TWO, ...ROW]) {
    const M = new THREE.Matrix4().makeRotationY(a).setPosition(x, 0, z), from = S.c.length, put = (o, m, c) => S.geom(o, m.premultiply(M), c); S.geom(g, M, PALE); for (let i = 0; i < I.length; i++) for (let j = 0; j < 3; j++) S.c[from + i * 3 + j] *= C[I[i] * 3 + j];
    for (const v of [-.42, .34]) put(foot, new THREE.Matrix4().makeTranslation(0, .04, v), [.95, .94, .9]);
    for (const l of ink) S.geom(l, M, [.42, .4, .42]);
    for (const s of [-1, 1]) put(eye, new THREE.Matrix4().makeRotationY(s * .25).setPosition(s * .1, .752, .605), [.5, .48, .48]);
    for (const v of [-.42, .3]) addCircle(x + Math.sin(a) * v, z + Math.cos(a) * v, .33, .6);
    losa.push(['får', x, z, a]);
  }
}
