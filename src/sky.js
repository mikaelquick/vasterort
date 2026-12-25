import * as THREE from 'three';
import { signTexture } from './textures.js';
export const FOG = new THREE.Color('#2c2a4e');
export function buildSky(scene) {
  const u = { uT: { value: 0 }, dawn: { value: 0 }, day: { value: 0 }, rage: { value: 0 }, fog: { value: FOG } };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(420, 32, 20), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: u,
    vertexShader: 'varying vec3 d; void main(){ d=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z=gl_Position.w*.999999; }',
    fragmentShader: `varying vec3 d; uniform float uT,dawn,day,rage; uniform vec3 fog;
    float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
    float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+1.7;a*=.5;}return s;}
    // the cloud of the bomb, still hanging where the sun goes down
    float el(vec2 p,vec2 c,vec2 r){return 1.-length((p-c)/r);}
    vec4 bomb(vec3 v){ vec2 F=vec2(-.72,.69); float k=dot(v.xz,F); if(k<.3||v.y<-.03) return vec4(0.); vec2 p=vec2(dot(v.xz,vec2(F.y,-F.x)),v.y)/k; if(abs(p.x)>.55||p.y>.85) return vec4(0.);
      float w=.05+.09*pow(clamp(1.-p.y/.5,0.,1.),4.), e=max(el(p,vec2(0.,.56),vec2(.33,.15)),el(p,vec2(0.,.64),vec2(.2,.13))); e=max(e,p.y<.56?1.-abs(p.x)/w:-9.); e=max(e,el(p,vec2(0.,.33),vec2(.15,.035))); e=max(e,el(p,vec2(0.,.0),vec2(.42,.09)));
      vec2 q=p*vec2(13.,15.)+vec2(0.,-uT*.012); float a=fb(q), b=fb(q+vec2(.35,-.4)); float k0=e+(a-.42)*.6, m=smoothstep(.0,.012,k0), line=1.-smoothstep(.0,.016,abs(k0-.014)); float l=clamp(.42+(a-b)*2.6-(p.y-.5)*.9*step(.42,p.y),0.,1.)*4., f0=fract(l); l=(floor(l)+smoothstep(.44,.56,f0))/4.; line=max(line,(1.-smoothstep(.0,.07,abs(f0-.5)))*.55*step(.05,l)*step(l,.8));
      vec3 c=mix(vec3(.10,.045,.12),vec3(1.05,.36,.22),l*l); c+=vec3(1.1,.4,.1)*smoothstep(.12,.0,abs(p.y-.44))*smoothstep(.3,.0,abs(p.x))*a*.55; c=mix(c,vec3(.055,.03,.07),line*.9); return vec4(c,m); }
    void main(){ vec3 v=normalize(d); float y=v.y; vec3 sun=normalize(vec3(-.78,mix(.09,.62,day),.62)), moon=normalize(vec3(.42,.42,-.8));
      vec3 mid=mix(vec3(.36,.10,.30),vec3(.95,.42,.2),dawn), top=mix(vec3(.02,.035,.10),vec3(.16,.3,.45),dawn); mid=mix(mid,vec3(.50,.66,.78),day); top=mix(top,vec3(.13,.33,.62),day); top=mix(top,vec3(.09,.005,.005),rage); mid=mix(mid,vec3(.5,.02,.01),rage*.7);
      vec3 c=mix(fog,mid,smoothstep(-.02,.13,y)); c=mix(c,top,smoothstep(.08,.6,y));
      float s=max(0.,dot(v,sun)); c+=mix(vec3(1.5,.42,.45),vec3(.5,.45,.35),day)*pow(s,7.)*.55*(1.-.5*day)+mix(vec3(3.,1.1,.8),vec3(3.,2.6,1.9),day)*pow(s,mix(120.,500.,day));
      vec2 q=v.xz/(abs(y)+.12); float cr=fb(q*vec2(.55,1.1)+uT*.008), cl=.45*smoothstep(.46,.475,cr)+.3*smoothstep(.56,.575,cr)+.25*smoothstep(.66,.675,cr), ln=max(1.-smoothstep(.0,.0035,abs(cr-.467)),.7*(1.-smoothstep(.0,.0028,abs(cr-.567)))); c=mix(c,mix(vec3(.06,.04,.11),vec3(.8,.22,.38),pow(s,2.)*.9+.12+dawn*.4)*(1.-day)+vec3(.92,.93,.92)*day,cl*.8*smoothstep(.02,.2,y)); c=mix(c,mix(vec3(.05,.03,.09),vec3(.34,.42,.55),day),ln*.6*smoothstep(.05,.25,y));
      float m=dot(v,moon), disc=smoothstep(.9966,.9969,m); vec2 mp=(v-moon*m).xy*26.; c+=vec3(.2,.22,.35)*pow(max(0.,m),160.)*(1.-dawn); c=mix(c,mix(vec3(1.1,1.1,1.15),vec3(1.5,.16,.08),rage)*(disc>0.?.35+.65*smoothstep(.42,.5,fb(mp*1.9+4.)):0.),disc*(1.-cl*.55)*(1.-dawn*.8)*(1.-day));
      vec4 bm=bomb(v); bm.rgb=mix(bm.rgb,dot(bm.rgb,vec3(.4))*vec3(.9,.85,.85)+vec3(.24,.25,.29),day*.75); c=mix(c,mix(bm.rgb,fog,smoothstep(.12,-.02,y)),bm.a*(1.-dawn*.6));
      float st=step(.9988,h(floor(v.xz/(y+.45)*330.))); c+=st*smoothstep(.2,.6,y)*.5*(1.-cl)*(1.-dawn)*(1.-bm.a);
      gl_FragColor=vec4(c,1.); }` }));
  sky.renderOrder = 5; /* last, so that it is only worked out where it is seen */ sky.frustumCulled = false; scene.add(sky);
  // far silhouettes: pines, slab blocks and tower blocks
  const W = 2048, H = 128, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d'); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  g.fillStyle = '#fff'; let hh = 40; for (let x = 0; x < W; x += 5) { hh = Math.max(26, Math.min(50, hh + (r() - .5) * 5)); g.fillRect(x, H - hh, 5, hh); if (r() < .8) { const k = 8 + r() * 14; g.beginPath(); g.moveTo(x - 4, H - hh + 3); g.lineTo(x + 2, H - hh - k); g.lineTo(x + 8, H - hh + 3); g.fill(); } }
  for (let i = 0; i < 9; i++) { const x = r() * W, w = 60 + r() * 90, k = 62 + r() * 30; g.fillRect(x, H - k, w, k); for (let j = 0, q = r() < .5; j < w * .55; j += 5) g.clearRect(q ? x + j : x + w - j - 5, 0, 6, H - k + (w * .55 - j) * .75 + r() * 7); } for (let i = 0; i < 26; i++) g.fillRect(r() * W, H - 62 - r() * 24, 12 + r() * 6, 90);
  const t = new THREE.CanvasTexture(cv); t.magFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.repeat.x = 2;
  const m = new THREE.Mesh(new THREE.CylinderGeometry(400, 400, 62, 48, 1, true), new THREE.MeshBasicMaterial({ map: t, alphaTest: .5, color: 0x16152c, fog: false, side: THREE.BackSide })); m.position.y = 16; m.renderOrder = 6; m.material.depthWrite = false; scene.add(m);
  return { u, sky, far: m };
}
