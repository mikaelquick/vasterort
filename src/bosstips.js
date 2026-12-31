// Talk to one of the women by the lanterns and the last thing she says is where one of the bosses is that you have not beaten yet, and in what part of town. A new boss every time until all that are left have been told.
import { G } from './game.js';
import { FLAG, alla } from './igen.js';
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
let nu = null; const nr = {};
const left = () => { const q = G.S.q; return q.win && q.igen !== 2 ? [] : (q.ready && !q.igen) || alla() ? ['stins'] : FLAG.filter(k => !q[k]); };
// the next one that is left, in turn, and the next thing there is to say about him
export function bossTip() { const l = left(); if (!l.length) return null; const i = FLAG.indexOf(nu), k = l.find(k => FLAG.indexOf(k) > i) || l[0]; nu = k; nr[k] = ((nr[k] ?? -1) + 1) % TIPS[k].length; return TIPS[k][nr[k]]; }
