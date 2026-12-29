// Something walks behind some of the shop windows. A person, a dead one or a ghost? It moves gracefully, stops, goes down on all fours, and it has seen you.
// Each one is a skeleton in two dimensions, worked out here and drawn as one soft shadow by the shader.
import { sank } from './hojd.js';
import { cutBy, lotGaps } from './pressbyran.js';
import * as THREE from 'three';
import { rng } from './textures.js';
import { FOG } from './sky.js';
const N = 20, H = 2.62, Y0 = .5, TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos, L = (a, b, k) => a + (b - a) * k, sm = t => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
// no two alike: v is how fast it strolls, thick how broad it is, a how solid
const KINDS = [
  { id: 'dancer', leg: .96, arm: .64, tor: .5, neck: .15, head: .092, thick: .9, v: .62, a: .95, bun: 1 },
  { id: 'long', leg: 1.16, arm: 1, tor: .48, neck: .2, head: .085, thick: .72, v: .5, a: .95 },
  { id: 'veil', leg: .92, arm: .62, tor: .5, neck: .11, head: .1, thick: .9, v: .42, a: .72, dress: 1, hair: 1 },
  { id: 'tail', leg: .9, arm: .7, tor: .5, neck: .13, head: .092, thick: .95, v: .7, a: .95, tail: 1, horns: 1 },
  { id: 'small', leg: .52, arm: .5, tor: .36, neck: .06, head: .15, thick: .85, v: .8, a: .95 }
];
const ik = (ax, ay, bx, by, l, bend) => { const dx = bx - ax, dy = by - ay, d = Math.min(l * 1.999, Math.hypot(dx, dy) || .001), h = Math.sqrt(Math.max(0, l * l - d * d / 4)), m = Math.hypot(dx, dy) || 1; return [ax + dx / m * d / 2 - dy / m * h * bend, ay + dy / m * d / 2 + dx / m * h * bend]; };
export function pose(o, S, R) {
  const k = o.k, c = sm(o.c), T = k.thick * 1.28, st = .6, stride = L(k.leg * .72, k.leg * .6, c), gait = off => { const p = (((o.ph + off) % 1) + 1) % 1; if (p < st) return [stride * (.5 - p / st) * o.mv, 0]; const s = (p - st) / (1 - st); return [stride * (sm(s) - .5) * o.mv, sin(s * Math.PI) * .1 * o.mv]; };
  const breath = sin(o.t * 1.5) * .008, hy = L(k.leg * .975, Math.min(k.leg * .78, k.arm * .88), c) + cos(o.ph * TAU * 2) * .014 * o.mv + breath, hx = L(0, -k.tor * .5, c), th = L(.05 + sin(o.t * .7) * .02, 1.4, c), sx = hx + sin(th) * k.tor, sy = hy + cos(th) * k.tor;
  let n = 0; const X = v => o.x + v * o.face, seg = (ax, ay, bx, by, ra, rb) => { S[n].set(X(ax), ay, X(bx), by); R[n++].set(ra, rb); };
  seg(hx, hy, sx, sy - .04 * (1 - c), .115 * T, .128 * T);
  for (const f of [0, .5]) { // legs, knee forward, the heel leaves the floor first
    const [gx, gy] = gait(f), ax = hx + gx + .01, ay = .055 + gy, [kx, ky] = ik(hx, hy, ax, ay, k.leg * .5, 1); seg(hx, hy, kx, ky, .088 * T, .058 * T); seg(kx, ky, ax, ay, .055 * T, .034 * T); seg(ax, ay - .015, ax + .13, .028 + gy * .3, .034, .022);
  }
  const nod = L(th * .5, .75, c) + o.tilt * .25, nx = sx + sin(nod) * k.neck, ny = sy + cos(nod) * k.neck, cx = nx + sin(nod * .7) * k.head * .8, cy = ny + cos(nod * .7) * k.head * .9;
  for (const f of [0, .5]) { // arms: swinging loosely, or two more legs
    const [gx, gy] = gait(f + .28), w = sin((o.ph + f + .5) * TAU) * .5 * o.mv + .06, r = k.arm * L(.95, .98, c); let bx = L(sx + sin(w) * r, sx + .06 + gx, c), by = L(sy - .04 - cos(w) * r, .04 + gy, c); if (f) { bx = L(bx, sx + k.arm * .55, o.hand); by = L(by, sy + .12 + sin(o.t * 2) * .01, o.hand); }
    const [ex, ey] = ik(sx, sy - .03, bx, by, k.arm * .5, -1); seg(sx, sy - .03, ex, ey, .052 * T, .038 * T); seg(ex, ey, bx, by, .036 * T, .024 * T); const up = f ? o.hand : 0, a = L(L(-.9, -.15, c), 1.4, up); seg(bx, by, bx + cos(a) * .12, Math.max(.02, by + sin(a) * .12), .024, .011);
  }
  seg(sx, sy, nx, ny, .06 * T, .042 * T); seg(cx, cy + k.head * .15, cx + k.head * .3, cy - k.head * .35, k.head, k.head * .62);
  if (k.bun) seg(cx - k.head * .9, cy + k.head * .75, cx - k.head, cy + k.head * .8, .045, .04);
  if (k.dress) seg(hx, hy, hx - .1 * o.mv + sin(o.t * 1.7) * .02, L(.3, hy - .2, c), .11, L(.27, .16, c));
  if (k.hair) seg(cx - .03, cy, cx - .12 - .07 * o.mv, cy - L(.42, .3, c) + sin(o.t * 2.1) * .015, k.head * 1.05, .05);
  if (k.horns) { seg(cx - .02, cy + .07, cx - .1, cy + .26, .016, .008); seg(cx + .03, cy + .07, cx + .07, cy + .27, .016, .008); }
  if (k.tail) { const w = sin(o.t * 2.3) * .1, a = hx - .3, b = hy - L(.18, -.1, c) + w; seg(hx - .05, hy, a, b, .035, .024); seg(a, b, a - .22, b + .16 - w * 1.4, .024, .012); }
  while (n < N) { S[n].set(0, -9, 0, -9); R[n++].set(.001, .001); } o.head = [X(cx + k.head * .25 * (1 - o.look)), cy];
}
// one step of its life. eye: how far along the windows you stand, near: how close to the glass
export function live(o, dt, r, eye, near) {
  const k = o.k, W = o.w; o.t += dt; let v = 0, c = o.low, look = 0; const to = (n, g, s) => o[n] += Math.max(-dt * s, Math.min(dt * s, g - o[n]));
  if (o.st === 'gone') { o.wait -= dt; o.x = -9; if (o.wait <= 0 && near > 5) { o.dir = r() < .5 ? 1 : -1; o.face = o.dir; o.x = o.dir > 0 ? -.7 : W + .7; o.st = 'walk'; o.left = 3 + r() * 4; o.low = r() < .25 ? 1 : 0; o.c = o.low; } return; }
  const seen = near < 7.5 && Math.abs(eye - o.x) < 5;
  if (o.st !== 'flee' && near < 2.7 && Math.abs(eye - o.x) < 3.4) { o.st = 'flee'; o.dir = o.x > eye ? 1 : -1; } else if (o.st === 'walk' || o.st === 'stand') { if (seen && !o.bored && o.x > .3 && o.x < W - .3) { o.st = 'stare'; o.left = 5 + r() * 3; } }
  if (!seen) o.bored = false;
  if (o.st === 'flee') { v = 3.4; c = 1; } else if (o.st === 'stare') { look = 1; c = 0; o.left -= dt; if (o.left < 0 || !seen) { o.st = 'walk'; o.left = 4; o.bored = true; } }
  else { o.left -= dt; if (o.st === 'walk') v = k.v * (o.low ? 1.25 : 1) * (Math.abs(o.c - o.low) > .02 ? .25 : 1); if (o.left < 0) { const q = r(); if (o.st === 'stand') { o.st = 'walk'; if (q < .35) o.dir *= -1; else if (q < .8) o.low ^= 1; } else if (q < .45) o.st = 'stand'; else o.low ^= 1; o.left = o.st === 'stand' ? 1.5 + r() * 2.5 : 3 + r() * 4; } }
  to('c', c, o.st === 'flee' ? 3 : .75); to('look', look, 2.5); to('hand', look && near < 5.5 ? 1 : 0, 1.3); to('tilt', look ? sin(o.t * .6) : 0, 1.2); to('face', o.dir, 2.6); o.sp = L(o.sp, v, Math.min(1, dt * 4)); o.mv = Math.min(1, o.sp / (k.v * .8)); o.x += o.sp * o.face * dt; o.ph += o.sp * dt * .6 / (k.leg * L(.72, .6, sm(o.c)));
  if (o.x < -.8 || o.x > W + .8) { o.st = 'gone'; o.wait = 5 + r() * 12; } else if (o.st === 'walk' && !o.turned && (o.dir < 0 ? o.x < .5 : o.x > W - .5) && r() < .6) o.dir *= -1; o.turned = o.x < .5 || o.x > W - .5;
}
const VS = 'varying vec2 p; varying float d; uniform vec2 size; void main(){ p=(uv*size); d=distance(cameraPosition,(modelMatrix*vec4(position,1.)).xyz); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
const FS = `varying vec2 p; varying float d; uniform vec4 S[${N}]; uniform vec2 R[${N}]; uniform vec3 eye; uniform vec3 fog; uniform float bay,solid,look;
  void main(){ float b=fract(p.x/bay)*32.; if(b<2.||b>30.) discard; float m=9.; for(int i=0;i<${N};i++){ vec2 a=S[i].xy,e=S[i].zw-a,q=p-a; float h=clamp(dot(q,e)/max(dot(e,e),1e-5),0.,1.),s=length(q-e*h)-mix(R[i].x,R[i].y,h); float k=max(.035-abs(m-s),0.)/.035; m=min(m,s)-k*k*.035*.25; }
    float g=smoothstep(.012,-.012,m); vec2 f=vec2(abs(p.x-eye.x),p.y-eye.y); float w=smoothstep(.021,.011,length(vec2(f.x-eye.z,f.y)*vec2(1.,1.25)))*look; float al=g*solid; if(al<.01) discard; vec3 c=mix(vec3(.028,.012,.03),vec3(1.05,.95,.7),w); gl_FragColor=vec4(mix(c,fog,(1.-exp(-d*d*.00011))*.8),al); }`;
