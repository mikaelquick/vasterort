// The boar: what he looks like and how he moves. Four legs, a back like a hill, and a mouth that takes up a third of him. Everything he does is a list of angles, and he goes softly from one to the next.
// His hooves are always on the ground: how high he stands is worked out from his legs, so he can rear up without sinking or floating.
import * as THREE from 'three';
import { part } from './characters.js';
const c = h => new THREE.Color(h).toArray(), PI = Math.PI, L = (a, b, t) => a + (b - a) * t, sm = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t);
const ball = (b, x, y, z, rx, ry, rz, col, n = 1) => b.geom(new THREE.IcosahedronGeometry(1, n).scale(rx, ry, rz).translate(x, y, z), null, col);
// a block that is wider at the top than at the bottom and pushed forward, as the faces in drawn.js are cut. And a line of the pen, from a to b
const kil = (b, y0, y1, w0, w1, z0, z1, col, back) => { const g = new THREE.BoxGeometry(1, 1, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const up = p.getY(i) > 0, f = p.getZ(i) > 0; p.setXYZ(i, Math.sign(p.getX(i)) * (up ? w1 : w0) * (f ? .4 : .5), up ? y1 : y0, f ? up ? z1 : z0 : -back); } g.computeVertexNormals(); b.geom(g, null, col); };
const penna = (b, ax, ay, bx, by, z, w, col = [.045, .028, .04]) => b.box((ax + bx) / 2, (ay + by) / 2, z, w, Math.hypot(bx - ax, by - ay), .03, 0, col, 1, 0, -Math.atan2(bx - ax, by - ay));
const HF = [.34, -.2, .55], HB = [.3, -.16, -.8], UP = .5, LOW = .52; export const SC = 1.14;
// the tusks: out of the corners of his mouth, forward and up, in six pieces, each a bit thinner, right up beside his eyes. all: the tusk itself, or only the stump it sits in
const bit = (s, i) => { const a = .3 + i * .33, d = new THREE.Vector3(s * (.62 - i * .22), Math.sin(a), Math.cos(a) * .85); return d.normalize(); };
export const tuskEnd = s => { const p = new THREE.Vector3(); for (let i = 0; i < 6; i++) p.addScaledVector(bit(s, i), .185); return p; };
export function tusks(b, s, all, x = 0, y = 0, z = 0) { const p = new THREE.Vector3(x, y, z); for (let i = 0; i < 6; i++) { const d = bit(s, i), l = .185; if (all ? i : !i) b.geom(new THREE.CylinderGeometry(.077 - i * .013, .09 - i * .013, l * 1.12, 7).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d)).translate(p.x + d.x * l / 2, p.y + d.y * l / 2, p.z + d.z * l / 2), null, c(i > 4 ? '#fff6d8' : i ? '#f0e2b4' : '#d9cda4')); p.addScaledVector(d, l); } }
// one of them alone: broken off at 0, and it points along z
export function bete(s) { const g = new THREE.Group(), v = part(g, 0, 0, 0, b => tusks(b, s, 1)); v.quaternion.setFromUnitVectors(tuskEnd(s).normalize(), new THREE.Vector3(0, 0, 1)); return g; }
export function galt() {
  const root = new THREE.Group(), fur = c('#745038'), dark = c('#452e24'), mane = c('#1f1518'), rot = c('#7f8a5e'), meat = c('#9a2430'), deep = c('#4a0d16'), bone = c('#d9cda4'), tusk = c('#f0e2b4'), snout = c('#b07f80'), hoof = c('#1b1618'), skin = c('#98a07c'), shade = c('#5f6549'), deep0 = [.02, .01, .015], wound = [.3, .05, .06], INK = [.045, .028, .04];
  const body = part(root, 0, 1.2, 0, b => {
    ball(b, 0, .12, .38, .6, .7, .74, fur, 2); ball(b, 0, .02, -.3, .55, .57, .78, fur, 2); ball(b, 0, -.02, -.86, .46, .5, .46, dark, 2); ball(b, 0, .42, .5, .4, .46, .56, dark, 2);
    // he has been dead a while: green where it has gone bad, and a hole in his side with the ribs in it
    ball(b, -.36, .25, -.45, .24, .3, .36, rot); ball(b, .34, -.1, -.78, .17, .26, .26, rot); ball(b, .38, .3, .62, .22, .24, .3, rot); ball(b, .4, .02, -.08, .19, .33, .43, meat); for (let i = 0; i < 5; i++) b.box(.57 - Math.abs(i - 2) * .025, .03, -.4 + i * .16, .045, .52 - Math.abs(i - 2) * .06, .05, 0, bone, 1, 0, .16);
    ball(b, -.4, -.12, .1, .17, .2, .22, meat); ball(b, -.3, .45, .4, .26, .2, .34, skin); ball(b, .3, .34, -.5, .26, .24, .3, skin); ball(b, .2, .1, .88, .34, .36, .2, skin); for (const [x, y, z, r] of [[-.47, .4, .52, .07], [-.52, .27, .44, .05], [.5, .42, -.42, .06], [.46, .28, -.62, .08], [-.5, .1, -.62, .07]]) ball(b, x, y, z, r, r, r, c('#c8b45a')); /* sores */ for (let i = 0; i < 2; i++) b.box(-.555, -.1, .04 + i * .13, .04, .24, .045, 0, bone, 1, 0, -.2);
    // the mane stands up all the way along his back, and somebody has been at him with a fork and a road sign before you
    for (let i = 0; i < 17; i++) { const z = .98 - i * .125, y = .8 - Math.max(0, i - 3) * .029 - (i < 3 ? (3 - i) * .06 : 0), h = .34 - i * .011; for (const s of [-1, 0, 1]) b.cyl(s * .1, y + h * .3 - Math.abs(s) * .05, z + s * .03, .004, .055, h, 4, i % 3 ? mane : dark, -.55, 0, -s * .35); }
    b.cyl(-.24, .74, -.3, .014, .014, .8, 5, c('#8b9098'), -.4, 0, .5); b.box(-.42, 1.06, -.45, .24, .24, .02, .4, c('#f2c21a'), 1, -.3, .75);
    for (let i = 0; i < 5; i++) b.cyl(Math.sin(i * 1.5) * .05, .16 - i * .02, -1.3 - i * .07, .024, .03, .1, 5, snout, 1.2 + i * .3, 0, i * .5); // the tail has kept its curl
  });
  // his face is one of the dead: the same skull, sockets, brows, stitches and grin as the others have, only wide as a door, with a rotten snout in the middle and tusks up past it
  const head = part(body, 0, .06, .92, b => {
    ball(b, 0, .12, .1, .47, .46, .44, fur, 2); ball(b, 0, .4, .0, .34, .2, .34, dark, 1); // the neck and what is left of the fur goes over into skin
    ball(b, 0, .24, .3, .43, .37, .36, skin, 2); kil(b, .02, .42, .74, .86, .66, .62, skin, .1); kil(b, -.13, .16, .6, .74, 1.1, .92, skin, .2); // the skull, the face and the upper lip
    for (const s of [-1, 1]) { ball(b, s * .215, .31, .6, .15, .135, .09, deep0); ball(b, s * .345, .1, .56, .13, .09, .2, skin); b.box(s * .22, .475, .64, .33, .1, .15, 0, shade, 1, .12, s * .3); ball(b, s * .12, .52, .5, .16, .06, .16, shade); // sockets, cheekbones and brows that go down towards the middle
      b.box(s * .4, .5, .06, .26, .36, .05, s * .5, dark, 1, -.35, -s * .72); b.box(s * .395, .48, .1, .16, .22, .04, s * .5, meat, 1, -.35, -s * .72); // ears
      for (let i = 0; i < 3; i++) penna(b, s * (.1 + i * .012), .2 - i * .035, s * (.3 + i * .01), .17 - i * .045, .69 + i * .02, .014); penna(b, s * .2, .06, s * .31, -.08, .93, .018); for (let i = 0; i < 4; i++) b.box(s * .425, .16 - i * .06, .36, .02, .016, .26 - i * .04, 0, INK, 1, .35); }
    for (let i = 0; i < 3; i++) penna(b, -.16 + i * .03, .5 + i * .035, .17 - i * .03, .51 + i * .035, .655 - i * .02, .016);
    b.cyl(0, .115, 1.0, .15, .2, .3, 9, skin, PI / 2); b.cyl(0, .12, 1.16, .165, .155, .07, 10, snout, PI / 2); for (const s of [-1, 1]) ball(b, s * .068, .12, 1.195, .04, .06, .022, deep0); ball(b, .13, .2, 1.13, .06, .05, .06, wound); // the snout: a bite of it is gone
    penna(b, .36, .47, .1, .1, .69, .026, wound); for (let i = 1; i < 6; i++) { const k = i / 6, x = .36 - .26 * k, y = .47 - .37 * k; penna(b, x - .05, y + .035, x + .05, y - .035, .705, .014); } // the scar, sewn with five stitches
    ball(b, -.3, .16, .67, .1, .08, .07, meat); ball(b, .3, .42, .4, .15, .12, .2, rot); b.box(0, -.12, .6, .5, .07, 1, 0, deep0);
    for (let i = 0; i < 8; i++) if (i !== 5) b.box((i - 3.5) * .073, -.185 - (i % 3 === 1 ? .02 : 0), 1.075, .062, .15 + (i % 3 === 1 ? .04 : 0), .05, 0, i % 2 ? bone : tusk); // the grin
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const z = .28 + i * .13, l = i % 3 === 1 ? .2 : .13; b.cyl(s * (.285 - i * .006), -.13 - l * .4, z, .038, .006, l, 4, i % 2 ? bone : tusk, 0, 0, s * .12); }
    for (let i = 0; i < 11; i++) b.cyl(Math.sin(i * 2.4) * .26, .56 + (i % 3) * .03, .3 - (i % 4) * .08, .003, .016, .26 + (i % 4) * .05, 4, mane, -.5 + (i % 3) * .3, 0, Math.sin(i * 2.4) * -.7); // wisps
  }, [[-.215, .3, .665, .085, '#ff5a18', 5], [.215, .3, .665, .085, '#ff5a18', 5]]);
  const jaw = part(head, 0, -.14, .06, b => {
    ball(b, 0, -.08, .12, .37, .2, .3, dark, 1); kil(b, -.25, -.0, .5, .64, .96, 1.0, skin, .1); b.box(0, .0, .54, .5, .07, .94, 0, deep0); ball(b, 0, .05, .5, .15, .06, .42, c('#c4506a'), 1); ball(b, -.2, -.17, .9, .1, .06, .09, wound); penna(b, -.16, -.2, .17, -.19, .985, .016); penna(b, .1, -.1, .16, -.2, .99, .016);
    for (let i = 0; i < 7; i++) if (i !== 2) b.box((i - 3) * .066, .06, .96, .056, .13, .045, 0, i % 2 ? tusk : bone);
    for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) { const l = i % 3 === 2 ? .19 : .13; b.cyl(s * (.25 - i * .006), .05 + l * .4, .24 + i * .14, .006, .038, l, 4, i % 2 ? tusk : bone, 0, 0, s * .1); }
      tusks(b, s, 0, s * .27, -.02, .86); }
  });
  const tuskL = part(jaw, .27, -.02, .86, b => tusks(b, 1, 1)), tuskR = part(jaw, -.27, -.02, .86, b => tusks(b, -1, 1)); // on their own, so that they can be broken off (brutal.js)
  const hand = part(jaw, 0, .3, 1.15), torso = part(body, 0, 0, 0); // where the glint sits: between the points of his tusks
  const leg = ([x, y, z], s, f) => { const o = part(body, x * s, y, z, b => { ball(b, 0, -.06, 0, f ? .19 : .21, .3, f ? .22 : .27, f ? fur : dark, 1); b.cyl(0, -.3, 0, f ? .125 : .13, .09, .42, 7, f ? fur : dark); }); o.f = part(o, 0, -UP, 0, b => { b.cyl(0, -.18, 0, .092, .06, .4, 6, s > 0 && !f ? rot : dark); b.box(0, -.45, .02, .15, .14, .18, 0, hoof); b.box(0, -.47, .1, .02, .1, .06, 0, dark); }); return o; };
  const legs = [leg(HF, 1, 1), leg(HF, -1, 1), leg(HB, 1, 0), leg(HB, -1, 0)], r = { root, body, head, jaw, hand, torso, tuskL, tuskR, legs, ph: 0, kind: 'galt', anim }; r.meshes = []; root.traverse(m => m.isMesh && m.material.vertexColors && r.meshes.push(m)); root.scale.setScalar(SC); return r;
}
// ---- the angles. b: body pitch, yaw, roll and how far forward; h: head pitch, yaw, roll; j: how wide the mouth is; f, k: each foreleg and its knee; e, l: each hind leg and its hock. The legs are measured from the ground and not from the body, except in the air (up)
const KEY = ['bx', 'by', 'bz', 'z', 'hx', 'hy', 'hz', 'j', 'f0', 'k0', 'f1', 'k1', 'e0', 'l0', 'e1', 'l1', 'up', 'dy'], REST = { e0: -.3, l0: .55, e1: -.3, l1: .55 };
const V = o => { const q = { ...REST, ...o }; if (q.f !== undefined) q.f0 = q.f1 = q.f; if (q.k !== undefined) q.k0 = q.k1 = q.k; if (q.e !== undefined) q.e0 = q.e1 = q.e; if (q.l !== undefined) q.l0 = q.l1 = q.l; return KEY.map(k => q[k] || 0); };
const POSE = {
  // the bite: down on his haunches with the mouth as wide as it goes, and then all of it shuts where you stood
  g: [V({ bx: -.16, z: -.42, hx: -.42, j: 1.12, f: .35, k: .1, e: -.75, l: 1.25 }), V({ bx: .06, z: .52, hx: .08, j: 0, f: -.55, k: .2, e: .4, l: .3 }), V({ bx: .1, z: .4, hx: .3, j: .06, f: -.3, k: .15, e: .2, l: .4 })],
  // and once more from the side, before you have closed your own
  n: [V({ bx: .02, by: .3, z: -.12, hx: -.3, hy: .62, hz: .35, j: .95, f0: -.4, k0: .5, f1: .2, e: -.45, l: .8 }), V({ by: -.12, z: .5, hx: .06, hy: -.1, hz: -.1, j: 0, f0: .2, f1: -.55, k1: .15, e: .3, l: .35 }), V({ by: -.3, z: .34, hx: .16, hy: -.55, hz: -.25, j: .08, f0: .25, f1: -.4, e: .1, l: .45 })],
  // the tusks: his chin in the asphalt, and up
  t: [V({ bx: .28, z: -.28, hx: .5, hy: .2, j: .1, f: -.75, k: 1.15, e: -.35, l: .6 }), V({ bx: -.1, z: .5, hx: -.3, j: .12, f: -.35, k: .1, e: .35, l: .25 }), V({ bx: -.42, z: .42, hx: -.85, hz: .3, j: .35, f: -.6, k: 1.1, e: .1, l: .5, up: 1 })],
  // on his hind legs, and down with everything
  r: [V({ bx: -1.16, z: -.15, hx: .5, j: .85, f: -.75, k: 1.35, e: -.05, l: .15, up: 1 }), V({ bx: .16, z: .35, hx: .22, j: .3, f: -.35, k: .1, e: .25, l: .35 }), V({ bx: .24, z: .3, hx: .42, j: .12, f: -.75, k: 1.2, e: .1, l: .5 })],
  paw: [V({ bx: .2, hx: .5, j: .22, f: -.5, k: .8, e: -.35, l: .6 })], down: [V({ bx: .24, hx: .02, j: .16, f: -1.25, k: 2.2, e: -.45, l: .9 })], gape: [V({ bx: -.04, z: .42, hx: -.22, j: .95, f: .1, e: -.5, l: .85 })]
}, HITS = { g: .3, n: .26, t: .3, r: .42 };
const foot = (bx, y, z, a, k) => { const c1 = Math.cos(bx), s1 = Math.sin(bx); return y * c1 - z * s1 - Math.cos(a) * UP - Math.cos(a + k) * LOW; };
// s.e: himself, when he is alive and fighting; without him he only stands, walks or lies there
export function anim(r, s) {
  const dt = s.dt, e = s.e, v = r.gv ||= V({}), sp = s.speed || 0, dead = s.dead || 0; r.ph += dt * (sp > .2 ? 3 + sp * 1.05 : 1.6); const ph = r.ph, mv = Math.min(1, sp / 2.5), run = Math.min(1, Math.max(0, (sp - 5) / 4));
  const now = e && !e.rush && !s.gap && (e.st === 'wind' || e.st === 'swing') ? e.mv?.[e.n] : '', P = POSE[now], m = now === 'n' && e.n % 2 ? -1 : 1, mir = a => m > 0 ? a : a.map((x, i) => i === 1 || i === 2 || i === 5 || i === 6 ? -x : i === 8 || i === 9 ? a[i + 2] : i === 10 || i === 11 ? a[i - 2] : x); let T, rate = 13, hop = 0;
  if (P && e.st === 'swing') { // he comes all the way through, however softly he got there
    if (r.gk !== e.mv + e.n) { r.gk = e.mv + e.n; r.g0 = v.slice(); } const h = HITS[now], z = Math.min(1, e.t / h), by = 1 - (1 - sm((e.t - h) / .24)) ** 1.5, A = mir(P[1]), B = mir(P[e.blk ? 0 : 2]); for (let i = 0; i < KEY.length; i++) v[i] = e.t < h ? L(r.g0[i], A[i], i === 7 ? z ** 5 : now === 'r' ? z ** 2.4 : z ** (i < 4 || i > 7 ? 1.25 : 2.3) /* the legs and the shoulders first, and the head comes after like the end of a whip */) : L(A[i], B[i], by * (e.blk ? .45 : 1)); if (now === 'r') v[16] = 1 - sm((z - .75) * 4); if (s.kil) v[7] = Math.max(v[7], .82); /* there is a club in the way */ T = null;
  } else { r.gk = null;
    if (P) { T = mir(P[0]).slice(); rate = 5 + 9 * Math.min(1, e.t / e.wind); if (now === 'r') { T[8] += Math.sin(e.t * 13) * .35; T[10] -= Math.sin(e.t * 13) * .35; } }
    else if (s.gap) { T = POSE.gape[0].slice(); T[6] = Math.sin(ph * 14) * .3; T[1] = Math.sin(ph * 9) * .14; r.ph += dt * 2; rate = 22; }
    else if (s.kneel || s.tired) { T = POSE.down[0].slice(); T[4] += Math.sin(ph * 2.4) * .07; T[7] = Math.max(T[7], s.jaw || 0) + Math.sin(ph * 2.4) * .06; rate = 9; }
    else if (e?.rush && e.st === 'wind') { T = POSE.paw[0].slice(); const q = Math.sin(e.t * 15); T[10] = -.4 + q * .75; T[11] = .6 + Math.max(0, -q) * .7; T[4] += Math.sin(e.t * 40) * .03; }
    else { // on his way: a trot with the legs crosswise, and at speed both in front and then both behind
      const w = ph * 1.05, a = L(.5, .8, run) * mv, off = L(PI, .5, run), g = (o, b) => [Math.sin(w + o) * a + b, Math.max(0, Math.cos(w + o)) * a * 1.25], f0 = g(0, -.03), f1 = g(off, -.03), h0 = g(L(PI, 2.7, run), -.3), h1 = g(L(0, 3.2, run), -.3), br = Math.sin(ph * 1.1) * (1 - mv); T = V({ bx: Math.sin(w + .6) * .13 * run + br * .012, bz: Math.sin(w) * .05 * mv * (1 - run), hx: L(.1, .34, run) + br * .05 - Math.sin(w + .6) * .1 * run + (s.wind || 0) * -.35, hy: Math.sin(ph * .37) * .22 * (1 - mv), j: Math.max(s.jaw || 0, .07 + br * .03 + run * .2), f0: f0[0], k0: f0[1], f1: f1[0], k1: f1[1], e0: h0[0], l0: .55 + h0[1], e1: h1[0], l1: .55 + h1[1] }); hop = Math.max(0, Math.sin(w + 1.9)) * .13 * run; if (mv > .1) rate = 30; if (s.jaw) T[4] -= s.jaw * .3;
      if (s.buck) { const q = Math.sin(s.buck * 12.5); T[0] = q * .42; T[4] = -q * .4; T[7] = .7; T[2] = Math.sin(s.buck * 7) * .22; hop += Math.abs(q) * .3; } }
    if (s.hurt && !s.kneel) { T[4] -= .3 * s.hurt; T[7] = Math.max(T[7], .5 * s.hurt); }
    const k = 1 - Math.exp(-dt * rate); for (let i = 0; i < KEY.length; i++) v[i] += (T[i] - v[i]) * k; }
  // struck: he gives a little, on springs. tyngd.js puts the push in
  const w = r.tw; let lean = 0, roll = 0; if (w) { w.d = null; for (const q of ['lean', 'roll', 'side']) { w.v[q] = (w.v[q] - (w.x[q] * 90 + w.v[q] * 11) * dt); w.x[q] = Math.max(-.22, Math.min(.22, w.x[q] + w.v[q] * dt)); } lean = w.x.lean; roll = w.x.roll; }
  const [bx0, by, bz, z, hx, hy, hz, j, f0, k0, f1, k1, e0, l0, e1, l1, up] = v, bx = bx0 + lean; let lo = Math.min(foot(bx, HB[1], HB[2], e0, l0), foot(bx, HB[1], HB[2], e1, l1)); if (up < .5) lo = Math.min(lo, foot(bx, HF[1], HF[2], f0, k0), foot(bx, HF[1], HF[2], f1, k1));
  const F = bx * (1 - up); r.body.position.set(0, -lo + .02 + hop, z); r.body.rotation.set(bx, by, bz + roll); r.head.rotation.set(hx - bx * .35, hy, hz); r.jaw.rotation.set(j, 0, 0); [[f0, k0, F], [f1, k1, F], [e0, l0, bx], [e1, l1, bx]].forEach(([a, k, b], i) => { r.legs[i].rotation.set(a - b, 0, 0); r.legs[i].f.rotation.set(k, 0, 0); });
  if (dead) { const d = sm(dead); r.body.rotation.set(0, 0, d * 1.52); r.body.position.set(d * .3, L(r.body.position.y, .56, d), 0); r.head.rotation.set(L(hx, -.3, d), 0, 0); r.jaw.rotation.x = L(j, .6, d); r.legs.forEach((l, i) => { l.rotation.x = L(l.rotation.x, i < 2 ? -.3 - i * .25 : .1 + i * .12, d); l.f.rotation.x = L(l.f.rotation.x, .3, d); }); }
  r.dirty = true;
}
// how high his back is right now, and how it leans: for whoever sits on it
export const back = r => ({ y: (r.body.position.y + .82 * Math.cos(r.body.rotation.x)) * SC, bx: r.body.rotation.x, bz: r.body.rotation.z });
