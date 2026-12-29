// Dead, and awake again beside the one he last saved with, or whoever is nearest when a boss did it, or Korv-Göte (S.kiosk; hem in game.js): they fetched him back, and now he has to hear about it. The lines are in prat.js, dealt like cards.
// Against a boss they keep the score: how many times running (S.q.dog, forgotten when the boss is dead), and what he did with this one.
import { HOSTS } from './women.js';
import { DOD, DODAV, DODGRILL, DODVIK, RAD, REDAN, STAT, TAL, VEM } from './prat.js';
import { G, P, enemies } from './game.js';
import { tipHome } from './tips.js';
const SOON = 70, decks = new Map(); let last = -1e9, score = null;
function deal(l) { let d = decks.get(l); if (!d) decks.set(l, d = { o: [], i: 0 }); if (d.i >= d.o.length) { const was = d.o.at(-1); d.o = l.map((_, i) => i).sort(() => Math.random() - .5); if (d.o.length > 1 && d.o[0] === was) d.o.push(d.o.shift()); d.i = 0; } return l[d.o[d.i++]]; }
// he who dies often gets a piece of advice, about something he has not done himself lately: three deaths in five minutes, or three running against the same boss. Then not again until he has died twice more
const OFTEN = 300; let falls = [], since = 9, did = {}, told = '';
export const can = k => { did[k] = (did[k] || 0) + 1; };
function advice(q) {
  const t = G.stats.time; since++; falls = falls.filter(f => f <= t && t - f < OFTEN); if (since < 2 || (falls.length < 3 && !(q?.n >= 3))) return null;
  const l = []; if ((did.parry || 0) < 3) l.push('parry'); if (!did.glid) l.push(G.S.q.revolver ? 'glid' : 'slag'); l.push('dojo'); const k = l[(l.indexOf(told) + 1) % l.length]; told = k; since = 0; did = {}; return [...deal(RAD[k])];
}
// the moment he falls: whom was he fighting? Not always the one who hit him, it may have been a train or somebody who was called in
export function fallen(by) {
  P.killer = by?.kind; score = null; if (G.hunt) return; falls.push(G.stats.time); const e = by && VEM[by.kind] ? by : enemies.find(e => VEM[e.kind] && e.st !== 'dead' && e.st !== 'idle' && e.t0 !== undefined && e.p.distanceTo(P.p) < 30); if (!e) return;
  const d = G.S.q.dog ||= {}; d[e.kind] = (d[e.kind] || 0) + 1; score = { k: e.kind, n: d[e.kind], h: e.struck || 0, s: Math.max(2, Math.round(G.stats.time - (e.t0 ?? G.stats.time))), p: Math.max(1, Math.round(100 * e.hp / e.max)) };
}
export function beaten(k) { if (G.S.q.dog) delete G.S.q.dog[k]; }
// which of it is worth laughing at. The more that fits the better, the row of defeats weighs most
export function kinds(q) { const l = []; if (q.n >= 5) l.push('många', 'många', 'rad'); else if (q.n > 1) l.push('rad', 'rad'); if (!q.h) l.push('noll', 'noll'); else if (q.p <= 15) l.push('nära', 'nära'); else if (q.h < 4) l.push('få'); else l.push('kvar'); if (q.s < 15) l.push('kort'); return l; }
const cap = s => s[0].toUpperCase() + s.slice(1), num = n => TAL[n] || '' + n;
export function fill(l, q) { const o = { b: VEM[q.k], n: num(q.n), N: cap(num(q.n)), h: q.h === 1 ? 'en träff' : num(q.h) + ' träffar', s: num(q.s), p: num(q.p), P: cap(num(q.p)) }, f = s => cap(s.replace(/\{(\w)\}/g, (_, k) => o[k])); return l.map(x => Array.isArray(x) ? [x[0], f(x[1])] : f(x)); }
// not in the boss hunt: there he wants to go again at once
export function welcome() {
  const t = G.stats.time, soon = t - last < SOON && t >= last, q = score; last = t; score = null; if (G.hunt || G.mode !== 'play' || tipHome()) return; const i = G.S.totem, kiosk = G.S.kiosk, own = DODAV[P.killer]; P.killer = null; let l = advice(q);
  if (l); else if (q) { const c = kinds(q); l = q.n < 2 && q.h && own && Math.random() < .3 ? [...deal(own)] : fill(deal(STAT[c[Math.random() * c.length | 0]]), q); } else l = soon ? [deal(REDAN)] : [...deal(own && Math.random() < .45 ? own : kiosk ? G.jag() === 'gote' ? DODVIK : DODGRILL : DOD[i])];
  if (!i && !kiosk && l.length > 2) l[2] = ['AMINA', l[2]]; G.ui.talk(kiosk ? 'KORV-GÖTE' : HOSTS[i].who, l);
}
export const forget = () => { falls = []; since = 9; did = {}; told = ''; }; // another game
export const dod = { DODGRILL, DODVIK, can, forget, told: () => told, RAD, DOD, DODAV, REDAN, STAT, VEM, welcome, fallen, fill, kinds, score: () => score };
