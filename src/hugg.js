// How his own blows look. What they do is the same as ever, but every row he begins is another one than the last two, and each thing he fights with has rows of its own.
// Each blow is two poses, wound up and followed through, drawn for the right hand: chest x y z, arm x z, forearm, the other arm x z, forearm, the front leg and its knee, the back leg and its knee. A third pose is one it passes on the way. m turns it round for the left hand.
const B0 = [.35, .6, -.7], HUGG = {
  upp: [[.38, -.7, .14, -.05, -1, -.3, ...B0, -.55, .8, .2, .85], [-.18, .6, -.12, -2.6, .5, -.08, .5, .75, -.5, -.15, .2, .3, .3]], // from down by the hip and up past his ear
  ned: [[-.12, .7, .05, -2.75, .75, -1.1, -.4, .5, -.8, .05, .15, -.1, .3], [.42, -.6, -.14, -.4, -.8, -.02, .5, .8, -.4, -.75, .7, .3, .5]], // from the far shoulder down and out
  kap: [[-.14, -.75, -.05, -2.7, -.65, -.95, -.5, .5, -.9, .1, .15, -.15, .3], [.45, .65, .14, -.42, .85, -.02, .45, .7, -.6, -.7, .65, .35, .4]], // from the near shoulder down and across
  bak: [[.08, .95, .05, -1.45, 1.35, -1.35, .2, .4, -.6, -.2, .4, .1, .4], [.08, -.8, -.05, -1.52, -1.35, -.04, .5, 1, -.4, -.45, .4, .3, .3]], // the back of the hand first
  hugg: [[-.04, -.8, 0, .4, -.18, -2, -.8, .2, -.6, .05, .4, -.1, .5], [.3, .7, 0, -1.5, .22, -.02, .55, .45, -.5, -.85, .6, .6, .1]], // the end of it, straight out
  klyv: [[-.38, -.08, 0, -3.05, .3, -.75, -3, -.3, -.75, -.35, .8, .25, .3], [.72, .08, 0, -.5, .2, -.02, -.5, -.2, -.1, -1.05, 1.2, .3, 1]], // both hands, and the knees go with it
  runt: [[.12, -.95, 0, -1.3, -1.5, -.15, .3, .6, -.6, -.3, .5, .3, .5], [.16, .85, 0, -1.38, 1.05, -.05, .5, .9, -.5, -.35, .5, .3, .5]], // round once, the arm last
  virvel: [[.1, .95, .05, -1.4, 1.4, -1, .3, .5, -.6, -.2, .4, .2, .4], [.12, -.85, 0, -1.5, -1.4, -.03, .5, 1, -.4, -.5, .6, .35, .4]], // round the other way, the back of the hand last
  bas: [[-.05, -.95, .06, -1.55, -1.2, -1.5, -1.35, -1.5, -.9, -.45, .5, .15, .3], [.18, .95, -.08, -1.55, 1.15, -.1, -1.4, .75, -.3, -.55, .5, .45, .5]], // as if there were a ball
  flik: [[.3, .75, .1, -.3, .95, -.5, .4, .5, -.6, -.35, .6, .2, .5], [-.15, -.75, .1, -2.5, -.75, -.1, .4, .9, -.5, -.2, .2, .35, .3]], // from the far hip up and out
  sving: [[.5, -.85, .05, -.75, -1.35, -.3, -.5, .7, -.6, -.5, .9, .3, .9], [.5, .85, -.05, -.8, 1.15, -.05, .6, .9, -.4, -.7, 1.1, .4, .8]], // at the shins
  hjul: [[.3, -.5, .1, .4, -.7, -.2, -.5, .5, -.8, .05, .3, .1, .4], [.7, .35, -.1, -.45, .55, -.02, .5, .8, -.4, -1, 1.15, .35, .9], [-.28, -.3, 0, -3.1, -.3, -.7, -.2, .7, -.7, -.2, .3, .2, .3]], // from behind, all the way over the top
  golf: [[.2, -.9, .05, -2.5, -.7, -.8, -2.4, -1.1, -.9, 0, .15, -.1, .25], [-.1, .95, -.1, -2.6, .75, -.5, -2.5, .4, -.7, -.2, .15, .45, .5], [.5, .1, 0, -.35, 0, 0, -.35, -.5, -.1, -.15, .35, .05, .35]], // down past his feet and up over the far shoulder
  skopa: [[.55, -.55, .1, .75, -.5, -.35, .35, .5, -.5, -.7, 1.1, .2, .9], [-.32, .4, -.06, -2.8, .3, -.1, .6, .7, -.5, -.25, .1, .4, .3]], // dug up out of the ground
  lans: [[.05, -.95, 0, .65, -.25, -2.1, -1.2, .1, -.3, .15, .5, -.2, .6], [.42, .85, 0, -1.92, .25, 0, .75, .35, -.2, -1.25, 1.05, .85, .15]], // a long step and all of the arm
  skar: [[.1, -.55, .03, -1.5, -1, -1.5, -.7, .3, -1.2, -.3, .45, .2, .4], [.2, .5, -.03, -1.45, 1, -.3, .2, .5, -1, -.45, .5, .3, .4]], // a short cut across
  skarb: [[.15, .55, -.03, -1.45, 1.3, -1.5, .2, .4, -1, -.4, .5, .3, .4], [.15, -.5, .03, -1.5, -1.05, -.1, -.6, .4, -1.2, -.3, .45, .2, .4]], // and back again
  stick: [[.3, -.65, .05, .35, -.2, -1.6, -.9, .3, -1, -.3, .6, .1, .6], [.1, .6, 0, -1.35, .25, -.55, -.4, .5, -1.2, -.55, .6, .45, .3]], // in under the ribs
  hack: [[-.25, -.45, -.05, -2.9, -.2, -1.5, -.8, .4, -.9, -.1, .2, .1, .3], [.55, .35, .05, -.95, .3, -.25, .5, .5, -.7, -.6, .7, .4, .5]] // from above, as with an ice pick
};
// Each thing is used for what it is: a knife cuts and stabs, an axe falls, a shovel digs and a golf club swings. Three blows to a row, the last one the heaviest.
export const rows = {
  bat: [['upp', 'ned', 'bas'], ['bak', 'hugg', 'klyv'], ['kap', 'flik', 'runt'], ['bas', 'bak', 'klyv'], ['sving', 'upp', 'klyv'], ['ned', 'flik', 'virvel'], ['golf', 'kap', 'bas'], ['hugg', 'bas', 'runt']],
  klubba: [['golf', 'ned', 'runt'], ['kap', 'bak', 'golf'], ['sving', 'golf', 'klyv'], ['flik', 'kap', 'virvel'], ['golf', 'bak', 'bas'], ['upp', 'ned', 'bas']],
  kniv: [['skar', 'skarb', 'stick'], ['stick', 'hack', 'lans'], ['skarb', 'skar', 'hack'], ['hugg', 'skar', 'virvel'], ['skar', 'stick', 'lans'], ['flik', 'hack', 'lans'], ['skarb', 'stick', 'runt']],
  yxa: [['hjul', 'upp', 'klyv'], ['kap', 'flik', 'klyv'], ['ned', 'bak', 'hjul'], ['sving', 'upp', 'klyv'], ['bak', 'kap', 'runt'], ['upp', 'hjul', 'bas']],
  skyffel: [['skopa', 'ned', 'klyv'], ['lans', 'bas', 'skopa'], ['sving', 'skopa', 'klyv'], ['kap', 'bak', 'lans'], ['bas', 'flik', 'runt'], ['lans', 'skopa', 'virvel']]
};
// after a perfect parry (null: the old one from the hip), and on the run: from the near side, from the far side
const HEAVY = [null, 'klyv', 'hjul', 'bas', 'golf', 'runt'], RUN = [['kap', 'bas', 'skar', 'sving'], ['ned', 'bak', 'flik', 'skarb']], TWO = new Set(['klyv', 'bas', 'golf']), SPIN = { runt: 1, virvel: -1 };
export const hugger = k => !!HUGG[k], rund = k => SPIN[k] || 0, far = k => k === 'lans' ? 4.6 : 3;
let row = null, was = null, wob = [0, 0, 0]; const old = {};
const some = (l, k) => { let i; do i = Math.random() * l.length | 0; while (l.length > 1 && i === old[k]); old[k] = i; return l[i]; }, loose = () => { wob = wob.map(() => Math.random() * 2 - 1); }; // never quite the same twice
// n: which blow in the row. The first one decides what the others are
export function look(n, kind = 'bat') { loose(); if (n === 1 || !row) { const l = rows[kind], q = l.filter(r => r !== row && r !== was); was = row; row = q[Math.random() * q.length | 0]; } return row[n - 1]; }
export const heavy = () => { loose(); return some(HEAVY, 'h'); }, running = far => { loose(); return some(RUN[+far], 'r' + +far); };
// which way it goes through whoever is hit, for his body to answer: to the side, and up or down
export const path = k => { const M = HUGG[k]; if (!M) return null; const [w, h, m = w] = M, u = m[3] - h[3]; return { side: Math.sign(h[1] - w[1]), up: Math.abs(u) > .9 ? Math.sign(u) : 0 }; };
const L = (a, b, t) => a + (b - a) * t, C = t => Math.max(0, Math.min(1, t)), S = t => (t = C(t)) * t * (3 - 2 * t);
// every blow is drawn to land at .28 of the way. at: when this one does
// One with some weight in it (at later than .3) is slow until he is wound up, at .14, and stays there for a moment, and then it goes twice as fast as it otherwise would
export const beatAt = (q, at, even) => { if (q >= at) return .28 + (q - at) * .72 / (1 - at); if (at < .3 || even) /* round once: at one pace, or the turn is over before anybody has seen it */ return q * .28 / at; const u = q / at; return u < .5 ? .28 * u : u < .7 ? .14 + (u - .5) * .05 : .15 + (u - .7) * .13 / .3; };
// By .28 the arm is two thirds through, and it is quickest just there. The feet go first, then the hips and the chest, then the arm and last the hand, as in a whip; afterwards he gives way a little.
// on: the next blow is already asked for, so he goes straight over into it. run: his legs are busy running
export function hugg(r, k, q, m, dt, gunny, lean, { at = .28, on = false, run = false } = {}) {
  q = beatAt(q, at, SPIN[k]); r.on = L(r.on || 0, on && q > .4 ? .8 : 0, Math.min(1, dt * 20));
  const [w, h, mid] = HUGG[k], up = S(q / .15), E = o => 1 - (1 - C((q - .14 - o) / .32)) ** 2.6, eF = E(-.05), eT = E(-.025), eA = E(0), eH = E(.02), out = L(1 - S((q - .68) / .32), 1, r.on), give = 1 - .13 * S((q - .44) / .2), big = at > .3 ? 1.16 : 1, /* more of his body behind it */ f = Math.min(1, dt * 38), [A, B, FL, BL] = m < 0 ? [r.aL, r.aR, r.lR, r.lL] : [r.aR, r.aL, r.lL, r.lR];
  const P = (i, e) => mid ? e < .45 ? L(w[i] * up, mid[i], e / .45) : L(mid[i], h[i], (e - .45) / .55) : L(w[i] * up, h[i], e), v = (i, e) => P(i, e) * out * (i < 3 ? give : 1), st = (o, x, y = 0, z = 0) => { o.rotation.x = L(o.rotation.x, x, f); o.rotation.y = L(o.rotation.y, y, f); o.rotation.z = L(o.rotation.z, z, f); }, two = TWO.has(k), o = up * out;
  st(r.torso, v(0, eT) * big + lean, v(1, eT) * big * m, (v(2, eT) + wob[0] * .09 * o) * m); st(r.head, -v(0, eT) * .6, -v(1, eT) * .62 * m, 0); st(A, v(3, eA) - .2 * (1 - out) + wob[1] * .1 * o, 0, (v(4, eA) + wob[2] * .1 * o) * m); st(A.f, v(5, eH));
  if (gunny && two) { st(B, L(-.35 * up, .75, eA) * out, 0, m * (.25 + .4 * eA) * out); st(B.f, -.5); } /* the gun is in that hand: it swings back instead */ else { st(B, v(6, eA), 0, v(7, eA) * m); st(B.f, v(8, eH)); }
  if (run) return; st(FL, v(9, eF)); st(FL.f, v(10, eF)); st(BL, v(11, eF)); st(BL.f, v(12, eF));
  const foot = Math.max(...[FL, BL].map(l => Math.cos(l.rotation.x) + Math.cos(l.rotation.x + l.f.rotation.x))) * .47 + .01; r.body.position.y = L(r.body.position.y, foot, Math.max(S(q / .2), Math.min(1, dt * 14))); if (q > .14 || foot - r.body.position.y < .07) r.body.position.y = Math.max(r.body.position.y, foot - .025); /* the feet stay out of the ground, but he does not jump up out of a duck */ // as high as his legs reach: one foot always stands on the ground
}
