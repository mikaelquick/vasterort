// The dojo: Gunilla and Amina in ninja clothes teach you to meet the blows of the bosses, one chapter at a time, against somebody who really strikes.
// It is the boss hunt underneath (hunt.js): the same town but empty, nothing saved except which chapters you have got through, and nobody dies.
import { sank } from './hojd.js';
import * as THREE from 'three';
import { G, P, enemies, spawn, burst, scene, unspawn, sfx_ as sfx } from './game.js';
import { isFree, groundY, rayWalls } from './world.js';
import { figure, human, retire } from './characters.js';
import { WOMEN } from './women.js';
import { ui } from './ui.js';
const ME = 'DU', A = 'AMINA', R = Math.random, SMOKE = ['#d8d4e0', '#a8a2b8', '#efeaf4'];
const AT = { car: [-96.9, -29.1, 2.356], wall: [-19.4, 15.4, .785], roof: [-54.4, 3.6, -.835], pole: [-41, 12.8, -1.571], rail: [-79.4, 41.6, 2.32, 5.2] };
// kind: who strikes. rows: the only rows he does. want: the blow that counts. what: parry, row (a whole row met), roll, or knee (hits while he is down). hold: so many times the world stops at the glint and waits for you
export const KAPITEL = [
  { name: 'Glimten', kind: 'polis', rows: ['P'], what: 'parry', n: 4, hold: 2, say: ['Välkommen till dojon. Ta inte av dig skorna.', [A, 'Titta på batongen. Strax före slaget glimmar den vitt.'], 'Då trycker du k:Space . Inte innan. Inte sen.', [ME, 'Och om jag missar?'], [A, 'Då får du stryk. Det är hela pedagogiken.']], end: ['Fyra stycken. Min katt klarade fem.', [A, 'Men du har glimten i ögat nu.']] },
  { name: 'Slagserien', kind: 'polis', rows: ['QE'], what: 'row', n: 2, hold: 0, say: ['Bossar slår sällan bara en gång.', [A, 'Varje slag har sin egen glimt. En glimt, ett tryck.'], 'Hamra inte på k:Space . Du är ingen hackspett.', [ME, 'Så två slag, två tryck?'], [A, 'Han kan räkna. Vi är rörda.']], end: ['Hela serien. Två gånger.', [A, 'Batongen slog du undan också. Snyggt för en amatör.']] },
  { name: 'Rulla undan', kind: 'polis', rows: ['P', 'QE'], what: 'roll', n: 3, hold: 0, say: ['Ibland vill man bara därifrån. Som på släktkalas.', [A, 'Håll k:A eller k:D och tryck k:Space vid glimten.'], 'Då rullar du undan i stället för att parera.', [ME, 'Är det fegt?'], [A, 'Ja. Men du lever.']], end: ['Du rullar som en köttbulle.', [A, 'Det var beröm. Tror jag.']] },
  { name: 'Rusningen', kind: 'polis', rows: 'rush', what: 'parry', n: 2, hold: 1, say: ['Nu springer han rakt på dig. Som en rea på Åhléns.', [A, 'Stå kvar. Vänta på glimten. Tryck k:Space .'], [ME, 'Stå kvar?'], 'Stå kvar. Då gör du en tjurfäktare av dig.'], end: ['Olé, som de säger i Hässelby.', [A, 'Han sprang förbi. Precis som bussen brukar.']] },
  { name: 'Ner på knä', kind: 'polis', rows: ['P', 'QE'], what: 'knee', n: 3, hold: 0, say: ['Parera fem slag utan att bli träffad emellan.', [A, 'Då tappar han andan och går ner på knä.'], 'Slå med m:l medan han flåsar. Hårt.', [ME, 'Är det schyst?'], [A, 'Nej. Slå ändå.']], end: ['Så vinner man mot folk som är större än en själv.', [A, 'Eller så ringer man deras mamma.']] },
  { name: 'Skogsrået', kind: 'ra', rows: ['L', 'RL'], want: 'L', what: 'parry', n: 3, hold: 1, say: ['Skogsrået har långa armar och dålig andedräkt.', [A, 'Vänstra armen kommer långsamt, uppifrån.'], 'Parera den. Han slår i takt, som en häst som galopperar.', [ME, 'En älg.'], [A, 'En älg som galopperar.']], end: ['Du stoppade en älg med ett träd. Skriv upp det.', [A, 'Tvätta händerna nu.']] },
  { name: 'Butikschefen', kind: 'chef', rows: ['CK'], want: 'K', what: 'parry', n: 3, hold: 1, say: ['Chefen hugger fram och sedan tillbaka. Fort.', [A, 'Parera båda. Det andra hugget är det roliga.'], 'Yxan fastnar i ditt slagträ. Ryck till dig den.', [ME, 'Får jag behålla den?'], [A, 'Har du kvitto?']], end: ['Han tappade greppet. Och kunderna.', [A, 'Extrapris på stryk i dag.']] },
  { name: 'Vagnvakten', kind: 'vagnvakt', rows: ['FI'], want: 'I', what: 'parry', n: 3, hold: 1, say: ['Han svingar en hel rad kundvagnar. Fråga inte.', [A, 'Först åt ena hållet, sedan tillbaka.'], 'På tillbakavägen sparkar du till raden. Med foten.', [ME, 'I en kundvagn?'], [A, 'Alla har gjort det. Du får poäng för det.']], end: ['Han ramlade över sina egna vagnar.', [A, 'Tian får han aldrig tillbaka.']] },
  { name: 'Stinsen', kind: 'stins', rows: ['SU'], want: 'U', what: 'parry', n: 3, hold: 1, say: ['Stinsen. Lång stav, kort stubin.', [A, 'Han sveper en gång och sedan tillbaka.'], 'Grip staven på tillbakavägen och dra omkull hans plan.', [ME, 'Och om jag är för sen?'], [A, 'Då är du precis som tågen.']], end: ['Nu kan du parera allt. Det tog inte lång stund.', [A, 'Gå och slå de riktiga nu. De är inte snälla.']] },
  // ---- the rest of the fighting. free: a zombie who comes at you, gone in smoke when it is done right, and a new one further off. New ones go last: the ticks are saved by number
  { name: 'Glid och skjut', grp: 1, pic: 'slide revolver', kind: 'gast', free: 13, gun: 1, what: 'slide', n: 3, say: ['Parera kan du. Nu ska du lära dig att vara i vägen.', [A, 'Spring med k:Shift och tryck k:C . Då glider du.'], 'Sikta med m:r och skjut med m:l medan du glider.', [ME, 'Samtidigt?'], [A, 'Tiden går långsammare. Du hinner. Kanske.']], end: ['Fin glidning. Byxorna är förstörda.', [A, 'De var förstörda innan.']] },
  { name: 'Dyk och skjut', grp: 1, pic: 'jump revolver', kind: 'polis', rows: ['P', 'QE'], gun: 1, what: 'dive', n: 3, hold: 0, say: ['Har du pistolen framme kan du kasta dig.', [A, 'Vänta tills han slår. Håll k:S och tryck k:Space .'], 'Skjut med m:l medan du hänger i luften.', [ME, 'Som på film?'], [A, 'Ja, men med sämre skådespelare.']], end: ['Du landade på ryggen med stil.', [A, 'Sjukgymnasten heter Bengt. Ring honom.']] },
  { name: 'Slå tillbaka', grp: 1, pic: 'hit bat', kind: 'polis', rows: ['P'], what: 'counter', n: 3, hold: 1, say: ['Efter en perfekt parering står han öppen.', [A, 'Då har du en liten stund på dig. Slösa inte bort den.'], 'Parera med k:Space och slå sedan med m:l .', [ME, 'Och om jag glömmer att slå?'], [A, 'Då har ni bara dansat.']], end: ['Det där kändes ända in i tandfyllningarna.', [A, 'Hans, alltså. Mina är porslin.']] },
  { name: 'Spring och slå', grp: 1, pic: 'run bat', kind: 'gast', free: 11, what: 'run', n: 3, say: ['Man behöver inte stanna för att vara otrevlig.', [A, 'Spring med k:Shift och slå med m:l i farten.'], 'Långt ifrån hoppar du på honom. Nära hugger du.', [ME, 'Och sedan?'], [A, 'Sedan springer du vidare. Som vid notan.']], end: ['Tre stycken i farten.', [A, 'Du missade bussen ändå.']] },
  { name: 'Hoppa och slå', grp: 1, pic: 'jump bat', kind: 'gast', free: 8, what: 'smash', n: 3, say: ['Nu ska du slå uppifrån.', [A, 'Hoppa med k:F och tryck m:l i luften.'], 'Du slår i backen så att alla nära får känna på det.', [ME, 'Mina knän då?'], [A, 'De är unga. Njut så länge det varar.']], end: ['Grannen under dunkar i taket.', [A, 'Vi är utomhus, Gunilla.']] },
  { name: 'Underifrån', grp: 1, pic: 'bat up', kind: 'gast', free: 8, what: 'upper', n: 3, say: ['Sista lektionen. Under hakan.', [A, 'Tryck k:V när han är nära.'], 'Det tar på orken, men han lättar från marken.', [ME, 'Är det en ninjagrej?'], [A, 'Nej, det är en Vällingbygrej.']], end: ['Nu har vi inget mer att lära ut om stryk.', [A, 'Betala i kassan på väg ut.']] },
  // ---- getting about. at: where it is taught, x, z and the way he faces, and how high up. move: what trick() in game.js calls it. back: he is brought back to the start after each time
  { name: 'Långhoppet', grp: 2, pic: 'slide jump', tip: 'k:Shift run + k:C = slide k:F = jump', move: 'long', n: 3, say: ['Benen är också ett vapen. Mest för att fly.', [A, 'Spring med k:Shift och glid med k:C .'], 'Tryck k:F medan du glider. Då kommer du långt.', [ME, 'Hur långt?'], [A, 'Längre än din karriär.']], end: ['Långt. Inte vackert, men långt.', [A, 'Sandlådan hade behövt krattas.']] },
  { name: 'Över bilen', grp: 2, pic: 'car vault', tip: 'run k:F car = vault', at: AT.car, move: 'vault', n: 3, say: ['En bil står i vägen. Som alltid i Vällingby.', [A, 'Spring mot den och tryck k:F .'], 'Handen på taket och över. Bänkar går också.', [ME, 'Och om ägaren ser?'], [A, 'Han är död. Och felparkerad.']], end: ['Inte en repa. På dig.', [A, 'Bilen ska vi inte prata om.']] },
  { name: 'Väggspring', grp: 2, pic: 'run wall', tip: 'run k:F = wall', at: AT.wall, move: 'wall', n: 3, say: ['Nu ska du springa på väggen.', [A, 'Spring längs med den, nära. Håll in k:F .'], 'Så länge du håller k:F sitter fötterna kvar.', [ME, 'Är det ens möjligt?'], [A, 'Nej. Men ingen har sagt det till väggen.']], end: ['Fotspår på fasaden. Hyresvärden blir glad.', [A, 'Vi skyller på ungdomarna.']] },
  { name: 'Avspark', grp: 2, pic: 'wall jump', tip: 'run k:F = wall k:F jump', at: AT.wall, move: 'kick', n: 3, say: ['Samma vägg. Nu ska du bort från den.', [A, 'Spring på väggen. Släpp k:F och tryck igen.'], 'Då sparkar du ifrån och flyger ut.', [ME, 'Ut vart?'], [A, 'Dit du styr. I bästa fall.']], end: ['Som en flipperkula i overall.', [A, 'En ganska dyr overall.']] },
  { name: 'Upp på taket', grp: 2, pic: 'climb', tip: 'run k:F = climb', at: AT.roof, move: 'climb', back: 1, n: 2, say: ['Skärmtaken går att springa på.', [A, 'Spring mot kanten, hoppa med k:F och håll in.'], 'Då tar du tag och häver dig upp.', [ME, 'Håller det?'], [A, 'Det höll för duvorna.']], end: ['Där uppe är det lugnt och skönt.', [A, 'Ingen vill sälja dig något.']] },
  { name: 'Runt stolpen', grp: 2, pic: 'lamp spin', tip: 'run k:F lamp = spin', at: AT.pole, move: 'pole', n: 3, say: ['Du ser lyktstolpen. Den är din vän.', [A, 'Spring tätt förbi, hoppa med k:F och håll in.'], 'Du svänger runt. Släpp när du är på rätt väg.', [ME, 'Och om någon står där?'], [A, 'Då får han dina skor i ansiktet.']], end: ['Snurrigt. Det klär dig.', [A, 'Jag mår illa av att titta.']] },
  { name: 'Räcket', grp: 2, pic: 'rail', tip: 'run k:F = rail', at: AT.rail, move: 'rail', back: 1, n: 2, say: ['Trappor är för folk med tid.', [A, 'Spring mot räcket och hoppa upp på det med k:F .'], 'Sedan åker du på fötterna hela vägen ner.', [ME, 'Och bromsen?'], [A, 'Den heter marken.']], end: ['Nu kan du allt. Vi är nästan stolta.', [A, 'Säg inte till någon att vi sa det.']] },
  { name: 'Trick på räcket', grp: 2, pic: 'rail spin', tip: 'rail k:F k:F = spin', at: AT.rail, move: 'trick', back: 1, n: 3, say: ['Vi ljög. Det finns mer att kunna.', [A, 'Åk på räcket. Hoppa med k:F och tryck k:F igen i luften.'], 'Då snurrar du. Med k:Space slår du en volt.', [ME, 'Kan man göra två på raken?'], [A, 'Om du hinner. Varje trick ger mer fart.']], end: ['Åttor i betyg från alla domare.', [A, 'Vi är två. Det blev sexton.']] }
];
// what they shout while you fight
const ROP = { early: ['För tidigt! Vänta på glimten.', 'Lugn. Den har inte glimmat än.', 'För tidigt. Är du kissnödig?'], late: ['För sent! Tryck när det glimmar.', 'För sent. Vi hann dricka kaffe.', 'Aj. Du såg ju glimten?'], good: ['Där satt den!', 'Så ja. En gång till.', 'Mamma vore stolt. Kanske.', 'Snyggt. Säg inget till någon.'], roll: ['Rulla, sa vi. Håll k:A eller k:D också.', 'Bra parerat. Men vi övar på att rulla.'], other: ['Bra. Men det är nästa slag vi väntar på.'], slide: ['Träff, men du ska glida. Spring och tryck k:C först.'], dive: ['Kasta dig först. Håll k:S och tryck k:Space när han slår.'], counter: ['Parera först. Slå sedan.'], run: ['Du stod ju still. Spring med k:Shift och slå.'], smash: ['Från luften, sa vi. k:F och sedan m:l .'], upper: ['Fel slag. Tryck k:V .'] };
export const ROPEN = ROP;
// ---- the clothes: black all over, but the whole face is seen. Nobody would be able to stop them talking anyway
const band = { gunilla: '#d42030', amina: '#e8b020' }, dress = k => { const w = WOMEN[k]; return { ...w, kjol: 0, scarf: 0, sash: 0, pearls: 0, bun: 0, sjal: 1, ninja: 1, col: { ...w.col, coat: '#262838', pants: '#1c1e2a', shirt: '#262838', boots: '#101118', scarf: '#1a1b26', band: band[k] } }; };
const HOME = [-43.1, 12.3, Math.atan2(4.5, 13)]; let FROM = HOME, LOOK = HOME[2]; const high = (x, z) => groundY(x, z, FROM[3] || 0), at = (d, s) => [FROM[0] + Math.sin(LOOK) * d + Math.cos(LOOK) * s, FROM[1] + Math.cos(LOOK) * d - Math.sin(LOOK) * s]; // open paving, no tree within reach. d: ahead, s: to the left
let worn = null;
export function ninjas(on) {
  const l = (G.npcs || []).slice(0, 2); if (l.length < 2 || !on && !worn) return;
  if (!on) { l.forEach((n, i) => { scene.remove(n.r.root); retire(n.r); Object.assign(n, worn[i]); scene.add(n.r.root); n.gab = null; }); worn = null; return; }
  worn ||= l.map(({ r, x, z, a, y }) => ({ r, x, z, a, y })); // where there is room for both of them, and in sight
  const see = q => free(...q, .3) && Math.abs(high(...q) - high(FROM[0], FROM[1])) < .6 && rayWalls(FROM[0], high(FROM[0], FROM[1]) + 1.5, FROM[1], q[0], high(...q) + 1.5, q[1]) === 1, [D, S] = FROM === HOME ? [6.5, 3.4] : [[6, 3], [6, -3], [4, 3], [4, -3], [2.5, 3], [2.5, -3], [1, 2.5], [1, -2.5], [-1, 2.5], [-1, -2.5], [6, 0], [4, 0]].find(([d, s]) => see(at(d, s)) && see(at(d, s + (s < 0 ? -1.5 : 1.5)))) || [2, 2]; l.forEach((n, i) => { const k = i ? 'amina' : 'gunilla', r = figure('npc:ninja-' + k, () => human(dress(k))); r.mesh.castShadow = true; r.mesh.material.emissive.setRGB(.07, .065, .07); scene.remove(n.r.root); if (n.r !== worn[i].r) retire(n.r); /* from one chapter straight to another */ const [x, z] = at(D, S + (S < 0 ? -1.5 : 1.5) * i); Object.assign(n, { r, x, z, y: high(x, z), a: FROM === HOME ? LOOK + Math.PI + .6 : Math.atan2(FROM[0] - x, FROM[1] - z) }); r.root.position.set(x, n.y, z); r.root.rotation.y = n.a; scene.add(r.root); });
}
const puff = (x, z) => { const y = groundY(x, z, P.p.y); for (let i = 0; i < 26; i++) burst(new THREE.Vector3(x + (R() - .5) * 1.4, y + R() * 2.2, z + (R() - .5) * 1.4), 1, SMOKE[i % 3], 1.6, .34, 1.6, .9, -.6); sfx('thud'); };
// ---- the floor of the dojo: in front of the two of them, a bit away, so that you see them behind the one you fight
const free = (x, z, r) => [0, 1, 2, 3, 4, 5, 6, 7].every(n => isFree(x + Math.cos(n * .785) * r, z + Math.sin(n * .785) * r, .4));
function place(d) { for (const s of [0, 1, -1, 2, -2, 3, -3]) { const q = at(d, s); if (free(...q, 1)) return q; } return FROM; }
function stand() { const [x, z] = FROM === HOME ? place(0) : FROM; P.p.set(x, high(x, z), z); P.jump = P.next = null; P.hop = P.roll = P.slide = P.leap = P.swing = P.flow = 0; P.roof = P.crouch = false; P.v.set(0, 0, 0); P.a = LOOK; P.yaw = P.a + Math.PI; P.pitch = -.12; P.eq = P.was = 'bat'; if (lesson()?.gun) P.eq = P.gun = 'revolver'; P.st = 100; P.hurt = 0; P.lock = null; P.r.root.position.copy(P.p); P.r.root.rotation.y = P.a; P.r.root.visible = true; } // the talk begins before he has taken a step, so his body has to be put there too
export function startTraning(i) {
  G.hunt = { train: 1, list: [KAPITEL[i].kind || 'polis'], loop: true, i: 0, won: 0, wait: 0, e: null, safe: true, over: false, k: i, n: 0, step: 'say', slow: 1, held: 0, seen: null, call: null, quiet: 0 };
  FROM = KAPITEL[i].at || HOME; LOOK = FROM[2]; G.begin(false); ninjas(true); const q = G.S.q; q.met = 1; for (const k of ['polis', 'ra', 'chef', 'vagnvakt', 'styrelsen', 'grannfru', 'galt', 'stins']) q['f_' + k] = 2; /* no entrances here */ G.S.totem = 0; stand(); G.tip = 0; document.querySelector('#toast').classList.remove('on'); show(); ui.talk('GUNILLA', KAPITEL[i].say, come);
}
function come() { const h = G.hunt; if (!h?.train) return; h.step = 'go'; h.wait = .5; h.e = null; h.told = -99; }
const lesson = () => { const h = G.hunt; return h?.train ? KAPITEL[h.k] : null; }, act = e => e.boss ? G.getBoss()?.act : e.st;
// for the zombies: in front of you if there is room, so far off, and never out of the dojo
function far(d) {
  for (const l of [d, d * .75, d * .5]) for (const o of [0, .5, -.5, 1, -1, 1.6, -1.6, 2.3, -2.3, 3.1]) { const a = P.yaw + Math.PI + o, x = P.p.x + Math.sin(a) * l, z = P.p.z + Math.cos(a) * l; if (Math.hypot(x - FROM[0], z - FROM[1]) < 17 && free(x, z, 1) && rayWalls(P.p.x, P.p.y + 1, P.p.z, x, groundY(x, z) + 1, z) === 1) return [x, z]; }
  return place(5);
}
function enter(h, K) {
  if (K.free) { const [x, z] = far(K.free), e = h.e = spawn(K.kind, x, z, { raw: 1 }); e.st = 'chase'; e.det = 1; e.last = P.p.clone(); e.cd = 1.4; e.max = e.hp = 9999; e.a = Math.atan2(P.p.x - x, P.p.z - z); e.r.root.position.copy(e.p); h.got = 0; return puff(x, z); }
  const [x, z] = place(5); if (K.kind === 'stins') { G.startBoss(); const B = G.getBoss(); h.e = B.e; B.intro = 0; B.cd = 1.6; B.sum = 9; h.e.p.set(x, groundY(x, z), z); } else { h.e = spawn(K.kind, x, z, { raw: 1 }); h.e.st = 'chase'; h.e.det = 1; h.e.last = P.p.clone(); h.e.cd = 1.4; }
  const e = h.e; e.only = K.rows; e.max = e.hp = 9999; e.a = Math.atan2(P.p.x - x, P.p.z - z); e.r.root.position.copy(e.p); puff(x, z); h.cur = null; h.run = 0;
}
function leave(h) { const e = h.e; h.e = null; h.slow = 1; if (!e) return; puff(e.p.x, e.p.z); if (e.boss) G.endBoss(); if (enemies.includes(e)) unspawn(e); P.beat = P.tire = null; }
// ---- what they shout. One of them at a time, and never on top of each other
function shout(k) {
  const h = G.hunt, l = ROP[k].filter(q => q !== h.last), t = l[R() * l.length | 0] || ROP[k][0]; if (h.call && k === 'good') return; if (h.call) hushed(h); h.last = t; const n = G.npcs[h.turn = h.turn ? 0 : 1], w = t.split(' ').length;
  h.call = { l: t, t: G.t, w, i: 0, n }; n.gab = { who: n, to: P.p, i: R() * 90 | 0, t: G.t, len: w / 3.6 };
}
function hushed(h) { if (!h.call) return; h.call.n.gab = null; h.call = null; if (G.mode === 'play') ui.bubble(null); }
function speak(h) { const c = h.call; if (!c) return; const s = G.t - c.t, i = Math.floor(s * 3.6) + 1; if (s > c.w / 3.6 + 1.5) return hushed(h); if (i !== c.i && i <= c.w) { c.i = i; sfx('tick'); } ui.bubble(c.l, i); }
// ---- what you did. evade() in game.js tells, before anything has landed
const RIGHT = { slide: by => by === 'gun' && P.slide > 0, dive: by => by === 'gun' && P.leap > 0 && P.how === 'dive', counter: by => by === 'bat' && G.t - (P.parT ?? -9) < 2.5, run: (by, h) => by === 'bat' && (P.sweep > 0 || h.air === 'lunge'), smash: (by, h) => by === 'bat' && h.air === 'smash', upper: by => by === 'bat' && P.hard === 2 };
// something of yours has landed, told by hurtE() in game.js. Counted in updTraning, he cannot be taken away in the middle of it
export function scored(e, by) { const h = G.hunt, K = lesson(), ok = RIGHT[K?.what]; if (!ok || h.step !== 'go' || h.e !== e || h.got) return; if (ok(by, h)) h.got = 1; else if (!h.call && G.t - (h.wrong ?? -9) > 4) { h.wrong = G.t; shout(K.what); } }
export function pressed(ok) {
  const h = G.hunt, K = lesson(); if (!K || h.step !== 'go' || !h.e) return; const e = h.e, a = act(e); h.slow = 1; if (!['wind', 'swing', 'rush'].includes(a)) return;
  if (!ok) { if (!e.done) { shout('early'); if (h.cur) h.cur.told = 1; } return; } const c = h.cur; if (c) c.par = 1; const b = e.mv?.[e.n];
  if (K.what === 'roll' || K.what === 'dive') return shout(K.what); if (K.what === 'counter') return; if (K.what === 'row') { h.run++; if (h.run >= e.mv.length) { h.run = 0; point(h, K); } return; } if (K.what === 'knee') return; if (K.want && b !== K.want) { if (!h.told) { h.told = 1; shout('other'); } return; } point(h, K);
}
function point(h, K) { h.n++; sfx('coin'); show(); if (h.n >= K.n) { h.step = 'won'; h.wait = 1.5; hushed(h); } else shout('good'); }
// the blow is over: did it hit you, or did you roll?
function settle(h, K) { const c = h.cur; h.cur = null; if (!c) return; if (c.hurt) { h.run = 0; if (!c.told) shout('late'); } else if (K.what === 'roll' && c.roll && !c.par) point(h, K); }
export function updTraning(dt) {
  const h = G.hunt, K = lesson(); if (!K) return; const real = G.t - (h.at ?? G.t); h.at = G.t; speak(h); P.hp = G.S.hpMax; if (P.dead) return;
  if (h.step === 'won') { h.slow = 1; if ((h.wait -= real) > 0 || P.leap > 0 || P.roll > 0 || P.slide > 0 || P.jump) return; leave(h); h.step = 'end'; done(h.k); return ui.talk('GUNILLA', K.end, () => { if (G.hunt === h) { h.over = true; G.kapDone?.(h.k); } }); }
  h.air = P.jump?.k === 'lunge' ? 'lunge' : P.jump?.smash ? 'smash' : P.jump || P.swing > 0 && h.air ? h.air : null; if (K.gun) G.S.ammo = Math.max(G.S.ammo, 24);
  if (h.step !== 'go') return; if (K.move) return moving(h, K);
  if (!h.e || !enemies.includes(h.e)) { if ((h.wait -= real) > 0) return; h.wait = .5; return enter(h, K); }
  if (Math.hypot(P.p.x - FROM[0], P.p.z - FROM[1]) > 24 || P.p.y - sank(P.p.x, P.p.z) < -.5 || P.room) { leave(h); stand(); h.wait = .6; return; } // you do not leave a lesson
  if (h.got === 1) { h.got = 2; point(h, K); if (h.step !== 'go') return; if (K.free) h.gone = G.t + .9; }
  if (K.free) { P.st = Math.max(P.st, 40); h.e.hp = h.e.max; if (h.got && G.t > h.gone) { leave(h); h.wait = .7; } return; }
  if (h.got && !(P.leap > 0) && !P.swing) h.got = 0; // once for every dive and every blow
  const e = h.e, B = e.boss ? G.getBoss() : null, a = act(e), on = ['wind', 'swing', 'rush'].includes(a), d = e.p.distanceTo(P.p); P.st = Math.max(P.st, 40); e.lj = 9; if (K.what !== 'knee') e.miss = 0;
  if (e.hp < h.hp && e.kneel > 0 && K.what === 'knee' && G.t - (h.hit ?? -9) > .15) { h.hit = G.t; point(h, K); if (h.step !== 'go') return; } h.hp = e.hp = e.max; if (B) { B.sw = 0; if (d > e.rng) B.cd = Math.max(B.cd, .1); }
  if (K.rows === 'rush' && a === 'chase' && d < 8.5) { e.cd = Math.max(e.cd, .4); h.near = (h.near || 0) + dt; if (h.near > 4) { h.near = 0; leave(h); h.wait = .4; return; } } else h.near = 0; // he needs a run-up; is there none to be had he comes in anew
  // one blow at a time
  const id = !on ? null : e.rush || a === 'rush' ? 'rush' : e.mv + e.n; if (h.cur && h.cur.id !== id) { settle(h, K); if (h.step !== 'go') return; } if (id && !h.cur) { h.cur = { id }; if (!e.n) h.run = 0; } const c = h.cur; if (c) { if (P.hurt > (h.hurt || 0) + .3) c.hurt = 1; if ((P.roll > 0 || (P.leap > 0 && P.how === 'dive')) && G.eta(e) < .5) c.roll = 1; } h.hurt = P.hurt;
  // the first times the world stops when it glints, until you have pressed
  if (h.held < K.hold && c && !c.par && !c.held && !e.done && !(P.leap > 0) && (!K.want || e.mv?.[e.n] === K.want) && G.eta(e) < G.NOW - .01) { c.held = 1; h.held++; h.slow = .03; h.from = G.t; hushed(h); ui.toast('k:Space !', 3); }
  if (h.slow < 1 && (G.t - h.from > 3.5 || P.leap > 0 || P.roll > 0)) h.slow = 1;
}
// told by trick() in game.js. Along a wall it is not enough to touch it
export function moved(k) { const h = G.hunt, K = lesson(); if (K?.move && h.step === 'go' && k === K.move && k !== 'wall') h.got = 1; }
function moving(h, K) {
  P.st = Math.max(P.st, 40); if (K.move === 'wall' && P.jump?.wt > .35 && h.on !== P.jump) { h.on = P.jump; h.got = 1; }
  if (h.got) { h.got = 0; h.told = G.t; point(h, K); if (K.back) h.home = G.t + 2.6; if (h.step !== 'go') return; }
  if (G.t - h.told > 11) { h.told = G.t; ui.toast(K.tip, 5); } // the picture of it, again if it does not go well
  if (Math.hypot(P.p.x - FROM[0], P.p.z - FROM[1]) > (K.back ? 45 : 26) || P.p.y - sank(P.p.x, P.p.z) < -.5 || P.room || (h.home && G.t > h.home && !P.jump)) { h.home = 0; puff(P.p.x, P.p.z); stand(); puff(P.p.x, P.p.z); }
}
// ---- kept with the settings on this computer, one bit for each chapter
const done = k => { G.set.kap = (G.set.kap || 0) | 1 << k; G.keep?.(); }; export const klar = k => !!((G.set.kap || 0) >> k & 1);
function show() { const h = G.hunt, K = lesson(), b = document.querySelector('#kap'); if (!b || !K) return; b.hidden = false; b.querySelector('b').textContent = K.name; b.querySelector('i').replaceChildren(...Array.from({ length: K.n }, (_, i) => { const s = document.createElement('s'); if (i < h.n) s.className = 'on'; return s; })); }
// out of here: their own clothes again
export function endTraning() { const b = document.querySelector('#kap'); if (b) b.hidden = true; ninjas(false); }
