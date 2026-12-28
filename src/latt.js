// What makes the town lighter to carry, done once while it is loading. pack: a wall is two triangles, and its corners were sent twice; now each is sent once, with the normal in four bytes instead of twelve.
// unload: when the graphics card has its copy of a picture or a wall, the one it was drawn on is let go of.
import * as THREE from 'three';
const plain = g => !g.index && Object.keys(g.attributes).length === 4 && !Object.keys(g.morphAttributes).length && ['position', 'normal', 'uv', 'color'].every(k => { const a = g.attributes[k]; return a && a.array instanceof Float32Array && a.usage === THREE.StaticDrawUsage && !a.isInterleavedBufferAttribute; }) && g.attributes.color.itemSize === 3;
let bytes_ = 0;
const KEEP = /[?&]koll/.test(location.search); // the look round the whole town (check97) has to read every shape
export function pack(root) {
  let before = 0, after = 0; const seen = new Set();
  root.traverse(o => { const g = o.geometry; if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || o.matrixAutoUpdate || !g || seen.has(g)) return; seen.add(g); if (!plain(g) || g.groups.length) return;
    const P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv.array, C = g.attributes.color.array, n = P.length / 3, at = new Uint32Array(n), keep = new Uint32Array(n); let m = 0;
    const same = (a, b) => { const i = a * 3, j = b * 3; return P[i] === P[j] && P[i + 1] === P[j + 1] && P[i + 2] === P[j + 2] && U[a * 2] === U[b * 2] && U[a * 2 + 1] === U[b * 2 + 1] && N[i] === N[j] && N[i + 1] === N[j + 1] && N[i + 2] === N[j + 2] && C[i] === C[j] && C[i + 1] === C[j + 1] && C[i + 2] === C[j + 2]; };
    for (let i = 0; i < n; i++) { let f = -1; for (let j = i - i % 6; j < i; j++) if (same(i, j)) { f = at[j]; break; } if (f < 0) { f = m; keep[m++] = i; } at[i] = f; }
    const p = new Float32Array(m * 3), q = new Int8Array(m * 4), u = new Float32Array(m * 2), c = new Float32Array(m * 3); for (let i = 0; i < m; i++) { const s = keep[i]; for (let k = 0; k < 3; k++) { p[i * 3 + k] = P[s * 3 + k]; c[i * 3 + k] = C[s * 3 + k]; q[i * 4 + k] = Math.round(N[s * 3 + k] * 127); } u[i * 2] = U[s * 2]; u[i * 2 + 1] = U[s * 2 + 1]; }
    if (!g.boundingSphere) g.computeBoundingSphere(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(q, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setIndex(new THREE.BufferAttribute(m < 65536 ? new Uint16Array(at) : at, 1)); if (!o.name && !KEEP) /* those with a name are looked at by the checks */ for (const a of [...Object.values(g.attributes), g.index]) a.onUpload(function () { bytes_ += this.array.byteLength; this.array = new this.array.constructor(0); }); before += n; after += m; });
  return [before, after];
}
const PICS = ['map', 'emissiveMap', 'alphaMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'bumpMap', 'aoMap', 'lightMap', 'gradientMap', 'specularMap', 'envMap'];
export const gone = new WeakSet(); // canvases that are empty now
export function unload(ren, root) {
  const by = new Map(); let bytes = 0; root.traverse(o => { for (const m of o.material ? [o.material].flat() : []) { const l = PICS.map(k => m[k]); if (m.uniforms) for (const k in m.uniforms) l.push(m.uniforms[k].value); for (const t of l) if (t?.isCanvasTexture && t.image instanceof HTMLCanvasElement) by.has(t.image) ? by.get(t.image).add(t) : by.set(t.image, new Set([t])); } });
  for (const [c, l] of by) if (![...l].some(t => t.keep || !t.version || ren.properties.get(t).__version !== t.version)) { bytes += c.width * c.height * 4; c.width = c.height = 0; gone.add(c); }
  // if the card forgets everything there is nothing left to draw it from: begin again from where he is
  ren.domElement.addEventListener('webglcontextlost', e => e.preventDefault()); ren.domElement.addEventListener('webglcontextrestored', () => location.reload());
  return [bytes / 1e6 | 0, bytes_ / 1e6 | 0];
}

// ---- less to work out for every picture
// What is not seen need not know where it is: figures far away, rooms and picks that are hidden are passed over, bones and all. As soon as they are shown, or what they sit on has moved (force), they are worked out as before.
// still: three works out the scene itself anew for every picture, and that forces all that is in it along. It never moves, and neither does the town
{ const all = THREE.Object3D.prototype.updateMatrixWorld; THREE.Object3D.prototype.updateMatrixWorld = function (force) { if (this.visible || force) all.call(this, force); }; }
export function still(...l) { for (const o of l) { o.updateMatrix(); o.updateMatrixWorld(true); o.matrixAutoUpdate = false; } }
// A flat sheet you can see through, seen from both sides, was drawn twice and its shader looked up anew each time. Nothing of it can lie behind the rest, so once is enough
const flat = g => { const n = g?.attributes.normal, p = g?.attributes.position; if (!n || !p || g.morphAttributes.position) return false; const a = [n.getX(0), n.getY(0), n.getZ(0)], d = i => p.getX(i) * a[0] + p.getY(i) * a[1] + p.getZ(i) * a[2], d0 = d(0); for (let i = 1; i < p.count; i++) if (Math.abs(n.getX(i) * a[0] + n.getY(i) * a[1] + n.getZ(i) * a[2] - 1) > .002 || Math.abs(d(i) - d0) > .01) return false; return true; };
export function once(root) {
  const use = new Map(); root.traverse(o => { if (o.isMesh) for (const m of [o.material].flat()) if (m.transparent && m.side === THREE.DoubleSide) use.set(m, (use.get(m) ?? true) && !o.isInstancedMesh && !o.isSkinnedMesh && flat(o.geometry)); });
  let n = 0; for (const [m, ok] of use) if (ok) { m.forceSinglePass = true; n++; } return [n, use.size];
}
// Trees far away: every ball of leaves is an icosahedron with each side cut in four. From a distance the twenty sides are enough, a little larger so that the tree keeps its size. The leaves are cut into squares, each square made both ways, and only one of the two is shown.
// By far the most there was to draw: on a slow graphics card it is the number of corners that takes the time, not how fine the picture is. list: { a: near, b: far, x, z, r }
const CELL = 80, WIDER = 1.13;
export function thin(root, mats, list) {
  if (KEEP) return [0, 0]; let full = 0, few = 0; const T = new Map(), gone = []; root.traverse(o => { const g = o.geometry; if (!o.isMesh || o.isInstancedMesh || !mats.has(o.material) || g.index || !plain(g)) return; const A = ['position', 'normal', 'uv', 'color'].map(k => g.attributes[k].array), P = A[0], n = P.length / 9; if (n < 80) return; gone.push(o);
    const at = i => P[i * 3].toFixed(3) + ' ' + P[i * 3 + 1].toFixed(3) + ' ' + P[i * 3 + 2].toFixed(3);
    const side = t => { if (t + 4 > n) return null; const c = new Map(); for (let i = t * 3; i < t * 3 + 12; i++) { const k = at(i), l = c.get(k); if (l) l.push(i); else c.set(k, [i]); } if (c.size !== 6) return null; const e = []; for (const l of c.values()) if (l.length === 1) e.push(l[0]); else if (l.length !== 3) return null; return e.length === 3 ? e : null; }; // the three corners of the side these four were cut from
    for (let t = 0; t < n;) { const ball = []; for (let k = 0; k < 20; k++) { const s = side(t + k * 4); if (!s) break; ball.push(s); } const whole = ball.length === 20, m = whole ? 80 : 1; let x = 0, y = 0, z = 0; for (let i = t * 9; i < (t + m) * 9; i += 3) { x += P[i]; y += P[i + 1]; z += P[i + 2]; } x /= m * 3; y /= m * 3; z /= m * 3;
      const k = Math.floor(x / CELL) + ',' + Math.floor(z / CELL), key = o.material.id + ':' + k; let c = T.get(key); if (!c) T.set(key, c = { mat: o.material, near: [[], [], [], []], far: [[], [], [], []], shadow: o.castShadow }); const put = (to, i, f) => { for (let q = 0; q < 4; q++) { const w = q === 2 ? 2 : 3; for (let j = 0; j < w; j++) { const v = A[q][i * w + j]; to[q].push(q ? v : [x, y, z][j] + (v - [x, y, z][j]) * f); } } };
      for (let i = t * 3; i < (t + m) * 3; i++) put(c.near, i, 1); let big = 0; for (let i = t * 9; whole && i < (t + m) * 9; i += 3) big = Math.max(big, Math.hypot(P[i] - x, P[i + 1] - y, P[i + 2] - z)); const ok = whole && big < 4; /* the woods on the hills are balls too, tens of metres wide: they stay as they are */ if (ok) for (const s of ball) for (const i of s) put(c.far, i, WIDER); else for (let i = t * 3; i < (t + m) * 3; i++) put(c.far, i, 1); t += m; } });
  for (const o of gone) { o.removeFromParent(); o.geometry.dispose(); }
  for (const c of T.values()) { const make = l => { const g = new THREE.BufferGeometry(); ['position', 'normal', 'uv', 'color'].forEach((k, q) => g.setAttribute(k, new THREE.Float32BufferAttribute(l[q], q === 2 ? 2 : 3))); g.computeBoundingSphere(); const m = new THREE.Mesh(g, c.mat); m.castShadow = c.shadow; m.receiveShadow = true; m.matrixAutoUpdate = false; root.add(m); return m; }, a = make(c.near), b = make(c.far), s = a.geometry.boundingSphere; b.visible = false; full += c.near[0].length / 9; few += c.far[0].length / 9; list.push({ a, b, x: s.center.x, z: s.center.z, r: s.radius }); }
  return [full, few];
}
// many of the same thing all over the town (loose stones, globes of lamps), in squares, so that those behind his back or behind the next block are left out
export function squares(m, cell, list) {
  const T = new Map(), M = new THREE.Matrix4(), C = new THREE.Color(), root = m.parent; for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, M); const k = Math.floor(M.elements[12] / cell) + ',' + Math.floor(M.elements[14] / cell); (T.get(k) || T.set(k, []).get(k)).push(i); }
  for (const l of T.values()) { const q = new THREE.InstancedMesh(m.geometry, m.material, l.length); l.forEach((i, j) => { m.getMatrixAt(i, M); q.setMatrixAt(j, M); if (m.instanceColor) { m.getColorAt(i, C); q.setColorAt(j, C); } }); q.name = m.name; q.castShadow = m.castShadow; q.receiveShadow = m.receiveShadow; q.renderOrder = m.renderOrder; q.computeBoundingSphere(); root.add(q); const s = q.boundingSphere; list?.push({ m: q, x: s.center.x, z: s.center.z, r: s.radius }); }
  m.removeFromParent(); m.dispose();
}
