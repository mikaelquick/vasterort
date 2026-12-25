// The living: staff and customers who have locked themselves in the shops. Seen through the windows, you can go in and talk to
// every one of them, and now and then somebody stands outside for some air, until the dead come running.
// Figures exist only for shops close to the player and share one skinned mesh per type, like the dead.
import { human, figure, retire, animate, SKINS } from './characters.js';
import { ROOMS, roomWorld } from './rooms.js';
import { addCircle, collide } from './world.js';
import { seat } from './baronen.js';
import { G, scene, inter, enemies, P, ui, manner } from './game.js';
// u along the wall, v into the shop, facing (0 = out towards the window), type; a second point makes them walk
const BEHIND = [-1.5, 5.35, 0], DESK = [-1.2, 3.75, 3.1], LEFT = [-2.35, 1.15, .3], RIGHT = [2.35, 1.2, -.3], SHELF = [1.3, 3.75, 3.1], WALK = [2.75, 1.5, 0, 2.75, 4.6];
const CAST = {
  hjartat: [[BEHIND, 'apotek'], [RIGHT, 'apotek2'], [DESK, 'tant'], [LEFT, 'bygg']], pressbyran: [[BEHIND, 'pressbyran'], [WALK, 'ung']], espresso: [[BEHIND, 'barista'], [LEFT, 'sjal'], [RIGHT, 'kontor']], kjell: [[BEHIND, 'kjell'], [WALK, 'gubbe']], gina: [[BEHIND, 'butik'], [RIGHT, 'mamma']], hemtex: [[DESK, 'tant'], [BEHIND, 'butik']],
  interflora: [[BEHIND, 'florist'], [RIGHT, 'gubbe']], synsam: [[BEHIND, 'apotek2'], [LEFT, 'kontor']], lindex: [[WALK, 'sjal'], [BEHIND, 'butik']], stadium: [[BEHIND, 'kjell'], [RIGHT, 'ung']], normal: [[BEHIND, 'butik'], [LEFT, 'mamma']], kicks: [[BEHIND, 'butik'], [RIGHT, 'sjal']], olearys: [[BEHIND, 'barista'], [LEFT, 'bygg'], [RIGHT, 'ung'], [[-13.1, 7.9, 1.2], 'gubbe', { pin: 1 }], [[-6.4, 8.9, 2.6], 'mamma', { pin: 1 }]], nostalgi: [[BEHIND, 'gubbe'], [DESK, 'tant']], clas: [[BEHIND, 'kjell'], [WALK, 'bygg']], tiger: [[RIGHT, 'mamma']],
  baron: [[[3.1, 6.4, 0], 'barista', { staff: 1, pin: 1, desk: [3.1, 4.6] }], [[4.3, 2.4, 1.4], 'arg', { sit: 1, pin: 1, rant: 1 }], [[-2.62, 3.55, -1.45], 'bygg', { sit: 1, pin: 1 }]]
};
const SAY = {
  pressbyran: ['BUTIKSBITRÄDET', 'Köp något eller gå.', ['DU', 'Det är zombies där ute.'], 'Då stänger du dörren efter dig.'],
  espresso: ['BARISTAN', 'Nej, vi har inte havremjölk.', ['DU', 'Jag sa inget.'], 'Kasta en burk så går de efter ljudet. Gå efter den du med.'],
  interflora: ['FLORISTEN', 'Rör inte blommorna.', ['DU', 'Något tips?'], 'De blinda ser inget men hör allt. Så håll tyst.'],
  olearys: ['BARTENDERN', 'Du får inget att dricka.', ['DU', 'Hur slår man Stinsen?'], 'Med tåget. Ställ dig gärna bredvid.'],
  baron: ['BARTENDERN', 'Bry dig inte om honom.', ['DU', 'Är han alltid så där?'], 'Nej. Idag är han på bra humör.'],
  nostalgi: ['SAMLAREN', 'Fingrarna bort från hyllan.', ['DU', 'Har du något att slå med?'], 'Det ligger skräp på stan. Ta ett, lämna ditt. Jag städar inte.'],
  clas: ['SÄLJAREN', 'Vi har rast. Alltid.', ['DU', 'Något tips?'], 'Slå på en bil så tjuter larmet. Då springer de dit, inte hit.'],
  kjell: ['SÄLJAREN', 'Du har säkert tappat kvittot.', ['DU', 'Något tips?'], 'Håll dig i mörkret så syns du inte. Skönt för alla.'],
  stadium: ['SÄLJAREN', 'Du ser otränad ut.', ['DU', 'Jag springer ju jämt.'], 'Spring och tryck k:C så glider du. Snyggare än så blir det inte.']
};
const D = q => ['DU', q];
// the old man at Baronen, who is always shouting
const ANGRY_TALK = [
  ['VAD VILL DU?', ['DU', 'Bara säga hej.'], 'HEJ? HEJ? VAD ÄR DET FÖR BRA MED DET?'],
  ['DU SITTER I MIN SOL!', ['DU', 'Vi är inomhus.'], 'JUST DET! VEMS FEL ÄR DET?'],
  ['ÖLEN KOSTAR FEMTIOFEM SPÄNN!', ['DU', 'Det är ju en pub.'], 'NITTIOTRE KOSTADE DEN TJUGO! TJUGO!'],
  ['HELA LIVET! HELA JÄVLA LIVET!', ['DU', 'Vad är det med livet?'], 'DET TAR ALDRIG SLUT!'],
  ['BUSSEN! ETTHUNDRANITTON! ALDRIG I TID!', ['DU', 'Det finns inga förare. De är zombies.'], 'DET VAR DE FÖRUT OCKSÅ!'],
  ['UNGDOMAR! OVERALLER! MUSIK!', ['DU', 'Du är alldeles röd i ansiktet.'], 'JAG ÄR INTE RÖD! DU ÄR RÖD!'],
  ['TA AV DIG MÖSSAN INOMHUS!', ['DU', 'Du har ju mössa.'], 'MIN ÄR ARG!'],
  ['VET DU VAD SOM ÄR FEL MED VÄLLINGBY?', ['DU', 'Zombierna?'], 'NEJ! ALLT ANNAT!']
];
// what the rest have to say, by the clothes they wear; everybody takes the next one each time you ask
const STAFF = [['Kan jag hjälpa dig? Nej, det tror jag inte.', D('Jag tittar bara.'), 'Titta någon annanstans.'], ['Vi stänger om en minut.', D('Du är ju inlåst.'), 'Just därför.'], ['Provrummet är upptaget.', D('Av vem?'), 'Fråga inte. Och öppna inte.']];
const TALK = {
  staff: STAFF,
  tant: [['Så där gick man inte klädd förr.', D('Det är en overall.'), 'Det är en pyjamas.'], ['Du står i vägen.', D('För vad?'), 'För allt.']],
  gubbe: [['Det var bättre förr.', D('Före zombierna?'), 'Före dig.'], ['Har du inget jobb?', D('Jag räddar Vällingby.'), 'Det är inget jobb.']],
  bygg: [['Jag har rast.', D('Hur länge då?'), 'Sedan nittiotre.'], ['Det där taket har jag byggt.', D('Det läcker.'), 'Det är du som läcker.']],
  ung: [['Fula skor.', D('De är nya.'), 'Ännu värre.'], ['Spring fortare nästa gång.', D('Såg du mig?'), 'Alla såg dig. Vi skrattade.']],
  sjal: [['Jag var före dig i kön.', D('Det finns ingen kö.'), 'Inte med den attityden.'], ['Du luktar surströmming.', D('Det är ett vapen.'), 'Det märks.']],
  kontor: [['Jag sitter i möte.', D('Du står i en affär.'), 'Mejla mig.'], ['Har du bokat tid?', D('För vad?'), 'För att störa mig.']],
  mamma: [['Tyst, barnen sover.', D('Vilka barn?'), 'De som du väckte.'], ['Torka av fötterna.', D('Det är blod.'), 'Jag frågade inte.']],
  arg: ANGRY_TALK,
  out: [['Jag tar luft. Du förstör den.', D('Är det inte farligt här?'), 'Bara sedan du kom.'], ['Gå inte in. Det är fullt.', D('Det är ju tomt.'), 'Fullt av folk som slipper dig.'], ['Ser jag en zombie så springer jag in.', D('Och jag då?'), 'Du blir kvar. Det är planen.']]
};
export const folkLines = [...Object.values(SAY).map(s => s.slice(1)), ...Object.values(TALK).flat()].flat().map(l => Array.isArray(l) ? l[1] : l);
export const folk = [];
let n = 0;
function chat(f) { const s = SAY[f.R.logo], own = f.at === 'out' ? TALK.out : f.staff ? s ? [s.slice(1), ...STAFF] : STAFF : TALK[f.skin] || STAFF; G.with = f; const l = own[(f.said = (f.said ?? -1) + 1) % own.length]; ui.talk(f.staff && s ? s[0] : 'FOLK', l); }
// in and out: round the counter and the shelves, through the door. now: is there at once, for when nobody was looking
const way = f => { const R = f.R, v = f.home[1]; return [[0, 1.2], ...(f.staff ? [[.1, 4], [.1, 5.35]] : v > 3 ? [[0, 3.6]] : [])].map(p => roomWorld(R, ...p)); };
export function stroll(f, out, now) {
  const R = f.R, door = roomWorld(R, 0, -.9), side = [f.i % 2 ? 1 : -1, f.i % 2 ? -1 : 1].flatMap(k => [2.3, 1.8, 2.7].map(u => roomWorld(R, u * k, -.95))).find(([x, z]) => { const p = { x, y: 0, z }; collide(p, .4); return Math.hypot(p.x - x, p.z - z) < .02 && !G.meleeSpots.some(s => Math.hypot(s.x - x, s.z - z) < 2.6) && !folk.some(q => q !== f && q.R === R && q.spot && Math.hypot(q.spot[0] - x, q.spot[1] - z) < 1); });
  if (out && (!side || R.broken || f.pharm || f.pin || G.walkers?.some(w => w.pal === f && w.at === 'in'))) return false; /* he has a visitor */ const end = out ? side : roomWorld(R, ...f.home); f.spot = out ? side : null; f.at = out ? 'out' : 'in'; f.next = 25 + Math.random() * 45; f.leg = 1; f.wait = 0; f.a = f.a0 + (out ? (f.i % 3 - 1) * .3 - f.turn : 0);
  if (now) { f.path = null; [f.x, f.z] = end; } else { const w = way(f); f.path = out ? [...w.reverse(), door, end] : [door, ...w, end]; } if (f.c) f.c.lo = out || !!f.path; return true;
}
export function buildPeople(pharmacy) {
  for (const R of ROOMS) for (const [[u, v, a, u2, v2], skin, o] of CAST[R.logo] || []) { const [x, z] = roomWorld(R, u, v), out = Math.atan2(R.nx, R.nz); folk.push({ R, i: folk.length, home: [u, v], turn: a, a0: out + a, at: 'in', pharm: skin === 'apotek', staff: u === BEHIND[0], skin, x, z, a: out + a, to: u2 === undefined ? null : [[x, z], roomWorld(R, u2, v2)], leg: 1, wait: 0, r: null, ph: folk.length * 1.7, ...o }); if (u2 === undefined) folk.at(-1).c = addCircle(x, z, .3, 1.8); }
  for (const f of folk) { f.use = { x: f.x, z: f.z, r: 1.9, folk: f, label: f.pharm ? 'Tala med apotekaren' : 'Prata', if: () => !f.path && (f.pharm || (!!f.r && !f.fear)), fn: () => { if (f.pharm) { G.with = f; pharmacy(); } else chat(f); } }; inter.push(f.use); reach(f); }
}
// the staff are talked to across the counter
const reach = f => { if (f.staff && f.at === 'in') [f.use.x, f.use.z] = roomWorld(f.R, ...(f.desk || [BEHIND[0], 4.1])); else { f.use.x = f.x; f.use.z = f.z; } };
const make = f => { stroll(f, Math.random() < .25, true) || stroll(f, false, true); const r = f.r = figure('folk:' + f.skin, () => human(SKINS[f.skin])); r.mesh.material.emissive.setRGB(.07, .065, .055); r.mesh.castShadow = false; r.root.position.set(f.x, .03, f.z); r.root.rotation.y = f.a; r.ph = f.ph; scene.add(r.root); return r; };
export const warmPeople = () => { for (const f of folk) if (!f.r) make(f); };
export function dropPeople() { G.with = null; for (const f of folk) if (f.r) { scene.remove(f.r.root); retire(f.r); f.r = null; } }
export function updPeople(dt, at) {
  n++; for (let i = 0; i < folk.length; i++) {
    const f = folk[i], R = f.R, dx = at.x - R.x, dz = at.z - R.z, d = Math.hypot(dx, dz), seen = d < 38 && dx * R.nx + dz * R.nz > -.7 - R.d; // from behind there is only a wall
    if (!f.r) { if (seen) make(f); else continue; } else if (d > 44) { scene.remove(f.r.root); retire(f.r); f.r = null; continue; }
    if (f.at === 'out' || f.path || !f.c) { const x = P.p.x - f.x, z = P.p.z - f.z, l = Math.hypot(x, z); if (l < .7 && l > .01 && !P.hid && Math.abs(P.p.y) < 1.5) { P.p.x += x / l * (.7 - l); P.p.z += z / l * (.7 - l); } } // you cannot walk through them
   f.r.root.visible = seen; f.acc = (f.acc || 0) + dt; const talk = G.say && G.with?.R === R && (f === G.with || (f.at === G.with.at && !f.path)); if (!seen || (!talk && !f.gab && (n + i) % (d < 12 ? 2 : 4))) continue; const t = Math.min(.12, f.acc); f.acc = 0;
    if ((f.look = (f.look || 0) - t) < 0) { f.look = .5; f.fear = R.broken || enemies.some(e => e.st !== 'dead' && e.st !== 'idle' && Math.hypot(e.p.x - R.x, e.p.z - R.z) < 9); }
    const role = f.gab ? f.gab.who === f ? 'say' : null : !talk ? null : f === G.with && G.say.who !== 'DU' ? 'say' : 'gurn'; f.mate = role && !f.gab && (f === G.with ? folk.find(q => q.R === R && q !== f && q.r && q.at === f.at && !q.path) : G.with); const mn = manner(f, t, role); let speed = 0, a = f.a;
    if (!role && !f.gab && !f.path && G.mode === 'play' && (f.at === 'out' && (f.fear || (f.next -= t) < 0) || f.at === 'in' && !f.fear && (f.next -= t) < 0)) { if (f.at === 'out') stroll(f, false); else if (Math.random() > .4 || !stroll(f, true)) f.next = 30 + Math.random() * 30; }
    if (f.path) { if (!role) { let left = (speed = f.fear ? 3.6 : 1.2) * t; while (left > 0 && f.path) { const [x, z] = f.path[0], l = Math.hypot(x - f.x, z - f.z), s = Math.min(l, left); if (l > .01) { f.a = a = Math.atan2(x - f.x, z - f.z); f.x += (x - f.x) / l * s; f.z += (z - f.z) / l * s; } left -= s + .001; if (l - s < .02) { f.path.shift(); if (!f.path.length) { f.path = null; f.a = f.a0 + (f.at === 'out' ? (f.i % 3 - 1) * .3 - f.turn : 0); if (f.c) f.c.lo = f.at === 'out'; } } } if (Math.hypot(f.x - R.x, f.z - R.z) < 1.5) R.pass = .5; } }
    else if (f.to && f.at === 'in' && !f.fear && !role && !f.gab) { if (f.wait > 0) { f.wait -= t; a = f.a; } else { const [x, z] = f.to[f.leg], l = Math.hypot(x - f.x, z - f.z); if (l < .1) { f.leg ^= 1; f.wait = 2.5 + (i % 3); } else { speed = 1.1; f.a = a = Math.atan2(x - f.x, z - f.z); const s = Math.min(l, speed * t); f.x += (x - f.x) / l * s; f.z += (z - f.z) / l * s; } } }
    if (f.gab) { const g = f.gab.who === f ? f.gab.to : f.gab.who; a = Math.atan2(g.x - f.x, g.z - f.z); } else if (role) { const g = f.chat ? f.mate : G.cam.position; a = Math.atan2(g.x - f.x, g.z - f.z); } else if (!f.fear && !speed && Math.hypot(P.p.x - f.x, P.p.z - f.z) < 3.4) a = Math.atan2(P.p.x - f.x, P.p.z - f.z);
    let q = (a - f.r.root.rotation.y) % 6.2832; if (q > Math.PI) q -= 6.2832; if (q < -Math.PI) q += 6.2832; if (f.sit) { f.look2 = q; f.r.root.rotation.y = f.a0; } else f.r.root.rotation.y += q * Math.min(1, t * 5); reach(f); f.r.root.position.set(f.x, .03, f.z); animate(f.r, { speed, dt: t, crouch: f.fear && !role && !f.path && !f.sit, ...mn }); if (f.sit) seat(f, t, role === 'say' && mn.talk > .5);
  }
}
