// Somebody still lives here: now and then a shadow talks behind a lit window. Come close and it turns to look at you.
import * as THREE from 'three';
import { rng } from './textures.js';
import { FOG } from './sky.js';
export function buildShades(W, scene, facades, { isFree, BOUNDS, inBuilding, rayWalls }) {
  const r = rng(1313), all = [], signs = scene.children.filter(m => m.geometry?.type === 'PlaneGeometry').map(m => [m.position, m.geometry.parameters.width / 2 + 1.8]);
  for (const { k, a, b, y0, f, c, o, ov, n, fh } of W.bays) {
    const F = facades[k.slice(2)]; if (!F?.on || F.win[0] < 14 || F.win[1] < 13 || F.win[0] > 26) continue; const len = Math.hypot(b[0] - a[0], b[1] - a[1]), cw = len / c, d = [(a[0] - b[0]) / len, (a[1] - b[1]) / len];
    for (let m = 0; m < c; m++) for (let l = 0; l < Math.min(f, 4); l++) { const y = y0 + l * fh; if (y < 2.5 || y > 12 || !F.on[3 - (ov * 4 + l) % 4][(o * 4 + m) % 4]) continue; const u = (m + .5) * cw, x = b[0] + d[0] * u, z = b[1] + d[1] * u; if (x < BOUNDS.x0 || x > BOUNDS.x1 || z < BOUNDS.z0 || z > BOUNDS.z1 || !isFree(x + n[0] * 9, z + n[2] * 9, .5) || inBuilding(x + n[0] * 2, z + n[2] * 2) || rayWalls(x + n[0] * 9, y + 1, z + n[2] * 9, x + n[0] * .3, y + 1, z + n[2] * .3) < 1 || signs.some(([q, R]) => Math.hypot(q.x - x, q.z - z) < R && Math.abs(q.y - y - 1.5) < 3)) continue; all.push({ x, z, y: y + (25 - F.win[1]) / 32 * fh, w: F.win[0] / 32 * cw, h: F.win[1] / 32 * fh, d, n, q: r() }); }
  }
  // a few around the square first, then thinly spread over the rest
  const near = p => Math.hypot(p.x + 35, p.z - 5) < 75, S = []; all.sort((p, q) => p.q - q.q); for (const [ok, max, gap] of [[near, 4, 22], [() => true, 17, 34]]) for (const p of all) if (S.length < max && ok(p) && S.every(q => Math.hypot(p.x - q.x, p.z - q.z) > gap)) S.push(p);
  const v = [], u = [], s = [], e = [], ix = []; S.forEach((p, i) => { for (const [U, V] of [[-.5, 0], [.5, 0], [.5, 1], [-.5, 1]]) { v.push(p.x + p.d[0] * U * p.w + p.n[0] * .05, p.y + V * p.h, p.z + p.d[1] * U * p.w + p.n[2] * .05); u.push(U * p.w / p.h, V); s.push(p.q, p.w / p.h, i); e.push(p.x, p.y, p.z); } const j = i * 4; ix.push(j, j + 1, j + 2, j, j + 2, j + 3); });
  const g = new THREE.BufferGeometry(), F = (n, a, k) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); F('position', v, 3); F('q', u, 2); F('s', s, 3); F('mid', e, 3); g.setIndex(ix); const uT = { value: 0 };
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: 2, uniforms: { uT, fog: { value: FOG } }, vertexShader: 'attribute vec2 q; attribute vec3 s,mid; varying vec2 p; varying vec3 k; varying float d,D; void main(){ p=q; k=s; D=distance(cameraPosition,mid); d=distance(cameraPosition,position); gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 p; varying vec3 k; varying float d,D; uniform float uT; uniform vec3 fog;
      float el(vec2 q,vec2 c,vec2 r){return smoothstep(-.06,.06,1.-length((q-c)/r));} float bx(vec2 q,vec2 c,vec2 r){vec2 a=abs(q-c)-r;return smoothstep(.01,-.01,max(a.x,a.y));}
      float cap(vec2 q,vec2 a,vec2 b,float r){vec2 e=b-a;return smoothstep(.01,-.01,length(q-a-e*clamp(dot(q-a,e)/dot(e,e),0.,1.))-r);}
      // one person in profile, or full face when you are close
      float man(vec2 q,float z,float look,float t){ float say=smoothstep(-.35,.1,sin(t*.8+z*40.)), o=say*(.5+.5*sin(t*12.+z*9.)); q.x+=sin(t*1.3+z*20.)*.018; vec2 f=vec2(abs(q.x),q.y);
        float a=max(el(q,vec2(0.,.58),vec2(.125,.16)),max(bx(q,vec2(-.015,.4),vec2(.05,.1)),el(q,vec2(-.01,.12),vec2(.25,.24)))); a=max(a,z<.35?el(q,vec2(-.04,.76),vec2(.06,.055)):z<.65?max(bx(q,vec2(0.,.69),vec2(.18,.012)),bx(q,vec2(0.,.74),vec2(.1,.05))):0.);
        float s=max(a,el(q,vec2(.135,.575),vec2(.04,.022))); s=max(s,el(q,vec2(.05,.465-o*.035),vec2(.085,.04))); s*=1.-el(q,vec2(.14,.497-o*.014),vec2(.075,.006+o*.022)); float L=.1+.13*say*(.5+.5*sin(t*4.7+z*7.)), h=clamp((q.x-.07)/L,0.,1.); s=max(s,step(.07,q.x)*step(q.x,.07+L)*smoothstep(.026,.012,abs(q.y-.49+o*.012-sin(t*10.+h*5.)*.05*h+h*h*.03))); vec2 w=vec2(.27+.05*sin(t*3.1),.36+say*.14*sin(t*5.3+z)); s=max(s,max(cap(q,vec2(.17,.16),w,.028),el(q,w+vec2(.01,.03),vec2(.04,.05))));
        float y=.49-(q.y), T=max(a,step(0.,y)*step(y,.17)*smoothstep(.034,.02,abs(q.x-sin(t*2.+y*14.)*.02*y*8.))); T*=1.-el(f,vec2(.05,.61),vec2(.022,.022)); return mix(s,T,look); }
      void main(){ float per=38.+k.x*40., ph=fract(uT/per+k.x*7.3+k.z*.31), in_=smoothstep(0.,.03,ph)*smoothstep(.46,.43,ph), look=smoothstep(15.,12.,D), side=k.x>.5?1.:-1.; float t=uT+k.x*50.; vec2 q=p; q.x-=(1.-in_)*(k.y+.4)*side; float two=step(1.25,k.y)*step(.45,fract(k.x*17.)), m;
        if(two>.5){ m=max(man(vec2(q.x+k.y*.25,q.y),fract(k.x*5.),look,t),man(vec2(-(q.x-k.y*.25),q.y*1.08),fract(k.x*11.),look,t+3.)); } else m=man(vec2(q.x*(sin(t*.23)>0.?1.:-1.),q.y),fract(k.x*5.),look,t);
        m*=step(.001,in_); vec3 c=(k.x<.2?vec3(1.5,.42,.2):vec3(1.55,.88,.36))*(.72+.12*sin(p.x*60.)*smoothstep(.12,.45,abs(p.x)/k.y)+.25*p.y); c=mix(c,vec3(.045,.012,.02),m*.96); c*=smoothstep(.022,.03,abs(p.x))*smoothstep(0.,.02,p.y)*smoothstep(1.,.98,p.y);
        gl_FragColor=vec4(mix(c,fog,1.-exp(-d*d*.00011)),1.); }` }));
  m.frustumCulled = false; scene.add(m); W.update.push(dt => uT.value += dt); W.shades = S; W.fonster = all.filter(p => p.y < 10.5 && p.w > .8 && !S.includes(p)); /* where somebody can lean out, see liv.js */ W.shadeT = uT;
  W.shadeOn = i => { const p = S[i]; return uT.value / (38 + p.q * 40) + p.q * 7.3 + i * .31; }; // part of its round, for the tests
}
