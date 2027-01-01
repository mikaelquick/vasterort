// Faces as if drawn with a pen: brows, wrinkles, teeth, scars with stitches and a few wisps of hair. All of it is geometry in the head itself and costs nothing extra to draw.
import * as THREE from 'three';
const INK = [.045, .028, .04], DARK = [.02, .01, .015], TOOTH = [.78, .74, .58], mul = (c, k) => c.map(v => v * k), hash = o => { let h = 7; for (const k of Object.values(o.col)) for (const q of k) h = (h * 31 + q.charCodeAt(0)) >>> 0; return h; };
// a line of the pen from a to b on the face; z(x, y) is how far out the skin is there
const line = (b, z, ax, ay, bx, by, w = .006, c = INK) => { const x = (ax + bx) / 2, y = (ay + by) / 2, l = Math.hypot(bx - ax, by - ay); b.box(x, y, z(x, y), w, l, .008, Math.atan2(x, .16) * .7, c, 1, 0, -Math.atan2(bx - ax, by - ay)); };
const scar = (b, z, ax, ay, bx, by, n, c) => { line(b, z, ax, ay, bx, by, .009, c); const l = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / l * .015, ny = (bx - ax) / l * .015; for (let i = 1; i <= n; i++) { const k = i / (n + 1), x = ax + (bx - ax) * k, y = ay + (by - ay) * k; line(b, z, x - nx, y - ny, x + nx, y + ny, .005); } };
// j: a batch of its own for the lower jaw, for those who have something to say. Its origin is the hinge, HINGE in the head
export const HINGE = [0, .056, -.015];
// lid: a batch of its own for the top of the skull with the ears and the hair, for the one who has it torn off him
export function deadHead(b, o, C, j, lid) {
  const h = hash(o), s0 = h & 1 ? 1 : -1, shade = mul(C.skin, .62), ball = (x, y, z, rx, ry, rz, c, n = 1) => b.geom(new THREE.IcosahedronGeometry(1, n).scale(rx, ry, rz).translate(x, y, z), null, c);
  const wedge = (y0, y1, w0, w1, z0, z1, c, back = .1, q = b) => { const g = new THREE.BoxGeometry(1, 1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const up = p.getY(i) > 0, f = p.getZ(i) > 0, w = up ? w1 : w0; p.setXYZ(i, Math.sign(p.getX(i)) * w * (f ? .43 : .5), up ? y1 : y0, f ? up ? z1 : z0 : -back); } g.computeVertexNormals(); q.geom(g, null, c); }, J = (y, z) => [y - HINGE[1], z - HINGE[2]];
  if (lid) { for (const [q, k] of [[b, -1], [lid, 1]]) { const g = new THREE.IcosahedronGeometry(1, 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (k * (p.getY(i) - .28) < 0) p.setY(i, .28); g.scale(.131, .125, .142).translate(0, .19, -.005); g.computeVertexNormals(); q.geom(g, null, C.skin); } } else ball(0, .19, -.005, .131, .125, .142, C.skin, 2); wedge(.055, .23, .215, .268, .128, .137, C.skin); if (!j) wedge(-.045, .06, .135, .2, .112, .126, C.skin, .05); // the skull, the face, the jaw
  else { wedge(...J(-.047, 0).slice(0, 1), ...J(.02, 0).slice(0, 1), .135, .188, ...J(0, .114).slice(1), ...J(0, .124).slice(1), C.skin, .035, j); for (const s of [-1, 1]) j.box(s * .088, .002, .02, .022, .075, .07, 0, C.skin, 1, -.25); j.box(0, ...J(.021, .05), .14, .008, .12, 0, DARK); b.box(0, .034, .05, .15, .045, .09, 0, DARK); for (const s of [-1, 1]) b.box(s * .077, .041, .1, .036, .036, .04, 0, C.skin, 1, 0, s * .3); } // open at the front, with a hinge at each side and a dark throat behind
  for (const s of [-1, 1]) { ball(s * .06, .158, .121, .04, .036, .022, DARK); ball(s * .094, .098, .103, .034, .022, .036, C.skin); b.box(s * .061, .204, .138, .085, .024, .03, 0, shade, 1, .1, s * (.16 + (h >> 3 & 3) * .07)); if (!lid || o.oron) ball(s * .134, .135, -.01, .016, .034, .024, shade); else { /* he hears everything in his shop */ const e = (x, X, Y, Z, c) => lid.geom(new THREE.IcosahedronGeometry(1, 1).scale(X, Y, Z).rotateY(-s * .5).rotateZ(-s * .18).translate(s * x, .145, -.012), null, c); e(.152, .02, .062, .044, C.skin); e(.162, .014, .04, .026, shade); lid.box(s * .131, .195, -.01, .012, .09, .05, 0, C.skin); } } // sockets, cheekbones, angry brows, ears
  b.geom(new THREE.ConeGeometry(.02, .045, 3).rotateY(.5).scale(1, 1, .4).translate(0, .098, .137), null, DARK); if (j) { b.box(0, .043, .122, .118, .022, .02, 0, DARK); j.box(0, ...J(.008, .122), .11, .03, .014, 0, DARK); } else b.box(0, .016, .124, .118, .05, .02, 0, DARK); // no nose, and a grin
  for (let i = 0; i < 6; i++) if ((h >> i & 7) !== 3) { b.box((i - 2.5) * .0185, .031, .134, .0155, .02, .01, 0, TOOTH); if ((h >> i & 3) !== 1) (j || b).box((i - 2.5) * .0175, ...(j ? J(.006, .133) : [.004, .133]), .0145, .017, .01, 0, mul(TOOTH, .85)); }
  const z = (x, y) => (y > .06 ? .1375 : .118) - Math.max(0, Math.abs(x) - .085) * .5;
  for (const s of [-1, 1]) { line(b, z, s * .035, .118, s * .085, .112, .005); line(b, z, s * .04, .106, s * .074, .099, .005); line(b, z, s * .036, .078, s * (j ? .05 : .066), j ? .058 : .035, .006); for (let i = 0; i < 3; i++) b.box(s * .117, .085 - i * .017, .03, .012, .005, .07 - i * .012, 0, INK, 1, .35); } // bags under the eyes, a line down the cheek, hatching in its shadow
  for (let i = 0; i < 2 + (h >> 5 & 1); i++) line(b, z, -.045 + i * .012, .226 + i * .012, .045 - i * .008, .229 + i * .012, .005);
  if (h % 3) scar(b, z, s0 * .098, .222, s0 * .03, .085, 4, [.3, .05, .06]); else scar(b, z, s0 * .02, .066, s0 * .094, .1, 3, [.3, .05, .06]);
  if (!o.mane && !o.lang && !o.sjal && !o.antlers) for (let i = 0; i < 9; i++) { const a = i * 2.4 + h % 7, d = o.hat ? .125 : .06 + (i % 3) * .035, y = o.hat ? .2 : .3 - (i % 3) * .03; (lid || b).box(Math.cos(a) * d, y, -Math.abs(Math.sin(a)) * d, .008, .09 + (i % 4) * .025, .008, 0, C.hair, .4, Math.sin(a) * -.5, -Math.cos(a) * (o.hat ? 2.6 : .7)); } // what is left of the hair
}
// the living: a pen goes over them too, more gently
export function liveHead(b, o, C) {
  const h = hash(o), s0 = h & 2 ? 1 : -1, round = o.rund || o.fyll, soft = mul(C.skin, .5), z = round ? (x, y) => .013 + .135 * Math.sqrt(Math.max(.05, 1 - (x / .13) ** 2 - ((y - .12) / .16) ** 2)) : () => .1265;
  for (const s of [-1, 1]) { line(b, z, s * .034, .116, s * .068, .114, .004, soft); line(b, z, s * .034, .082, s * .05, .055, .005, soft); }
  if (o.rund) { scar(b, z, .062, .2, .082, .092, 3, [.5, .16, .15]); for (let i = 0; i < 26; i++) { const a = -1.15 + (i % 13) / 12 * 2.3, y = .012 - Math.cos(a) * .028 + (i > 12 ? .014 : 0), x = Math.sin(a) * .086; b.box(x, y + .02, z(x, y + .02) - .001, .0045, .0065, .006, 0, mul(C.hair, 1.6)); } line(b, z, -.03, .222, .026, .224, .004, soft); return; } // our man: a scar over the eye and three days without a razor
  if (h % 3 === 0) b.geom(new THREE.IcosahedronGeometry(.006, 0).translate(s0 * .045, .066, z(.045, .066) + .002), null, INK); else if (h % 3 === 1) for (let i = 0; i < 8; i++) { const x = (i % 2 ? 1 : -1) * (.035 + (i % 4) * .013), y = .1 + (i % 3) * .009; b.box(x, y, z(x, y), .005, .005, .005, 0, mul(C.skin, .55)); } else scar(b, z, s0 * .072, .1, s0 * .05, .066, 2, [.5, .18, .16]);
  if (o.fyll) line(b, z, -.026, .215, .03, .217, .004, soft); if (!o.sjal && !o.hat) for (let i = 0; i < 5; i++) { const s = i % 2 ? 1 : -1; b.box(s * (.05 + i * .017), .27 - i * .014, .1 - i * .012, .007, .075, .007, 0, mul(C.hair, .75), .4, -.5, s * (.5 + i * .16)); }
}
// alive, but cut and inked like the dead: the same planes in the face, with a nose, heavy lids and a beard. The mouth and the eyes are put on by faces.js
export function penHead(b, o, C) {
  const dim = mul(C.skin, .66), low = mul(C.skin, .82), ball = (x, y, z, rx, ry, rz, c, n = 1) => b.geom(new THREE.IcosahedronGeometry(1, n).scale(rx, ry, rz).translate(x, y, z), null, c);
  const wedge = (y0, y1, w0, w1, z0, z1, c, back = .1, front = .43) => { const g = new THREE.BoxGeometry(1, 1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const up = p.getY(i) > 0, f = p.getZ(i) > 0, w = up ? w1 : w0; p.setXYZ(i, Math.sign(p.getX(i)) * w * (f ? front : .5), up ? y1 : y0, f ? up ? z1 : z0 : -back); } g.computeVertexNormals(); b.geom(g, null, c); };
  ball(0, .19, .006, .125, .125, .126, C.skin, 2); wedge(.055, .23, .215, .262, .128, .132, C.skin); wedge(-.045, .06, .15, .214, .118, .128, C.skin, .06);
  const fade = C.hair.map((v, i) => v * .62 + C.skin[i] * .38); wedge(.095, .25, .244, .27, -.004, .006, C.hair, .116, .485); wedge(.1, .25, .186, .206, -.03, -.03, C.hair, .142); wedge(.055, .1, .224, .244, -.02, -.012, fade, .111, .485); wedge(.062, .104, .166, .186, -.05, -.05, fade, .131); for (const s of [-1, 1]) b.box(s * .121, .222, .035, .016, .06, .09, 0, C.hair); // cut short: it follows the back of the head, with the corners taken off, and thins out towards the neck
  for (const s of [-1, 1]) { ball(s * .056, .15, .118, .036, .028, .016, dim); ball(s * .094, .1, .1, .032, .022, .036, C.skin); b.box(s * .056, .1725, .137, .058, .017, .026, 0, low, 1, .1, s * -.04); b.box(s * .058, .197, .135, .07, .017, .022, 0, C.hair, 1, .1, s * .1); ball(s * .134, .125, -.01, .016, .034, .024, low); b.box(s * .122, .17, .055, .012, .1, .05, 0, C.hair); }
  const g = new THREE.ConeGeometry(.031, .085, 4).rotateY(Math.PI / 4).scale(1, 1, .95).translate(0, .121, .143); b.geom(g, null, C.skin); b.box(0, .086, .147, .05, .017, .026, 0, low); // a broad nose
  const z = (x, y) => (y > .06 ? .1325 : .125) - Math.max(0, Math.abs(x) - .085) * .5;
  for (const s of [-1, 1]) { line(b, z, s * .034, .124, s * .08, .121, .005); line(b, z, s * .038, .082, s * .064, .05, .006); for (let i = 0; i < 3; i++) b.box(s * .117, .085 - i * .017, .03, .012, .005, .07 - i * .012, 0, INK, 1, .35); }
  line(b, z, -.04, .219, .04, .221, .005); line(b, z, .078, .213, .084, .183, .008, low); b.box(0, .043, .127, .062, .007, .012, 0, mul(C.skin, .42)); // the furrow in the brow, a nick in one of them, and the mouth when it is shut
  if (o.skagg) { for (const s of [-1, 1]) { b.box(s * .021, .069, .131, .04, .012, .014, 0, C.hair, 1, 0, -s * .14); b.box(s * .049, .04, .125, .009, .06, .014, 0, C.hair, 1, 0, s * .06); } wedge(-.062, .006, .062, .1, .124, .13, C.hair, .02); }
}
// a stag's skull: a long muzzle that narrows, nostrils, a crack and bare teeth
export function deerSnout(b, C) {
  const g = new THREE.CylinderGeometry(.036, .088, .3, 8, 2).rotateX(Math.PI / 2).scale(1, .8, 1).translate(0, .065, .245); g.computeVertexNormals(); b.geom(g, null, C.skin); b.geom(new THREE.IcosahedronGeometry(1, 1).scale(.04, .032, .03).translate(0, .063, .39), null, mul(C.skin, .8));
  for (const s of [-1, 1]) { b.geom(new THREE.IcosahedronGeometry(1, 1).scale(.011, .017, .02).translate(s * .024, .08, .398), null, DARK); b.box(s * .05, .038, .27, .008, .008, .22, -s * .16, INK); for (let i = 0; i < 5; i++) b.box(s * (.062 - i * .0065), .022, .19 + i * .038, .012, .026, .016, 0, TOOTH); b.box(s * .034, .112, .22, .006, .008, .13, s * .12, INK); }
  b.box(.006, .118, .19, .006, .01, .1, .3, INK, 1, .2); b.box(-.004, .108, .26, .006, .01, .06, -.4, INK, 1, .2);
}
// a bull moose: a short stem out from each temple and then a broad flat palm with points all along its edge, cupped forward
// sides: which of them. M: moved, for the one that is broken off
export function mooseHorns(b, C, sides = [-1, 1]) {
  const P = [[.12, .2], [.29, .25], [.43, .22], [.6, .29], [.88, .31], [.71, .4], [.97, .5], [.76, .53], [.95, .72], [.71, .65], [.8, .89], [.61, .7], [.59, .94], [.48, .67], [.4, .84], [.37, .55], [.28, .37], [.1, .3]], K = .82, X = v => .1 + (v - .1) * K, Y = v => .24 + (v - .24) * K, out = x => -.05 + Math.max(0, x - .2) ** 2 * .55;
  for (const s of sides) {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(P.map(([x, y]) => new THREE.Vector2(s * X(x), Y(y)))), { depth: .05, bevelEnabled: false }), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + out(Math.abs(p.getX(i)))); g.computeVertexNormals(); b.geom(g, null, C.horn);
    b.geom(new THREE.IcosahedronGeometry(1, 1).scale(.05, .055, .055).translate(s * .125, .255, -.02), null, mul(C.horn, .6)); // the burr where it grows out
    b.geom(new THREE.ConeGeometry(.028, .24, 5).rotateX(1.15).translate(s * .27, .31, .1), null, C.horn); // a point over the brow
    for (const [ax, ay, bx, by] of [[.3, .32, .62, .4], [.36, .4, .64, .56], [.42, .5, .56, .68]]) { const x = (X(ax) + X(bx)) / 2; b.box(s * x, (Y(ay) + Y(by)) / 2, out(x) + .054, .008, Math.hypot(bx - ax, by - ay) * K, .012, 0, mul(C.horn, .5), 1, 0, -s * Math.atan2(bx - ax, by - ay)); } // the grain
  }
}
