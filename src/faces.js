// Faces that move far too much: a mouth with teeth, a tongue that is longer than it should be, and eyes with a will of their own.
import * as THREE from 'three';
const TEETH = [.95, .93, .84], TONGUE = [.95, .22, .32], DARK = [.09, .01, .02], sin = Math.sin, cos = Math.cos, abs = Math.abs, L = (a, b, k) => a + (b - a) * k;
const ball = (b, x, y, z, rx, ry, rz, c, n = 1) => b.geom(new THREE.IcosahedronGeometry(1, n).scale(rx, ry, rz).translate(x, y, z), null, c);
export function addFace(r, part, { y, z, ex, ey, ez, lips, neck, trunk }) {
  if (trunk) r.neck = part(trunk, 0, .72, 0, b => b.cyl(0, -.055, 0, .058, .068, .33, 9, neck)); else part(r.head, 0, 0, 0, b => b.cyl(0, -.1, 0, .06, .068, .24, 9, neck)); /* trunk: it sits in the chest and reaches up into the head, so that a head that leans or shoots up never pulls it out of the collar */
  r.mouth = part(r.head, 0, y, z, b => { ball(b, 0, 0, 0, .052, .042, .012, DARK, 2); b.geom(new THREE.TorusGeometry(.05, .011, 6, 16).scale(1, .82, 1), null, lips); for (let i = 0; i < 6; i++) b.box((i - 2.5) * .0145, .024 - abs(i - 2.5) * .003, .012, .0125, .019, .008, 0, TEETH); for (let i = 0; i < 5; i++) b.box((i - 2) * .0145, -.026 + abs(i - 2) * .003, .011, .0115, .014, .008, 0, TEETH); });
  r.tongue = part(r.head, 0, y - .006, z + .004, b => { b.box(0, 0, .045, .05, .015, .1, 0, TONGUE); b.box(0, .007, .045, .005, .002, .09, 0, [.6, .1, .18]); }); r.tongue.f = part(r.tongue, 0, 0, .09, b => { b.box(0, 0, .035, .048, .014, .08, 0, TONGUE); ball(b, 0, 0, .075, .024, .0075, .028, TONGUE); b.box(0, .007, .03, .005, .002, .06, 0, [.6, .1, .18]); });
  const eye = s => part(r.head, s * ex, ey, ez, b => { ball(b, 0, 0, 0, .024, .02, .016, [.96, .96, .92], 2); ball(b, 0, 0, .0135, .0105, .012, .006, [.04, .025, .025]); }); r.eR = eye(-1); r.eL = eye(1);
  r.mouth.scale.setScalar(.01); r.tongue.scale.setScalar(.01);
}
// s.say: moving the mouth in earnest. s.gurn: pulling faces, number s.mug
export function moveFace(r, s) {
  let say = s.say || 0, gurn = s.gurn || 0, on = Math.min(1, say + gurn);
  // the one you are has a face too: four seconds in thirteen the mouth is let loose, by turns hanging open, pulling a face and mumbling. gap 2 is for the photographer: open all the time
  if (r.gap) { r.gn = (r.gn || 0) + s.dt; const u = r.gn % 13 - 9, n = Math.floor(r.gn / 13), k = r.gap > 1 ? 1 : u > 0 ? Math.min(1, u * 5, (4 - u) * 5) : 0; r.gk = k; if (k && r.gap < 2 && n % 4 && on < .05 && !s.eat) { r.gk = 0; on = k; if (n % 4 === 2) say = k; else { gurn = k; s = { ...s, mug: n * 3 % 7 }; } } }
  if (on < .01 && !r.gk) { if (r.fon) { r.fon = 0; r.mouth.scale.setScalar(.01); r.tongue.scale.setScalar(.01); r.head.position.y = .72; for (const e of [r.eR, r.eL]) { e.scale.setScalar(1); e.rotation.set(0, 0, 0); } } return; }
  const t = r.ft = (r.ft || 0) + s.dt, q = Math.min(1, s.dt * 13), o = r.fs ||= { open: 0, w: 1, len: 0, ty: 0, tx: 0, cross: 0, big: 1, up: 0, tilt: 0, turn: 0, neck: 0 }; r.fon = 1;
  let open = .2 + .85 * abs(sin(t * 11) * sin(t * 3.7 + 1)), w = .95 + sin(t * 5.3) * .25, len = 0, ty = 0, tx = .2, cross = 0, big = 1, up = 0, tilt = 0, turn = 0, neck = 0;
  if (r.gk && on < .05) { const v = Math.min(1, (s.speed || 0) / 6); open = 1.02 + .05 * sin(t * 1.9) + v * .08; w = 1.4; len = .31 + .03 * sin(t * 1.3) + v * .06; tx = .95 - v * .35 + v * .3 * cos(r.ph * 2); ty = .22 * sin(t * .8) * (1 - v) + v * .55 * sin(r.ph); } // all his teeth, and a bit of tongue that hangs out and flaps when he runs
  else if (s.eat) { if (s.eat < .52) { open = 1.7; w = 1.2; len = s.eat > .2 ? .7 : 0; ty = 0; tx = .25; big = 1.5; } else { open = .3 + .45 * abs(sin(t * 16)); w = 1.1 + .35 * sin(t * 16); tx = 0; big = s.eat > .74 ? 1.45 : .8; } } // wide open, then chewing
  else if (gurn > say) { // mostly a short, busy tongue; only now and then does it come all the way out
    const far = s.long || sin(t * .43 + (s.mug || 0) * 1.7) > .9 ? 1 : 0; switch (s.mug % 7) {
    case 0: open = .75; w = 1.65; big = 1.5; tilt = .3 * sin(t * 2.2); neck = .05; break; // all the teeth at once
    case 1: open = .8; len = far ? 1.3 : .5 + .15 * sin(t * 9); ty = sin(t * 14) * .6; tx = .15 + .3 * sin(t * 7); cross = .55; big = 1.25; break; // tongue out, cross-eyed
    case 2: open = .85; w = 1.2; len = far ? 1.1 : .5; ty = sin(t * 5) * 1.25; tx = cos(t * 5) * 1.1; up = sin(t * 5) * .5; turn = sin(t * 5) * .15; break; // licking round the lips
    case 3: open = .35 + .3 * sin(t * 9); w = 1 + .45 * sin(t * 4.5); tilt = sin(t * 4.5) * .2; big = .75; break; // chewing something that is not there
    case 4: open = 1.7; w = .95; big = 1.7; neck = .13; turn = sin(t * 26) * .09; break; // a scream without sound
    case 5: open = .7; w = 1.25; len = s.long ? 1.9 : far ? 1.4 : .45 + .2 * abs(sin(t * 8)); tx = s.long || far ? .95 + sin(t * 3) * .15 : .5 * sin(t * 8); ty = sin(t * (s.long || far ? 3 : 6)) * .45; up = .5; tilt = -.35; break; // babbling with the tongue; sometimes it simply hangs there
    default: open = .7; w = 1.5; len = abs(sin(t * 7)) * (far ? 1.2 : .55); tx = .1; big = 1.3; cross = -.4; neck = .1 * abs(sin(t * 7)); // lizard
  } } else { const lift = sin(t * 11) * sin(t * 3.7 + 1); len = .18 + .3 * abs(lift); tx = -.5 * lift + .1; ty = sin(t * 6.1) * .45; } // talking: the tongue works along with the words, up against the teeth and down again
  for (const [k, v] of Object.entries({ open, w, len, ty, tx, cross, big, up, tilt, turn, neck })) o[k] = L(o[k], v, k === 'open' || k === 'len' ? Math.min(1, q * 1.6) : q);
  const a = Math.max(r.gk || 0, Math.min(1, on * 1.3)), show = Math.max(.01, Math.min(1, o.open * 3) * a); r.mouth.scale.set(Math.max(.01, o.w * show), Math.max(.01, o.open * a), show); const l = Math.min(.7, o.len * .5) * a; r.tongue.scale.set(Math.max(.01, Math.min(1, l * 3)), Math.max(.01, Math.min(1, l * 3)), Math.max(.01, l)); r.tongue.rotation.set(o.tx * .45, o.ty * .5, 0); r.tongue.f.rotation.set(o.tx * .8, o.ty * .8, 0);
  const e = 1 + (o.big - 1) * a; r.eR.scale.setScalar(e); r.eL.scale.setScalar(e); r.eR.rotation.set(-o.up * a, o.cross * a, 0); r.eL.rotation.set(o.up * a * (s.mug % 2 ? 1 : -1), -o.cross * a, 0); r.head.position.y = .72 + o.neck * a; const tz = o.tilt * a * (r.neck ? .8 : .5), ty_ = o.turn * a; r.head.rotation.z += tz; r.head.rotation.y += ty_; if (r.neck) { r.fz = tz; r.fy = ty_; } /* taken off again before the next picture (animate), or it would pile up until the head lay on the shoulder */
}
