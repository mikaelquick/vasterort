import * as THREE from 'three';
import { signTexture } from './textures.js';
export const FOG = new THREE.Color('#2c2a4e');
export function buildSky(scene) {
  const u = { uT: { value: 0 }, dawn: { value: 0 }, rage: { value: 0 }, fog: { value: FOG } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
    vertexShader: 'varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 d; uniform float uT,dawn,rage; uniform vec3 fog;
    float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+1.7;a*=.5;}return s;}
    void main(){ vec3 v=normalize(d); float y=v.y; vec3 sun=normalize(vec3(-.78,.09,.62)), moon=normalize(vec3(.42,.42,-.8));
      vec3 mid=mix(vec3(.36,.10,.30),vec3(.95,.42,.2),dawn), top=mix(vec3(.02,.035,.10),vec3(.16,.3,.45),dawn); top=mix(top,vec3(.09,.005,.005),rage); mid=mix(mid,vec3(.5,.02,.01),rage*.7);
      vec3 c=mix(fog,mid,smoothstep(-.02,.13,y)); c=mix(c,top,smoothstep(.08,.6,y));
      float s=max(0.,dot(v,sun)); c+=vec3(1.5,.42,.45)*pow(s,7.)*.55+vec3(3.,1.1,.8)*pow(s,120.);
      vec2 q=v.xz/(abs(y)+.12); float cl=smoothstep(.45,.85,fb(q*vec2(.55,1.1)+uT*.008)); c=mix(c,mix(vec3(.06,.04,.11),vec3(.8,.22,.38),pow(s,2.)*.9+.12+dawn*.4),cl*.8*smoothstep(.02,.2,y));
      float m=dot(v,moon), disc=smoothstep(.9966,.9969,m); vec2 mp=(v-moon*m).xy*26.; c+=vec3(.2,.22,.35)*pow(max(0.,m),160.)*(1.-dawn); c=mix(c,mix(vec3(1.1,1.1,1.15),vec3(1.5,.16,.08),rage)*(.28+.62*fb(mp*1.9+4.)),disc*(1.-cl*.55)*(1.-dawn*.8));
      float st=step(.9988,h(floor(v.xz/(y+.45)*330.))); c+=st*smoothstep(.2,.6,y)*.5*(1.-cl)*(1.-dawn);
      gl_FragColor=vec4(c,1.); }` }));
  sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);
  // far silhouettes: pines, slab blocks and tower blocks
  const W = 2048, H = 128, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  g.fillStyle = '#fff'; let hh = 40; for (let x = 0; x < W; x += 5) { hh = Math.max(26, Math.min(50, hh + (r() - .5) * 5)); g.fillRect(x, H - hh, 5, hh); if (r() < .8) { const k = 8 + r() * 14; g.beginPath(); g.moveTo(x - 4, H - hh + 3); g.lineTo(x + 2, H - hh - k); g.lineTo(x + 8, H - hh + 3); g.fill(); } }
  for (let i = 0; i < 9; i++) { const x = r() * W, w = 60 + r() * 90, k = 62 + r() * 30; g.fillRect(x, H - k, w, k); g.fillRect(x + w * .3, H - k - 5, 9, 6); } for (let i = 0; i < 26; i++) g.fillRect(r() * W, H - 62 - r() * 24, 12 + r() * 6, 90);
  const t = new THREE.CanvasTexture(cv); t.magFilter = THREE.NearestFilter; t.wrapS = THREE.RepeatWrapping; t.repeat.x = 2;
  const m = new THREE.Mesh(new THREE.CylinderGeometry(400, 400, 62, 48, 1, true), new THREE.MeshBasicMaterial({ map: t, alphaTest: .5, color: 0x16152c, fog: false, side: THREE.BackSide })); m.position.y = 16; m.renderOrder = -9; m.material.depthWrite = false; scene.add(m);
  return { u, sky, far: m };
}
