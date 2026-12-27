// How his own blows look. What they do is the same as ever, but every row he begins is another one than the last: up from the hip and down over the shoulder, a backhand and a thrust, once round with the whole body, both hands from above.
// Each blow is two poses, wound up and followed through, drawn for the right hand: chest x y z, arm x z, forearm, the other arm x z, forearm, the front leg and its knee, the back leg and its knee, height. m turns it round for the left hand.
const B0 = [.35, .6, -.7], HUGG = {
  upp: [[.38, -.7, .14, -.05, -1, -.3, ...B0, -.55, .8, .2, .85, .8], [-.18, .6, -.12, -2.6, .5, -.08, .5, .75, -.5, -.15, .2, .3, .3, .97]], // from down by the hip and up past his ear
  ned: [[-.12, .7, .05, -2.75, .75, -1.1, -.4, .5, -.8, .05, .15, -.1, .3, .96], [.42, -.6, -.14, -.4, -.8, -.02, .5, .8, -.4, -.75, .7, .3, .5, .84]], // from the far shoulder down and out
  kap: [[-.14, -.75, -.05, -2.7, -.65, -.95, -.5, .5, -.9, .1, .15, -.15, .3, .96], [.45, .65, .14, -.42, .85, -.02, .45, .7, -.6, -.7, .65, .35, .4, .85]], // from the near shoulder down and across
  bak: [[.08, .95, .05, -1.45, 1.35, -1.35, .2, .4, -.6, -.2, .4, .1, .4, .9], [.08, -.8, -.05, -1.52, -1.35, -.04, .5, 1, -.4, -.45, .4, .3, .3, .9]], // the back of the hand first
  hugg: [[-.04, -.8, 0, .4, -.18, -2, -.8, .2, -.6, .05, .4, -.1, .5, .88], [.3, .7, 0, -1.5, .22, -.02, .55, .45, -.5, -.85, .6, .6, .1, .84]], // the end of it, straight out
  klyv: [[-.38, -.08, 0, -3.05, .3, -.75, -3, .3, -.75, -.35, .8, .25, .3, 1], [.72, .08, 0, -.5, .2, -.02, -.5, .2, -.1, -1.05, 1.2, .3, 1, .7]], // both hands, and the knees go with it
  runt: [[.12, -.95, 0, -1.3, -1.5, -.15, .3, .6, -.6, -.3, .5, .3, .5, .86], [.16, .85, 0, -1.38, 1.05, -.05, .5, .9, -.5, -.35, .5, .3, .5, .86]] // round once, the arm last
};
export const rows = [[null, null, null], ['upp', 'ned', 'runt'], ['bak', 'hugg', 'klyv'], ['kap', 'bak', 'upp'], ['hugg', 'kap', 'runt'], ['ned', 'upp', 'klyv']], hugger = k => !!HUGG[k], rund = k => k === 'runt';
let last = 0;
// n: which blow in the row. The first one decides what the others are
export function look(n) { if (n === 1) { let i; do i = Math.random() * rows.length | 0; while (i === last); last = i; } return rows[last][n - 1]; }
const L = (a, b, t) => a + (b - a) * t, S = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t);
// it lands at .28 of the way: by then the arm is two thirds through, and it is quickest just there
export function hugg(r, k, q, m, dt, gunny, lean) {
  const [w, h] = HUGG[k], up = S(q / .15), e = 1 - (1 - Math.max(0, Math.min(1, (q - .14) / .32))) ** 2.6, out = 1 - S((q - .68) / .32), f = Math.min(1, dt * 36), [A, B, FL, BL] = m < 0 ? [r.aL, r.aR, r.lR, r.lL] : [r.aR, r.aL, r.lL, r.lR], v = i => L(w[i] * up, h[i], e) * out, st = (o, x, y = 0, z = 0) => { o.rotation.x = L(o.rotation.x, x, f); o.rotation.y = L(o.rotation.y, y, f); o.rotation.z = L(o.rotation.z, z, f); };
  st(r.torso, v(0) + lean, v(1) * m, v(2) * m); st(r.head, -v(0) * .6, -v(1) * .62 * m, 0); st(A, v(3) - .2 * (1 - out), 0, v(4) * m); st(A.f, v(5)); if (!(gunny && k === 'klyv')) { st(B, v(6), 0, (k === 'klyv' ? -v(7) : v(7)) * m); st(B.f, v(8)); } else { st(B, .7 * e * out, 0, m * .5 * out); st(B.f, -.5); }
  st(FL, v(9)); st(FL.f, v(10)); st(BL, v(11)); st(BL.f, v(12)); r.body.position.y = L(r.body.position.y, L(.95, L(L(.95, w[13], up), h[13], e), out), f);
}
