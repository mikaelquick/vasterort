// The dead who are stuck inside the smashed shop windows. They stand with their back to the street until they hear you, then they come up to the hole and reach out.
// Sneak past and they never notice. They cannot get out, but they can be shot, and beaten through the hole when you stand close to it.
import { sank } from './hojd.js';
import { human, figure, retire, animate, flash, SKINS } from './characters.js';
import { sfx } from './audio.js';
import { G, scene, P, burst } from './game.js';
import { rayWalls } from './world.js';
import * as THREE from 'three';
export const dwellers = [];
export function buildDwellers(W) {
  W.dens.forEach((D, i) => { const [x, z] = D.at(D.w * .1, 1.15), e = { D, p: new THREE.Vector3(x, D.y + 1.05, z), u: D.w * .1, v: 1.15, st: 'stand', hp: 5, out: Math.atan2(D.n[0], D.n[1]), a: 0, w: 0, dead: 0, red: 0, r: null, ph: i * 2.1, skin: 3 + (i * 2 + 1) % (SKINS.gast.length - 3), hit(d = 3) { if (e.st === 'dead') return; e.hp -= d; e.red = 1; burst(e.p, 14, '#5a0a08'); if (e.hp <= 0) { e.st = 'dead'; sfx('thud'); } else { e.st = 'reach'; e.keep = 6; sfx('groan', 3); } } }; e.a = e.out + Math.PI + (i % 2 ? .5 : -.4); dwellers.push(e); });
}
// a blow with what you hold in your hand, over the sill and through the hole. Says whether it met anybody
export function slaDwellers(r, arc, d) {
  let any = 0; for (const e of dwellers) { if (!e.r || e.st === 'dead' || Math.abs(e.D.y - P.p.y) > 1.8) continue; const x = e.p.x - P.p.x, z = e.p.z - P.p.z, l = Math.hypot(x, z), q = Math.atan2(x, z) - P.a; if (l > r || (l > .9 && Math.abs(Math.atan2(Math.sin(q), Math.cos(q))) > arc) || rayWalls(P.p.x, P.p.y + 1.35, P.p.z, e.p.x, P.p.y + 1.35, e.p.z) < 1) continue; e.hit(d); any = 1; } return any;
}
let n = 0; export function updDwellers(dt) {
  n++; for (const e of dwellers) {
    const D = e.D, dx = P.p.x - D.x, dz = P.p.z - D.z, d = Math.hypot(dx, dz), front = dx * D.n[0] + dz * D.n[1] > -.5, seen = d < 60 && front && P.p.y - sank(P.p.x, P.p.z) > -2;
    if (!seen) { if (e.r) { scene.remove(e.r.root); retire(e.r); e.r = null; } continue; }
    if (!e.r) { e.r = figure('gast' + e.skin, () => human(SKINS.gast[e.skin])); e.r.mesh.castShadow = false; e.r.ph = e.ph; scene.add(e.r.root); }
    const quiet = (P.r.cr || 0) > .5, vis = G.mode === 'play' && !P.dead; e.keep = Math.max(0, (e.keep || 0) - dt); if (e.st === 'stand' && vis && d < (quiet ? 1.6 : 6.5)) { e.st = 'reach'; sfx('groan', d); } else if (e.st === 'reach' && !e.keep && (d > 11 || !vis)) e.st = 'stand';
    const R = e.st === 'reach', at = R ? Math.max(-D.w + .5, Math.min(D.w - .5, dx * -D.n[1] + dz * D.n[0])) : D.w * .1, side = D.at(1, 0), sg = ((side[0] - D.x) * -D.n[1] + (side[1] - D.z) * D.n[0]) > 0 ? 1 : -1; let sp = 0;
    if (e.st !== 'dead') { const tu = R ? at * sg : at, tv = R ? .42 : 1.15, l = Math.hypot(tu - e.u, tv - e.v); if (l > .05) { sp = R ? 1.5 : .6; const s = Math.min(l, sp * dt) / l; e.u += (tu - e.u) * s; e.v += (tv - e.v) * s; } } else e.dead = Math.min(1, e.dead + dt * 1.7);
    const [x, z] = D.at(e.u, e.v), want = R ? Math.atan2(P.p.x - x, P.p.z - z) : e.st === 'dead' ? e.a : e.out + Math.PI + (D.i % 2 ? .5 : -.4) + Math.sin(G.t * .3 + e.ph) * .25; let q = (want - e.a) % 6.2832; if (q > Math.PI) q -= 6.2832; if (q < -Math.PI) q += 6.2832; e.a += q * Math.min(1, dt * (R ? 5 : 1.2));
    e.w += ((R && e.v < .6 ? .34 + .16 * Math.sin(G.t * 5 + e.ph) : 0) - e.w) * Math.min(1, dt * 5); e.p.set(x, D.y + (e.dead > .6 ? -9 : 1.05), z); e.r.root.position.set(x, D.y, z); e.r.root.rotation.y = e.a; if (e.red > 0) flash(e.r, e.red = Math.max(0, e.red - dt * 5));
    e.r.root.visible = true; if (d < 14 || (n + D.i) % 3 === 0) animate(e.r, { speed: sp, dt: d < 14 ? dt : dt * 3, zombie: 1, wind: e.w, dead: e.dead, hurt: e.red });
  }
}
