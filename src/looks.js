// Seven more ways to look for the ordinary dead, and seven more walks. Each one has something of its own on him (mer), a build and a way to move.
// sjuk: from Läkarhuset, in a gown. brev: with the post still in his bag. rock: leather and long hair. student: he had just got his white cap. bagare: big, with a tall hat. morgon: went down for the paper in his dressing gown. fan: on his way to the match.
import * as THREE from 'three';
const c = h => new THREE.Color(h).toArray(), N = [0, 0, 0];
export const LOOKS = {
  sjuk: { col: { coat: '#b4d2d6', pants: '#b4d2d6', shirt: '#b4d2d6', belt: '#9cc0c6', metal: '#9cc0c6', skin: '#e0b494', hair: '#8a7a68', boots: '#c8b49a' }, kjol: 1, bare: 1, thin: .8,
    mer: (r, part) => { part(r.head, ...N, b => { b.cyl(0, .245, -.01, .152, .15, .075, 9, c('#e8e4d6'), .12); b.box(.07, .25, .125, .07, .05, .02, 0, c('#8a1c18')); }); part(r.aL.f, ...N, b => { b.box(0, -.26, 0, .16, .045, .15, 0, c('#f0f0ea')); b.cyl(.09, -.12, .02, .008, .008, .34, 5, c('#a8c8d8'), 0, 0, .2); }); } },
  brev: { col: { coat: '#1f5fae', pants: '#1c2a48', shirt: '#1f5fae', belt: '#16203a', metal: '#888', skin: '#c99a78', hair: '#3a2414', boots: '#1a1a1c', hat: '#1f5fae', stripe: '#f0c81e' }, reflex: 1, hat: 'skärm', thin: .94,
    mer: (r, part) => { part(r.body, -.34, .02, -.02, b => { b.box(0, -.02, 0, .17, .34, .44, 0, c('#f0c81e')); b.box(-.01, .12, 0, .19, .12, .46, 0, c('#c89a10')); for (let i = 0; i < 4; i++) b.box(0, .2 + i % 2 * .03, -.14 + i * .09, .13, .14, .012, .2 - i * .12, c('#f2efe4')); }); part(r.torso, ...N, b => b.box(0, .32, .25, .06, .82, .02, 0, c('#c89a10'), 1, 0, .72)); } },
  rock: { col: { coat: '#1c1c22', pants: '#3a4a68', shirt: '#7a1c1c', belt: '#0c0c10', metal: '#c8ccd4', skin: '#d8ac8c', hair: '#3a1f12', boots: '#101014' }, lang: 1, chain: 1, thin: .98, scale: 1.07,
    mer: (r, part) => { part(r.torso, ...N, b => { b.box(0, .36, -.255, .34, .3, .02, 0, c('#c8bca0')); b.box(0, .36, -.268, .17, .17, .012, .0, c('#8a1c18'), 1, 0, .78); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.cyl(s * (.2 + i * .06), .63, .02, .001, .022, .06, 5, c('#d8dce4')); }); part(r.head, ...N, b => { for (const s of [-1, 1]) b.box(s * .13, -.12, .05, .06, .34, .1, 0, c('#3a1f12'), 1, 0, s * .1); }); } },
  student: { col: { coat: '#1b2236', pants: '#1b2236', shirt: '#eceae2', belt: '#101422', metal: '#1b2236', skin: '#e0b494', hair: '#b8843c', boots: '#121214', tie: '#a01c2c' }, tie: 1, thin: .84,
    mer: (r, part) => { part(r.head, ...N, b => { b.cyl(0, .275, 0, .155, .15, .05, 12, c('#14161c')); b.cyl(0, .325, -.01, .2, .16, .07, 12, c('#f4f2ea')); b.box(0, .26, .185, .2, .02, .12, 0, c('#0c0c10'), 1, .25); b.box(0, .285, .155, .035, .04, .012, 0, c('#f0c81e')); }); part(r.torso, ...N, b => { for (const s of [-1, 1]) { b.box(s * .08, .42, .25, .03, .36, .012, 0, c('#1f5fae'), 1, 0, s * .22); b.box(s * .055, .42, .252, .016, .36, .012, 0, c('#f0c81e'), 1, 0, s * .22); } for (let i = 0; i < 3; i++) b.geom(new THREE.IcosahedronGeometry(.045, 0).translate(-.04 + i * .04, .24 - i % 2 * .04, .27), null, c(['#c43a5a', '#e8d040', '#d86aa0'][i])); }); } },
  bagare: { col: { coat: '#e6e2d6', pants: '#5a6270', shirt: '#e6e2d6', belt: '#d0cabc', metal: '#d0cabc', skin: '#d8ac8c', hair: '#2a1a10', boots: '#e0e0da', apron: '#c8503a' }, apron: 1, thin: 1.34,
    mer: (r, part) => { part(r.head, ...N, b => { b.cyl(0, .29, 0, .145, .14, .1, 10, c('#f0ede2')); b.geom(new THREE.IcosahedronGeometry(.2, 1).scale(1, .72, 1).translate(.02, .43, -.02), null, c('#f4f1e8')); }); part(r.torso, ...N, b => { b.geom(new THREE.IcosahedronGeometry(.29, 1).scale(1, .82, .72).translate(0, .13, .14), null, c('#c8503a')); b.box(-.08, .2, .345, .14, .05, .012, 0, c('#f0ede2'), 1, 0, .4); }); } },
  morgon: { col: { coat: '#7a2436', pants: '#a8bcd8', shirt: '#a8bcd8', belt: '#5a1826', metal: '#5a1826', skin: '#dcb298', hair: '#b8b4ac', boots: '#8a6a44' }, tails: 1, thin: 1.02, scale: .97,
    mer: (r, part) => { part(r.torso, ...N, b => { for (const s of [-1, 1]) b.box(s * .11, .36, .255, .07, .46, .03, 0, c('#c8a06a'), 1, 0, s * .16); }); part(r.body, ...N, b => { b.box(.09, -.1, .16, .045, .3, .02, 0, c('#c8a06a'), 1, 0, .1); b.box(.03, -.12, .16, .045, .34, .02, 0, c('#c8a06a'), 1, 0, -.12); }); part(r.aL, ...N, b => b.cyl(.01, -.2, .12, .045, .045, .34, 8, c('#d8d4c4'), Math.PI / 2)); } },
  fan: { col: { coat: '#e8e6dc', pants: '#2c3c5c', shirt: '#1f8a4c', belt: '#1c1c20', metal: '#888', skin: '#e0b494', hair: '#c88a3c', boots: '#e8e8e0', hat: '#1f8a4c', scarf: '#1f8a4c' }, scarf: 1, hat: 'luva', thin: 1.14, scale: 1.02,
    mer: (r, part) => { part(r.torso, ...N, b => { for (let i = 0; i < 3; i++) b.box(.12 + i * .006, .54 - i * .11, .225, .14, .05, .02, 0, c('#f2f0e6'), 1, .1, .2); for (const s of [-1, 1]) b.box(s * .16, .33, .24, .05, .5, .012, 0, c('#1f8a4c')); }); part(r.head, ...N, b => b.geom(new THREE.IcosahedronGeometry(.055, 1).translate(.01, .49, -.05), null, c('#f2f0e6'))); } }
};
// how fast, and how they walk
export const PACE = { sjuk: .8, brev: 1.25, rock: 1.1, student: 1.4, bagare: .82, morgon: .9, fan: 1.15 };
const OWN = { sjuk: 'hang', brev: 'halt', rock: 'bojd', student: 'en', bagare: 'vagg', morgon: 'hang', fan: 'sned' }, REST = [0, 'halt', 0, 'hang', 'en', 0, 'sned', 'bojd'];
export const gait = (look, id = '') => { if (OWN[look]) return OWN[look]; let h = 7; for (const q of id) h = (h * 31 + q.charCodeAt(0)) % 9973; return REST[h % 8] || null; };
// what the walk adds to the ordinary one: [right thigh, left thigh, dip, body forward, body to the side, twist, head side, right arm, left arm, right elbow, left elbow]. sw: where in the step, -1 to 1. mv: 0 still, 1 walking
export function walk(g, sw, ph, mv) {
  if (g === 'halt') return [-.4 * sw * .5 * mv, .1 * sw * mv, -.1 * Math.max(0, sw) * mv, .05, .16 * Math.max(0, sw) * mv + .05, 0, -.12, .75, .15, -.1, 0]; // one leg does not want to
  if (g === 'hang') return [0, 0, -.02, .02, .05 * sw * mv, .06 * sw, .3 * Math.sin(ph * .3), .98 - .35 * sw * mv, .78 + .35 * sw * mv, .25, .25]; // the arms only follow along
  if (g === 'en') return [0, 0, 0, .04, -.1, -.22, .16, -.5, .85, .3, .2]; // reaches with one hand
  if (g === 'sned') return [0, 0, -.02, 0, .2, .1, .36, .2, .7, 0, -.4]; // everything hangs to one side
  if (g === 'bojd') return [0, 0, -.09, .46, .04 * sw, .16 * sw * mv, 0, .55 - .25 * sw * mv, .35 + .25 * sw * mv, .1, .1]; // bent nearly double
  if (g === 'vagg') return [.12 * sw * mv, -.12 * sw * mv, 0, -.24, .17 * sw * mv, .1 * sw, -.12 * sw * mv, .5, .3, -.25, -.25]; // from one foot to the other
  return null;
}
