// The shadows of what stands still are kept. Houses, trees and lamp posts are drawn into a picture of their own, seen from the sun, and only what moves is drawn on top of a copy of it: more than a third of all there was to draw is gone.
// The sun's window stays where it is until he has walked STEP metres, and then everything is drawn anew, as it used to be for every other picture. It is also drawn anew at once when anything in the town has moved, come or gone.
import * as THREE from 'three';
export const STEP = 8, WIDER = 1.09; // the window is a little larger, so that the edge of the shadows is never nearer than before
const R = new THREE.Vector3(), U = new THREE.Vector3(), D = new THREE.Vector3(), at = new THREE.Vector3(1e9, 0, 0), T = new THREE.Vector3();
let ren, sun, scene, out, live = null, kept = null, dirty = true, nodes = [], state = null, dyn = new Set(), kids = 0, own, clear_;
export const stats = { all: 0, some: 0, off: false };
const SUN = [-78, 62, 62];
// where the sun looks: moved in whole dots of the shadow picture, so that no edge crawls when it moves
export function aim(x, z) {
  if (Math.hypot(x - at.x, z - at.z) < STEP) return; at.set(x, 0, z); dirty = true; if (!R.lengthSq()) { D.set(...SUN).normalize(); R.crossVectors(THREE.Object3D.DEFAULT_UP, D).normalize(); U.crossVectors(D, R).normalize(); }
  const c = sun.shadow.camera, s = (c.right - c.left) / sun.shadow.mapSize.x, r = Math.round(at.dot(R) / s) * s, u = Math.round(at.dot(U) / s) * s, d = at.dot(D);
  sun.target.position.set(0, 0, 0).addScaledVector(R, r).addScaledVector(U, u).addScaledVector(D, d); sun.position.copy(sun.target.position).add(T.set(...SUN));
}
export const anew = () => { dirty = true; at.x = 1e9; };
// everything in the town that throws a shadow, and what it hangs in
function list() {
  nodes = []; const walk = o => { let n = o.isMesh && o.castShadow ? 1 : 0; for (const c of o.children) n |= walk(c); if (n) nodes.push(o); return n; }; for (const o of out) walk(o); state = new Float64Array(nodes.length * 6); kids = count(); look();
}
const count = () => { let n = 0; for (const o of nodes) n += o.children.length; return n; };
const far = o => { const s = o.isMesh && !o.children.length && o.geometry.boundingSphere; return s && o.matrixWorld.elements[12] === 0 && Math.hypot(s.center.x - at.x, s.center.z - at.z) > 135 + s.radius; };
// has anything changed since it was drawn? What moves again and again is from then on drawn with the living
function look() {
  let ch = false; for (let i = 0; i < nodes.length; i++) { const o = nodes[i], e = o.matrixWorld.elements, j = i * 6, v = (o.visible ? 1 : 0) + (o.castShadow ? 2 : 0), g = o.isInstancedMesh ? o.instanceMatrix.version + o.count * 1e4 : 0;
    const moved = state[j + 1] !== e[12] || state[j + 2] !== e[13] || state[j + 3] !== e[14] || state[j + 4] !== e[0] + e[5] * 3 + e[8] * 7 || state[j + 5] !== g;
    if (!moved && state[j] === v) continue; state[j] = v; state[j + 1] = e[12]; state[j + 2] = e[13]; state[j + 3] = e[14]; state[j + 4] = e[0] + e[5] * 3 + e[8] * 7; state[j + 5] = g; if (dyn.has(o) || far(o)) continue; ch = true; if (moved && o.isMesh && !o.children.length) { o.userData.ror = (o.userData.ror || 0) + 1; if (o.userData.ror > 6) dyn.add(o); }
  }
  return ch;
}
const seen = o => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
const whole = { visible: true, layers: new THREE.Layers(), children: [] }, some = { visible: true, layers: new THREE.Layers(), children: [] };
export function keepShadows(r, s, light, town) {
  ren = r; scene = s; sun = light; out = town; whole.children = town; own = ren.shadowMap.render; clear_ = ren.clear; const M = ren.shadowMap;
  M.render = (lights, sc, cam) => {
    const S = sun.shadow; if (stats.off || sc !== scene || !lights.length || !S.needsUpdate || (!M.autoUpdate && !M.needsUpdate)) return own.call(M, lights, sc, cam);
    if (S.map !== live || !S.map) { kept?.depthTexture?.dispose(); kept?.dispose(); kept = null; dirty = true; } if (!nodes.length || count() !== kids) { list(); dirty = true; } if (look()) dirty = true;
    if (dirty) { S.map = kept; const hid = []; for (const o of dyn) if (o.castShadow) { o.castShadow = false; hid.push(o); } own.call(M, lights, whole, cam); for (const o of hid) o.castShadow = true; kept = S.map; S.map = live; dirty = false; stats.all++; }
    S.needsUpdate = true; if (!M.autoUpdate) M.needsUpdate = true; some.children.length = 0; for (const c of scene.children) if (!out.includes(c)) some.children.push(c); for (const o of dyn) if (seen(o)) some.children.push(o);
    // instead of being wiped, the picture begins as a copy of the one that is kept
    ren.clear = () => { ren.clear = clear_; const gl = ren.getContext(), P = ren.properties, w = kept.width; const to = P.get(S.map).__webglFramebuffer, from = P.get(kept).__webglFramebuffer; ren.state.bindFramebuffer(gl.READ_FRAMEBUFFER, from); ren.state.bindFramebuffer(gl.DRAW_FRAMEBUFFER, to); gl.blitFramebuffer(0, 0, w, w, 0, 0, w, w, gl.DEPTH_BUFFER_BIT, gl.NEAREST); ren.state.bindFramebuffer(gl.FRAMEBUFFER, to); };
    try { own.call(M, lights, some, cam); } finally { ren.clear = clear_; } live = S.map; stats.some++;
  };
}
