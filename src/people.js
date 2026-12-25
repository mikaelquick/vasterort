// The living: staff and customers who have locked themselves in the shops. Seen through the windows, and you can go in to them.
// Figures exist only for shops close to the player and share one skinned mesh per type, like the dead.
import { human, figure, retire, animate, SKINS } from './characters.js';
import { ROOMS, roomWorld } from './rooms.js';
import { addCircle } from './world.js';
import { G, scene, inter, enemies, P, ui, manner } from './game.js';
// u along the wall, v into the shop, facing (0 = out towards the window), type; a second point makes them walk
const BEHIND = [-1.5, 5.35, 0], DESK = [-1.2, 3.75, 3.1], LEFT = [-2.35, 1.15, .3], RIGHT = [2.35, 1.2, -.3], SHELF = [1.3, 3.75, 3.1], WALK = [2.75, 1.5, 0, 2.75, 4.6];
const CAST = {
  hjartat: [[BEHIND, 'apotek'], [RIGHT, 'apotek2'], [DESK, 'tant'], [LEFT, 'bygg']], pressbyran: [[BEHIND, 'pressbyran'], [WALK, 'ung']], espresso: [[BEHIND, 'barista'], [LEFT, 'sjal'], [RIGHT, 'kontor']], kjell: [[BEHIND, 'kjell'], [WALK, 'gubbe']], gina: [[BEHIND, 'butik'], [RIGHT, 'mamma']], hemtex: [[DESK, 'tant'], [BEHIND, 'butik']],
  interflora: [[BEHIND, 'florist'], [RIGHT, 'gubbe']], synsam: [[BEHIND, 'apotek2'], [LEFT, 'kontor']], lindex: [[WALK, 'sjal'], [BEHIND, 'butik']], stadium: [[BEHIND, 'kjell'], [RIGHT, 'ung']], normal: [[BEHIND, 'butik'], [LEFT, 'mamma']], kicks: [[BEHIND, 'butik'], [RIGHT, 'sjal']], olearys: [[BEHIND, 'barista'], [LEFT, 'bygg'], [RIGHT, 'ung']], nostalgi: [[BEHIND, 'gubbe'], [DESK, 'tant']], clas: [[BEHIND, 'kjell'], [WALK, 'bygg']], tiger: [[RIGHT, 'mamma']]
};
const SAY = {
  pressbyran: ['BUTIKSBITRÄDET', 'Köp något eller gå.', ['DU', 'Det är zombies där ute.'], 'Då stänger du dörren efter dig.'],
  espresso: ['BARISTAN', 'Nej, vi har inte havremjölk.', ['DU', 'Jag sa inget.'], 'Kasta en burk så går de efter ljudet. Gå efter den du med.'],
  interflora: ['FLORISTEN', 'Rör inte blommorna.', ['DU', 'Något tips?'], 'De blinda ser inget men hör allt. Så håll tyst.'],
  olearys: ['BARTENDERN', 'Du får inget att dricka.', ['DU', 'Hur slår man Stinsen?'], 'Med tåget. Ställ dig gärna bredvid.'],
  nostalgi: ['SAMLAREN', 'Fingrarna bort från hyllan.', ['DU', 'Har du något att slå med?'], 'Det ligger skräp på stan. Ta ett, lämna ditt. Jag städar inte.'],
  clas: ['SÄLJAREN', 'Vi har rast. Alltid.', ['DU', 'Något tips?'], 'Slå på en bil så tjuter larmet. Då springer de dit, inte hit.'],
  kjell: ['SÄLJAREN', 'Du har säkert tappat kvittot.', ['DU', 'Något tips?'], 'Håll dig i mörkret så syns du inte. Skönt för alla.'],
  stadium: ['SÄLJAREN', 'Du ser otränad ut.', ['DU', 'Jag springer ju jämt.'], 'Spring och tryck k:C så glider du. Snyggare än så blir det inte.']
};
export const folk = [];
let n = 0;
export function buildPeople(pharmacy) {
  for (const R of ROOMS) for (const [[u, v, a, u2, v2], skin] of CAST[R.logo] || []) { const [x, z] = roomWorld(R, u, v), out = Math.atan2(R.nx, R.nz); folk.push({ R, staff: u === BEHIND[0], skin, x, z, a: out + a, to: u2 === undefined ? null : [[x, z], roomWorld(R, u2, v2)], leg: 1, wait: 0, r: null, ph: folk.length * 1.7 }); if (u2 === undefined) addCircle(x, z, .3, 1.8); }
  for (const R of ROOMS) { const pharm = R.logo === 'hjartat', s = SAY[R.logo]; if (!pharm && !s) continue; const [x, z] = roomWorld(R, BEHIND[0], 4.1); inter.push({ x, z, r: 1.9, label: pharm ? 'Tala med apotekaren' : 'Prata', fn: pharm ? pharmacy : () => ui.talk(s[0], s.slice(1)) }); }
}
const make = f => { const r = f.r = figure('folk:' + f.skin, () => human(SKINS[f.skin])); r.mesh.material.emissive.setRGB(.07, .065, .055); r.mesh.castShadow = false; r.root.position.set(f.x, .03, f.z); r.root.rotation.y = f.a; r.ph = f.ph; scene.add(r.root); return r; };
export const warmPeople = () => { for (const f of folk) if (!f.r) make(f); };
export function dropPeople() { for (const f of folk) if (f.r) { scene.remove(f.r.root); retire(f.r); f.r = null; } }
export function updPeople(dt, at) {
  n++; for (let i = 0; i < folk.length; i++) {
    const f = folk[i], R = f.R, dx = at.x - R.x, dz = at.z - R.z, d = Math.hypot(dx, dz), seen = d < 38 && dx * R.nx + dz * R.nz > -6.5; // from behind there is only a wall
    if (!f.r) { if (seen) make(f); else continue; } else if (d > 44) { scene.remove(f.r.root); retire(f.r); f.r = null; continue; }
    f.r.root.visible = seen; f.acc = (f.acc || 0) + dt; if (!seen || (n + i) % (d < 12 ? 2 : 4)) continue; const t = Math.min(.12, f.acc); f.acc = 0;
    if ((f.look = (f.look || 0) - t) < 0) { f.look = .5; f.fear = R.broken || enemies.some(e => e.st !== 'dead' && e.st !== 'idle' && Math.hypot(e.p.x - R.x, e.p.z - R.z) < 9); }
    const role = !G.say || P.room !== R ? null : f.staff && G.say.who !== 'DU' ? 'say' : 'gurn'; f.mate = role && folk.find(q => q.R === R && q !== f && (f.staff || q.staff)); const mn = manner(f, t, role); let speed = 0, a = f.a; if (f.to && !f.fear && !role) { if (f.wait > 0) { f.wait -= t; a = f.a; } else { const [x, z] = f.to[f.leg], l = Math.hypot(x - f.x, z - f.z); if (l < .1) { f.leg ^= 1; f.wait = 2.5 + (i % 3); } else { speed = 1.1; f.a = a = Math.atan2(x - f.x, z - f.z); const s = Math.min(l, speed * t); f.x += (x - f.x) / l * s; f.z += (z - f.z) / l * s; } } }
    if (role) { const g = f.chat ? f.mate : G.cam.position; a = Math.atan2(g.x - f.x, g.z - f.z); } else if (!f.fear && !speed && Math.hypot(P.p.x - f.x, P.p.z - f.z) < 3.4) a = Math.atan2(P.p.x - f.x, P.p.z - f.z);
    let q = (a - f.r.root.rotation.y) % 6.2832; if (q > Math.PI) q -= 6.2832; if (q < -Math.PI) q += 6.2832; f.r.root.rotation.y += q * Math.min(1, t * 5); f.r.root.position.set(f.x, .03, f.z); animate(f.r, { speed, dt: t, crouch: f.fear && !role, ...mn });
  }
}
