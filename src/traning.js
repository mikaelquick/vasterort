// The dojo: Gunilla and Amina in ninja clothes teach you to meet the blows of the bosses, one chapter at a time, against somebody who really strikes.
// It is the boss hunt underneath (hunt.js): the same town but empty, nothing saved except which chapters you have got through, and nobody dies.
import * as THREE from 'three';
import { G, P, enemies, spawn, burst, scene, unspawn, sfx_ as sfx } from './game.js';
import { isFree, groundY } from './world.js';
import { figure, human } from './characters.js';
import { WOMEN } from './women.js';
import { ui } from './ui.js';
const ME = 'DU', A = 'AMINA', R = Math.random, SMOKE = ['#d8d4e0', '#a8a2b8', '#efeaf4'];
// kind: who strikes. rows: the only rows he does. want: the blow that counts. what: parry, row (a whole row met), roll, or knee (hits while he is down). hold: so many times the world stops at the glint and waits for you
export const KAPITEL = [
  { name: 'Glimten', kind: 'polis', rows: ['P'], what: 'parry', n: 4, hold: 2, say: ['Välkommen till dojon. Ta inte av dig skorna.', [A, 'Titta på batongen. Strax före slaget glimmar den vitt.'], 'Då trycker du k:Space . Inte innan. Inte sen.', [ME, 'Och om jag missar?'], [A, 'Då får du stryk. Det är hela pedagogiken.']], end: ['Fyra stycken. Min katt klarade fem.', [A, 'Men du har glimten i ögat nu.']] },
  { name: 'Slagserien', kind: 'polis', rows: ['QE'], what: 'row', n: 2, hold: 0, say: ['Bossar slår sällan bara en gång.', [A, 'Varje slag har sin egen glimt. En glimt, ett tryck.'], 'Hamra inte på k:Space . Du är ingen hackspett.', [ME, 'Så två slag, två tryck?'], [A, 'Han kan räkna. Vi är rörda.']], end: ['Hela serien. Två gånger.', [A, 'Batongen slog du undan också. Snyggt för en amatör.']] },
  { name: 'Rulla undan', kind: 'polis', rows: ['P', 'QE'], what: 'roll', n: 3, hold: 0, say: ['Ibland vill man bara därifrån. Som på släktkalas.', [A, 'Håll k:A eller k:D och tryck k:Space vid glimten.'], 'Då rullar du undan i stället för att parera.', [ME, 'Är det fegt?'], [A, 'Ja. Men du lever.']], end: ['Du rullar som en köttbulle.', [A, 'Det var beröm. Tror jag.']] },
  { name: 'Rusningen', kind: 'polis', rows: 'rush', what: 'parry', n: 2, hold: 1, say: ['Nu springer han rakt på dig. Som en rea på Åhléns.', [A, 'Stå kvar. Vänta på glimten. Tryck k:Space .'], [ME, 'Stå kvar?'], 'Stå kvar. Då gör du en tjurfäktare av dig.'], end: ['Olé, som de säger i Hässelby.', [A, 'Han sprang förbi. Precis som bussen brukar.']] },
  { name: 'Ner på knä', kind: 'polis', rows: ['P', 'QE'], what: 'knee', n: 3, hold: 0, say: ['Parera fem slag utan att bli träffad emellan.', [A, 'Då tappar han andan och går ner på knä.'], 'Slå med m:l medan han flåsar. Hårt.', [ME, 'Är det schyst?'], [A, 'Nej. Slå ändå.']], end: ['Så vinner man mot folk som är större än en själv.', [A, 'Eller så ringer man deras mamma.']] },
  { name: 'Skogsrået', kind: 'ra', rows: ['L', 'RL'], want: 'L', what: 'parry', n: 3, hold: 1, say: ['Skogsrået har långa armar och dålig andedräkt.', [A, 'Vänstra armen kommer långsamt, uppifrån.'], 'Parera den, så svingar du dig runt honom i armen.', [ME, 'Som en apa?'], [A, 'Du sa det själv.']], end: ['Du svingade dig i en älg. Skriv upp det.', [A, 'Tvätta händerna nu.']] },
  { name: 'Butikschefen', kind: 'chef', rows: ['CK'], want: 'K', what: 'parry', n: 3, hold: 1, say: ['Chefen hugger fram och sedan tillbaka. Fort.', [A, 'Parera båda. Det andra hugget är det roliga.'], 'Yxan fastnar i ditt slagträ. Ryck till dig den.', [ME, 'Får jag behålla den?'], [A, 'Har du kvitto?']], end: ['Han tappade greppet. Och kunderna.', [A, 'Extrapris på stryk i dag.']] },
  { name: 'Vagnvakten', kind: 'vagnvakt', rows: ['FI'], want: 'I', what: 'parry', n: 3, hold: 1, say: ['Han svingar en hel rad kundvagnar. Fråga inte.', [A, 'Först åt ena hållet, sedan tillbaka.'], 'På tillbakavägen sparkar du till raden. Med foten.', [ME, 'I en kundvagn?'], [A, 'Alla har gjort det. Du får poäng för det.']], end: ['Han ramlade över sina egna vagnar.', [A, 'Tian får han aldrig tillbaka.']] },
  { name: 'Stinsen', kind: 'stins', rows: ['SU'], want: 'U', what: 'parry', n: 3, hold: 1, say: ['Stinsen. Lång stav, kort stubin.', [A, 'Han sveper en gång och sedan tillbaka.'], 'Grip staven på tillbakavägen och dra omkull hans plan.', [ME, 'Och om jag är för sen?'], [A, 'Då är du precis som tågen.']], end: ['Nu kan du allt vi kan. Det tog inte lång stund.', [A, 'Gå och slå de riktiga nu. De är inte snälla.']] }
];
// what they shout while you fight
const ROP = { early: ['För tidigt! Vänta på glimten.', 'Lugn. Den har inte glimmat än.', 'För tidigt. Är du kissnödig?'], late: ['För sent! Tryck när det glimmar.', 'För sent. Vi hann dricka kaffe.', 'Aj. Du såg ju glimten?'], good: ['Där satt den!', 'Så ja. En gång till.', 'Mamma vore stolt. Kanske.', 'Snyggt. Säg inget till någon.'], roll: ['Rulla, sa vi. Håll k:A eller k:D också.', 'Bra parerat. Men vi övar på att rulla.'], other: ['Bra. Men det är nästa slag vi väntar på.'] };
export const ROPEN = ROP;
// ---- the clothes: black all over, but the whole face is seen. Nobody would be able to stop them talking anyway
const band = { gunilla: '#d42030', amina: '#e8b020' }, dress = k => { const w = WOMEN[k]; return { ...w, kjol: 0, scarf: 0, sash: 0, pearls: 0, bun: 0, sjal: 1, ninja: 1, col: { ...w.col, coat: '#262838', pants: '#1c1e2a', shirt: '#262838', boots: '#101118', scarf: '#1a1b26', band: band[k] } }; };
const FROM = [-43.1, 12.3], LOOK = Math.atan2(4.5, 13), at = (d, s) => [FROM[0] + Math.sin(LOOK) * d + Math.cos(LOOK) * s, FROM[1] + Math.cos(LOOK) * d - Math.sin(LOOK) * s]; // open paving, no tree within reach. d: ahead, s: to the left
let worn = null;
export function ninjas(on) {
  const l = (G.npcs || []).slice(0, 2); if (l.length < 2 || !!worn === !!on) return;
  if (!on) { l.forEach((n, i) => { scene.remove(n.r.root); Object.assign(n, worn[i]); scene.add(n.r.root); n.gab = null; }); worn = null; return; }
  worn = l.map(({ r, x, z, a, y }) => ({ r, x, z, a, y })); l.forEach((n, i) => { const k = i ? 'amina' : 'gunilla', r = figure('npc:ninja-' + k, () => human(dress(k))); r.mesh.castShadow = true; r.mesh.material.emissive.setRGB(.07, .065, .07); scene.remove(n.r.root); const [x, z] = at(6.5, 3.4 + i * 1.5); Object.assign(n, { r, x, z, y: groundY(x, z), a: LOOK + Math.PI + .6 }); r.root.position.set(x, n.y, z); r.root.rotation.y = n.a; scene.add(r.root); });
}
const puff = (x, z) => { const y = groundY(x, z); for (let i = 0; i < 26; i++) burst(new THREE.Vector3(x + (R() - .5) * 1.4, y + R() * 2.2, z + (R() - .5) * 1.4), 1, SMOKE[i % 3], 1.6, .34, 1.6, .9, -.6); sfx('thud'); };
// ---- the floor of the dojo: in front of the two of them, a bit away, so that you see them behind the one you fight
const free = (x, z, r) => [0, 1, 2, 3, 4, 5, 6, 7].every(n => isFree(x + Math.cos(n * .785) * r, z + Math.sin(n * .785) * r, .4));
function place(d) { for (const s of [0, 1, -1, 2, -2, 3, -3]) { const q = at(d, s); if (free(...q, 1)) return q; } return FROM; }
function stand() { const [x, z] = place(0); P.p.set(x, groundY(x, z), z); P.v.set(0, 0, 0); P.a = LOOK; P.yaw = P.a + Math.PI; P.pitch = -.12; P.eq = P.was = 'bat'; P.st = 100; P.hurt = 0; P.lock = null; P.r.root.position.copy(P.p); P.r.root.rotation.y = P.a; P.r.root.visible = true; } // the talk begins before he has taken a step, so his body has to be put there too
export function startTraning(i) {
  G.hunt = { train: 1, list: [KAPITEL[i].kind], loop: true, i: 0, won: 0, wait: 0, e: null, safe: true, over: false, k: i, n: 0, step: 'say', slow: 1, held: 0, seen: null, call: null, quiet: 0 };
  G.begin(false); ninjas(true); const q = G.S.q; q.met = 1; for (const k of ['polis', 'ra', 'chef', 'vagnvakt', 'stins']) q['f_' + k] = 2; /* no entrances here */ G.S.totem = 0; stand(); G.tip = 0; document.querySelector('#toast').classList.remove('on'); show(); ui.talk('GUNILLA', KAPITEL[i].say, come);
}
function come() { const h = G.hunt; if (!h?.train) return; h.step = 'go'; h.wait = .5; h.e = null; }
const lesson = () => { const h = G.hunt; return h?.train ? KAPITEL[h.k] : null; }, act = e => e.boss ? G.getBoss()?.act : e.st;
function enter(h, K) {
  const [x, z] = place(5); if (K.kind === 'stins') { G.startBoss(); const B = G.getBoss(); h.e = B.e; B.intro = 0; B.cd = 1.6; B.sum = 9; h.e.p.set(x, groundY(x, z), z); } else { h.e = spawn(K.kind, x, z, { raw: 1 }); h.e.st = 'chase'; h.e.det = 1; h.e.last = P.p.clone(); h.e.cd = 1.4; }
  const e = h.e; e.only = K.rows; e.max = e.hp = 9999; e.a = Math.atan2(P.p.x - x, P.p.z - z); e.r.root.position.copy(e.p); puff(x, z); h.cur = null; h.run = 0;
}
function leave(h) { const e = h.e; h.e = null; h.slow = 1; if (!e) return; puff(e.p.x, e.p.z); if (e.boss) G.endBoss(); if (enemies.includes(e)) unspawn(e); P.beat = P.strike = P.tire = null; }
// ---- what they shout. One of them at a time, and never on top of each other
function shout(k) {
  const h = G.hunt, l = ROP[k].filter(q => q !== h.last), t = l[R() * l.length | 0] || ROP[k][0]; if (h.call && k === 'good') return; if (h.call) hushed(h); h.last = t; const n = G.npcs[h.turn = h.turn ? 0 : 1], w = t.split(' ').length;
  h.call = { l: t, t: G.t, w, i: 0, n }; n.gab = { who: n, to: P.p, i: R() * 90 | 0, t: G.t, len: w / 3.6 };
}
function hushed(h) { if (!h.call) return; h.call.n.gab = null; h.call = null; if (G.mode === 'play') ui.bubble(null); }
function speak(h) { const c = h.call; if (!c) return; const s = G.t - c.t, i = Math.floor(s * 3.6) + 1; if (s > c.w / 3.6 + 1.5) return hushed(h); if (i !== c.i && i <= c.w) { c.i = i; sfx('tick'); } ui.bubble(c.l, i); }
// ---- what you did. evade() in game.js tells, before anything has landed
export function pressed(ok) {
  const h = G.hunt, K = lesson(); if (!K || h.step !== 'go' || !h.e) return; const e = h.e, a = act(e); h.slow = 1; if (!['wind', 'swing', 'rush'].includes(a)) return;
  if (!ok) { if (!e.done) { shout('early'); if (h.cur) h.cur.told = 1; } return; } const c = h.cur; if (c) c.par = 1; const b = e.mv?.[e.n];
  if (K.what === 'roll') return shout('roll'); if (K.what === 'row') { h.run++; if (h.run >= e.mv.length) { h.run = 0; point(h, K); } return; } if (K.what === 'knee') return; if (K.want && b !== K.want) { if (!h.told) { h.told = 1; shout('other'); } return; } point(h, K);
}
function point(h, K) { h.n++; sfx('coin'); show(); if (h.n >= K.n) { h.step = 'won'; h.wait = 1.5; hushed(h); } else shout('good'); }
// the blow is over: did it hit you, or did you roll?
function settle(h, K) { const c = h.cur; h.cur = null; if (!c) return; if (c.hurt) { h.run = 0; if (!c.told) shout('late'); } else if (K.what === 'roll' && c.roll && !c.par) point(h, K); }
export function updTraning(dt) {
  const h = G.hunt, K = lesson(); if (!K) return; const real = G.t - (h.at ?? G.t); h.at = G.t; speak(h); P.hp = G.S.hpMax; if (P.dead) return;
  if (h.step === 'won') { h.slow = 1; if ((h.wait -= real) > 0 || P.leap > 0 || P.roll > 0) return; leave(h); h.step = 'end'; done(h.k); return ui.talk('GUNILLA', K.end, () => { if (G.hunt === h) { h.over = true; G.kapDone?.(h.k); } }); }
  if (h.step !== 'go') return; if (!h.e || !enemies.includes(h.e)) { if ((h.wait -= real) > 0) return; h.wait = .5; return enter(h, K); }
  if (Math.hypot(P.p.x - FROM[0], P.p.z - FROM[1]) > 24 || P.p.y < -.5 || P.room) { leave(h); stand(); h.wait = .6; return; } // you do not leave a lesson
  const e = h.e, B = e.boss ? G.getBoss() : null, a = act(e), on = ['wind', 'swing', 'rush'].includes(a), d = e.p.distanceTo(P.p); P.st = Math.max(P.st, 40); e.lj = 9; if (K.what !== 'knee') e.miss = 0;
  if (e.hp < h.hp && e.kneel > 0 && K.what === 'knee' && G.t - (h.hit ?? -9) > .15) { h.hit = G.t; point(h, K); if (h.step !== 'go') return; } h.hp = e.hp = e.max; if (B) { B.sw = 0; if (d > e.rng) B.cd = Math.max(B.cd, .1); }
  if (K.rows === 'rush' && a === 'chase' && d < 8.5) { e.cd = Math.max(e.cd, .4); h.near = (h.near || 0) + dt; if (h.near > 4) { h.near = 0; leave(h); h.wait = .4; return; } } else h.near = 0; // he needs a run-up; is there none to be had he comes in anew
  // one blow at a time
  const id = !on ? null : e.rush || a === 'rush' ? 'rush' : e.mv + e.n; if (h.cur && h.cur.id !== id) { settle(h, K); if (h.step !== 'go') return; } if (id && !h.cur) { h.cur = { id }; if (!e.n) h.run = 0; } const c = h.cur; if (c) { if (P.hurt > (h.hurt || 0) + .3) c.hurt = 1; if ((P.roll > 0 || (P.leap > 0 && P.how === 'dive')) && G.eta(e) < .5) c.roll = 1; } h.hurt = P.hurt;
  // the first times the world stops when it glints, until you have pressed
  if (h.held < K.hold && c && !c.par && !c.held && !e.done && !(P.leap > 0) && (!K.want || e.mv?.[e.n] === K.want) && G.eta(e) < G.NOW - .01) { c.held = 1; h.held++; h.slow = .03; h.from = G.t; hushed(h); ui.toast('k:Space !', 3); }
  if (h.slow < 1 && (G.t - h.from > 3.5 || P.leap > 0 || P.roll > 0)) h.slow = 1;
}
// ---- kept with the settings on this computer, one bit for each chapter
const done = k => { G.set.kap = (G.set.kap || 0) | 1 << k; G.keep?.(); }; export const klar = k => !!((G.set.kap || 0) >> k & 1);
function show() { const h = G.hunt, K = lesson(), b = document.querySelector('#kap'); if (!b || !K) return; b.hidden = false; b.querySelector('b').textContent = K.name; b.querySelector('i').replaceChildren(...Array.from({ length: K.n }, (_, i) => { const s = document.createElement('s'); if (i < h.n) s.className = 'on'; return s; })); }
// out of here: their own clothes again
export function endTraning() { const b = document.querySelector('#kap'); if (b) b.hidden = true; ninjas(false); }
