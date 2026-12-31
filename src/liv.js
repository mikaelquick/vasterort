// A little life in the town, seldom enough to be worth telling somebody about. A window opens a few floors up, somebody leans out, waves at you and shuts it again. And two of the living who are out on the street at the same time walk up to each other and laugh till they fold, dance a few steps or kiss.
// One window and one meeting at a time, only near you, and never anybody extra on the street: the two who meet are out there anyway, and who stands in the window is borrowed from those who are waiting to be used.
import * as THREE from 'three';
import { G, P, scene } from './game.js';
import { human, figure, retire, animate, part, SKINS } from './characters.js';
import { collide, rayWalls } from './world.js';
import { dance, STEPS, BEAT, festive, put, low } from './fest.js';
import { folk } from './people.js';
import { gabbing } from './gab.js';
import { sfx } from './audio.js';
const rgb = h => new THREE.Color(h).toArray(), R = Math.random, S = Math.sin, C = Math.cos, abs = Math.abs, V = new THREE.Vector3(), clamp = (a, l, h) => Math.max(l, Math.min(h, a));
const calm = () => G.mode === 'play' && !G.hunt && !G.boss && !G.getBoss?.() && !festive();
// ---- two who meet
const MOVES = {
  skratt: [{ f: b => { const s = abs(S(b * 1.5)) * .07; put(low(.22), 0, 0, 0, .62 + s, 0, .05, -.15 + s * 2, .1, 0, -.75, .3, -1.5, .3, -.75, -.3, -1.5, -.3, -.3, -.1, .5, -.3, .1, .5); } }, // both hands on the stomach
    { f: b => { const s = abs(S(b * 1.4)) * .08; put(.95, 0, 0, 0, -.2 + s, 0, -.06, -.42 + s * 2, 0, -.1, -.6, .28, -1.6, .3, -.35 - abs(S(b * .5)) * .5, .12, -.5, 0, -.05, -.08, .1, -.05, .08, .1); } }], // head back, slapping his thigh
  kyss: [{ f: b => put(.95, .05, 0, 0, .14, 0, .04, .1, .1, .26, -1.05, -.22, -.55, .5, -1.05, .22, -.55, -.5, .05, -.04, .05, .05 + .1, .04, 1.15 + S(b * .3) * .1) }, { f: b => put(.94, .05, 0, 0, .14, 0, -.04, .06, -.1, -.26, -1.3, -.12, -.5, .4, -1.3, .12, -.5, -.4, 0, -.06, .06, 0, .06, .06) }]
};
const LEN = { skratt: 5.5, dans: 9, kyss: 3.4 }, YOUNG = new Set(['ung']); let next = 150 + R() * 120, meet = null;
const open = (x, z) => { const p = { x, y: 0, z }; collide(p, .32); return Math.hypot(p.x - x, p.z - z) < .02; }, lane = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l * 4); for (let i = 1; i <= n; i++) if (!open(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return false; return true; };
const free = q => q.r && q.r.root.visible && !q.fest && !q.path === !q.walker && !q.fear && !q.flag && !q.gab && !q.duel && !q.dead && !q.rant && !q.pin && !q.sit && q.at === 'out' && abs((q.y || 0)) < 1.5 && Math.hypot(q.x - P.p.x, q.z - P.p.z) < 24;
export const adults = (a, b) => !YOUNG.has(a.skin) && !YOUNG.has(b.skin);
// where they can meet: halfway, or a step out from the wall so that nobody is shut in behind them
function spot(a, b, gap) {
  const dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1, u = [dx / l, dz / l], N = a.R?.nx !== undefined ? a.R : b.R; for (const k of [1.3, 2, .6, 0]) { const m = [(a.x + b.x) / 2 + (N?.nx || 0) * k, (a.z + b.z) / 2 + (N?.nz || 0) * k], A = [m[0] - u[0] * gap / 2, m[1] - u[1] * gap / 2], B = [m[0] + u[0] * gap / 2, m[1] + u[1] * gap / 2]; if (lane([a.x, a.z], A) && lane([b.x, b.z], B)) return [A, B]; } return null;
}
export function mote(a, b, kind) { // may they, and off they go
  if (meet) return false; if (kind === 'kyss' && !adults(a, b)) kind = 'skratt'; const s = spot(a, b, kind === 'kyss' ? .5 : kind === 'dans' ? 1.15 : .95); if (!s) return false;
  meet = { a, b, kind, st: 'dit', t: 0, len: LEN[kind], ha: 0, step: R() * STEPS.length | 0 }; for (const [i, q] of [a, b].entries()) q.liv = { to: s[i], from: [q.x, q.z], a: q.a, i, on: 0 }; return true;
}
export const moter = () => meet;
const end = home => { for (const q of [meet.a, meet.b]) if (q.liv) { if (home && !q.fear && !q.fest) { q.liv.on = 0; q.liv.to = q.liv.from; q.liv.hem = 1; } else q.liv = null; } if (!home) meet = null; else { meet.st = 'hem'; meet.t = 0; } };
export const slutMote = () => { if (meet) end(false); };
// the feet of one of them. Tells how fast he goes
export function livGang(q, t) {
  const L = q.liv; if (!L.to) return 0; const dx = L.to[0] - q.x, dz = L.to[1] - q.z, l = Math.hypot(dx, dz), s = Math.min(l, 1.25 * t); if (l > .01) { q.a = Math.atan2(dx, dz); q.x += dx / l * s; q.z += dz / l * s; } if (l - s < .03) { L.to = null; if (L.hem) { q.a = L.a; q.liv = null; } } return 1.25;
}
// and what the rest of him does. Laid over the walk like the dances at the party
export function livKropp(q, r, t) { const L = q.liv, on = L?.on && meet; if (!on && !q.dans?.w) return; const m = meet; if (on && m.kind === 'dans') dance(r, q, 1 + (m.step + (m.t / 4.5 | 0)) % STEPS.length, t, G.t * BEAT); else dance(r, q, on ? 1 : 0, t, G.t * 6 + (L?.i || 0) * 1.3, on ? MOVES[m.kind][L.i] : null); }
function updMeet(dt) {
  if (!meet) { if ((next -= dt) > 0 || !calm()) return; next = 3; if (gabbing() || G.say) return;
    const l = [...folk, ...(G.walkers || [])].filter(free); for (const a of l) for (const b of l) { if (a === b || (a.walker && !b.walker) || Math.hypot(a.x - b.x, a.z - b.z) > (a.R === b.R ? 7 : 9) || (b.walker && (b.k < 2 || b.k > b.path.length - 4)) || G.crowd(a.x, a.z, 16)) continue; const k = R(); if (mote(a, b, k < .5 ? 'skratt' : k < .8 ? 'dans' : 'kyss')) { next = 260 + R() * 260; return; } } return; }
  const { a, b } = meet; if (G.mode !== 'play') return; meet.t += dt; if (!a.liv && !b.liv) return void (meet = null); if (meet.st === 'hem') { if (meet.t > 12) end(false); return; }
  if ([a, b].some(q => !q.r || !q.liv || q.fear || q.fest || q.flag || q.duel || q.dead || q.at !== 'out') || !calm()) return end(false); if (G.say && (G.with === a || G.with === b)) return end(true);
  if (meet.st === 'dit') { if (a.liv.to || b.liv.to) { if (meet.t > 14) end(true); return; } meet.st = 'nu'; meet.t = 0; a.a = Math.atan2(b.x - a.x, b.z - a.z); b.a = a.a + Math.PI; }
  const on = meet.t > .5 && meet.t < meet.len; a.liv.on = b.liv.on = on ? 1 : 0; if (on && meet.kind === 'skratt' && (meet.ha -= dt) < 0) { meet.ha = 1.9 + R(); sfx('skratt', 9 + Math.hypot(a.x - P.p.x, a.z - P.p.z)); } if (meet.t > meet.len + .5) end(true);
}
// ---- somebody in a window
const WHO = ['gubbe', 'kontor', 'mamma', 'bygg', 'butik', 'sjal', 'kjell']; let win = null, w = null, wait = 45 + R() * 60, who = 0;
export const fonster = () => w; export const snart = () => { wait = next = 0; };
export function buildLiv() {
  const frame = rgb('#e9e4d8'), wood = rgb('#c9c2b4'), leaf = s => part(win.g, 0, 0, .04, b => { for (const x of [.03, .97]) b.box(-s * x * .5, .5, 0, .035, 1, .045, 0, frame); for (const y of [.02, .98]) b.box(-s * .25, y, 0, .5, .045, .045, 0, frame); b.box(-s * .25, .36, 0, .47, .02, .03, 0, frame); });
  win = { g: new THREE.Group() }; win.room = part(win.g, 0, 0, 0, b => { b.box(0, .5, .012, 1, 1, .01, 0, [1.25, .72, .3]); b.box(0, .85, .02, .16, .05, .012, 0, [2.7, 1.9, 1]); b.box(-.3, .3, .02, .22, .6, .008, 0, [.42, .2, .1]); for (const s of [-1, 1]) b.box(s * .44, .5, .024, .1, 1, .012, 0, [.75, .3, .2]); }); win.sill = part(win.g, 0, 0, 0, b => b.box(0, -.02, .1, 1.06, .05, .2, 0, wood)); win.L = leaf(-1); win.R = leaf(1); win.L.position.x = -.5; win.R.position.x = .5; win.g.visible = false; scene.add(win.g); G.liv = { mote, moter, slut: slutMote, fonster, snart, wave, folk };
}
const lean = { f: b => put(.95, 0, 0, 0, .3, lean.a * .35, 0, -.34, lean.a * .5, S(b) * .08, -2.75, -.32, -.25, .15 + S(b * 1.6) * .62, -.62, .3, -.75, 0, 0, 0, 0, 0, 0, 0), a: 0 }, rest = { f: () => put(.95, 0, 0, 0, .34, lean.a * .35, 0, -.3, lean.a * .5, 0, -.62, -.3, -.75, 0, -.62, .3, -.75, 0, 0, 0, 0, 0, 0, 0), a: 0 };
// can it be seen from here, and is it in the picture
const shown = p => { V.set(p.x, p.y + p.h / 2, p.z).project(G.cam); return V.z < 1 && abs(V.x) < .85 && abs(V.y) < .85; }, sight = p => { const c = G.cam.position; return rayWalls(c.x, c.y, c.z, p.x + p.n[0] * .5, p.y + p.h / 2, p.z + p.n[2] * .5) > .97; };
export function wave(p) { // puts it there, shut
  if (w) close(); const skin = WHO[who++ % WHO.length], g = win.g; w = { p, skin, t: 0, st: 'stangt', open: 0, up: 0, r: null }; g.position.set(p.x + p.n[0] * .03, p.y, p.z + p.n[2] * .03); g.rotation.y = Math.atan2(p.n[0], p.n[2]); for (const q of [win.room, win.sill, win.L, win.R]) q.scale.set(p.w, p.h, 1); win.L.position.x = -p.w / 2; win.R.position.x = p.w / 2; win.L.rotation.y = win.R.rotation.y = 0; g.visible = true;
}
const legs = (r, s) => { for (const l of [r.lR, r.lL]) l.scale.setScalar(s); };
function body() { const r = w.r = figure('folk:' + w.skin, () => human(SKINS[w.skin])); r.mesh.material.emissive.setRGB(.1, .08, .06); r.mesh.castShadow = false; legs(r, .001); /* nothing below the sill: there is only a painted wall */ r.root.visible = true; scene.add(r.root); w.f = {}; w.r.ph = who; }
function close() { win.g.visible = false; if (w.r) { legs(w.r, 1); dance(w.r, w.f, 0, 9); w.r.body.rotation.set(0, 0, 0); scene.remove(w.r.root); retire(w.r); } w = null; wait = 100 + R() * 140; }
export function updFonster(dt) {
  if (!win) return; if (!w) { if ((wait -= dt) > 0 || !calm() || abs(P.p.y) > 4) return; wait = 2; const l = G.W.fonster.filter(p => { const dx = P.p.x - p.x, dz = P.p.z - p.z, d = Math.hypot(dx, dz); return d > 11 && d < 36 && p.y + p.h - P.p.y < d * .6 /* not so high up that you never see it */ && dx * p.n[0] + dz * p.n[2] > d * .5; }), out = l.filter(p => !shown(p)), k = out.length ? out : l.filter(p => Math.hypot(P.p.x - p.x, P.p.z - p.z) > 20); /* best where you are not looking just now */ if (k.length) wave(k[R() * k.length | 0]); return; }
  const p = w.p, dx = P.p.x - p.x, dz = P.p.z - p.z, d = Math.hypot(dx, dz); if (d > 55 || (!calm() && w.st === 'stangt' && G.mode === 'play')) { close(); return; } if (G.mode !== 'play') return; w.t += dt;
  if (w.st === 'stangt') { if (w.t > 50) { close(); wait = 12; } else if (w.t > .4 && d < 38 && shown(p) && sight(p)) { w.st = 'oppet'; w.t = 0; body(); sfx('door', d); } return; }
  const scared = P.kick > .15 /* a shot */, stay = 7.5; if (w.st === 'oppet' && (w.t > stay || scared || !calm())) { w.st = 'stanger'; w.t = 0; }
  const on = w.st === 'oppet'; w.open = clamp(w.open + (on ? dt / .7 : w.up < .25 ? -dt / .6 : 0), 0, 1); w.up = clamp(w.up + (on ? w.open > .6 ? dt / .6 : 0 : -dt / .5), 0, 1); if (!on && !w.open) { sfx('door', d); return close(); }
  const e = w.open * w.open * (3 - 2 * w.open), u = w.up * w.up * (3 - 2 * w.up), r = w.r; win.L.rotation.y = -e * 1.9; win.R.rotation.y = e * 1.9; r.root.visible = u > .02; if (!r.root.visible) return;
  const yaw = Math.atan2(p.n[0], p.n[2]); let q = (Math.atan2(dx, dz) - yaw) % 6.2832; if (q > Math.PI) q -= 6.2832; if (q < -Math.PI) q += 6.2832; lean.a = clamp(q, -1, 1); const out = .1 - (1 - u) * .8; /* out of the room, through what is only painted */ r.root.position.set(p.x + p.n[0] * out, p.y - .85, p.z + p.n[2] * out); r.root.rotation.y = yaw; animate(r, { speed: 0, dt }); dance(r, w.f, 1, dt * 1.4, G.t * 5, w.t > 1.5 && w.t < 6.3 && on ? lean : rest);
}
export function updLiv(dt) { updMeet(dt); updFonster(dt); }
// a new game begins: nobody in the middle of anything
export const lugnt = () => { slutMote(); if (w) close(); wait = 45 + R() * 60; next = 150 + R() * 120; };
