// Walk past one of the women by the lanterns and she always calls out where one of the bosses is that you have not beaten yet, and in what part of town. The game goes on meanwhile, nothing has to be pressed.
// Once each time you come by, and a new boss every time until all that are left have been told. With somebody after you she waits until it is calm.
import { G, P, W, enemies, ui, sfx_ as sfx } from './game.js';
import { FLAG, alla } from './igen.js';
import { mina } from './vem.js';
import { hush } from './gab.js';
const NEAR = 7.5, FAR = 13, FART = 4.2;
export const TIPS = {
  polis: ['Polisen går i centrum. Rusar han, kliv åt sidan.', 'Letar du bråk? Polisen är i centrum.', 'Polisen i centrum lever än. Pinsamt för dig.'],
  ra: ['Skogsrået bor i parken vid Soluret. Ta med ett bad.', 'Det luktar blöt hund från Soluret. Det är Skogsrået.', 'Gå till Soluret. Skogsrået saknar dig. Ingen annan gör det.'],
  chef: ['Chefen är nere på Coop. Han har kniv. Du har pyjamas.', 'Butikschefen står i mörkret på Coop. Ta med kvitto.', 'Coop har öppet. Chefen där vill stycka dig.'],
  vagnvakt: ['Vagnvakten är vid Lidl. Rör inte hans vagnar.', 'Hör du skramlet från Lidl? Det är Vagnvakten.', 'Vid Lidl står Vagnvakten. Han tar inte kort.'],
  styrelsen: ['Styrelsen sitter i en källare vid höghusen. Knacka hårt.', 'Höghusen har möte i källaren. Tre huvuden, ingen hjärna.', 'Styrelsen vid höghusen är kvar. Säg nej till allt.'],
  grannfru: ['Grannfrun bor nära Soluret. Trampa på gräset.', 'Nära Soluret bor Grannfrun. Hon har yxa och åsikter.', 'Grannfrun vid Soluret klipper allt. Snart dig.'],
  galt: ['Något stort bor på parkeringen vid bussarna. Titta uppåt.', 'Ett vildsvin har tagit parkeringen vid bussarna.', 'Parkeringen vid bussarna är gratis nu. Fråga vildsvinet.'],
  stins: ['Bara Stinsen är kvar. Han kommer till torget.', 'Gå till torget. Stinsen väntar, och han är aldrig sen.']
};
let c = null, at = -1, nu = null; const nr = {};
const left = () => { const q = G.S.q; return q.win && q.igen !== 2 ? [] : (q.ready && !q.igen) || alla() ? ['stins'] : FLAG.filter(k => !q[k]); };
// the next one that is left, in turn, and the next thing there is to say about him
export function bossTip() { const l = left(); if (!l.length) return null; const i = FLAG.indexOf(nu), k = l.find(k => FLAG.indexOf(k) > i) || l[0]; nu = k; nr[k] = ((nr[k] ?? -1) + 1) % TIPS[k].length; return TIPS[k][nr[k]]; }
const off = t => Math.hypot(t.x - P.p.x, t.z - P.p.z), end = () => { if (!c) return; c.n.gab = null; if (G.mode === 'play') ui.bubble(null); c = null; };
export const tyst = () => { c = null; at = -2; }; // another game: where he wakes up they have only just talked to him
export const tipsar = () => c;
export function updBosstips() {
  if (c) { const s = G.t - c.t, i = Math.floor(s * FART) + 1; if (G.mode !== 'play' || G.boss || P.dead || G.hunt || off(W.totems[at]) > 20 || s > c.w / FART + 2.2) return end(); if (i !== c.i && i <= c.w) { c.i = i; if (i % 2) sfx('tick'); } return ui.bubble(c.l, i); }
  if (G.mode !== 'play' || G.hunt || G.boss || P.dead || !W.totems) return; const k = W.totems.findIndex(t => off(t) < NEAR);
  if (at === -2) { at = W.totems.findIndex(t => off(t) < FAR); return; } if (at >= 0 && off(W.totems[at]) > FAR) at = -1; if (k < 0 || k === at || Math.abs(P.p.y - (W.totems[k].gy ?? P.p.y)) > 3) return;
  if (enemies.some(e => e.st !== 'dead' && e.st !== 'idle' && e.p.distanceTo(P.p) < 16)) return; const t = W.totems[k], l = (G.npcs || []).filter(n => n.who && n.r?.root.visible && !n.fest && Math.hypot(n.x - t.x, n.z - t.z) < 3); if (!l.length) return; at = k; const s = bossTip(); if (!s) return;
  const n = l[Math.random() * l.length | 0], w = mina(s); hush(n); c = { n, l: w, w: w.split(' ').length, t: G.t, i: 0 }; n.gab = { who: n, to: P.p, i: Math.random() * 90 | 0, t: G.t, len: c.w / FART };
}
