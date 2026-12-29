// The one in blue: hip hop, in a track suit with wide trousers, a bucket hat and gold round his neck. His head is drawn like those of the dead (penHead in drawn.js), but he is alive.
import * as THREE from 'three';
const c = h => new THREE.Color(h).toArray(), N = [0, 0, 0], GOLD = '#e8b430', DEEP = '#a87414';
// thick links round the neck and a medal on the chest with a V for Vällingby
const kedja = (b, w = .13, drop = .21, r = .05) => {
  const at = a => { const x = Math.cos(a) * w, q = Math.sin(a), k = Math.min(1, q / .3); return [x, .628 - Math.max(0, q - .25) / .75 * (drop + .02), .13 + k * .148 - Math.abs(x) * .32 * k]; }; /* over the edge of the chest first, and then down */ for (let i = 0; i < 27; i++) { const u = i / 26, a = Math.PI * (u - Math.sin(u * Math.PI * 2) * .115), /* closer together where it goes over the edge */ [x, y, z] = at(a), [X, Y] = at(a + .05); b.box(x, y, z, .036, .021, .022, 0, c(i % 2 ? GOLD : DEEP), 1, 0, Math.atan2(Y - y, X - x)); }
  const y = .605 - drop - r * .9; b.cyl(0, y, .272, r, r, .02, 12, c(GOLD), Math.PI / 2); b.cyl(0, y, .28, r * .8, r * .8, .012, 12, c(DEEP), Math.PI / 2); for (const s of [-1, 1]) b.box(s * r * .24, y, .29, r * .22, r * 1.15, .01, 0, c('#ffe08a'), 1, 0, -s * .38);
};
// wide trousers that fold over the shoes
const vida = (r, part, col, fold) => { for (const l of [r.lR, r.lL]) { part(l, ...N, b => b.cyl(0, -.24, 0, .135, .125, .46, 8, c(col))); part(l.f, ...N, b => { b.cyl(0, -.19, .005, .122, .128, .4, 8, c(col)); b.cyl(0, -.385, .012, .132, .118, .05, 8, c(fold)); b.cyl(0, -.32, .008, .13, .124, .03, 8, c(fold)); }); } };
const skor = (r, part, sole, mark) => { for (const [l, s] of [[r.lR, -1], [r.lL, 1]]) part(l.f, ...N, b => { b.box(0, -.485, .065, .175, .04, .335, 0, c(sole)); b.box(0, -.4, .0, .162, .1, .16, 0, c(mark)); b.box(0, -.4, .125, .1, .03, .07, 0, c(mark), 1, .4); }); };
export const HJALTE = { col: { coat: '#2450d8', pants: '#1b2f86', shirt: '#f0f0ec', belt: '#16328c', metal: GOLD, skin: '#b98560', hair: '#1c120c', hat: '#f0f0ec', stripe: '#ffffff', boots: '#f4f4f0', lace: '#2450d8' }, ritad: 1, track: 1, hands: 1, skagg: 1,
    mer: (r, part) => { vida(r, part, '#1b2f86', '#142466'); skor(r, part, '#ffffff', '#2450d8'); part(r.torso, ...N, b => kedja(b)); part(r.head, ...N, b => { b.cyl(0, .258, -.005, .172, .255, .085, 12, c('#f0f0ec')); b.cyl(0, .3, -.005, .168, .174, .035, 12, c('#2450d8')); b.cyl(0, .362, -.005, .138, .166, .1, 12, c('#f0f0ec')); b.cyl(0, .217, -.005, .256, .258, .01, 12, c('#c8ccd4')); }); }
};
