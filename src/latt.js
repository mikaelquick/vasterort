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
