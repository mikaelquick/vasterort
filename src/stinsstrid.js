// The last fight: how Stinsen arrives, his blows with the spade, the stamp and the train he calls, and what happens when he falls. How he fights when half of him is left is in stinsen.js, his rows of blows in skogsra.js.
// boss is null when he is not there. Only this file sets it; everybody else reads it
import * as THREE from 'three';
import { HOGST, niva, vila } from './niva.js';
import { $V, G, P, S, SPECIAL, SPOTS, angd, burst, drop_, enemies, hurtPlayer, isFree2, picks, pusta, quake, scene, slam, snart, spawn, vunnit } from './game.js';
import { Batch, place, rayWalls } from './world.js';
import { DAWN } from './dygn.js';
import { announce } from './film.js';
import { calm as calmGround, wave as eld } from './vagor.js';
import { crush, mow } from './tyngd.js';
import { dropSpecial } from './specials.js';
import { duelStep, ground, hot, hush, rise, talk, warn } from './stinsen.js';
import { PAUS, dags, galen, galna, slut } from './galen.js';
import { huntWon } from './hunt.js';
import { impact, over as leapt } from './svep.js';
import { raAim, raAll, raAngry, raArc, raBegin, raDmg, raGreedy, raHit, raNext, raReach, raStep, raSwing, raTurn, raWind } from './skogsra.js';
import { sfx } from './audio.js';
import { ui } from './ui.js';
const ROP = .6; // how long he waves for the train
const R = Math.random, BONE = '#c9bd98';
export let boss = null;
export function startBoss() {
  endBoss();
  for (const e of [...enemies]) if (!e.frozen) drop_(e);
  const open = (x, z) => [0, 1, 2, 3, 4, 5, 6, 7].every(i => isFree2(x + Math.cos(i * .785) * 3.4, z + Math.sin(i * .785) * 3.4)) && rayWalls(P.p.x, 1.6, P.p.z, x, 1.6, z) === 1, tries = Array.from({ length: 48 }, (_, i) => {
    const a = i * 2.4, d = 11 + i % 5 * 2;
    return [P.p.x + Math.cos(a) * d, P.p.z + Math.sin(a) * d];
  }), [x, z] = tries.find(q => open(...q)) || place(P.p.x - 6, P.p.z - 15, 1.4), e = spawn('stins', x, z, { raw: 1, boss: 1 });
  boss = { e, stage: 1, intro: 3.2, cd: .5, train: null, ph: 0, sum: 0 };
  e.st = 'chase';
  e.det = 1;
  sfx('roar');
  sfx('bell');
  if (!S.q.st2 && !G.hunt) S.q.f_stins = 0; // the last fight always begins with his entrance over the roof, not only the first time; Space skips it
  announce(e);
  G.rage = 1;
  quake(1);
  if (S.q.st2) { rise(e, boss); e.hp = e.max / 2; } // he goes on from where he was
}
// half beaten he sends the others away and does it himself
export function alone(e) { S.q.st2 = 1; if (boss.train) { scene.remove(boss.train.m, boss.train.r); boss.train = null; } rise(e, boss, true); boss.film = 1; G.save(); }
// his blows with the spade
function spade(e, dt, d, to) {
  const B = boss;
  e.t += dt;
  mow(e);
  if (B.act === 'wind') {
    const q = Math.min(1, e.t / e.wind), v = raWind(e, d);
    e.a += (P.beat === e || !raTurn(e) ? 0 : 1) * angd(e.a, to) * Math.min(1, dt * 4 * (1 - q * .6));
    if (q >= 1) { B.act = 'swing'; e.t = 0; e.done = false; raSwing(e, d); }
    return [v, q, 0];
  }
  if (snart(e)) e.t = Math.min(e.t, raHit(e) - .001);
  const v = raStep(e, d), q = Math.min(1, e.t / raAll(e));
  if (raAim(e) && P.beat !== e) e.a += angd(e.a, to) * Math.min(1, dt * 7);
  if (e.t >= raHit(e)) {
    slam(e);
    if (!e.done) {
      e.done = true;
      impact(e, d);
      crush(e);
      ground(e, B);
      if (d < raReach(e) && Math.abs(angd(e.a, to)) < raArc(e) && Math.abs(P.p.y - e.p.y) < 2 && !leapt(e, P.p, P.hop)) hurtPlayer(Math.min(raDmg(e), B.stage === 2 ? 3 : 9), e.p);
    }
  } /* more of them, so each one a little less */
  if (q >= 1) {
    if (!P.dead && raNext(e, d, P)) B.act = 'wind';
    else {
      B.act = null;
      B.cd = (B.stage === 2 ? .3 + R() * .15 : .5 + R() * .15) * PAUS[galen(B)] * vila(); /* no pause at all: what you get to breathe in is a calm row (VILA in skogsra.js) */
      pusta(e, d);
      if (e.andas > 0) B.cd = Math.max(B.cd, e.andas + .1);
    }
  }
  return [v, 0, q];
}
export function endBoss() { if (boss) { slut(); hush(boss); if (boss.train2) scene.remove(boss.train2.m, boss.train2.r); calmGround(); if (boss.train) scene.remove(boss.train.m, boss.train.r); } boss = null; G.boss = null; G.rage = 0; }
function mkTrain(e, a = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z) + (R() - .5) * .3) {
  const g = new THREE.Group(), b = new Batch(), c = [.35, .95, .6];
  for (let i = 0; i < 3; i++) {
    const z = -i * 11;
    b.box(0, 1.9, z, 2.7, 2.7, 10.4, 0, c);
    b.box(0, 3.35, z, 2.3, .3, 10, 0, [.2, .6, .4]);
    for (let k = -4; k <= 4; k++) b.box(0, 2.25, z + k * 1.1, 2.76, .9, .8, 0, [1, 1, .55]);
  }
  b.box(0, 2.3, 5.25, 2.2, 1, .1, 0, [1, 1, .6]);
  for (const s of [-.9, .9]) b.box(s, 1, 5.25, .35, .3, .1, 0, [3, 3, 2]);
  const m = b.mesh(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: .55, depthWrite: false }), false);
  m.receiveShadow = false;
  g.add(m);
  g.rotation.y = a;
  g.visible = false;
  const o = P.p.clone(),
    r = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 110).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(.3, 2, 1), transparent: true, opacity: .2, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  r.position.set(o.x, .05, o.z);
  r.rotation.y = a;
  scene.add(g, r);
  boss.train = { m: g, r, o, d: $V(Math.sin(a), 0, Math.cos(a)), a, t: 0 };
  sfx('train');
}
export function updBoss(e, dt, d, to) {
  const B = boss;
  G.boss = e;
  if (!B) return [0, 0, 0];
  galna(e, B, dt);
  dags(e, B);
  if (G.mode === 'film') return [0, 0, 0];
  talk(e, B, dt);
  hot(e, B, dt);
  warn(e, B);
  if (d > 60 && !B.act) { const [x, z] = place(-52, -26, 2); e.p.set(x, 0, z); }
  if (B.intro > 0) { B.intro -= dt; e.a += angd(e.a, to) * dt * 3; return [0, B.intro > 1 ? .8 : 0, 0]; }
  B.ph = e.hp < e.max * .66 ? 2 : e.hp < e.max * .83 ? 1 : 0;
  for (const k of ['train', 'train2']) if (B[k]) {
    const T = B[k];
    T.t += dt;
    T.r.material.opacity = T.t < 1.3 ? .15 + .3 * Math.abs(Math.sin(T.t * 9)) : .1;
    if (T.t > 1.3) {
      T.m.visible = true;
      const s = -62 + (T.t - 1.3) * 52;
      T.m.position.copy(T.o).addScaledVector(T.d, s);
      const r = P.p.clone().sub(T.o), al = r.dot(T.d), si = Math.abs(r.x * T.d.z - r.z * T.d.x);
      if (si < 1.75 && al < s + 5.5 && al > s - 28) hurtPlayer(4, P.p.clone().add($V(T.d.z, 0, -T.d.x)));
      quake(.25);
      if (s > 90) { scene.remove(T.m, T.r); B[k] = null; }
    }
  }
  if (galen(B) > 2 && B.train?.t > 1.7 && !B.train.par) { const T = B.train; T.par = 1; mkTrain(e, T.a + (R() < .5 ? 1 : -1) * Math.PI / 2); B.train2 = B.train; B.train2.par = 1; B.train = T; } /* at the end there are two of them, and the other one crosses */
  if (B.twice > 0 && (B.twice -= dt) <= 0) eld(e.p.x, e.p.y, e.p.z, 14, 2);
  if (e.kneel > 0) { B.twice = 0; e.kneel -= dt; if (!e.only) B.cd = Math.min(B.cd, .3); /* up again and straight at you: he has had his rest */ return [0, 0, 0]; } if (B.act === 'swing' || B.act === 'wind') return spade(e, dt, d, to);
  if (B.act === 'cast') {
    e.t += dt;
    if (e.t > ROP) { B.act = null; B.cd = .1; e.svar = Math.max(e.svar || 0, 2); } /* he only waves it in, and fights while it runs. The next row is a calm one: there is a train to get out of the way of as well */
    e.a += angd(e.a, to) * Math.min(1, dt * 5);
    return [d > e.rng * .9 ? 2.6 : 0, e.t < .9 ? .9 : 0, 0];
  }
  if (B.stage === 2) return duelStep(e, dt, d, to, B, () => cast(e, d));
  if (B.sum < B.ph) { B.sum = B.ph; sfx('bell'); quake(.6); } // he gets angrier and faster, but calls nobody: it is only the two of you
  raGreedy(e, d, P, B);
  e.t0 ??= G.stats.time;
  B.cd -= dt;
  e.a += angd(e.a, to + (e.stuck > 0 ? e.side : 0)) * Math.min(1, dt * 5);
  if (e.lj > 0) e.lj -= dt;
  if (B.cd < .3 && d > e.rng + .8 && d < 10 && !(e.lj > 0) && Math.abs(angd(e.a, to)) < .5) {
    raBegin(e, d, (B.far = !B.far) ? 'H' : 'N');
    B.act = 'wind';
    return [0, 0, 0];
  }
  if (d < e.rng && B.cd < .5 && (B.sw || 0) < 5) { e.hurry = B.ph; raBegin(e, d); B.sw = (B.sw || 0) + e.mv.length; B.act = 'wind'; return [0, 0, 0]; }
  if (B.cd <= 0 && d < 20) return cast(e, d);
  return [d > e.rng * .8 ? (e.sp + B.ph * .8) * (d > 12 ? 1.7 : 1) : 0, 0, 0];
}
// nothing on the ground to stand and wait for: he stamps, and now and then he calls the train and comes walking while it does
function cast(e, d) {
  const B = boss;
  B.sw = 0;
  if ((B.n = (B.n || 0) + 1) % 3 && d < 10) { raBegin(e, d, 'M'); B.act = 'wind'; return [0, 0, 0]; }
  if (B.n % 3 && B.stage === 1) { B.cd = .6; return [e.sp * 1.7, 0, 0]; }
  e.t = 0; B.act = 'cast'; B.kind = 'train'; mkTrain(e); ui.toast('train ! run'); return [0, 0, 0];
}
export function win() {
  const e = boss.e;
  if (G.hunt) { endBoss(); e.boss = 0; sfx('roar'); quake(1); huntWon(); return; }
  S.q.win = 1;
  S.q.igen = 0;
  G.save();
  G.nyss = vunnit();
  G.nyniva = niva() === HOGST ? 2 : G.nyss ? 1 : 0; // what the last page tells: that he beat the hardest, or that he may choose from now on
  const p = e.p.clone();
  endBoss();
  if (!S.q.minigun) dropSpecial('minigun', p, SPECIAL.minigun);
  { const q = picks.find(q => q.k === 'minigun'); if (q) { q.mine = .5; q.m.visible = false; } } /* his at once, before the credits */ G.dawnT = 1;
  S.clock = DAWN;
  for (const s of SPOTS) if (!S.dead[s.id]) S.dead[s.id] = [+s.x.toFixed(1), +s.z.toFixed(1), 0, s.y];
  G.save();
  for (const x of enemies) if (x.st !== 'dead') { x.st = 'dead'; x.t = 0; }
  sfx('roar');
  quake(1);
  for (let i = 0; i < 5; i++) setTimeout(() => {
    burst(p.clone().setY(p.y + 1 + i * .5), 40, i % 2 ? '#ffb050' : BONE, 9, .16, 9, 1.4, 6);
    sfx('burst');
  }, i * 260);
  const mine = S, show = () => { if (S !== mine || G.hunt) return; /* he has begun another game meanwhile */ if (G.mode !== 'play') return void setTimeout(show, 400); sfx('relic'); ui.ending(G.stats); }; setTimeout(show, 5200);
}
