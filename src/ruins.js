// After the bomb: broken tower blocks, rubble, fires, smoke and the barrier around the map.
// Built last and with its own random numbers, so that everything else stays where it was.
import * as THREE from 'three';
import { rng, tex } from './textures.js';
import { FOG } from './sky.js';
import { sides, VY } from './stangsel.js';
import { ROOMS, roomLocal, roomWorld } from './rooms.js';
// dir: the side that is gone, off: how far in the damage starts (m from the middle), slope: how steep, base: storeys left standing
export const RUINS = {
  square: { dir: [.5, -.86], off: 5, slope: 1.9, base: 3 },
  77710: { dir: [.8, -.6], off: 2, slope: 1.3, base: 5 }, 68146: { dir: [-.2, -.98], off: 9, slope: 1.7, base: 3 }, 14035: { dir: [-.3, .95], off: 8, slope: 1.6, base: 3 },
  14036: { dir: [-.5, .86], off: 1, slope: 2.2, base: 5 }, 63917: { dir: [-.8, .6], off: 7, slope: 1.7, base: 3 }, 83849: { dir: [-.5, -.86], off: 4, slope: 1.8, base: 4 }, 70677: { dir: [.7, .7], off: 6, slope: .9, base: 2 }
};
const hash = (a, b) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s); };
export function planRuin(P, y0, h, o) {
  const c = [0, 1].map(k => P.reduce((s, p) => s + p[k], 0) / P.length), fl = Math.max(1, Math.round((h - y0) / 3.1)), fh = (h - y0) / fl;
  const top = (x, z) => { const t = (x - c[0]) * o.dir[0] + (z - c[1]) * o.dir[1] + o.off; if (t <= 0) return fl; return Math.max(o.base, Math.min(fl, Math.round(fl - t * o.slope / fh - hash(Math.round(x / 2.6), Math.round(z / 2.6)) * 1.8))); };
  return { P, y0, h, o, c, fl, fh, top, low: y0 + o.base * fh };
}
export function buildRuins(W, scene, B, Batch, { addCircle, isFree, inPoly, inBuilding, trenchLocal, T, BOUNDS, plans, onHill }) {
  // the neighbour on the yard has to get out of her door (grannfrun.js): what lies in front of it is moved to the sides
  const way = ROOMS.find(q => q.b === 63917 && q.kind === 'port'), aside = (x, z) => { const [u, v] = way ? roomLocal(way, x, z) : [99, 99]; return v < .5 && v > -9 && Math.abs(u) < 2.7 ? roomWorld(way, Math.sign(u || 1) * (2.7 + Math.abs(u) * .8), v) : [x, z]; };
  const r = rng(1986), ember = new Batch(), warn = new Batch(), fires = [], smoke = [], solid = [], PAPER = [[.75, .62, .45], [.45, .58, .55], [.7, .45, .4], [.55, .55, .7], [.8, .78, .7]];
  for (const { P, y0, o, c, fl, fh, top, low, style, tint, skin } of plans) {
    // what is left of the outer walls, one window bay at a time
    P.forEach((a, i) => {
      const b = P[(i + 1) % P.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / len, 0, -(b[0] - a[0]) / len], blank = len < 1.7, k = Math.max(1, Math.round(len / 3.4)), u = (r() * 4 | 0) / 4, at = t => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      for (let j = 0; j < k; j++) {
        const p = at(j / k), q = at((j + 1) / k), t = top((p[0] + q[0]) / 2 - n[0], (p[1] + q[1]) / 2 - n[2]), s = t < fl ? Math.min(fl, t + [0, .35, .6, .85][r() * 4 | 0]) : t; if (s <= o.base) continue; const y1 = y0 + s * fh, s2 = t < fl ? Math.max(low, y1 - r() * 1.2) : y1;
        const S = skin?.(i, len); if (S) B(S.k).quad([q[0], low, q[1]], [p[0], low, p[1]], [p[0], y1, p[1]], [q[0], s2, q[1]], S.o + S.w * (k - j - 1) / k, o.base / fl, S.o + S.w * (k - j) / k, s / fl, n); else B(style).quad([q[0], low, q[1]], [p[0], low, p[1]], [p[0], y1, p[1]], [q[0], s2, q[1]], blank ? .01 : u + (k - j - 1) / 4, 0, blank ? .03 : u + (k - j) / 4, (s - o.base) / 4, n, tint?.(i));
        const f = ([x, z]) => [x - n[0] * .2, z - n[2] * .2], e = f(p), g = f(q); B('concrete').quad([e[0], low, e[1]], [g[0], low, g[1]], [g[0], s2, g[1]], [e[0], y1, e[1]], 0, 0, 1, (y1 - low) / 4, [-n[0], 0, -n[2]], [.42, .36, .38]);
        if (t >= fl) B('concrete').box((p[0] + q[0]) / 2, y1, (p[1] + q[1]) / 2, len / k, .35, .4, -Math.atan2(b[1] - a[1], b[0] - a[0]), [.42, .38, .35]);
      }
    });
    // floors and rooms, seen where the outside is gone
    let L = 0, U = [1, 0]; P.forEach((a, i) => { const b = P[(i + 1) % P.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > L) { L = l; U = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; } });
    const s = 2.6, ry = -Math.atan2(U[1], U[0]), at = (i, j) => [c[0] + (U[0] * i - U[1] * j) * s, c[1] + (U[1] * i + U[0] * j) * s], N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], slab = [.62, .58, .56];
    for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) {
      const [x, z] = at(i, j); if (![[0, 0], [.47, .47], [-.47, .47], [.47, -.47], [-.47, -.47]].every(d => inPoly(...at(i + d[0], j + d[1]), P))) continue;
      const t = top(x, z); B('concrete').box(x, y0 + t * fh, z, s, .3, s, ry, slab);
      for (let f = o.base; f < t; f++) {
        const open = N4.filter(d => top(...at(i + d[0], j + d[1])) <= f); if (!open.length) continue; const y = y0 + f * fh, d = open[0], q = at(i - d[0] * .46, j - d[1] * .46), k = PAPER[hash(f * 3 + (i >> 1), j >> 1) * 5 | 0], lit = r() < .05;
        B('concrete').box(x, y, z, s, .3, s, ry, slab); (lit ? ember : B('concrete')).box(q[0], y + fh / 2, q[1], d[0] ? .12 : s, fh, d[0] ? s : .12, ry, lit ? [1.7, .5, .12] : k.map(v => v * (.55 + r() * .3)));
        if (r() < .4) { const e = at(i + (d[1] ? .47 : 0), j + (d[0] ? .47 : 0)); B('concrete').box(e[0], y + fh / 2, e[1], d[1] ? .12 : s, fh, d[1] ? s : .12, ry, k.map(v => v * .6)); }
        if (r() < .3) B('cloth').box(x, y + .45, z, 1 + r() * .6, .6, .7, ry + r(), k.map(v => v * .8));
        if (r() < .7) { const e = at(i + d[0] * .6 + d[1] * (r() - .5), j + d[1] * .6 + d[0] * (r() - .5)); B('dark').box(e[0], y - .1, e[1], .07, 1.3 + r(), .07, r() * 6, [1.6, 1, .8], 1, .9 + r() * .7, r() - .5); }
      }
    }
    let R = 0; for (const p of P) R = Math.max(R, (p[0] - c[0]) * o.dir[0] + (p[1] - c[1]) * o.dir[1]); const g = [c[0] + o.dir[0] * (R + 3.5), c[1] + o.dir[1] * (R + 3.5)]; if (y0 < 1) heap(g[0], g[1], 7, 60);
    smoke.push([c[0] + o.dir[0] * 3, y0 + top(c[0] + o.dir[0] * 4, c[1] + o.dir[1] * 4) * fh, c[1] + o.dir[1] * 3, 9 + r() * 5, 34 + r() * 14]);
  }
  // concrete, bars and bricks on the ground; only the big pieces are solid, and never near a save point
  function heap(x, z, R, n, fire = true) {
    [x, z] = aside(x, z);
    for (let i = 0; i < n; i++) { const a = r() * 6.28, d = R * Math.sqrt(r()), [X, Z] = aside(x + Math.cos(a) * d, z + Math.sin(a) * d), s = (.22 + r() ** 2 * 1.5) * (1 - d / R * .6), w = r(), k = r(); if (!isFree(X, Z, .6) || W.totems.some(t => Math.hypot(t.x - X, t.z - Z) < 7)) continue;
      B(k < .75 ? 'concrete' : 'churchbrick').box(X, s * .3, Z, s * (1 + w), s * .8, s * (1.6 - w * .6), r() * 6, k < .75 ? [.75, .7, .68] : [.8, .7, .7], 1, (r() - .5) * .9, (r() - .5) * .9); if (s > .55) solid.push([X, Z, s * .7]); if (w > .6) B('dark').box(X, s * .8, Z, .06, 1.1 + r(), .06, r() * 6, [1.6, 1, .8], 1, r() - .5, r() - .5); }
    if (fire && isFree(x, z, .6)) fires.push([x, z]);
  }
  for (const p of [[-64, 16, 3], [-33, -40, 3.2], [22, 48, 3], [-90, -62, 3.5], [56, -20, 3], [100, 30, 3]]) heap(p[0], p[1], p[2], 26, p[2] > 3.1);
  // the end of the map: road blocks, fence, warning signs and a bank of wreckage
  // in the park only a thin fence, so that you see what is behind it
  const mesh = (x0, z0, x1, z1, nx, nz) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(l / 3)), ry = Math.atan2(z0 - z1, x1 - x0), w = l / n; for (let i = 0; i < n; i++) { const t = (i + .5) / n, x = x0 + (x1 - x0) * t + nx * .4, z = z0 + (z1 - z0) * t + nz * .4; if (inBuilding(x, z, .4)) continue; const px = x - (x1 - x0) / l * w / 2, pz = z - (z1 - z0) / l * w / 2; B('metal').box(px, 1.05, pz, .07, 2.1, .07, ry, [.6, .62, .66]); B('concrete').box(px, .09, pz, .7, .18, .34, ry + 1.57, [.8, .78, .75]); for (const y of [.18, 2.02]) B('metal').box(x, y, z, w, .04, .04, ry, [.6, .62, .66]); for (let k = 1; k < 8; k++) B('dark').box(x + (x1 - x0) / l * (k / 8 - .5) * w, 1.1, z + (z1 - z0) / l * (k / 8 - .5) * w, .014, 1.84, .014, ry, [2, 2, 2.2]); for (const y of [.65, 1.1, 1.55]) B('dark').box(x, y, z, w, .014, .014, ry, [2, 2, 2.2]);
    if (i % 4 === 2) { const a = Math.atan2(-nx, -nz), h = .42, rx = Math.cos(a), rz = -Math.sin(a), X = x - nx * .06, Z = z - nz * .06; warn.quad([X - rx * h, .75, Z - rz * h], [X + rx * h, .75, Z + rz * h], [X + rx * h, 1.59, Z + rz * h], [X - rx * h, 1.59, Z - rz * h], 0, 0, 1, 1, [-nx, 0, -nz]); } } };
  const side = (x0, z0, x1, z1, nx, nz) => { if (x0 > 88 && z0 < -150 && x1 > 100) return mesh(x0, z0, x1, z1, nx, nz); const view = x0 === VY[0] && x1 === VY[2]; const l = Math.hypot(x1 - x0, z1 - z0), n = Math.round(l / 3), ry = Math.atan2(z0 - z1, x1 - x0); for (let i = 0; i < n; i++) {
    const t = (i + .5) / n, x = x0 + (x1 - x0) * t + nx * .75, z = z0 + (z1 - z0) * t + nz * .75, [mt, ms] = trenchLocal(x, z); if (inBuilding(x, z, view ? -.2 : .4) || onHill(x, z, 1) || (Math.abs(ms) < 11 && mt > T.open - 4 && mt < T.len + 4)) continue; const c = i % 2 ? [.85, .82, .8] : [1, .32, .22];
    B('concrete').box(x, .2, z, 2.9, .4, .8, ry, [.7, .68, .66]); B('concrete').box(x, .65, z, 2.85, .6, .36, ry + (r() - .5) * .04, c); if (view) continue; const X = x + nx * .7, Z = z + nz * .7; B('metal').box(X, 1.5, Z, .08, 3, .08, 0, [.6, .62, .66]); for (const y of [1.3, 2.1, 2.9]) B('dark').box(X, y, Z, 3, .035, .035, ry, [2, 2, 2.2]);
    if (i % 7 === 3) { const a = Math.atan2(-nx, -nz), h = .75, rx = Math.cos(a), rz = -Math.sin(a), px = X - nx * .08, pz = Z - nz * .08; warn.quad([px - rx * h, 1.35, pz - rz * h], [px + rx * h, 1.35, pz + rz * h], [px + rx * h, 2.85, pz + rz * h], [px - rx * h, 2.85, pz - rz * h], 0, 0, 1, 1, [-nx, 0, -nz]); }
    const d = 3.5 + r() * 4, s = 1.6 + r() * 2.6; if (!inBuilding(x + nx * d, z + nz * d, 2) && !onHill(x + nx * d, z + nz * d, 4)) B('concrete').box(x + nx * d, s * .35, z + nz * d, s * 1.5, s, s, r() * 6, [.5, .46, .48], 1, (r() - .5) * 1.1, (r() - .5) * 1.1); } };
  sides(side);
  for (const q of solid) addCircle(q[0], q[1], q[2], 1);
  { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#e8b818'; g.fillRect(0, 0, 128, 128); g.strokeStyle = g.fillStyle = '#14120c'; g.lineWidth = 6; g.strokeRect(6, 6, 116, 116); for (let i = 0; i < 3; i++) { const a = i * 2.0944 - Math.PI / 2 - .5236; g.beginPath(); g.arc(64, 50, 32, a, a + 1.0472); g.arc(64, 50, 10, a + 1.0472, a, true); g.fill(); } g.beginPath(); g.arc(64, 50, 6, 0, 7); g.fill(); g.font = 'bold 21px Arial'; g.textAlign = 'center'; g.fillText('STRÅLNING', 64, 112, 108); const t = tex(c, { repeat: false }); scene.add(warn.mesh(new THREE.MeshLambertMaterial({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .35 }), false)); }
  scene.add(ember.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }), false));
  // fires: one draw call for all flames
  { const n = 5, m = new THREE.InstancedMesh(new THREE.ConeGeometry(.24, 1, 5).translate(0, .5, 0), new THREE.MeshBasicMaterial(), fires.length * n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(); let t = 0; m.frustumCulled = false;
    fires.forEach(([x, z], i) => { for (let j = 0; j < n; j++) m.setColorAt(i * n + j, new THREE.Color(j % 2 ? 0xff5a10 : 0xffa030).multiplyScalar(1.7)); W.lamps.push({ x, y: 1.5, z, c: 0xff7a28, i: 20, f: i * 2.3 }); addCircle(x, z, .5, 1); smoke.push([x, .6, z, 2, 11]); });
    W.update.push(dt => { t += dt; fires.forEach(([x, z], i) => { for (let j = 0; j < n; j++) { const a = j * 1.26 + i, f = .75 + .3 * Math.sin(t * (9 + j) + i * 3 + j * 2); m.setMatrixAt(i * n + j, M.compose(p.set(x + Math.cos(a) * .26 * (j > 0), .1, z + Math.sin(a) * .26 * (j > 0)), q, s.set(1, (j ? .8 : 1.35) * f, 1))); } }); m.instanceMatrix.needsUpdate = true; }); scene.add(m); W.fires = fires; }
  // smoke: standing cards that turn to the camera, one draw call
  { const v = [], u = [], w = [], ix = []; smoke.forEach(([x, y, z, a, h], i) => { for (const [s, t] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { v.push(x, y, z); u.push(s, t, i); w.push(a, h); } const k = i * 4; ix.push(k, k + 1, k + 2, k, k + 2, k + 3); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('q', new THREE.Float32BufferAttribute(u, 3)); g.setAttribute('w', new THREE.Float32BufferAttribute(w, 2)); g.setIndex(ix); const uT = { value: 0 };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: 2, uniforms: { uT, fog: { value: FOG } }, vertexShader: 'attribute vec3 q; attribute vec2 w; varying vec3 k; varying float d; void main(){ vec3 p=position; vec2 t=normalize(cameraPosition.xz-p.xz); p.xz+=vec2(t.y,-t.x)*q.x*w.x*(.25+q.y*.75); p.y+=q.y*w.y; p.x+=q.y*q.y*w.y*.3; k=q; d=distance(cameraPosition,p); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }',
      fragmentShader: `varying vec3 k; varying float d; uniform float uT; uniform vec3 fog; float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
        void main(){ vec2 p=vec2(k.x*1.6+k.z*7.,k.y*5.-uT*.32); float s=n(p)*.6+n(p*2.3+3.)*.4, e=1.-abs(k.x); float a=smoothstep(.28,.75,s*smoothstep(0.,.55,e)+.12)*smoothstep(0.,.06,k.y)*smoothstep(1.,.35,k.y)*.8; vec3 c=mix(vec3(.05,.04,.06),vec3(.16,.1,.13),s)+vec3(.5,.14,.03)*smoothstep(.16,0.,k.y); gl_FragColor=vec4(mix(c,fog,1.-exp(-d*d*.00006)),a); }` })); m.frustumCulled = false; m.renderOrder = 2; W.update.push(dt => uT.value += dt); scene.add(m); }
}
