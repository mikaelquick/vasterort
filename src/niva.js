// How hard the game is. Everybody begins at the first level; whoever has won may begin again at the next one, and so on to the last. The town is the same and nothing more is loaded: only these numbers are another.
// liv: how much more the great ones stand, folk: the ordinary dead (they are many, and the rounds are not), hugg: how hard everything strikes, vila: how long a great one waits between his rows from the fourth level on. The time of every blow is the same on all of them, so what you have learnt still holds.
export const NIVA = [
  { namn: 'Vanlig', liv: 1, folk: 1, hugg: 1, vila: 1 },
  { namn: 'Svår', liv: 1.2, folk: 1.1, hugg: 1.25, vila: 1 },
  { namn: 'Jättesvår', liv: 1.4, folk: 1.2, hugg: 1.5, vila: 1 },
  { namn: 'Brutal', liv: 1.6, folk: 1.3, hugg: 1.75, vila: .85 },
  { namn: 'Mardröm', liv: 1.8, folk: 1.4, hugg: 2.1, vila: .75 },
  { namn: 'Omöjlig', liv: 2, folk: 1.5, hugg: 2.5, vila: .65 }], HOGST = NIVA.length - 1;
let nu = 0; export const hel = n => Number.isInteger(n) ? Math.max(0, Math.min(HOGST, n)) : 0, satt = n => nu = hel(n), niva = () => nu;
export const liv = (hp, stor) => hp * NIVA[nu][stor ? 'liv' : 'folk'], vila = () => NIVA[nu].vila;
// what a blow costs, in whole points. Nothing that did not kill you at once on the first level does it on any other, from full life
export const hugg = (d, full) => d >= full ? d : Math.min(Math.max(d, full - 2), Math.round(d * NIVA[nu].hugg));
// the highest one you may choose. Won before there were levels: then the second is open
export const oppna = set => Math.max(set.vunnit ? 1 : 0, hel(set.niva));
// beaten: the next one opens. 0 nothing new, otherwise the one that did, and past the last when there is nothing harder left
export const klarat = set => { const n = nu + 1, o = oppna(set); if (n > HOGST) return n; if (n <= o && hel(set.niva) >= n) return 0; set.niva = Math.max(n, hel(set.niva)); return n; };
