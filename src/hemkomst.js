// Dead, and awake again beside the one he last saved with: they fetched him back, and now he has to hear about it. The lines are in prat.js, dealt like cards.
import { HOSTS } from './women.js';
import { DOD, DODAV, REDAN } from './prat.js';
import { G, P } from './game.js';
const SOON = 70, decks = new Map(); let last = -1e9;
function deal(l) { let d = decks.get(l); if (!d) decks.set(l, d = { o: [], i: 0 }); if (d.i >= d.o.length) { const was = d.o.at(-1); d.o = l.map((_, i) => i).sort(() => Math.random() - .5); if (d.o.length > 1 && d.o[0] === was) d.o.push(d.o.shift()); d.i = 0; } return l[d.o[d.i++]]; }
// not in the boss hunt: there he wants to go again at once
export function welcome() {
  const t = G.stats.time, soon = t - last < SOON && t >= last; last = t; if (G.hunt || G.mode !== 'play') return; const i = G.S.totem, own = DODAV[P.killer]; P.killer = null; const l = soon ? [deal(REDAN)] : [...deal(own && Math.random() < .45 ? own : DOD[i])]; if (!i && l.length > 2) l[2] = ['AMINA', l[2]]; G.ui.talk(HOSTS[i].who, l);
}
export const dod = { DOD, DODAV, REDAN, welcome };
