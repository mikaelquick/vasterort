// Where to go next: a soft pillar of light over each goal. The pins in ui.js follow the same list.
import * as THREE from 'three';
import { G, P, scene, objective } from './game.js';
const beams = []; let geo;
function make() {
  if (!geo) { geo = new THREE.CylinderGeometry(.5, .28, 64, 10, 6, true).translate(0, 32, 0); const p = geo.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) c.fill((1 - p.getY(i) / 64) ** 1.6, i * 3, i * 3 + 3); geo.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xff4038, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); m.visible = false; scene.add(m); return m;
}
export function buildGoals() { for (let i = 0; i < 4; i++) beams.push(make()); }
export function updGoals(dt) {
  const mk = G.mode === 'title' || G.mode === 'end' ? [] : objective()[1], out = G.zoneOf(P.p) === 'out' && !P.room && P.p.y > -1; beams.forEach((b, i) => { const m = mk[i], d = m ? Math.hypot(m.x - P.p.x, m.z - P.p.z) : 0, want = m && out ? Math.max(0, Math.min(1, (d - 7) / 18)) * .42 : 0; if (m && b.key !== m.c + m.x) { b.key = m.c + m.x; b.position.set(m.x, 0, m.z); b.material.opacity = 0; } b.material.opacity += (want - b.material.opacity) * Math.min(1, dt * 3); b.visible = b.material.opacity > .01; b.scale.x = b.scale.z = 1 + d * .012 + Math.sin(G.t * 1.6 + i) * .08; });
}