export function buildVitrines(W, scene, lit, { isFree, BOUNDS, inBuilding }) {
  const r = rng(909), all = [];
  for (const F of W.fronts) { const { a, q, n, c, o, gaps, shut } = F; if (shut) continue; // rows of whole windows with light in most of them, no door in the way and room to stand in front
    const len = Math.hypot(q[0] - a[0], q[1] - a[1]), bay = len / c; if (bay < 3.2) continue; for (const m of [5, 4, 3]) for (let i = 0; i + m <= c; i++) {
      const t0 = i * bay, t1 = t0 + m * bay, on = Array.from({ length: m }, (_, j) => lit[((Math.round(o * 8) + c - 1 - i - j) % 8 + 8) % 8]).filter(Boolean).length; if (on < m - 1 || cutBy(lotGaps(F), t0 - .1, t1 + .1)) continue; const at = t => [a[0] + (q[0] - a[0]) * t / len, a[1] + (q[1] - a[1]) * t / len]; if (![.1, .5, .9].every(f => { const [x, z] = at(L(t0, t1, f)); return [1.2, 3.5, 6].every(s => { const X = x + n[0] * s, Z = z + n[1] * s; return X > BOUNDS.x0 && X < BOUNDS.x1 && Z > BOUNDS.z0 && Z < BOUNDS.z1 && !inBuilding(X, Z) && (s < 3 || isFree(X, Z, .3)); }); })) continue;
      const [x, z] = at((t0 + t1) / 2); all.push({ x, z, n, bay, w: m * bay, m, no: cutBy(gaps, t0 - .1, t1 + .1), q: r() - m * .15 });
    }
  }
  // a couple around the square, the rest far apart
  const S = [], near = p => Math.hypot(p.x + 35, p.z - 5) < 75; all.sort((p, q) => p.q - q.q); for (const [ok, max, gap] of [[near, 3, 30], [() => true, 8, 38]]) for (const p of all) if (S.length < max && ok(p) && S.every(q => Math.hypot(p.x - q.x, p.z - q.z) > gap)) S.push(p);
  W.vitrines = S.filter(p => !p.no).map((p, i) => {
    const u = { S: { value: Array.from({ length: N }, () => new THREE.Vector4(0, -9, 0, -9)) }, R: { value: Array.from({ length: N }, () => new THREE.Vector2(.001, .001)) }, eye: { value: new THREE.Vector3() }, look: { value: 0 }, fog: { value: FOG }, bay: { value: p.bay }, size: { value: new THREE.Vector2(p.w, H) }, solid: { value: 1 } };
    const m = new THREE.Mesh(new THREE.PlaneGeometry(p.w, H), new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false })); m.position.set(p.x + p.n[0] * .05, Y0 + H / 2, p.z + p.n[1] * .05); m.rotation.y = Math.atan2(p.n[0], p.n[1]); scene.add(m);
    const k = KINDS[i % KINDS.length]; u.solid.value = k.a; return { ...p, wx: p.x, wz: p.z, x: -9, k, m, u, r: rng(400 + i), st: 'gone', wait: 1 + r() * 6, dir: 1, face: 1, low: 0, c: 0, ph: 0, t: r() * 50, sp: 0, mv: 0, look: 0, hand: 0, tilt: 0, left: 0 };
  });
  W.update.push(W.vitrineStep = dt => { const P = W.you; if (!P) return; for (const o of W.vitrines) { const dx = P.x - o.wx, dz = P.z - o.wz, d = Math.hypot(dx, dz), out = dx * o.n[0] + dz * o.n[1]; o.m.visible = d < 60 && out > 0 && P.y - sank(P.x, P.z) > -2; if (!o.m.visible) continue; live(o, Math.min(dt, .05), o.r, dx * o.n[1] - dz * o.n[0] + o.w / 2, out); if (o.st === 'gone') { o.m.visible = false; continue; } pose(o, o.u.S.value, o.u.R.value); o.u.eye.value.set(o.head[0], o.head[1], o.k.head * .36); o.u.look.value = o.look; } });
}
