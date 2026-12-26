import { parad } from './parad.js';
import * as THREE from 'three';
import { Batch } from './world.js';
import { WOMEN } from './women.js';
import { addFace, moveFace } from './faces.js';
import { sketch } from './textures.js';
import { HINGE, deadHead, deerSnout, liveHead, mooseHorns } from './drawn.js';
import { ANGRY } from './baronen.js';

const c = h => new THREE.Color(h).toArray();
const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, map: sketch() });
// a figure next to a lamp gets light, but never burns out: above a certain brightness every further step counts for less
// gold runs along the edges only, as if the light came from behind
const GILD = '#include <emissivemap_fragment>\n if (emissive.g > emissive.r * .4) { float rim = 1. - abs(dot(normal, normalize(vViewPosition))); totalEmissiveRadiance = (emissive.g > emissive.r * 3. ? vec3(.5, 2.6, .7) : vec3(3.4, 2.1, .5)) * emissive.g * (smoothstep(.55, 1., rim) * 1.15 + .035); }';
export const gentle = p => { p.fragmentShader = p.fragmentShader.replace('#include <emissivemap_fragment>', GILD); p.fragmentShader = p.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
  { vec3 a = max(diffuseColor.rgb, vec3(.02)), g = (reflectedLight.directDiffuse + reflectedLight.indirectDiffuse) / a; float b = max(g.r, max(g.g, g.b)), k = b > .7 ? (.7 + .35 * (1. - exp((.7 - b) / .9))) / b : 1.; reflectedLight.directDiffuse *= k; reflectedLight.indirectDiffuse *= k; }`); };
const glowMat = {}; const glow = (h, k = 3) => glowMat[h + k] ||= new THREE.MeshBasicMaterial({ color: new THREE.Color(h).multiplyScalar(k) });
const part = (parent, x, y, z, build, g) => { const o = new THREE.Group(); o.position.set(x, y, z); if (build) { const b = new Batch(); build(b); const m = b.mesh(mat); m.material = mat.clone(); m.material.onBeforeCompile = gentle; m.receiveShadow = false; o.add(m); o.userData.m = m; } parent.add(o); if (g) for (const [gx, gy, gz, s, h, k] of g) { const e = new THREE.Mesh(new THREE.IcosahedronGeometry(s * .5, 1).scale(1, 1, .6), glow(h, k)); e.position.set(gx, gy, gz); o.add(e); } return o; };

const hand = (b, s, L, c) => { b.box(0, -.325 * L, .01, .1, .09, .06, 0, c); for (let i = 0; i < 4; i++) b.box((i - 1.5) * .03, -.41 * L, .012, .02, .1 - Math.abs(i - 1.4) * .014, .024, 0, c, 1, 0, (i - 1.5) * .14); b.box(-s * .065, -.34 * L, .02, .024, .085, .026, 0, c, 1, 0, -s * .7); };
// Rounder people: turned shapes instead of boxes. fyll = how much belly, hip and bust; the arms rest further out the wider the hips are.
function woman(o) {
  const root = new THREE.Group(), C = Object.fromEntries(Object.entries(o.col).map(([k, v]) => [k, c(v)])), F = o.fyll, skirt = o.kjol, sph = (b, x, y, z, rx, ry, rz, c, n = 2) => b.geom(new THREE.IcosahedronGeometry(1, n).scale(rx, ry, rz).translate(x, y, z), null, c);
  const turn = (b, pts, col, push) => { const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 16), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i); p.setZ(i, z * .86 * (z > 0 && push ? 1 + push(y) : 1)); } b.geom(g, null, col); }, bump = (y, at, w, k) => k * Math.exp(-(((y - at) / w) ** 2));
  const hw = .3 * F.hip, bw = .285 * F.belly, uw = .25 * F.bust, body = part(root, 0, .95, 0, b => { if (skirt) turn(b, [[.02, -.7], [hw * 1.24, -.7], [hw * 1.17, -.5], [hw * 1.1, -.25], [hw, -.04], [bw * .97, .1]], C.pants); else turn(b, [[.03, -.2], [hw * .8, -.17], [hw * .98, -.09], [hw, 0], [bw * .97, .12]], C.pants); });
  const torso = part(body, 0, 0, 0, b => {
    turn(b, [[hw * 1.05, -.1], [hw * 1.04, .0], [bw * 1.03, .13], [bw, .22], [uw * 1.0, .33], [uw * 1.04, .43], [uw * .96, .51], [.17, .58], [.085, .625]], C.coat, y => bump(y, .17, .13, .3 * (F.belly - .8)) + bump(y, .42, .09, .32 * F.bust));
    b.cyl(0, .64, .005, .065, .078, .14, 10, C.skin); if (o.sash) turn(b, [[bw * 1.07, .2], [bw * 1.09, .235], [bw * 1.07, .275]], C.scarf, y => bump(y, .2, .13, .3 * (F.belly - .8)) + .09);
    if (o.scarf) { b.geom(new THREE.TorusGeometry(.12, .05, 7, 14).rotateX(Math.PI / 2 - .15), new THREE.Matrix4().makeTranslation(0, .61, .01), C.scarf); b.box(.08, .47, .27 * F.bust, .1, .26, .03, 0, C.scarf, 1, -.12, .15); }
    if (o.track) { b.cyl(0, .63, 0, .095, .12, .09, 10, C.coat); b.box(0, .47, .265 * F.bust, .018, .2, .02, 0, C.stripe, 1, -.35); } if (o.pearls) b.geom(new THREE.TorusGeometry(.1, .014, 5, 16).rotateX(Math.PI / 2 - .5), new THREE.Matrix4().makeTranslation(0, .585, .035), C.metal);
  });
  const tails = part(body, 0, 0, 0), head = part(torso, 0, .72, 0, b => {
    sph(b, 0, .12, .012, .128, .158, .135, C.skin); sph(b, 0, .055, .02, .115, .085, .118, C.skin); sph(b, 0, .1, .148, .02, .024, .022, C.skin, 1);
    for (const s of [-1, 1]) { b.box(s * .052, .161, .134, .05, .009, .014, 0, [.06, .04, .04], 1, 0, -s * .12); b.box(s * .052, .186, .126, .046, .008, .01, 0, C.hair, 1, 0, -s * .16); sph(b, s * .066, .088, .1, .032, .024, .017, C.skin.map((v, i) => v * [1.05, .9, .9][i]), 2); if (!o.sjal) sph(b, s * .13, .06, .02, .014, .02, .014, C.metal, 1); }
    b.box(0, .047, .138, .052, .011, .012, 0, C.lips || [.55, .08, .1]); b.box(0, .037, .137, .036, .01, .012, 0, C.lips || [.55, .08, .1]);
    if (o.sjal) { b.geom(new THREE.TorusGeometry(.125, .036, 7, 18).scale(.98, 1.18, 1.2), new THREE.Matrix4().makeRotationX(-.08).setPosition(0, .115, .06), C.scarf); sph(b, 0, .13, -.045, .152, .186, .145, C.scarf); turn(b, [[.24, -.16], [.19, -.09], [.13, -.02], [.12, .04]], C.scarf); }
    else { sph(b, 0, .175, -.03, .145, .135, .142, C.hair); for (const s of [-1, 1]) sph(b, s * .105, .15, -.02, .045, .1, .09, C.hair, 1); b.geom(new THREE.IcosahedronGeometry(1, 1).scale(.12, .035, .05).rotateX(.35).translate(0, .25, .085), null, C.hair); }
    if (o.bun) sph(b, 0, o.bun === 2 ? .35 : .29, o.bun === 2 ? -.03 : -.13, .055 * (o.bun + .3), .05 * (o.bun + .4), .055 * (o.bun + .3), C.hair); if (o.lang) { sph(b, 0, .02, -.1, .16, .24, .085, C.hair); for (const s of [-1, 1]) sph(b, s * .12, .03, -.02, .045, .19, .07, C.hair, 1); } if (o.bob) for (const s of [-1, 1]) sph(b, s * .115, .09, -.01, .055, .11, .1, C.hair);
    if (o.sash) turn(b, [[.142, .19], [.156, .215], [.152, .25]], C.scarf);
    if (o.glas) for (const s of [-1, 1]) b.geom(new THREE.TorusGeometry(.034, .006, 4, 12), new THREE.Matrix4().makeTranslation(s * .05, .14, .15), C.frame || [.1, .1, .14]);
  });
  const bars = (b, s, r, y, h) => { if (o.track) for (let i = -1; i < 2; i++) b.box(s * r * .95, y, i * .04, .02, h, .022, 0, C.stripe); }, sx = .205 + .045 * F.bust;
  const arm = s => { const u = part(torso, s * sx, .5, 0, b => { sph(b, 0, -.01, 0, .098, .1, .096, C.coat); b.cyl(0, -.18, 0, .096, .08, .36, 10, C.coat); bars(b, s, .092, -.17, .3); }), f = part(u, 0, -.36, 0, b => { sph(b, 0, 0, 0, .081, .081, .081, C.coat, 1); b.cyl(0, -.14, 0, .081, .056, .3, 10, C.coat); bars(b, s, .074, -.13, .24); hand(b, s, 1, C.skin); }); u.f = f; return u; };
  const leg = s => { const u = part(body, s * .125 * F.hip, 0, 0, b => { b.cyl(0, -.24, 0, .15 * Math.sqrt(F.hip), .108, .5, 10, C.pants); bars(b, s, .135, -.26, .4); }), f = part(u, 0, -.45, 0, b => { b.cyl(0, -.2, 0, .106, .076, .46, 10, skirt ? C.skin : C.pants); bars(b, s, .1, -.18, .36); b.box(0, -.45, .06, .14, .1, .27, 0, C.boots); if (o.track) b.box(0, -.49, .06, .155, .03, .29, 0, [.9, .9, .9]); }); u.f = f; return u; };
  const r = { root, body, torso, head, tails, aR: arm(-1), aL: arm(1), lR: leg(-1), lL: leg(1), ph: 0, kind: 'human', wide: Math.max(.05, (Math.max(hw * 1.05, bw) + .07 - sx) / .6) }; r.hand = part(r.aR.f, 0, -.35, .02); r.handL = part(r.aL.f, 0, -.35, .02); r.back = part(torso, 0, .35, -.24); part(head, 0, 0, 0, b => liveHead(b, o, C)); addFace(r, part, { y: .043, z: .139, ex: .05, ey: .14, ez: .127, lips: C.lips || [.55, .08, .1], neck: C.skin });
  root.scale.setScalar(o.scale || 1); r.meshes = []; root.traverse(m => m.isMesh && m.material.vertexColors && r.meshes.push(m)); return r;
}
// Every figure faces +z. Right hand is at -x.
export function human(o) {
  if (o.fyll) return woman(o); const fingers = o.face || o.hands;
  const root = new THREE.Group(), C = Object.fromEntries(Object.entries(o.col).map(([k, v]) => [k, c(v)])), thin = o.thin || 1;
  const body = part(root, 0, .95, 0);
  const torso = part(body, 0, 0, 0, b => {
    b.cyl(0, .3, 0, .27 * thin, .22 * thin, .62, 7, C.coat); b.box(0, .5, 0, .62 * thin, .2, .3, 0, C.coat); b.box(0, .02, 0, .4 * thin, .13, .27, 0, C.belt); b.box(0, .03, .14, .09, .09, .03, 0, C.metal);
    b.box(0, .33, .2 * thin, .2, .42, .06, 0, C.shirt);
    if (o.tie) b.box(0, .32, .24, .06, .34, .02, .1, C.tie);
    if (o.ribs) for (let i = 0; i < 4; i++) b.box(0, .2 + i * .09, .21, .28 - i * .02, .03, .06, 0, C.skin);
    if (o.scarf) { b.geom(new THREE.TorusGeometry(.17, .07, 5, 8).rotateX(Math.PI / 2), new THREE.Matrix4().makeTranslation(0, .64, 0), C.scarf); b.box(.12, .44, .2, .13, .34, .04, 0, C.scarf, 1, .1, .2); }
    if (o.track) { b.box(0, .36, .235, .02, .5, .015, 0, C.stripe); b.cyl(0, .63, 0, .13 * thin, .17 * thin, .1, 7, C.coat); for (let i = -1; i < 2; i++) b.box(i * .09 * thin, .36 + i * .03, -.25 * thin, .042, .17 + (i + 1) * .06, .03, 0, C.stripe, 1, 0, -.4); }
    if (o.collar) { b.box(0, .59, .03, .3 * thin, .07, .27, 0, C.collar); b.box(0, .34, .236, .035, .46, .012, 0, C.collar); }
    if (o.badge) { b.box(.14 * thin, .43, .236, .13, .05, .02, 0, C.badge); }
    if (o.apron) { b.box(0, .2, .2 * thin, .4 * thin, .56, .09, 0, C.apron); for (const s of [-1, 1]) b.box(s * .13 * thin, .5, .165, .045, .2, .04, 0, C.apron); }
    if (o.reflex) for (const y of [.14, .4]) b.box(0, y, 0, .5 * thin, .05, .46 * Math.max(1, thin * 1.12), 0, C.stripe);
    if (o.blod) { b.box(.06, .3, .238, .22, .3, .015, .1, [.2, .015, .01]); b.box(-.1, .14, .232, .12, .16, .015, -.2, [.16, .01, .01]); }
    if (o.chain) b.geom(new THREE.TorusGeometry(.095, .016, 4, 12), new THREE.Matrix4().makeTranslation(0, .5, .228), C.metal);
    if (o.buttons) for (let i = 0; i < 4; i++) for (const s of [-1, 1]) b.box(s * .1, .12 + i * .13, .245, .045, .045, .03, 0, C.metal);
  });
  const tails = part(body, 0, 0, 0, o.tails ? b => { for (const s of [-1, 1]) b.box(s * .14 * thin, -.3, -.13, .27, .68, .05, 0, C.coat, 1, .14, s * .07); for (const s of [-1, 1]) b.box(s * .25 * thin, -.26, .0, .05, .6, .24, 0, C.coat, 1, 0, s * .1); } : null);
  const chin = o.talar && new Batch(), head = part(torso, 0, .72, 0, b => {
    if (o.skull) deadHead(b, o, C, chin);
    else if (o.rund) { // the same round face as the women: nose, ears, brows and lips
      const sph = (x, y, z, rx, ry, rz, c, n = 2) => b.geom(new THREE.IcosahedronGeometry(1, n).scale(rx, ry, rz).translate(x, y, z), null, c); sph(0, .12, .012, .128, .158, .135, C.skin); sph(0, .045, .02, .112, .085, .118, C.skin); sph(0, .1, .15, .024, .027, .027, C.skin, 1); sph(0, .175, -.035, .143, .13, .137, C.hair);
      for (const s of [-1, 1]) { b.box(s * .052, .161, .134, .05, .009, .014, 0, [.06, .04, .04], 1, 0, -s * .12); b.box(s * .052, .187, .128, .054, .014, .012, 0, C.hair, 1, 0, -s * .1); sph(s * .128, .11, -.005, .02, .034, .024, C.skin, 1); } if (o.snacka) { sph(.142, .112, .004, .017, .02, .018, [.95, .95, .93], 1); b.box(.146, .085, .022, .012, .04, .014, 0, [.95, .95, .93], 1, -.5); } // the thing in his left ear
      b.box(0, .047, .138, .054, .011, .012, 0, C.lips); b.box(0, .036, .137, .038, .011, .012, 0, C.lips); }
    else { b.box(0, .13, 0, .23, .28, .25, 0, C.skin); b.box(0, .11, .14, .05, .08, .05, 0, C.skin); b.box(0, .02, .03, .2, .1, .21, 0, C.hair); b.box(0, .2, -.03, .25, .16, .24, 0, C.hair); }
    if (o.face && !o.rund) { for (const s of [-1, 1]) { if (!o.lang) b.box(s * .055, .19, .128, .05, .012, .012, 0, C.hair); } b.box(0, .045, .137, .07, .014, .012, 0, [.32, .12, .1]); if (!o.beard) b.box(0, .02, .04, .205, .105, .212, 0, C.skin); }
    if (o.face) liveHead(b, o, C);
    if (o.lang) { b.box(0, .2, -.08, .28, .22, .17, 0, C.hair); for (const s of [-1, 1]) b.box(s * .125, .06, -.02, .05, .32, .17, 0, C.hair); b.box(0, 0, -.12, .26, .36, .07, 0, C.hair); }
    if (o.bun) { b.box(0, .22, -.06, .27, .16, .2, 0, C.hair); b.geom(new THREE.IcosahedronGeometry(.08, 0), new THREE.Matrix4().makeTranslation(0, .33, -.1), C.hair); }
    if (o.sjal) { b.box(0, .27, -.02, .28, .07, .28, 0, C.scarf); b.box(0, .1, -.09, .29, .36, .16, 0, C.scarf); for (const s of [-1, 1]) b.box(s * .125, .08, .03, .05, .34, .17, 0, C.scarf); b.box(0, -.07, .02, .3, .12, .28, 0, C.scarf); }
    if (o.glas) for (const s of [-1, 1]) b.box(s * .058, .15, .135, .08, .055, .01, 0, [.1, .12, .16]);
    if (o.hat === 'hjälm') { b.cyl(0, .3, 0, .12, .18, .13, 9, C.hat); b.box(0, .25, .14, .26, .03, .14, 0, C.hat); }
    if (o.hat === 'skärm') { b.cyl(0, .3, 0, .13, .175, .12, 9, C.hat); b.box(0, .26, .2, .22, .025, .18, 0, C.hat); }
    if (o.hat === 'bucket') { b.cyl(0, .275, 0, .2, .3, .09, 10, C.hat); b.cyl(0, .38, 0, .165, .2, .17, 10, C.hat); for (let i = -1; i < 2; i++) b.box(i * .05, .37, .185, .022, .1, .03, 0, C.stripe || C.shirt, 1, -.2); }
    if (o.hat === 'band') b.box(0, .235, 0, .262, .055, .285, 0, C.hat);
    if (o.hat === 'keps') { b.cyl(0, .31, 0, .13, .175, .14, 9, C.hat); b.box(0, .26, -.2, .24, .025, .2, 0, C.hat); }
    if (o.hat === 'cap') { b.cyl(0, .33, 0, .22, .16, .12, 8, C.hat); b.box(0, .28, .17, .24, .03, .14, 0, [.02, .02, .02], 1, .25); b.box(0, .34, .19, .08, .07, .03, 0, C.metal); }
    if (o.blind) { b.box(0, .17, .01, .265, .1, .3, 0, C.hat); b.box(.13, .1, -.12, .04, .26, .05, 0, C.hat, 1, 0, .3); }
    if (o.mane) { b.box(0, .2, -.09, .29, .24, .16, 0, C.hair); for (const s of [-1, 1]) b.box(s * .13, -.05, .02, .06, .5, .2, 0, C.hair); b.box(0, -.12, -.13, .28, .6, .06, 0, C.hair); b.box(0, .02, .15, .11, .13, .03, 0, [.12, .01, .01]); }
    if (o.hat === 'luva') { b.cyl(0, .27, -.03, .19, .195, .085, 12, C.hat); b.cyl(0, .36, -.035, .12, .185, .12, 12, C.hat); b.cyl(.01, .435, -.05, .04, .12, .05, 10, C.hat); }
    if (o.arg) { const ink = C.skin.map(v => v * .42); for (const s of [-1, 1]) { b.box(s * .056, .196, .134, .078, .026, .022, 0, C.hair.map(v => v * .62), 1, 0, s * .46); b.box(s * .012, .2, .1275, .005, .038, .006, 0, ink, 1, 0, s * .12); b.box(s * .034, .077, .148, .07, .024, .024, 0, C.hair, 1, 0, -s * .16); b.box(s * .078, .054, .14, .022, .06, .02, 0, C.hair, 1, 0, s * .2); b.box(s * .148, .03, -.03, .05, .44, .15, 0, C.hair, 1, 0, s * .1); b.box(s * .13, -.12, .04, .05, .2, .06, 0, C.hair, 1, -.12, s * .16); b.box(s * .082, .118, .127, .034, .005, .006, 0, ink, 1, 0, s * .3); b.box(s * .11, .21, .02, .012, .012, .16, 0, ink.map(v => v * 1.6), 1, .2); } b.box(0, .222, .1275, .1, .005, .006, 0, ink); } // brows like two axes, a moustache and a vein at each temple
    if (o.hat === 'beanie') b.cyl(0, .3, 0, .08, .15, .16, 7, C.hat);
    if (o.moose) mooseHorns(b, C);
    if (o.antlers) { deerSnout(b, C); for (const s of [-1, 1]) { b.cyl(s * .3, .5, -.05, .02, .045, .75, 5, C.horn, 0, 0, -s * .75); for (let i = 0; i < 3; i++) b.cyl(s * (.22 + i * .18), .56 + i * .16, -.02, .01, .028, .36, 4, C.horn, .3, 0, s * .25); } }
  }, o.eyes ? [[-.06, .158, .137, .036, o.eyes, 3], [.06, .158, .137, .036, o.eyes, 3]] : null), jaw = chin && part(head, ...HINGE, b => { for (const k in b) if (Array.isArray(b[k])) b[k] = chin[k]; });
  // three stripes down the outside of sleeves and trouser legs
  const bars = (b, s, r, y, h) => { if (o.track) for (let i = -1; i < 2; i++) b.box(s * r * .92, y, i * .044, .03, h, .024, 0, C.stripe); };
  const L = o.long || 1, arm = s => { const u = part(torso, s * .35 * thin, .54, 0, b => { b.cyl(0, -.17 * L, 0, .09 * thin, .075 * thin, .38 * L, 6, o.bare ? C.skin : C.coat); bars(b, s, .085 * thin, -.17 * L, .37 * L); }); const f = part(u, 0, -.36 * L, 0, b => { b.cyl(0, -.14 * L, 0, .075 * thin, .06 * thin, .32 * L, 6, o.bare ? C.skin : C.coat); bars(b, s, .07 * thin, -.14 * L, .3 * L); if (fingers) { hand(b, s, L, C.skin); } else b.box(0, -.34 * L, .01, .1, .13, .1, 0, C.skin); if (o.claws) for (let i = -1; i < 2; i++) b.box(i * .045, -.5 * L, .03, .02, .26, .02, 0, C.horn, 1, -.2); }); u.f = f; return u; };
  const skirt = o.kjol ? part(body, 0, 0, 0, b => b.cyl(0, -.26, 0, .2 * thin, .31 * thin, .56, 8, C.pants)) : null; const leg = s => { const u = part(body, s * .13, 0, 0, b => { b.cyl(0, -.22, 0, .115 * thin, .09 * thin, .48, 6, C.pants); bars(b, s, .105 * thin, -.22, .46); }); const f = part(u, 0, -.45, 0, b => { b.cyl(0, -.2, 0, .085 * thin, .07 * thin, .46, 6, o.track ? C.pants : C.boots); bars(b, s, .08 * thin, -.18, .38); if (o.kjol) b.cyl(0, -.12, 0, .087 * thin, .075 * thin, .3, 6, C.skin); b.box(0, -.45, .06, .15, .1, .3, 0, C.boots); if (o.track) { b.box(0, -.49, .06, .165, .03, .32, 0, [.9, .9, .9]); for (let i = 0; i < 3; i++) b.box(0, -.44, .02 + i * .05, .16, .075, .02, 0, C.lace, 1, .4); } }); u.f = f; return u; };
  const r = { root, body, torso, head, tails, aR: arm(-1), aL: arm(1), lR: leg(-1), lL: leg(1), ph: 0, kind: 'human' }; if (jaw) r.jaw = jaw;
  r.hand = part(r.aR.f, 0, -.35 * L, .02); r.handL = part(r.aL.f, 0, -.35 * L, .02); r.back = part(torso, 0, .35, -.24);
  if (o.rund) addFace(r, part, { y: .043, z: .139, ex: .05, ey: .14, ez: .127, lips: C.lips, neck: C.skin }); else if (fingers) addFace(r, part, { y: .045, z: .142, ex: .055, ey: .15, ez: .124, lips: C.skin.map((v, i) => v * [.8, .45, .45][i]), neck: C.skin });
  root.scale.setScalar(o.scale || 1); r.meshes = []; root.traverse(m => m.isMesh && m.material.vertexColors && r.meshes.push(m)); return r;
}
export const weapon = {
  bat: () => part(new THREE.Group(), 0, 0, 0, b => { b.cyl(0, 0, .02, .026, .024, .4, 7, c('#e8e8e4'), Math.PI / 2); b.cyl(0, 0, -.19, .04, .04, .03, 7, c('#b98a4e'), Math.PI / 2); b.cyl(0, 0, .5, .062, .028, .56, 8, c('#c99a5c'), Math.PI / 2); b.cyl(0, 0, .79, .05, .062, .03, 8, c('#c99a5c'), Math.PI / 2); for (let i = 0; i < 3; i++) b.cyl(0, 0, .5 + i * .06, .062, .06, .025, 8, c('#1d3fa5'), Math.PI / 2); }),
  klubba: () => part(new THREE.Group(), 0, 0, 0, b => { b.cyl(0, 0, .42, .019, .021, 1.12, 7, c('#f0c818'), Math.PI / 2); b.cyl(0, 0, .04, .027, .027, .36, 7, c('#16181c'), Math.PI / 2); for (let i = 0; i < 4; i++) b.box(0, -.03 - i * .075, .99 + i * i * .009, .026, .085, .1, 0, c('#1d5fd0'), 1, i * .12); b.box(0, -.17, 1.02, .032, .24, .025, 0, c('#e8e8e4'), 1, .15); }),
  kniv: () => part(new THREE.Group(), 0, 0, 0, b => { b.cyl(0, 0, .01, .027, .024, .2, 8, c('#c4202a'), Math.PI / 2); b.cyl(0, 0, .115, .03, .03, .02, 8, c('#16181c'), Math.PI / 2); b.box(0, 0, .22, .01, .042, .2, 0, c('#dfe4ec')); b.box(0, .008, .34, .008, .026, .07, 0, c('#dfe4ec'), 1, .2); }),
  yxa: () => part(new THREE.Group(), 0, 0, 0, b => { b.cyl(0, 0, .36, .024, .028, 1.06, 7, c('#b98a4e'), Math.PI / 2); b.box(0, .02, .8, .06, .12, .13, 0, c('#b8231a')); b.box(0, -.09, .8, .038, .12, .19, 0, c('#b8231a')); b.box(0, -.17, .8, .016, .06, .26, 0, c('#e4e8ee')); }),
  skyffel: () => part(new THREE.Group(), 0, 0, 0, b => { b.cyl(0, 0, .36, .021, .023, 1.02, 7, c('#a8743c'), Math.PI / 2); b.box(0, 0, -.17, .15, .03, .03, 0, c('#16181c')); b.cyl(0, 0, .86, .032, .026, .12, 7, c('#4a4e58'), Math.PI / 2); b.box(0, 0, 1.04, .025, .23, .28, 0, c('#7c8698')); b.box(0, 0, 1.2, .018, .16, .07, 0, c('#c8ccd4')); }),
  revolver: () => { const o = part(new THREE.Group(), 0, 0, 0, b => { b.box(0, -.04, .02, .042, .16, .07, 0, c('#1c1e22'), 1, -.2); b.box(0, .025, .13, .038, .03, .28, 0, c('#24262b')); }); o.slide = part(o, 0, .065, .13, b => b.box(0, 0, 0, .042, .06, .32, 0, c('#8b9098'))); o.mag = part(o, 0, -.06, .01, b => { b.box(0, 0, 0, .03, .15, .05, 0, c('#4a4e58'), 1, -.2); b.box(0, -.08, .016, .046, .02, .076, 0, c('#8b9098'), 1, -.2); }); return o; },
  smg: () => { const o = part(new THREE.Group(), 0, 0, 0, b => { b.box(0, .03, .1, .06, .09, .44, 0, c('#3c4654')); b.cyl(0, .035, .4, .028, .028, .2, 8, c('#1c1e22'), Math.PI / 2); b.cyl(0, .035, .53, .017, .017, .16, 7, c('#8b9098'), Math.PI / 2); b.box(0, -.07, -.04, .045, .16, .07, 0, c('#2c2016'), 1, -.25); b.box(0, .03, -.26, .02, .025, .32, 0, c('#8b9098')); b.box(0, -.03, -.42, .035, .15, .025, 0, c('#8b9098')); b.box(0, .095, .3, .015, .05, .02, 0, c('#1c1e22')); b.box(.034, .05, .06, .012, .03, .12, 0, c('#c8ccd4')); }); o.mag = part(o, 0, -.12, .17, b => { b.box(0, 0, 0, .038, .3, .062, 0, c('#8b9098'), 1, .12); b.box(0, -.15, -.018, .044, .025, .07, 0, c('#1c1e22'), 1, .12); }); return o; },
  baton: () => part(new THREE.Group(), 0, 0, 0, b => { b.cyl(0, 0, .3, .04, .034, .95, 8, c('#16181c'), Math.PI / 2); b.cyl(0, -.07, .06, .022, .022, .16, 6, c('#16181c')); }),
  clip: () => part(new THREE.Group(), 0, 0, 0, b => { b.box(0, 0, 0, .034, .16, .055, 0, c('#4a4e58')); b.box(0, .085, .01, .02, .025, .04, 0, c('#e0a030')); }),
  shellpair: () => part(new THREE.Group(), 0, 0, 0, b => { for (const s of [-.025, .025]) { b.cyl(s, 0, 0, .021, .021, .1, 6, c('#c4202a')); b.cyl(s, -.055, 0, .023, .023, .025, 6, c('#e0a030')); } }),
  shotgun: () => { const o = part(new THREE.Group(), 0, 0, 0, b => { b.box(0, -.04, -.12, .05, .12, .34, 0, c('#5a3018'), 1, -.2); b.box(0, .03, .03, .056, .08, .1, 0, c('#8b9098')); }); o.barrel = part(o, 0, .0, .07, b => { for (const s of [-.022, .022]) b.cyl(s, .05, .35, .02, .02, .8, 6, c('#3b3e42'), Math.PI / 2); b.box(0, .02, .19, .06, .05, .26, 0, c('#5a3018')); }); return o; },
  // made of what grew on Skogsrået's head: the bow is two horns, tied to a stock of pine with roots. Mag is the arrow that lies on it
  armborst: () => { const o = part(new THREE.Group(), 0, 0, 0, b => { b.box(0, -.05, -.16, .05, .13, .3, 0, c('#5c3c22'), 1, -.22); b.box(0, .01, .16, .052, .06, .56, 0, c('#7a5230')); b.box(0, -.05, .02, .018, .07, .02, 0, c('#2c2016')); for (let i = 0; i < 4; i++) b.box(0, .012, .36 + i * .028, .066, .072, .014, .1 * (i % 2 ? 1 : -1), c('#4c6a34')); for (const s of [-1, 1]) { let x = 0, z = .43; for (let i = 0; i < 5; i++) { const a = .12 + i * .2, l = .085, X = x + Math.cos(a) * l, Z = z - Math.sin(a) * l; b.cyl(s * (x + X) / 2, .03, (z + Z) / 2, .03 - i * .005, .033 - i * .005, l + .015, 7, c(i % 2 ? '#d8c8a4' : '#c8b48c'), Math.PI / 2, s > 0 ? Math.PI / 2 + a : -Math.PI / 2 - a); x = X; z = Z; } b.cyl(s * (x + .02), .06, z, .004, .014, .1, 5, c('#e8dcc0'), .5); } });
    o.string = part(o, 0, .045, 0, b => { for (const s of [-1, 1]) { b.box(s * .177, 0, .1, Math.hypot(.354, .2), .008, .008, -s * Math.atan2(.2, .354), c('#efe6d0')); } }); o.mag = part(o, 0, .058, .24, b => { b.cyl(0, 0, 0, .009, .009, .46, 5, c('#c99a5c'), Math.PI / 2); b.cyl(0, 0, .25, .002, .02, .07, 5, c('#8b9098'), Math.PI / 2); for (const s of [-1, 1]) b.box(s * .014, .006, -.19, .022, .004, .08, 0, c('#d83a32')); }); return o; },
  pil: () => part(new THREE.Group(), 0, 0, 0, b => { b.cyl(0, .02, 0, .011, .011, .4, 5, c('#c99a5c')); b.cyl(0, .25, 0, .002, .024, .08, 5, c('#a8b0bc')); for (const s of [-1, 1]) b.box(s * .018, -.14, 0, .03, .09, .006, 0, c('#d83a32')); }),
  rifle: () => part(new THREE.Group(), 0, 0, 0, b => { b.box(0, -.03, -.1, .045, .11, .36, 0, c('#4a2a16')); b.cyl(0, .04, .46, .015, .02, .95, 5, c('#2f3134'), Math.PI / 2); }),
  cleaver: () => part(new THREE.Group(), 0, 0, 0, b => { b.box(0, 0, .1, .04, .05, .28, 0, c('#3a2416')); b.box(0, -.05, .42, .02, .18, .4, 0, c('#7a5a48')); }),
  nails: () => part(new THREE.Group(), 0, 0, 0, b => { for (let i = 0; i < 9; i++) { const a = i * 2.4; b.box(Math.cos(a) * .07, Math.sin(a) * .07, .5 + i * .032, .012, .1, .012, 0, c('#c8ccd4'), 1, 0, a + 1.57); } }),
  wire: () => part(new THREE.Group(), 0, 0, 0, b => { for (let i = 0; i < 5; i++) b.geom(new THREE.TorusGeometry(.075, .009, 4, 9), new THREE.Matrix4().makeRotationX(.35).setPosition(0, 0, .46 + i * .07), c('#9aa0aa')); }),
  silencer: () => part(new THREE.Group(), 0, 0, 0, b => b.cyl(0, .065, .4, .03, .03, .24, 8, c('#15171b'), Math.PI / 2)),
  torch: () => part(new THREE.Group(), 0, 0, 0, b => b.cyl(0, 0, .1, .045, .03, .3, 7, c('#1c1e22'), Math.PI / 2), [[0, 0, .27, .07, '#fff0c0', 5]]),
  spade: () => part(new THREE.Group(), 0, 0, 0, b => { b.box(0, 0, .3, .05, .05, 1.9, 0, c('#3a2416')); b.cyl(0, 0, 1.35, .24, .24, .04, 12, c('#b8231a'), 0, 0, Math.PI / 2); b.cyl(0, 0, 1.35, .12, .12, .06, 12, c('#e8e0c8'), 0, 0, Math.PI / 2); b.box(0, -.26, 1.35, .03, .2, .4, 0, c('#9a9a92')); }),
  lantern: () => part(new THREE.Group(), 0, 0, 0, b => { b.box(0, -.34, 0, .2, .04, .2, 0, c('#2a2420')); b.box(0, -.04, 0, .2, .05, .2, 0, c('#2a2420')); for (const s of [-.08, .08]) for (const t of [-.08, .08]) b.box(s, -.19, t, .02, .3, .02, 0, c('#2a2420')); }, [[0, -.19, 0, .12, '#ff7a20', 3]])
};
// everyday clothes, worn by the living in the shops and by the dead in the streets
const WEAR = {
  apotek: { col: { coat: '#eef2ee', pants: '#e4e8e4', shirt: '#eef2ee', belt: '#eef2ee', metal: '#eef2ee', skin: '#c99a78', hair: '#241812', boots: '#e8e8e4', collar: '#1f9a4c', badge: '#1fae54' }, collar: 1, badge: 1, tails: 1, beard: 1 },
  apotek2: { col: { coat: '#eef2ee', pants: '#2a3038', shirt: '#eef2ee', belt: '#eef2ee', metal: '#eef2ee', skin: '#e0b494', hair: '#8a5a2c', boots: '#e8e8e4', collar: '#1f9a4c', badge: '#1fae54' }, collar: 1, badge: 1, lang: 1, glas: 1, thin: .9 },
  coop: { col: { coat: '#0f9a48', pants: '#1c2026', shirt: '#0f9a48', belt: '#16191e', metal: '#0f9a48', skin: '#c99a78', hair: '#2a1a10', boots: '#1a1a1c', hat: '#0c7a38', badge: '#f2f4ee' }, badge: 1, hat: 'skärm' },
  coop2: { col: { coat: '#0f9a48', pants: '#1c2026', shirt: '#f0f2ea', belt: '#16191e', metal: '#0f9a48', skin: '#8a5a3c', hair: '#140e0a', boots: '#1a1a1c', apron: '#0a5a2c', badge: '#f2f4ee' }, badge: 1, lang: 1, apron: 1, thin: .9 },
  hemkop: { col: { coat: '#c8182c', pants: '#1c2026', shirt: '#c8182c', belt: '#16191e', metal: '#c8182c', skin: '#d8ac8c', hair: '#5a3a20', boots: '#1a1a1c', apron: '#23252a', badge: '#f2f4ee' }, badge: 1, apron: 1 },
  sl: { col: { coat: '#1d2c58', pants: '#161c30', shirt: '#b8cce8', belt: '#0e1220', metal: '#c8ccd4', skin: '#c99a78', hair: '#30241c', boots: '#121214', hat: '#1d2c58', tie: '#c8182c', badge: '#e8eaf0' }, tie: 1, badge: 1, hat: 'cap' },
  barista: { col: { coat: '#1c1c20', pants: '#23252c', shirt: '#1c1c20', belt: '#1c1c20', metal: '#444', skin: '#a87450', hair: '#120c08', boots: '#1a1a1c', apron: '#7a4a26' }, apron: 1, beard: 1, bare: 1 },
  florist: { col: { coat: '#d8c8a0', pants: '#4a5a78', shirt: '#d8c8a0', belt: '#4a5a78', metal: '#888', skin: '#e0b494', hair: '#c88a3c', boots: '#5a3a24', apron: '#2f6a3c' }, apron: 1, bun: 1, thin: .9 },
  pressbyran: { col: { coat: '#1c3f8c', pants: '#1c2026', shirt: '#1c3f8c', belt: '#16191e', metal: '#1c3f8c', skin: '#8a5a3c', hair: '#140e0a', boots: '#1a1a1c', hat: '#f0c020', collar: '#f0c020', badge: '#f0c020' }, collar: 1, hat: 'skärm' },
  kjell: { col: { coat: '#c42030', pants: '#2c3c5c', shirt: '#c42030', belt: '#1c1c20', metal: '#aaa', skin: '#d8ac8c', hair: '#7a5228', boots: '#e0e0da', badge: '#f2f4ee' }, badge: 1, glas: 1 },
  butik: { col: { coat: '#23232a', pants: '#23232a', shirt: '#e8e4dc', belt: '#23232a', metal: '#c8a850', skin: '#c99a78', hair: '#1c120c', boots: '#121214', badge: '#f2f4ee' }, badge: 1, lang: 1, thin: .86 },
  tant: { col: { coat: '#8a4a6a', pants: '#5a4a52', shirt: '#e8dcc8', belt: '#8a4a6a', metal: '#c8a850', skin: '#e0bca4', hair: '#d0ccc8', boots: '#3a2a24', scarf: '#d8c088' }, bun: 1, kjol: 1, glas: 1, scarf: 1, scale: .92 },
  gubbe: { col: { coat: '#7a6a4c', pants: '#4c4438', shirt: '#b84a30', belt: '#2c241c', metal: '#888', skin: '#dcb298', hair: '#b8b4ac', boots: '#3a2a1c', hat: '#5a5040' }, hat: 'skärm', beard: 1, glas: 1, scale: .97 },
  kontor: { col: { coat: '#3a4254', pants: '#3a4254', shirt: '#e8ecf0', belt: '#1c1c20', metal: '#3a4254', skin: '#d8ac8c', hair: '#4a321c', boots: '#1c1410', tie: '#2a5a9a' }, tie: 1, tails: 0 },
  bygg: { col: { coat: '#f07a14', pants: '#23262e', shirt: '#f07a14', belt: '#6a4a24', metal: '#c8c8c0', skin: '#c98a68', hair: '#5a3a20', boots: '#6a4a28', hat: '#f0d020', stripe: '#f0f2d8' }, reflex: 1, hat: 'hjälm', beard: 1, thin: 1.08 },
  sjal: { col: { coat: '#2c4a6a', pants: '#26364a', shirt: '#2c4a6a', belt: '#26364a', metal: '#888', skin: '#b8845c', hair: '#1c120c', boots: '#1c1c20', scarf: '#c8a0a8' }, sjal: 1, kjol: 1, thin: .92 },
  mamma: { col: { coat: '#c8a02c', pants: '#34486c', shirt: '#e8e8e0', belt: '#34486c', metal: '#888', skin: '#e0b494', hair: '#d8b060', boots: '#e8e8e0' }, lang: 1, thin: .88 },
  snut: { col: { coat: '#1d3a7a', pants: '#141c34', shirt: '#1d3a7a', belt: '#0c0e14', metal: '#ffd23a', skin: '#c99a78', hair: '#222', hat: '#142a5e', stripe: '#e4f030', boots: '#0b0b0d', badge: '#ffd23a' }, reflex: 1, badge: 1, hat: 'cap', gaze: '#30a0ff' },
  skog: { col: { coat: '#46552c', pants: '#2b221b', shirt: '#5a4a34', belt: '#2b221b', metal: '#444', skin: '#c8bfa2', hair: '#222', hat: '#222', boots: '#1f1813', horn: '#8c7a5c' }, ribs: 1, antlers: 1, claws: 1, thin: .82, gaze: '#50ffb0' },
  ung: { col: { coat: '#3c8a8c', pants: '#23252c', shirt: '#e8e8e0', belt: '#23252c', metal: '#d0a840', skin: '#6a4028', hair: '#100a08', boots: '#f0f0ea', hat: '#e8e8e0', stripe: '#f0f0ea', lace: '#c42030' }, track: 1, hat: 'keps', chain: 1, thin: .92 }
};
const dead = (w, skin) => ({ thin: .9, ...w, col: { ...w.col, skin }, skull: 1, blod: 1, face: 0, beard: 0, glas: 0, eyes: w.gaze || '#ffb030' });
// what the dead wore, by number: 0-2 tracksuits, then these
export const DEAD = ['coop', 'coop2', 'hemkop', 'sl', 'apotek', 'apotek2', 'tant', 'kontor', 'bygg', 'gubbe', 'sjal', 'mamma', 'ung', 'snut', 'skog'];
export const SKINS = {
  ...Object.fromEntries(Object.entries(WOMEN).map(([k, w]) => [k, { ...w, face: 1 }])),
  ...Object.fromEntries(Object.entries(WEAR).map(([k, w]) => [k, { ...w, face: 1 }])),
  get arg() { return ANGRY; },
  hero: { col: { coat: '#2450d8', pants: '#2450d8', shirt: '#f0f0ec', belt: '#16328c', metal: '#e0b040', skin: '#b08a70', hair: '#1c1512', hat: '#f0f0ec', stripe: '#ffffff', boots: '#f4f4f0', lace: '#14161c', lips: '#a8524a' }, hat: 'bucket', track: 1, chain: 1, face: 1, rund: 1, snacka: 1 },
  gast: [
    { col: { coat: '#1f5a40', pants: '#1f5a40', shirt: '#9a9c92', belt: '#123626', metal: '#777', skin: '#a39c7c', hair: '#222', hat: '#1a1c20', stripe: '#c8ccc4', boots: '#b8b8b0', lace: '#16181c' }, skull: 1, track: 1, eyes: '#ffb030', thin: .88, hat: 'keps' },
    { col: { coat: '#6a1f2c', pants: '#23252c', shirt: '#8a8a86', belt: '#17181c', metal: '#777', skin: '#b0a888', hair: '#222', hat: '#6a1f2c', stripe: '#c8ccc4', boots: '#b8b8b0', lace: '#16181c' }, skull: 1, track: 1, ribs: 1, eyes: '#ffb030', thin: .85, hat: 'beanie' },
    { col: { coat: '#23252c', pants: '#23252c', shirt: '#8a8a86', belt: '#17181c', metal: '#777', skin: '#98a07c', hair: '#222', hat: '#3c4a78', stripe: '#c8ccc4', boots: '#b8b8b0', lace: '#16181c' }, skull: 1, track: 1, eyes: '#ffb030', thin: .9, hat: 'bucket' },
    ...DEAD.map((k, i) => dead(WEAR[k], ['#a39c7c', '#98a07c', '#b0a888'][i % 3]))],
  skytt: { col: { coat: '#c4202a', pants: '#17181c', shirt: '#d8d8d0', belt: '#17181c', metal: '#d0a840', skin: '#c0b490', hair: '#222', hat: '#c4202a', stripe: '#f0f0ec', boots: '#e0e0d8', lace: '#c4202a' }, skull: 1, track: 1, chain: 1, eyes: '#ff4020', hat: 'bucket', thin: .92 },
  ra: { col: { coat: '#4d5f2e', pants: '#3b3226', shirt: '#8a3a24', belt: '#2b221b', metal: '#8a8a80', skin: '#98a07c', hair: '#3a2817', hat: '#222', stripe: '#ff7a1a', boots: '#241a12', horn: '#a88050' }, skull: 1, talar: 1, reflex: 1, blod: 1, moose: 1, long: 1.2, thin: 1.12, eyes: '#50ffb0', scale: 1.8 },
  stins: { col: { coat: '#161d33', pants: '#10131f', shirt: '#b0a684', belt: '#3a0c0a', metal: '#d8a838', skin: '#cfc4a0', hair: '#222', hat: '#141a2e', boots: '#0b0a0a', scarf: '#7a1010' }, skull: 1, talar: 1, buttons: 1, tails: 1, scarf: 1, hat: 'cap', eyes: '#ff3010', scale: 2.35 },
  lopare: { col: { coat: '#ff4f1a', pants: '#17181c', shirt: '#ff4f1a', belt: '#17181c', metal: '#777', skin: '#b8a888', hair: '#222', hat: '#e8f020', stripe: '#e8f020', boots: '#e8f020', lace: '#ff4f1a' }, skull: 1, track: 1, bare: 1, hat: 'band', eyes: '#ff5020', thin: .76, long: 1.05 },
  jatte: { col: { coat: '#343a4c', pants: '#23262f', shirt: '#343a4c', belt: '#2c2820', metal: '#c8c8c0', skin: '#8f9880', hair: '#222', hat: '#23262f', stripe: '#d8e828', boots: '#0b0b0d', badge: '#d8e828' }, skull: 1, reflex: 1, badge: 1, blod: 1, hat: 'cap', eyes: '#ff2010', thin: 1.42, long: 1.12, scale: 1.42 },
  polis: { col: { coat: '#1d3a7a', pants: '#141c34', shirt: '#1d3a7a', belt: '#0c0e14', metal: '#ffd23a', skin: '#8f9880', hair: '#222', hat: '#142a5e', stripe: '#e4f030', boots: '#0b0b0d', badge: '#ffd23a' }, skull: 1, talar: 1, reflex: 1, badge: 1, blod: 1, hat: 'cap', eyes: '#30a0ff', thin: 1.5, long: 1.12, scale: 1.95 },
  skrik: { col: { coat: '#d8d4e0', pants: '#8a8698', shirt: '#b8b4c4', belt: '#8a8698', metal: '#777', skin: '#c8c4b0', hair: '#1a1620', hat: '#222', stripe: '#c43a5a', boots: '#d8d8d8', lace: '#c43a5a' }, skull: 1, track: 1, mane: 1, eyes: '#ff3060', thin: .74, scale: .96 },
  blind: { col: { coat: '#4a4238', pants: '#2c2822', shirt: '#6a6050', belt: '#1c1812', metal: '#666', skin: '#8f9078', hair: '#222', hat: '#c8bca0', stripe: '#6a6050', boots: '#1c1812' }, skull: 1, ribs: 1, blind: 1, thin: 1.1, long: 1.15, scale: 1.1 },
  chef: { col: { coat: '#e4e4de', pants: '#17191f', shirt: '#e4e4de', belt: '#0a7a34', metal: '#e8e0b0', skin: '#b8b094', hair: '#1a1612', hat: '#0a7a34', boots: '#0c0c0e', tie: '#0a7a34' }, skull: 1, talar: 1, tie: 1, buttons: 0, eyes: '#ff2a18', scale: 1.24 },
  korv: { col: { coat: '#cfc6b0', pants: '#39332c', shirt: '#7a1610', belt: '#e8e0cc', metal: '#999', skin: '#b39a84', hair: '#8a8a88', hat: '#e8e0cc', boots: '#1d1410' }, hat: 'beanie', hands: 1 },
  vakt: { col: { coat: '#2350a8', pants: '#1c2440', shirt: '#e8ecf2', belt: '#14161f', metal: '#e0b040', skin: '#d3a183', hair: '#5a4632', hat: '#1b3c86', boots: '#14161c' }, hat: 'cap', buttons: 1, hands: 1 }
};
// a big dirty gull; w.f is the outer half of a wing
export function gull(tame) { // tame: an ordinary clean one, alive
  const root = new THREE.Group(), white = c(tame ? '#e8e8e4' : '#c8c8c0'), grey = c(tame ? '#8f9aa8' : '#5c6470'), black = c('#15161a'), bone = c('#b8ab8a'), yel = c('#d8a020'), red = [.2, .015, .01];
  const body = part(root, 0, .3, 0, b => { b.geom(new THREE.IcosahedronGeometry(.2, 1).scale(.85, .8, 1.7), null, white); b.box(0, .11, -.06, .22, .08, .44, 0, grey); b.box(0, .02, -.42, .2, .03, .26, 0, white); b.box(0, .025, -.53, .21, .032, .06, 0, black); if (!tame) { for (let i = 0; i < 3; i++) b.box(0, -.05, -.02 + i * .08, .33, .16, .02, 0, bone); b.box(.08, -.1, .16, .12, .1, .1, 0, red); } for (const s of [-1, 1]) { b.box(s * .07, -.2, -.08, .02, .16, .02, 0, yel); b.box(s * .07, -.28, -.04, .07, .015, .11, 0, yel); } });
  const head = part(body, 0, .12, .32, b => { b.geom(new THREE.IcosahedronGeometry(.115, 1), null, white); b.box(0, -.01, .17, .05, .05, .2, 0, yel); b.box(0, -.04, .26, .045, .06, .04, 0, yel, 1, .4); b.box(0, -.05, .15, .04, .02, .16, 0, [.7, .15, .08], 1, .3); }, tame ? [[-.09, .03, .05, .035, '#0c0c10', 1], [.09, .03, .05, .035, '#0c0c10', 1]] : [[-.085, .03, .06, .045, '#ff4020', 4], [.085, .03, .06, .045, '#ff4020', 4]]);
  const wing = s => { const w = part(body, s * .12, .1, .04, b => { b.box(s * .27, 0, 0, .54, .035, .32, 0, grey); b.box(s * .27, -.012, -.17, .54, .015, .08, 0, white); }), f = part(w, s * .54, 0, 0, b => { b.box(s * .26, 0, -.03, .52, .028, .24, 0, grey, 1, 0, 0); b.box(s * .56, 0, -.07, .22, .024, .16, 0, black); for (let i = 0; i < 3; i++) b.box(s * (.12 + i * .16), -.01, -.18, .08, .012, .14, 0, white); }); w.f = f; return w; };
  const r = { root, body, head, wL: wing(1), wR: wing(-1), ph: 0, kind: 'bird' }; r.meshes = []; root.traverse(m => m.isMesh && m.material.vertexColors && r.meshes.push(m)); root.scale.setScalar(tame ? 1.05 : 1.45); return r;
}
// a brown rat, nose along +z
export function rat() {
  const root = new THREE.Group(), fur = c('#5a4a3e'), dark = c('#40342c'), pink = c('#c08a80'), body = part(root, 0, .085, 0, b => { b.geom(new THREE.IcosahedronGeometry(.08, 1).scale(.8, .85, 1.7), null, fur); b.geom(new THREE.IcosahedronGeometry(.05, 1).scale(.85, .85, 1.5).translate(0, .015, .15), null, fur); b.box(0, .005, .225, .018, .016, .02, 0, pink); for (const s of [-1, 1]) { b.geom(new THREE.IcosahedronGeometry(.022, 0).translate(s * .036, .06, .125), null, pink); b.box(s * .045, -.065, .07, .02, .04, .05, 0, dark); b.box(s * .05, -.065, -.07, .025, .04, .07, 0, dark); } }, [[-.034, .03, .175, .014, '#08080a', 1], [.034, .03, .175, .014, '#08080a', 1]]), tail = []; let at = body, z = -.12;
  for (let i = 0; i < 4; i++) { at = part(at, 0, i ? 0 : -.03, z, b => b.box(0, 0, -.045, .017 - i * .003, .015 - i * .003, .095, 0, pink)); z = -.09; tail.push(at); } root.scale.setScalar(1.25); return { root, body, tail, up: 0 };
}
// somebody in green on the roofs: helmet, a bag with an aerial, a rifle on his back, and a face you cannot see. r.glas are the field glasses
export function spanare() {
  const r = human({ col: { coat: '#55633a', pants: '#4a5732', shirt: '#4d5a35', belt: '#23271a', metal: '#3a3f2c', skin: '#2b2e24', hair: '#23271a', hat: '#46532f', boots: '#1c1a16' }, thin: 1.02 }), dark = c('#2f3a22'), brown = c('#5e4a2e'), sand = c('#8a8458');
  part(r.head, 0, 0, 0, b => { b.cyl(0, .27, -.005, .13, .2, .17, 10, c('#46532f')); b.cyl(0, .19, -.005, .205, .215, .035, 10, c('#3a4627')); b.box(0, .165, .132, .17, .045, .02, 0, c('#c99a78')); for (const s of [-1, 1]) { b.box(s * .045, .165, .144, .026, .018, .01, 0, c('#14120f')); b.box(s * .115, .06, .03, .02, .2, .03, 0, c('#23271a')); } b.box(.09, .3, .1, .09, .06, .05, .6, dark); b.box(-.1, .31, -.04, .1, .06, .1, 0, brown); });
  part(r.torso, 0, 0, 0, b => { [[-.13, .46, .215, .16, .12, dark], [.12, .3, .235, .14, .16, brown], [-.08, .18, .225, .15, .09, sand], [.16, .53, .16, .13, .08, dark]].forEach(q => b.box(q[0], q[1], q[2], q[3], q[4], .03, 0, q[5], 1, 0, q[0])); for (const s of [-1, 1]) b.box(s * .16, .36, .23, .05, .46, .03, 0, c('#2a2f1e')); for (const s of [-1, 0, 1]) b.box(s * .13, .08, .22, .11, .13, .07, 0, c('#39422a')); b.box(0, .36, -.34, .42, .5, .22, 0, c('#3c4629')); b.box(0, .64, -.33, .46, .12, .16, 0, c('#5a5636')); b.box(.12, .3, -.46, .14, .2, .05, 0, dark); b.cyl(-.17, 1.02, -.36, .006, .012, 1, 4, c('#14150f'), -.1, 0, .06); b.box(.02, .4, -.49, .05, .05, 1.0, 0, c('#1d1e1a'), 1, 1.1, .5); b.box(-.04, .2, -.49, .05, .12, .34, 0, c('#4a3420'), 1, 1.1, .5); });
  for (const [l, y] of [[r.lR, -.2], [r.lL, -.3], [r.aR, -.15], [r.aL, -.22]]) part(l, 0, 0, 0, b => { b.box(0, y, .075, .11, .12, .05, 0, dark); b.box(.05, y - .1, -.04, .09, .1, .1, .5, brown); });
  r.glas = part(r.head, 0, .165, .2, b => { for (const s of [-1, 1]) { b.cyl(s * .05, 0, .02, .042, .03, .15, 8, c('#15160f'), Math.PI / 2); b.cyl(s * .05, 0, .098, .036, .036, .008, 8, [1.6, 1.5, 1.1], Math.PI / 2); } b.box(0, 0, 0, .06, .04, .08, 0, c('#15160f')); }); r.glas.visible = false;
  r.meshes = []; r.root.traverse(m => m.isMesh && m.material.vertexColors && r.meshes.push(m)); return r;
}
// a shopping trolley, the handle towards -z
export function vagn() {
  const root = new THREE.Group(), st = c('#a8b0bc'), lo = c('#6a727e'); part(root, 0, 0, 0, b => {
    const Y = [.5, 1.0], w = [.21, .28], Z = [[-.36, .38], [-.44, .5]], bar = (x0, y0, z0, x1, y1, z1, t = .014, col = st) => { const d = new THREE.Vector3(x1 - x0, y1 - y0, z1 - z0), l = d.length(); b.geom(new THREE.BoxGeometry(t, t, l), new THREE.Matrix4().compose(new THREE.Vector3((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.normalize()), new THREE.Vector3(1, 1, 1)), col); };
    const P = (k, s, t) => { const W = w[0] + (w[1] - w[0]) * k, a = Z[0][0] + (Z[1][0] - Z[0][0]) * k, e = Z[0][1] + (Z[1][1] - Z[0][1]) * k; return [s * W, Y[0] + (Y[1] - Y[0]) * k, a + (e - a) * t]; };
    for (const k of [0, .33, .66, 1]) { const q = k === 1 ? .024 : .013; for (const s of [-1, 1]) bar(...P(k, s, 0), ...P(k, s, 1), q); for (const t of [0, 1]) bar(...P(k, -1, t), ...P(k, 1, t), q); }
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) bar(...P(0, s, i / 8), ...P(1, s, i / 8), .01); for (let i = -2; i < 3; i++) { for (const t of [0, 1]) bar(...P(0, i / 3, t), ...P(1, i / 3, t), .01); bar(...P(0, i / 3, 0), ...P(0, i / 3, 1), .01); }
    for (const s of [-1, 1]) { bar(s * .25, .16, -.42, s * .25, .16, .48, .03, lo); bar(s * .25, .16, -.4, s * .24, 1.02, -.5, .03, lo); for (const z of [-.4, .46]) { b.cyl(s * .25, .065, z, .065, .065, .035, 10, c('#17181c'), 0, 0, Math.PI / 2); b.box(s * .25, .13, z, .05, .06, .04, 0, lo); } } b.cyl(0, 1.03, -.52, .022, .022, .56, 8, c('#c4202a'), 0, 0, Math.PI / 2);
  }); return { root };
}
export function dog() {
  const root = new THREE.Group(), fur = c('#33211a'), bone = c('#b8ab8a');
  const body = part(root, 0, .68, 0, b => { b.box(0, .02, .22, .32, .36, .52, 0, fur); b.box(0, 0, -.28, .22, .24, .56, 0, fur); for (let i = 0; i < 4; i++) b.box(0, .02, -.38 + i * .12, .26, .28, .03, 0, bone); for (let i = 0; i < 5; i++) b.box(0, .22, -.4 + i * .18, .05, .13, .09, 0, bone, 1, -.4); b.cyl(0, .06, -.75, .02, .05, .5, 5, fur, -1.1); });
  const head = part(body, 0, .16, .5, b => { b.box(0, .05, .1, .24, .22, .28, 0, fur); b.box(0, .03, .33, .14, .1, .28, 0, bone); b.box(0, -.08, .3, .12, .05, .26, 0, bone, 1, .25); for (const s of [-1, 1]) b.box(s * .09, .2, .02, .06, .16, .05, 0, fur, 1, -.3); }, [[-.07, .09, .25, .05, '#ff5020', 4], [.07, .09, .25, .05, '#ff5020', 4]]);
  const leg = (x, z) => part(body, x, -.08, z, b => { b.cyl(0, -.14, 0, .07, .05, .32, 5, fur); b.cyl(0, -.43, .02, .04, .035, .34, 5, bone); b.box(0, -.58, .05, .09, .05, .15, 0, fur); });
  const r = { root, body, head, legs: [leg(-.14, .34), leg(.14, .34), leg(-.1, -.42), leg(.1, -.42)], ph: 0, kind: 'dog' }; r.meshes = []; root.traverse(m => m.isMesh && m.material.vertexColors && r.meshes.push(m)); root.scale.setScalar(1.12); return r;
}
// ---- hordes: every part of a figure is merged into one skinned mesh, and retired figures are reused
const HM = () => { const m = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, map: sketch() }); m.onBeforeCompile = eyes; return m; };
function eyes(s) { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', GILD + '\n totalEmissiveRadiance += vColor.rgb * step(2.5, max(vColor.r, max(vColor.g, vColor.b)));'); }
const molds = {}, pool = {};
function mold(r) {
  r.root.updateMatrixWorld(true); const inv = r.root.matrixWorld.clone().invert(), bones = [], p = [], n = [], uv = [], col = [], si = [], sw = [], v = new THREE.Vector3(), nm = new THREE.Matrix3(), M = new THREE.Matrix4();
  r.root.traverse(o => { if (!o.isMesh) bones.push(o); });
  r.root.traverse(o => { if (!o.isMesh) return; const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, P = g.attributes.position, N = g.attributes.normal, C = g.attributes.color, U = g.attributes.uv, b = bones.indexOf(o.parent), k = o.material.color; M.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(M);
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(M); p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); n.push(v.x, v.y, v.z); U ? uv.push(U.getX(i), U.getY(i)) : uv.push(.5, .5); C ? col.push(C.getX(i), C.getY(i), C.getZ(i)) : col.push(k.r, k.g, k.b); si.push(b, 0, 0, 0); sw.push(1, 0, 0, 0); } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4));
  return { r, g, bones, inv: bones.map(b => new THREE.Matrix4().multiplyMatrices(inv, b.matrixWorld).invert()) };
}
export function figure(key, make) {
  const free = pool[key]?.pop(); if (free) { free.dirty = true; return free; } const t = molds[key] ||= mold(make()), map = new Map();
  for (const b of t.bones) { const o = new THREE.Object3D(); o.position.copy(b.position); o.quaternion.copy(b.quaternion); o.scale.copy(b.scale); map.set(b, o); if (b !== t.r.root) map.get(b.parent).add(o); }
  for (const [b, o] of map) if (b.f) o.f = map.get(b.f);
  const r = { key }; for (const [k, q] of Object.entries(t.r)) r[k] = map.get(q) || (k === 'legs' ? q.map(l => map.get(l)) : q);
  const m = new THREE.SkinnedMesh(t.g, HM()); m.bind(new THREE.Skeleton(t.bones.map(b => map.get(b)), t.inv), new THREE.Matrix4()); m.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 1, 0), 2.8); m.skeleton.update = function () { if (r.dirty) { r.dirty = false; THREE.Skeleton.prototype.update.call(this); } }; r.root.updateMatrixWorld = function (f) { if (r.dirty || f) THREE.Object3D.prototype.updateMatrixWorld.call(this, f); }; r.dirty = true; r.root.add(m); r.mesh = m; r.meshes = [m]; r.ph = 0; return r;
}
export function retire(r) { if (r.key) { r.root.rotation.set(0, 0, 0); (pool[r.key] ||= []).push(r); } }
export const flash = (r, v, gold = 0, ray = 0) => { for (const m of r.meshes) m.material.emissive.setRGB(v + gold + ray * .03, v * .15 + gold * .66 + ray * .4, v * .1 + gold * .12 + ray * .12); }; // ray: what the radiation does
const L = (a, b, k) => a + (b - a) * k;
const MOVES = { stot: [.2, .34], varv: [.16, .75], lag: [.2, .62] };
// s: {speed, dt, crouch, aim, swing 0..1, combo, wind 0..1, dead 0..1, zombie, roll 0..1, kneel, hurt}
// right arm x, z, forearm x, z, then the left arm the same way
const hash = n => { const v = Math.sin(n * 91.7) * 4375.5; return v - Math.floor(v); };
function gesture(r, s) {
  const t = r.gt = (r.gt || 0) + s.dt, S = Math.sin, C = Math.cos; switch ((s.style || 0) % 6) {
    case 0: return [-.5, -1.1, -1.7 + S(t * 17) * .45, 0, -.5, 1.1, -1.7 - S(t * 17) * .45, 0]; // startled pigeon
    case 1: return [-1.1 + S(t * 6) * .35, .22, -.8 + C(t * 6) * .6, 0, -1.1 - S(t * 6) * .35, -.22, -.8 - C(t * 6) * .6, 0]; // kneading invisible dough
    case 2: return [-.35, -1.45, 0, 1.45 + S(t * 7) * .8, -.35, 1.45, 0, -1.45 + S(t * 7 + 1) * .8]; // a puppet with somebody else at the strings
    case 3: { const n = Math.floor(t * 3.4), h = i => hash(n * 7 + i); return [-.4 - h(1) * 2.2, -h(2) * .9, -h(3) * 1.8, 0, -.4 - h(4) * 2.2, h(5) * .9, -h(6) * 1.8, 0]; } // conducting an orchestra nobody hears
    case 4: { const f = Math.abs(S(t * 8)); return [-.75, -.55 - f * .7, -.9, 1.3, -.75, .55 + f * .7, -.9, -1.3]; } // hen
    default: return [-2.6 + S(t * 5) * .3, -.35 + C(t * 5) * .4, -.5, 0, -1.45, .25, -.1 + S(t * 11) * .5, 0]; // hailing a taxi while stirring soup
  }
}
// two bones: put the hand at T, a place in the space of the chest. w: how much of it, elbow out to the side and down
const HELP = new THREE.Vector3(), RD = new THREE.Vector3(), RE = new THREE.Vector3(), RQ = new THREE.Quaternion(), DOWN = new THREE.Vector3(0, -1, 0);
function reach(u, T, side, w) {
  const d = RD.copy(T).sub(u.position), l = Math.min(.7, Math.max(.12, d.length())), c = l / .72; d.normalize(); const e = RE.set(side * .8, -1, -.1); e.addScaledVector(d, -e.dot(d)).normalize().multiplyScalar(Math.sqrt(1 - c * c)).addScaledVector(d, c); // the elbow, one bone long
  const low = d.multiplyScalar(l / .36).sub(e).normalize(), q = RQ.setFromUnitVectors(DOWN, e).clone(); low.applyQuaternion(q.clone().invert()); u.quaternion.slerp(q, w); u.f.quaternion.slerp(RQ.setFromUnitVectors(DOWN, low), w);
}
// whatever he does down there, no part of him goes through the ground
const TIPS = [[r => r.aR.f, -.4, .05], [r => r.aL.f, -.4, .05], [r => r.lR.f, -.42, .12], [r => r.lL.f, -.42, .12], [r => r.lR, -.42, .1], [r => r.lL, -.42, .1], [r => r.head, .36, .12], [r => r.head, .05, .16], [r => r.aR, 0, .12], [r => r.aL, 0, .12], [r => r.torso, .3, .24], [r => r.torso, 0, .22]];
// r.up is how far he is lifted. It is taken away again before the next picture, goes up at once and comes down softly: otherwise he shakes
function above(r, hop) { r.root.updateMatrixWorld(true); let m = -9; for (const [f, y, rad] of TIPS) m = Math.max(m, r.root.position.y - hop - RD.set(0, y, 0).applyMatrix4(f(r).matrixWorld).y + rad); return m > .08 ? m + .02 : m < -.08 ? 0 : (m + .08) ** 2 / .32 + (m + .08) * .125; }
const EAR = new THREE.Vector3(), MOUTH = new THREE.Vector3(), POCKET = new THREE.Vector3(.3, .12, .3);
export function animate(r, s) {
  r.dirty = true;
  const k = Math.min(1, s.dt * 14), ph = r.ph += s.dt * (3.2 + s.speed * 1.45) * (s.speed > .1 ? 1 : .35), mv = Math.min(1, s.speed / 3), sw = Math.sin(ph);
  if (r.kind === 'bird') { const f = s.flap || 0, dd = s.dead || 0; r.wp = (r.wp || 0) + s.dt * (7 + f * 9); const a = Math.sin(r.wp) * .75 * Math.min(1.1, f), q = Math.min(1, s.dt * 9), up = s.sit ? .02 : s.dive ? .15 : .12 + a, out = s.sit ? 0 : s.dive ? -.25 : -.18 + Math.sin(r.wp - 1) * .55 * Math.min(1.1, f); r.fold = L(r.fold || 0, s.sit ? 1.5 : s.dive ? 1.05 : 0, q); if (s.sit !== undefined) for (const w of [r.wL, r.wR]) { w.rotation.order = 'YXZ'; w.scale.x = L(w.scale.x, s.sit ? .8 : 1, q); w.f.scale.x = L(w.f.scale.x, s.sit ? .34 : 1, q); } for (const [w, k] of [[r.wL, 1], [r.wR, -1]]) { w.rotation.set(s.sit ? .95 : 0, k * r.fold, k * L(up, -.5, dd)); w.f.rotation.set(0, k * r.fold * (s.sit ? .05 : .6), k * L(out, .2, dd)); } r.body.rotation.x = L(r.body.rotation.x, s.pitch || 0, q); r.body.rotation.z = L(L(r.body.rotation.z, s.bank || 0, q), 2.7, dd); r.head.rotation.x = r.body.rotation.x * (s.sit ? 2.6 : -.7) + (f > 1.2 ? -.4 : 0); r.body.position.y = L(.3, .16, dd); return; }
  if (r.kind === 'dog') { const g = Math.min(1, s.speed / 6); r.legs.forEach((l, i) => l.rotation.x = Math.sin(ph * 1.5 + (g > .7 ? (i < 2 ? 0 : 2.4) : [0, 3.14, 3.14, 0][i])) * .85 * mv); r.body.position.y = .68 + Math.abs(Math.sin(ph * 1.5)) * .08 * mv; r.body.rotation.x = s.swing ? -Math.sin(s.swing * 3.14) * .5 : Math.sin(ph * 1.5) * .1 * g; r.head.rotation.x = s.wind ? .5 : -.1; r.root.rotation.z = (s.dead || 0) * 1.5; if (s.dead) r.body.position.y = L(.68, .2, s.dead); return; }
  r.body.position.y -= r.up || 0; r.sl = L(r.sl || 0, s.slide ? 1 : 0, Math.min(1, s.dt * 18)); const dv = s.dive ? (q => q * q * (3 - 2 * q))(Math.min(1, s.dive / .16, Math.max(0, (1 - s.dive) / .18))) * 1.3 : 0, lean = r.sl * -.95 + dv * Math.cos(s.to || 0), cr = s.crouch && !s.slide ? 1 : 0, run = Math.min(1, Math.max(0, (s.speed - 5) / 3)), amp = (.5 + run * .5) * mv; r.cr = L(r.cr || 0, cr, k);
  const st = (o, x, y = 0, z = 0, q = k) => { o.rotation.x = L(o.rotation.x, x, q); o.rotation.y = L(o.rotation.y, y, q); o.rotation.z = L(o.rotation.z, z, q); };
  st(r.lR, -sw * amp - r.cr * .95 - (s.kneel ? 1.3 : 0)); st(r.lL, sw * amp - r.cr * .75); st(r.lR.f, Math.max(0, Math.cos(ph)) * amp * 1.3 + r.cr * 1.5 + (s.kneel ? 1.5 : 0)); st(r.lL.f, Math.max(0, -Math.cos(ph)) * amp * 1.3 + r.cr * 1.4 + (s.kneel ? 1.2 : 0));
  r.body.position.y = L(r.body.position.y, .95 - r.cr * .26 - (s.kneel ? .4 : 0) + Math.abs(sw) * .05 * mv, k);
  st(r.torso, (s.zombie ? .35 : .04) + run * .22 + r.cr * .5 + (s.kneel ? .5 : 0) - (s.hurt || 0) * .6, sw * .12 * mv, s.zombie ? Math.sin(ph * .5) * .1 : 0); st(r.head, (s.zombie ? -.2 : 0) - r.cr * .4 + (s.kneel ? .4 : 0) + (s.idle || 0) * Math.sin(ph * .8) * .05, (s.idle || 0) * Math.sin(ph * .37) * Math.abs(Math.sin(ph * .37)) * .75, s.zombie ? Math.sin(ph * .33) * .2 : 0); st(r.tails, .1 + mv * .3 + run * .5 + Math.sin(ph * 2) * .06 * mv);
  let ax = sw * amp * .9, az = -.1 - (r.wide || 0), fx = -.25 - run * .8, lx = -sw * amp * .9, lz = .1 + (r.wide || 0), lf = -.25 - run * .8;
  let fz = 0, lfz = 0, tk = s.talk || 0; if (tk > .01) { // everybody here talks with their hands, and nobody does it normally
    const g = gesture(r, s); ax = L(ax, g[0], tk); az = L(az, g[1], tk); fx = L(fx, g[2], tk); fz = g[3] * tk; lx = L(lx, g[4], tk); lz = L(lz, g[5], tk); lf = L(lf, g[6], tk); lfz = g[7] * tk; r.head.rotation.z = Math.sin(r.gt * 3.1) * .22 * tk; r.head.rotation.y = Math.sin(r.gt * 1.9) * .25 * tk; r.torso.rotation.z = Math.sin(r.gt * 2.3) * .09 * tk; }
  if (r.jaw) r.jaw.rotation.x = L(r.jaw.rotation.x, s.dead ? .5 : s.jaw ?? (s.wind || 0) * .4, Math.min(1, s.dt * 24)); // the jaw drops before a blow, and for good when he does
  if (r.mouth) moveFace(r, s); if (s.idle) { st(r.torso, .04 + Math.sin(ph * 1.6) * .025, Math.sin(ph * .37) * .12 * s.idle, Math.sin(ph * .5) * .03 * s.idle); lz += .03 * Math.sin(ph * 1.6); az -= .03 * Math.sin(ph * 1.6); } // breathes, shifts his weight and looks around
  if (s.zombie) { ax = -1.0 + sw * .15; lx = -.8 - sw * .2; fx = lf = -.4; }
  if (s.aim) { ax = -1.5 - r.torso.rotation.x - lean + (s.pitch || 0); fx = -.02; if (s.two) { lx = -1.35 - lean - r.torso.rotation.x + (s.pitch || 0); lz = -.55; lf = -.3; } }
  if (s.rk) { // loading with one hand: where the arm is comes from reload.js, he turns and looks at what he does
    const K = s.rk, f = Math.min(1, s.dt * 34); r.torso.rotation.x = L(r.torso.rotation.x, r.torso.rotation.x + K[6], f); r.torso.rotation.y = L(r.torso.rotation.y, K[7], f); r.head.rotation.x = L(r.head.rotation.x, K[8], f); r.head.rotation.y = L(r.head.rotation.y, K[9], f); if (s.two) { lx = .1; lz = .2; lf = -.4; } }
  if (s.spin) { ax = L(ax, -.55, s.spin); fx = L(fx, -1.15, s.spin); }
  if (s.wind) { ax = L(ax, -2.9, s.wind); fx = -.5; r.torso.rotation.y = L(0, -.5, s.wind); if (s.two) { lx = L(lx, -2.7, s.wind); lz = -.3; } }
  // which hand strikes: m turns everything round for the left one. A gun in the other hand and that arm does not help to lift, it swings back as a counterweight
  const m = s.left ? -1 : 1, [A, B, FL, BL] = s.left ? [r.aL, r.aR, r.lR, r.lL] : [r.aR, r.aL, r.lL, r.lR], gunny = s.left && s.armed, rx = ax, rz = az, rf = fx;
  if (s.swing && MOVES[s.move]) { // the end of it straight out, all the way round, or low along the ground
    const q = s.swing, S = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t), [t0, t1] = MOVES[s.move], up = S(q / t0), e = S((q - t0) / (t1 - t0)), out = 1 - S((q - .74) / .26), f = Math.min(1, s.dt * 32), k = s.move;
    if (k === 'stot') { st(r.torso, L(-.05 * up, .32, e) * out, L(-.85 * up, .75, e) * out * m, 0, f); st(r.head, -.1 * out, L(.6 * up, -.55, e) * out * m, 0, f); st(A, L(.35 * up, -1.5, e) * out - .2 * (1 - out), 0, L(-.2 * up, .28, e) * m * out, f); st(A.f, L(-2 * up, -.02, e) * out, 0, 0, f); st(FL, L(.1 * up, -.75, e) * out, 0, 0, f); st(FL.f, .55 * e * out, 0, 0, f); st(BL, L(-.15 * up, .65, e) * out, 0, 0, f); r.body.position.y = L(r.body.position.y, .95 - .12 * e * out, f); }
    else if (k === 'varv') { st(r.torso, .16 * out, L(-.7 * up, .5, e) * out * m, 0, f); st(r.head, -.05, .35 * up * out * m, 0, f); st(A, -1.42 * up * out, 0, L(-1.1 * up, -.35, e) * m * out, f); st(A.f, -.08, 0, 0, f); st(FL, -.3 * up * out, 0, -.12 * m * out, f); st(BL, .3 * up * out, 0, .12 * m * out, f); st(FL.f, .4 * out, 0, 0, f); st(BL.f, .35 * out, 0, 0, f); r.body.position.y = L(r.body.position.y, .95 - .1 * up * out, f); }
    else { const low = up * out; st(r.torso, .62 * low, L(-.8 * up, .8, e) * out * m, 0, f); st(r.head, -.5 * low, L(.5 * up, -.4, e) * out * m, 0, f); st(A, -.85 * low, 0, L(-1.35 * up, 1.05, e) * out * m, f); st(A.f, -.08, 0, 0, f); st(FL, -1.45 * low, 0, 0, f); st(FL.f, 1.75 * low, 0, 0, f); st(BL, -.1 * low, 0, 0, f); st(BL.f, 1.5 * low, 0, 0, f); r.body.position.y = L(r.body.position.y, .95 - .5 * low, f); }
    st(B, k === 'stot' ? L(-.9 * up, .5, e) * out : .35 * out, 0, m * .55 * out, f); st(B.f, -.7 * out, 0, 0, f);
  }
  else if (s.swing && s.hard > 1) { // from down by the knee and straight up, the legs do half of it
    const q = s.swing, S = t => t * t * (3 - 2 * t), up = S(Math.min(1, q / .32)), e = 1 - (1 - Math.min(1, Math.max(0, (q - .32) / .3))) ** 3, out = 1 - S(Math.max(0, (q - .74) / .26)), f = Math.min(1, s.dt * 28), low = up * (1 - e), ax = L(.75 * up, -2.75, e) * out - .3 * (1 - out), az = L(-.45 * up, .2, e) * out * m;
    st(r.torso, L(.55 * up, -.28, e) * out, L(-.7 * up, .45, e) * out * m, 0, f); st(r.head, L(-.4 * up, -.3, e) * out, L(.55 * up, -.3, e) * out * m, 0, f); st(A, ax, 0, az, f); st(A.f, L(-.3 * up, -.15, e), 0, 0, f); if (gunny) { st(B, L(-.7 * up, .75, e) * out, 0, m * (.15 + .4 * e * out), f); st(B.f, -.5, 0, 0, f); } else { B.rotation.set(L(B.rotation.x, L(.1 * up, -2.6, e) * out, f), 0, L(B.rotation.z, L(-.5 * up, -.3, e) * out * m, f)); st(B.f, L(-.5 * up, -.35, e), 0, 0, f); }
    st(FL, -1.05 * low - .25 * e * out, 0, 0, f); st(FL.f, 1.35 * low + .1, 0, 0, f); st(BL, -.35 * low + .35 * e * out, 0, 0, f); st(BL.f, 1.25 * low + .1, 0, 0, f); r.body.position.y = L(r.body.position.y, .95 - .27 * low + .05 * e * out, f); }
  else if (s.swing && s.hard) { // both hands, wound up from the hip and all the way through
    const q = s.swing, S = t => t * t * (3 - 2 * t), up = S(Math.min(1, q / .3)), e = 1 - (1 - Math.min(1, Math.max(0, (q - .3) / .34))) ** 3, out = 1 - S(Math.max(0, (q - .78) / .22)), f = Math.min(1, s.dt * 26), ax = L(-.5 - 2.5 * up, -.55, e) - lean, az = L(-.35 * up, .35, e) * m; st(r.torso, L(-.22 * up, .5, e) * out, L(-.75 * up, .7, e) * out * m, 0, f); st(r.head, L(.1, -.3, e) * out, L(.5 * up, -.45, e) * out * m, 0, f); st(A, ax, 0, az, f); st(A.f, L(-1.1 * up, -.05, e), 0, 0, f); if (gunny) { st(B, L(-1.1 * up, .85, e) * out, 0, m * (.2 + .35 * e * out), f); st(B.f, L(-.4, -.55, e), 0, 0, f); } else { B.rotation.set(L(B.rotation.x, ax, f), 0, L(B.rotation.z, -.45 * m, f)); st(B.f, L(-1.1 * up, -.35, e), 0, 0, f); } st(FL, L(.15 * up, -.6, e) * out, 0, 0, f); st(BL, L(-.1 * up, .5, e) * out, 0, 0, f); st(FL.f, .5 * e * out, 0, 0, f); st(BL.f, .15 * out, 0, 0, f); }
  else if (s.swing && s.air?.k !== 'lunge') { const q = s.swing, e = 1 - (1 - q) ** 3; if (s.combo === 1) { ax = -1.5; az = L(-1.7, 1.1, e); fx = -.1; r.torso.rotation.y = L(-.8, .7, e) * m; } else if (s.combo === 2) { ax = -1.4; az = L(1.2, -1.5, e); fx = -.1; r.torso.rotation.y = L(.8, -.7, e) * m; } else { ax = L(-3, -.5, e); fx = L(-.6, 0, e); r.torso.rotation.x = L(-.15, .5, e); if (s.two) lx = ax; } A.rotation.set(ax, 0, s.combo === 3 && s.left ? lz : az * m); A.f.rotation.x = fx; if (s.left) { st(r.aR, rx + .35 * Math.sin(q * 3.1), 0, rz - .25 * Math.sin(q * 3.1)); st(r.aR.f, rf); } if (s.two) r.aL.rotation.set(lx, 0, -.3); }
  else if (s.rk && s.air?.k !== 'lunge') { const K = s.rk, f = Math.min(1, s.dt * 34); st(r.aR, K[0], K[1], K[2], f); st(r.aR.f, K[3], 0, 0, f); }
  else if (s.air?.k !== 'lunge') { st(r.aR, ax, 0, az, s.aim && !s.rel ? 1 : k); st(r.aR.f, fx, 0, fz); } if (!(s.swing && (s.two || s.hard || s.left)) && s.air?.k !== 'lunge') { const o = s.over || 0, f = o ? Math.max(k, Math.min(1, s.dt * 22)) : k; /* over: up over the shoulder with it */ st(r.aL, L(lx, -2.75, o), 0, L(lz, .3, o), f); st(r.aL.f, L(lf, -2.2, o), 0, lfz, f); }
  if (s.prop > 0 && !s.swing) reach(r.aL, HELP.set(.27, .47, .3), 1, s.prop); // the fist in front of the chest, the club over the shoulder
  if (s.flag?.left) { const w = s.flag.w; reach(r.aL, s.flag.T, 1, w); r.aR.rotation.set(L(r.aR.rotation.x, -.08, w), L(r.aR.rotation.y, 0, w), L(r.aR.rotation.z, -.16, w)); r.aR.f.rotation.set(L(r.aR.f.rotation.x, -.12, w), 0, 0); } else if (s.flag) reach(r.aR, s.flag.T, -1, s.flag.w); // giving up, with a flag
  r.body.rotation.x = s.roll ? s.roll * 6.283 : lean; if (s.roll) { // tucked up like a ball
    let t = Math.min(1, s.roll * 7, (1 - s.roll) * 4); t *= t * (3 - 2 * t); r.body.position.y = L(.95, .55, t); r.torso.rotation.set(L(r.torso.rotation.x, .75, t), 0, 0); r.head.rotation.set(L(r.head.rotation.x, .6, t), 0, 0); for (const l of [r.lR, r.lL]) { l.rotation.set(L(l.rotation.x, -1.9, t), 0, 0); l.f.rotation.x = L(l.f.rotation.x, 2.1, t); } if (!s.swing) for (const [a, k] of [[r.aR, 1], [r.aL, -1]]) { a.rotation.set(L(a.rotation.x, -1.1, t), 0, L(a.rotation.z, k * .15, t)); a.f.rotation.x = L(a.f.rotation.x, -1.3, t); } }
  if (dv) { const x = Math.sin(s.to), g = Math.min(1, s.dive / .75); r.body.rotation.z = -dv * x; r.body.position.y = L(.95, .3, Math.min(1, dv) * g); st(r.lR, .1, 0, -.12, .5); st(r.lL, -.35, 0, .16, .5); r.lR.f.rotation.x = .35; r.lL.f.rotation.x = .95; r.head.rotation.z = dv * x * .4; r.head.rotation.x = -dv * Math.cos(s.to) * .45; r.dove = 1; } else if (r.dove) { r.dove = 0; r.body.rotation.z = r.head.rotation.z = 0; } // flat through the air, head first
  if (s.ev && s.evb && s.evb.st !== 'kors') parad(r, s.evb, reach, HELP);
  else if (s.ev && s.evb) { // takes the blow: braced, and the forearms crossed before the face
    const { w, j } = s.evb; r.body.position.y = L(r.body.position.y, .8 - .12 * j, w); r.body.rotation.x = -.1 * j * w; r.body.rotation.z = 0; r.torso.rotation.set(L(r.torso.rotation.x, .12 - .32 * j, w), L(r.torso.rotation.y, 0, w), L(r.torso.rotation.z, 0, w)); r.head.rotation.set(L(r.head.rotation.x, .22 + .3 * j, w), L(r.head.rotation.y, 0, w), 0);
    for (const [l, a, b] of [[r.lL, -.75, .85], [r.lR, .45, .5]]) { l.rotation.x = L(l.rotation.x, a, w); l.f.rotation.x = L(l.f.rotation.x, b, w); }
    reach(r.aR, HELP.set(.17, 1.04 - .12 * j, .36 - .14 * j), -1, w); reach(r.aL, HELP.set(-.17, 1.04 - .12 * j, .23 - .1 * j), 1, w); r.dodged = 1; r.dx = -.1 * j * w; r.dz = 0;
  } else if (s.ev) { // on the spot. 0 leans aside, 1 bends over backwards, 2 ducks under it, 3 only goes down on his haunches
    const q = s.ev, k = s.evk, S = t => t * t * (3 - 2 * t), w = S(Math.min(1, q / (k === 3 ? .22 : .12), (1 - q) / .5)), x = Math.sin(s.to || 0) < 0 ? -1 : 1, [y, bx, bz, tx, ty, tz, hx, hy, a1, b1, a2, b2] = [[.8, 0, -.34, .1, -.75, -.5, .05, .7, -.75, 1.25, -.1, .1], [.7, -.3, 0, -1, .15, 0, .75, 0, -.55, 1.55, -.75, 1.5], [.5, .1, -.12, .75, .3, -.1, -.65, 0, -1.35, 2.05, -.95, 2.1], [.46, .06, 0, .62, 0, 0, -.5, 0, -1.45, 2.2, -.85, 2.1]][k];
    r.body.position.y = L(r.body.position.y, y, w); r.body.rotation.x = bx * w; r.body.rotation.z = bz * x * w; r.torso.rotation.set(L(r.torso.rotation.x, tx, w), ty * x * w, tz * x * w); r.head.rotation.set(L(r.head.rotation.x, hx, w), hy * x * w, -tz * .6 * x * w); const [f, g] = x > 0 ? [r.lL, r.lR] : [r.lR, r.lL]; for (const [l, a, b] of [[f, a1, b1], [g, a2, b2]]) { l.rotation.x = L(l.rotation.x, a, w); l.f.rotation.x = L(l.f.rotation.x, b, w); }
    if (!s.aim && !s.swing && !s.rel) for (const [a, m] of [[r.aR, -1], [r.aL, 1]]) { const [u, o, e] = [[.35, .75, -.5], [.95, .95, -.25], [m === x ? -.7 : .7, .55, -.4], [-.35, .55, -.7]][k]; a.rotation.set(L(a.rotation.x, u, w), 0, L(a.rotation.z, m * o, w)); a.f.rotation.x = L(a.f.rotation.x, e, w); } r.dodged = 1; r.dx = bx * w; r.dz = bz * x * w;
  } else if (r.dodged) { r.dodged = s.roll || dv || s.dead || r.dodged < .03 ? 0 : r.dodged * (1 - k); r.body.rotation.z = r.dz * r.dodged; if (r.dodged) r.body.rotation.x += r.dx * r.dodged; else r.head.rotation.z = 0; } // straightens up, also when a blow cuts it short
  const leapt = s.air?.k === 'lunge'; if ((s.air && !leapt) || r.air > .01) { // off the ground: k is jump or vault, vy the way up or down, wall 1 or -1 when he runs along one
    const a = leapt ? null : s.air, w = r.air = L(r.air || 0, a ? 1 : 0, Math.min(1, s.dt * 13)); if (a) { r.ak = a.k; r.av = Math.min(1, Math.max(0, .5 - a.vy / 8)); r.aw = a.wall; } const v = r.ak === 'vault', f = r.av || 0; r.al = L(r.al || 0, v ? .55 : (r.aw || 0) * .42, Math.min(1, s.dt * 12)); r.body.rotation.z = r.al * w;
    if (!r.aw || v) for (const [l, x, b] of v ? [[r.lR, -1.45, .7], [r.lL, -1.2, .95]] : [[r.lR, L(-1.25, -.55, f), L(1.55, .6, f)], [r.lL, L(.4, -.15, f), L(.9, .5, f)]]) { l.rotation.x = L(l.rotation.x, x, w); l.f.rotation.x = L(l.f.rotation.x, b, w); }
    r.torso.rotation.x = L(r.torso.rotation.x, v ? .45 : L(.1, .28, f), w); if (!s.aim && !s.swing && !s.rel && !s.roll) for (const [q, x, z, b] of v ? [[r.aR, -.9, -.9, -.3], [r.aL, -.35, .35, -.05]] : [[r.aR, -.5, -L(.6, 1.2, f), -.4], [r.aL, -.5, L(.6, 1.2, f), -.4]]) { q.rotation.set(L(q.rotation.x, x, w), 0, L(q.rotation.z, z, w)); q.f.rotation.x = L(q.f.rotation.x, b, w); }
    if (!a && w < .03) { r.air = r.al = r.body.rotation.z = 0; }
  }
  if (r.air > .01 && r.ak === 'pole') { // both hands round the post, the body flung out from it, legs together
    const w = r.air, m = r.aw || r.pm || 1; r.pm = m; r.poled = 1; r.body.rotation.z = -m * .85 * w; r.body.position.y += .1 * w; r.torso.rotation.set(L(r.torso.rotation.x, .1, w), 0, -m * .2 * w); r.head.rotation.z = m * .55 * w; r.head.rotation.y = m * .25 * w;
    for (const [l, x, k] of [[r.lR, -.55, .35], [r.lL, -.3, .5]]) { l.rotation.x = L(l.rotation.x, x, w); l.rotation.z = -m * .22 * w; l.f.rotation.x = L(l.f.rotation.x, k, w); }
    for (const [q, k] of [[r.aR, 1], [r.aL, -1]]) { q.rotation.set(L(q.rotation.x, k === m ? -2.75 : -2.35, w), 0, L(q.rotation.z, k * .22, w)); q.f.rotation.x = L(q.f.rotation.x, -.25, w); }
  } else if (r.poled) { r.poled = 0; r.torso.rotation.z = r.head.rotation.z = r.head.rotation.y = r.lR.rotation.z = r.lL.rotation.z = r.body.rotation.z = 0; }
  if (s.dip) { const d = Math.sin(Math.min(1, s.dip) * Math.PI * .8) * .22; r.body.position.y -= d * .5; for (const l of [r.lR, r.lL]) { l.rotation.x -= d * 1.6; l.f.rotation.x += d * 3; } }
  if (r.spun) { r.spun = 0; r.body.rotation.y = 0; }
  if (r.air > .01 && r.ak === 'grind') { // side on, low, arms out for balance, as on a board
    const w = r.air, b = Math.sin(s.t * 9) * .12; r.spun = 1; r.body.rotation.y = 1.15 * w; r.body.position.y -= .16 * w; r.body.rotation.z = b * .5 * w; for (const [l, x, k, z] of [[r.lR, -.95, 1.25, -.34], [r.lL, -.55, 1.1, .34]]) { l.rotation.x = L(l.rotation.x, x, w); l.rotation.z = z * w; l.f.rotation.x = L(l.f.rotation.x, k, w); } r.torso.rotation.x = L(r.torso.rotation.x, .32, w); r.head.rotation.y = -.95 * w; r.railed = 1;
    if (!s.aim && !s.swing) for (const [q, z] of [[r.aR, -1.35 + b], [r.aL, 1.35 + b]]) { q.rotation.set(L(q.rotation.x, -.2, w), 0, L(q.rotation.z, z, w)); q.f.rotation.x = L(q.f.rotation.x, -.3, w); }
  } else if (r.railed) { r.railed = 0; r.lR.rotation.z = r.lL.rotation.z = r.head.rotation.y = r.body.rotation.z = 0; }
  if (r.air > .01 && r.ak === 'climb') { // hang, pull, a knee over the edge
    const w = r.air, q = s.air?.k === 'climb' ? s.air.q : 1, S = (a, b) => { const t = Math.min(1, Math.max(0, (q - a) / (b - a))); return t * t * (3 - 2 * t); }, p = S(.25, .72), k = Math.sin(S(.4, 1) * Math.PI); for (const [a, z] of [[r.aR, -.16], [r.aL, .16]]) { a.rotation.set(L(a.rotation.x, L(-2.95, -.45, p), w), 0, L(a.rotation.z, z, w)); a.f.rotation.x = L(a.f.rotation.x, L(-.12, -.9, Math.sin(p * Math.PI)), w); }
    r.torso.rotation.x = L(r.torso.rotation.x, .12 + .5 * p, w); r.head.rotation.x = L(r.head.rotation.x, -.45 * (1 - p), w); r.lR.rotation.x = L(r.lR.rotation.x, .1 - 1.75 * k, w); r.lR.f.rotation.x = L(r.lR.f.rotation.x, .3 + 1.5 * k, w); r.lL.rotation.x = L(r.lL.rotation.x, .15 - .3 * k, w); r.lL.f.rotation.x = L(r.lL.f.rotation.x, .45, w);
  }
  if (s.tired) { // out of breath: bent double, hands on the knees, the whole back heaving
    const q = s.tired, b = Math.sin(r.tt = (r.tt || 0) + s.dt * 11); r.body.position.y = L(r.body.position.y, .84, q); r.body.rotation.x = 0; r.torso.rotation.set(L(r.torso.rotation.x, .98 + b * .09, q), 0, Math.sin(r.tt * .23) * .07 * q); r.head.rotation.set(L(r.head.rotation.x, .1 - b * .16, q), Math.sin(r.tt * .19) * .25 * q, Math.sin(r.tt * .27) * .15 * q);
    for (const [a, k] of [[r.aR, 1], [r.aL, -1]]) { a.rotation.set(L(a.rotation.x, -1.12 - b * .06, q), 0, L(a.rotation.z, k * .16, q)); a.f.rotation.set(L(a.f.rotation.x, -.3, q), 0, 0); } for (const [l, k] of [[r.lR, -1], [r.lL, 1]]) { l.rotation.set(L(l.rotation.x, -.55, q), 0, k * .14 * q); l.f.rotation.x = L(l.f.rotation.x, .85, q); } r.puffed = 1;
  } else if (r.puffed) { r.puffed = 0; r.torso.rotation.z = r.head.rotation.z = r.lR.rotation.z = r.lL.rotation.z = 0; }
  if (r.sl > .01 && !s.roll) { const q = r.sl; r.body.position.y = L(r.body.position.y, .36, q); r.lR.rotation.x = L(r.lR.rotation.x, -.5, q); r.lR.f.rotation.x = L(r.lR.f.rotation.x, .1, q); r.lL.rotation.x = L(r.lL.rotation.x, -1.05, q); r.lL.f.rotation.x = L(r.lL.f.rotation.x, 1.75, q); r.torso.rotation.x = L(r.torso.rotation.x, .42, q); r.head.rotation.x = L(r.head.rotation.x, .3, q); if (!s.two && !s.rel && !(s.left && (s.swing || s.prop))) { r.aL.rotation.set(L(lx, .95, q), 0, L(lz, .75, q)); r.aL.f.rotation.x = L(lf, -.1, q); } }
  if (s.eat) { // over the shoulder so that you see it: up from the pocket, in with it, chew, swallow
    const q = s.eat, S = (a, b) => { const t = Math.min(1, Math.max(0, (q - a) / (b - a))); return t * t * (3 - 2 * t); }, on = S(0, .16) * (1 - S(.84, 1)), t = on * (s.speed > 1 ? .7 : 1), up = S(.16, .42), gulp = Math.sin(S(.74, .9) * Math.PI);
    if (s.speed < 1) { r.body.rotation.y = -1.05 * on; r.spun = 1; } r.torso.rotation.y = L(r.torso.rotation.y, -.75, t); r.head.rotation.set(L(r.head.rotation.x, -.3 * S(.3, .48) * (1 - S(.56, .66)) - gulp * .25, on), L(r.head.rotation.y, -.85, t), Math.sin(q * 60) * .05 * S(.58, .62) * on);
    MOUTH.set(0, .043, .2 - .035 * S(.42, .5)).applyEuler(r.head.rotation).add(r.head.position); MOUTH.lerpVectors(POCKET, MOUTH, up); reach(r.aL, MOUTH, 1, on * (1 - S(.6, .78)));
  }
  if (s.ear > 0) { // two fingers on the thing in his left ear, elbow out, head bent towards it
    const q = s.ear; r.head.rotation.z = L(r.head.rotation.z, -.13, q); r.head.rotation.y = L(r.head.rotation.y, .1, q); EAR.set(.215 - .022 * (s.press || 0), .1, .03).applyEuler(r.head.rotation).add(r.head.position); reach(r.aL, EAR, 1, q);
  }
  if (leapt) { // the leap with the blow in it: arched back with the knee up, hanging, and then everything folds forward
    const q = s.air.q, S = t => (t = Math.min(1, Math.max(0, t))) * t * (3 - 2 * t), up = S(q / .42), e = S((q - .62) / .34), f = Math.min(1, s.dt * 24), ax = L(-1.1 - 2 * up, -.6, e); st(r.torso, L(-.34 * up, .62, e), L(-.3 * up, .12, e) * m, 0, f); st(r.head, L(.22 * up, -.35, e), 0, 0, f); st(A, ax, 0, L(-.3, .12, e) * m, f); st(A.f, L(-.95 * up, -.05, e), 0, 0, f); st(B, gunny ? L(-1.2 * up, .7, e) : ax, 0, (gunny ? .55 : L(.45, -.3, e)) * m, f); st(B.f, L(-1.05 * up, -.2, e), 0, 0, f); st(r.lL, L(-1.35 * up, -.75, e), 0, 0, f); st(r.lL.f, L(1.5 * up, .55, e), 0, 0, f); st(r.lR, L(.55 * up, .45, e), 0, 0, f); st(r.lR.f, L(1.1 * up, .5, e), 0, 0, f); r.body.rotation.x = L(r.body.rotation.x, .1, f);
  }
  { const low = s.roll || dv || s.ev || r.dodged ? above(r, s.hop || 0) : 0; r.up = s.dead ? 0 : Math.max(low, L(r.up || 0, low, k)); if (r.up < .002) r.up = 0; r.body.position.y += r.up; }
  if (s.dead) { r.root.rotation.x = -s.dead * 1.5; r.body.position.y = L(.95, .8, s.dead); r.aR.rotation.z = -s.dead * 1.3; r.aL.rotation.z = s.dead * 1.3; } else r.root.rotation.x = 0;
}
