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
// Only one left: then others know it too, and say who it is and where. The staff in the shops, the armed ones and the guard by the metro every other time you talk to them, the first time at once, and Korv-Göte once for each boss.
// One conversation is one line: them | him | them, at most 62 characters between the bars, and the place is always in it
export const SISTA = Object.fromEntries(Object.entries({
  polis: `Bara en boss kvar nu. Polisen.|Var är han?|I centrum. Följ skriken.
    Du har glömt Polisen.|Var håller han till?|Han går i centrum. Han är fyra meter lång, geni.
    Alla bossar är borta utom Polisen.|Vart ska jag?|Till centrum. Ta med legitimation.`,
  ra: `Bara Skogsrået kvar nu.|Var bor han?|I parken vid Soluret. Det luktar blöt hund.
    En boss kvar. Han med hornen.|Var hittar jag honom?|Vid Soluret. Han står där och är skog.
    Du har glömt Skogsrået.|Var är han?|I parken vid Soluret. Han har inte glömt dig.`,
  chef: `Bara Butikschefen kvar nu.|Var är han?|Nere på Coop. I mörkret. Med kniv.
    En boss kvar. Han på Coop.|Chefen?|Ja. Gå ner i butiken. Han stänger bakom dig.
    Du har glömt Butikschefen.|Var håller han till?|Nere på Coop. Ta en korg, så ser du normal ut.`,
  vagnvakt: `Bara Vagnvakten kvar nu.|Var är han?|Vid Lidl. Lyssna efter skramlet.
    En boss kvar. Han med kundvagnarna.|Var hittar jag honom?|Vid Lidl. Ta med en tia.
    Du har glömt Vagnvakten.|Var står han?|Utanför Lidl. Han vaktar vagnar. Någon måste.`,
  styrelsen: `Bara Styrelsen kvar nu.|Var sitter de?|I en källare vid höghusen. Knacka hårt.
    En boss kvar. Den har tre huvuden.|Var då?|I källaren vid höghusen. De har möte. Alltid.
    Du har glömt Styrelsen.|Var är de?|Under höghusen, i en källare. Leta efter porten.`,
  grannfru: `Bara Grannfrun kvar nu.|Var bor hon?|Nära Soluret. Trampa på gräset så kommer hon.
    En boss kvar. Hon med yxan.|Var hittar jag henne?|Nära Soluret. Gå på hennes gräs.
    Du har glömt Grannfrun.|Var är hon?|Hemma, nära Soluret. Hon ser dig genom gardinen.`,
  galt: `En boss kvar. Den grymtar.|Var då?|På parkeringen vid bussarna. Titta uppåt.
    Bara Vildsvinet kvar nu.|Var är det?|På parkeringen vid bussarna. Det betalar inte.
    Du har glömt julskinkan.|Vildsvinet? Var?|Parkeringen vid bussarna. Ta med senap.`,
  stins: `Bara Stinsen kvar nu.|Var är han?|Han kommer till torget. Prata med dem vid lyktan först.
    Sista bossen är Stinsen.|Var hittar jag honom?|På torget. Säg till vid lyktan, så kommer han.
    En kvar. Han med spaden.|Stinsen? Var?|Gå till torget och prata med dem vid lyktan.`
}).map(([k, s]) => [k, s.split('\n').map(l => l.trim().split('|').map((q, i) => i % 2 ? ['DU', q] : q))]));
const sagt = {};
// the one that is left when there is only one, otherwise nothing
export const sist = () => { const l = G.S && !G.hunt ? left() : []; return l.length === 1 ? l[0] : null; };
// w: whoever is asked; he remembers which boss he has told about and how many times he has been asked since
export function sistaTips(w, once) {
  const k = sist(); if (!k) return null; if (w.sistK !== k || w.sistS !== G.S) { w.sistK = k; w.sistS = G.S; w.sistN = 0; } const n = w.sistN++; if (once ? n : n % 2) return null;
  sagt[k] = ((sagt[k] ?? -1) + 1) % SISTA[k].length; return SISTA[k][sagt[k]];
}
