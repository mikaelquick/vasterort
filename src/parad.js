// How he meets a blow from one of the great ones: it depends on where it comes from, so that you see that he has seen it.
// sida: straight down or a charge, a hop and a low slide out of the way, and it goes into the ground beside him. bort: from the side, knocked on past him. under: all the way round, down below it.
// ner: from underneath, pressed down. kors: everything else, on crossed forearms.
const WAY = { P: 'sida', T: 'sida', H: 'sida', W: 'under', A: 'ner', R: 'bort', C: 'bort', Q: 'bort', S: 'bort', K: 'bort', U: 'bort', E: 'bort' }, FROM = { K: -1, U: -1, E: -1 };
export const wayOf = e => e.leap ? 'kors' : WAY[e.mv?.[e.n]] || 'kors', fromOf = e => FROM[e.mv?.[e.n]] || 1; // 1: from his own left
export const SLID = 2.2; // how much ground it takes
export const glide = t => 8.2 * Math.exp(-t * 3.1), skip = t => t < .24 ? Math.sin(t / .24 * Math.PI) * .34 : 0; // the speed of the slide and the hop it begins with
// the blow he gives back follows from where he is: from down there at the knees, up under the chin, round with the turn he already has
export const BACK_ = { sida: 'lag', under: 'haka', ner: 'haka', bort: 'varv' };
const L = (a, b, t) => a + (b - a) * t;
// g: w how far in it he is, j the jolt, v how far he has followed the blow, x which side, t how long. reach and V come from characters.js
export function parad(r, g, reach, V) {
  const { w, j, st, x, v, t } = g, set = (o, a, b, c) => o.rotation.set(L(o.rotation.x, a, w), L(o.rotation.y, b, w), L(o.rotation.z, c, w)), leg = (l, a, b, c = 0) => { l.rotation.x = L(l.rotation.x, a, w); l.rotation.z = L(l.rotation.z, c, w); l.f.rotation.x = L(l.f.rotation.x, b, w); }, y = h => r.body.position.y = L(r.body.position.y, h, w), [near, far] = x > 0 ? [r.lL, r.lR] : [r.lR, r.lL]; let bx = 0, bz = 0;
  if (st === 'sida') { const h = Math.min(1, t / .2), low = h * h * (3 - 2 * h); y(L(.92, .5, low)); bz = x * L(-.22, .34, low); leg(near, L(-.9, -.25, low), L(1.3, .12, low), x * L(.15, 1.08, low)); leg(far, L(-.5, -1.35, low), L(1.4, 2.05, low), x * L(.05, .2, low)); set(r.torso, .3, -x * .45, -x * .22); set(r.head, -.12, x * .4, -x * .1);
    const [a, b, m] = x > 0 ? [r.aL, r.aR, 1] : [r.aR, r.aL, -1]; if (!g.gun) { a.rotation.set(L(a.rotation.x, -.75, w), 0, L(a.rotation.z, m * 1.15, w)); a.f.rotation.x = L(a.f.rotation.x, -.5, w); b.rotation.set(L(b.rotation.x, .35, w), 0, L(b.rotation.z, -m * L(.8, 1.25, low), w)); b.f.rotation.x = L(b.f.rotation.x, -.25, w); } }
  else if (st === 'bort') { y(.82 - .08 * j); bz = -x * .1 * v; set(r.torso, .16 - .1 * j, x * L(.5, -.75, v), 0); set(r.head, .05, x * L(.1, .45, v), 0); leg(near, L(-.6, -.2, v), L(.8, .6, v), x * .1); leg(far, L(.4, -.45, v), L(.4, .85, v), -x * .1); reach(r.aR, V.set(-.1 + x * L(.16, -.24, v), L(1.06, .86, v), L(.42, .38, v)), -1, w); reach(r.aL, V.set(.1 + x * L(.16, -.24, v), L(1.2, .98, v), L(.4, .4, v)), 1, w); }
  else if (st === 'under') { y(.44); bx = .1; bz = -x * .1; set(r.torso, .82, x * .35, 0); set(r.head, -.75, -x * .2, 0); leg(near, -1.5, 2.15, x * .16); leg(far, -.35, 1.95, -x * .3); reach(r.aR, V.set(-.34, .18, .3), -1, w); r.aL.rotation.set(L(r.aL.rotation.x, .75, w), 0, L(r.aL.rotation.z, .75, w)); r.aL.f.rotation.x = L(r.aL.f.rotation.x, -.3, w); }
  else { y(.76 + .1 * j); bx = .06 - .14 * j; set(r.torso, .5 - .3 * j, 0, 0); set(r.head, -.25, 0, 0); leg(r.lL, -.8, 1); leg(r.lR, .5, .5); reach(r.aR, V.set(.1, .6 + .1 * j, .44), -1, w); reach(r.aL, V.set(-.1, .6 + .1 * j, .36), 1, w); }
  r.body.rotation.x = bx * w; r.body.rotation.z = bz * w; r.dodged = 1; r.dx = bx * w; r.dz = bz * w;
}
