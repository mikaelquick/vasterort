// Dead gulls: they sail over the square, screech, dive, and make off with your sausage. A missed dive leaves them on the ground for a moment.
import { sank } from './hojd.js';
import * as THREE from 'three';
import { G, P, enemies, hurtPlayer, pickMesh, burst, ui } from './game.js';
import { collide, groundY, rayWalls } from './world.js';
import { animate } from './characters.js';
import { sfx } from './audio.js';
const V = new THREE.Vector3(), R = Math.random, turn = (a, b) => { let d = (b - a) % 6.2832; if (d > Math.PI) d -= 6.2832; if (d < -Math.PI) d += 6.2832; return d; };
export const dropLoot = e => { if (e.loot) { e.loot.removeFromParent(); e.loot = null; return true; } };
const steer = (e, x, y, z, sp, k, dt) => { V.set(x - e.p.x, y - e.p.y, z - e.p.z); const l = V.length(); V.multiplyScalar(l > .01 ? sp * Math.min(1, l / 2) / l : 0); e.v.lerp(V, 1 - Math.exp(-dt * k)); };
export function updGull(e, dt, d) {
  const open = G.mode === 'play' && !P.dead && !P.room && P.p.y - sank(P.p.x, P.p.z) > -1 && G.zoneOf(P.p) === 'out', gy = groundY(e.p.x, e.p.z), py = groundY(P.p.x, P.p.z); let flap = .5, dive = 0, hot = 0, face = null; e.th = (e.th ?? R() * 6) + dt * (e.st === 'idle' ? .55 : .9);
  if (e.st === 'idle') {
    if (e.srch > 0) e.srch -= dt; const c = e.srch > 0 && e.sus ? e.sus : e.home, r = e.srch > 0 ? 4 : 8; steer(e, c.x + Math.cos(e.th) * r, gy * .5 + (e.srch > 0 ? 5.5 : 9.5) + Math.sin(e.th * 1.7), c.z + Math.sin(e.th) * r, 6, 2, dt); flap = Math.sin(e.th * 3) > .2 ? .6 : 0;
    const range = P.crouch ? 6 : P.sprint ? 21 : 14; if (open && d < range) e.det += dt * (.35 + .9 * (1 - d / range)); else e.det = Math.max(0, e.det - dt * .3); if (e.det >= 1) { e.st = 'chase'; e.lost = 0; e.cd = 1 + R() * 2; sfx('gull', d * .6); }
  } else if (e.st === 'chase') {
    hot = .4; if (e.loot) { // away with the catch
      e.fled = (e.fled || 0) + dt; steer(e, e.home.x + Math.cos(e.th) * 9, 9, e.home.z + Math.sin(e.th) * 9, 9.5, 2, dt); flap = 1; if (e.fled > 14) { dropLoot(e); e.fled = 0; e.st = 'idle'; e.det = 0; }
    } else {
      e.lost = open ? 0 : e.lost + dt; if (e.lost > 2.5) { e.st = 'idle'; e.det = 0; } steer(e, P.p.x + Math.cos(e.th) * 7, py + 5.4 + Math.sin(e.th * 2) * .5, P.p.z + Math.sin(e.th) * 7, 9, 2.4, dt); flap = .8;
      if (open && e.cd <= 0 && d > 3 && d < 14 && !enemies.some(o => o !== e && o.kind === 'mas' && (o.st === 'wind' || o.st === 'swing')) && rayWalls(e.p.x, e.p.y, e.p.z, P.p.x, P.p.y + 1.2, P.p.z) === 1) { e.st = 'wind'; e.t = 0; sfx('gull', d * .3); }
    }
  } else if (e.st === 'wind') { // hangs in the air: the moment to shoot or get ready to roll
    hot = .8; e.t += dt; steer(e, e.p.x, e.p.y + 1, e.p.z, 1.6, 5, dt); flap = 1.6; face = Math.atan2(P.p.x - e.p.x, P.p.z - e.p.z);
    if (e.t > .75) { e.st = 'swing'; e.t = 0; e.v.set(P.p.x + P.v.x * .32 - e.p.x, P.p.y + 1 - e.p.y, P.p.z + P.v.z * .32 - e.p.z).normalize().multiplyScalar(17); sfx('swing', d * .4); }
  } else if (e.st === 'swing') {
    hot = 1; e.t += dt; dive = 1; flap = 0; const hit = Math.hypot(e.p.x - P.p.x, e.p.y - P.p.y - 1, e.p.z - P.p.z) < 1.2, up = () => { e.st = 'chase'; e.cd = 2.6 + R() * 2.4; e.v.set(e.v.x * .4, 7, e.v.z * .4); };
    if (hit && P.inv <= 0 && !P.dead) { hurtPlayer(e.dmg, e.p); if (G.S.korv > 0 && !P.dead) { G.S.korv--; e.loot = pickMesh('korv'); e.loot.position.set(0, -.04, .36); e.loot.rotation.y = 1.57; e.r.head.add(e.loot); e.fled = 0; ui.toast('f.mas arrow korv'); G.save(); } up(); }
    else if (e.p.y < gy + .35) { e.st = 'stun'; e.t = 1.1; e.v.set(e.v.x * .15, 0, e.v.z * .15); burst(e.p, 8, '#d8d8d0', 3, .08, 2, .6, 5); sfx('thud', d); } else if (e.t > 1.4) up();
  } else { hot = .6; e.t -= dt; e.v.x *= Math.exp(-dt * 4); e.v.z *= Math.exp(-dt * 4); e.v.y -= 14 * dt; flap = 1.3; if (e.t <= 0) { e.st = 'chase'; e.cd = Math.max(e.cd, 1.4); e.v.y = 6; } }
  e.kb.multiplyScalar(Math.exp(-dt * 7)); e.p.addScaledVector(e.v, dt).addScaledVector(e.kb, dt); collide(e.p, .45, true); e.p.y = Math.max(e.p.y, groundY(e.p.x, e.p.z) + .1);
  const l = Math.hypot(e.v.x, e.v.z), w = face ?? (l > .5 ? Math.atan2(e.v.x, e.v.z) : e.a), q = turn(e.a, w); e.a += q * Math.min(1, dt * 7); e.r.root.position.copy(e.p); e.r.root.rotation.y = e.a; animate(e.r, { speed: l, dt, flap, dive, bank: Math.max(-.7, Math.min(.7, -q * 1.4)), pitch: dive ? Math.atan2(-e.v.y, l) : 0 }); return hot;
}
