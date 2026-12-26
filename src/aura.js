// A warm glow around the women you save with, until you have talked to them the first time.
import * as THREE from 'three';
import { G } from './game.js';
import { hillY } from './hojd.js';
const uT = { value: 0 }, on = { value: [0, 0, 0, 0] }; let list = [];
const met = i => !!G.S.q[i ? 'host' + i : 'met'];
export function buildAuras() {
  list = G.W.totems; const v = [], q = [], ix = [];
  list.forEach((t, i) => { const two = t.x2 !== undefined, x = two ? (t.x + t.x2) / 2 : t.x, z = two ? (t.z + t.z2) / 2 : t.z; for (const [a, b] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { v.push(x, hillY(x, z), z); q.push(a, b, i, two ? 2.7 : 2); } const k = i * 4; ix.push(k, k + 1, k + 2, k, k + 2, k + 3); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('q', new THREE.Float32BufferAttribute(q, 4)); g.setIndex(ix);
  // the card stands a little behind them, so that the glow is a rim around the body and never covers the face
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: 2, blending: THREE.AdditiveBlending, uniforms: { uT, on },
    vertexShader: 'attribute vec4 q; uniform float on[4]; varying vec2 p; varying float s,w,d; void main(){ vec3 c=position; vec2 t=cameraPosition.xz-c.xz; d=length(t); t/=max(d,.01); c.xz-=t*.7; w=q.w; s=on[int(q.z+.5)]; float k=1.+clamp((d-18.)/60.,0.,.5); c.xz+=vec2(t.y,-t.x)*q.x*w*k; c.y+=q.y*4.2*k; p=vec2(q.x*w,q.y*4.2); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.); }',
    fragmentShader: `varying vec2 p; varying float s,w,d; uniform float uT; float h(float n){return fract(sin(n*91.7)*4375.5);}
      void main(){ if(s<.01) discard; float e=length(vec2(p.x/w,(p.y-1.25)/(p.y>1.25?2.7:1.6))), g=pow(max(0.,1.-e),1.7)*(.5+.06*sin(uT*1.7)); vec3 c=vec3(1.,.62,.2)*g; float a=0.;
        for(int i=0;i<9;i++){ float n=float(i), f=fract(uT*(.13+.07*h(n))+h(n+3.)); vec2 o=vec2((h(n+7.)-.5)*w*1.3+sin(uT*1.3+n)*.12,.1+f*3.4); a+=smoothstep(.05,.015,length(p-o))*sin(f*3.14); }
        gl_FragColor=vec4((c+vec3(1.6,1.1,.45)*a*smoothstep(45.,20.,d))*s,1.); }` }));
  m.frustumCulled = false; m.renderOrder = 4; G.scene.add(m); G.aura = { on: on.value, m };
}
export function updAuras(dt) {
  uT.value += dt; const c = G.P.p; let any = 0; list.forEach((t, i) => { const want = met(i) || (G.mode === 'talk' && Math.hypot(t.x - c.x, t.z - c.z) < 5) ? 0 : 1, a = on.value; a[i] += Math.max(-dt * .9, Math.min(dt * .9, want - a[i])); any += a[i]; }); G.aura.m.visible = any > .01;
}
