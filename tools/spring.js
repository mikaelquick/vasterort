// Photographs whoever runs over the loading screen, ten pictures of one stride: src/tanter.webp is made with it (the two on the square, in love). Open the game on the dev server, run this, then await SPRING(['gunilla', 'amina']): the strip lies on window.SP
window.SPRING = async (who = ['gunilla', 'amina'], N = 10, w = 340, h = 450, S = 3, ang = -.8) => {
  const G = __blod, P = G.P, ren = G.ren, sc = G.scene; G.manual = true; G.films = false; G.begin(false); G.S.q.met = 1; P.p.set(-40, 0, 20); G.stream(true); for (let i = 0; i < 30; i++) G.step(1 / 60); G.render(1 / 60);
  const F = sc.fog, B = sc.background; let sun; sc.traverse(o => { if (o.isDirectionalLight && o.castShadow) sun = o; }); const rt = new sun.shadow.map.constructor(w * S, h * S, { type: 1015 }), cam = G.cam.clone(); cam.fov = 24; cam.aspect = w / h; cam.updateProjectionMatrix();
  const out = document.createElement('canvas'); out.width = w * N; out.height = h * who.length; const og = out.getContext('2d'), TAU = Math.PI * 2, sin = Math.sin;
  who.forEach((name, row) => {
    const n = G.npcs.find(q => q.who === name.toUpperCase()), r = n.r, keep = [r.root.position.clone(), r.root.rotation.y]; r.root.position.set(-40, 0, 20); r.root.rotation.y = 0; r.root.visible = true;
    // short quick steps, both arms out after him, and a face that means it. Everything goes round once in a stride, so the strip has no seam
    const pose = ph => { r.ph = ph; r.ft = 0; for (let k = 0; k < 40; k++) { r.ph = ph; G.animate(r, { speed: 5.6, dt: 1e-6 }); G.animate(r, { speed: 5.6, dt: .05 }); }
      const a = sin(ph), b = sin(ph * 2), set = (o, x, y, z) => o.rotation.set(x, y, z);
      set(r.torso, .3 + b * .03, a * .1, a * .05); set(r.head, -.22 + b * .06, 0, name === 'amina' ? .22 + a * .1 : a * .16);
      if (name === 'amina') { set(r.aR, -2.55 + a * .16, 0, -.25 - a * .4); set(r.aR.f, -.3, 0, a * .3); set(r.aL, -1.25 + b * .12, 0, .15); set(r.aL.f, -.5 - b * .3, 0, 0); } // one waves, the other reaches
      else { set(r.aR, -1.75 + b * .16, 0, -.12); set(r.aR.f, -.12 - Math.max(0, a) * .5, 0, 0); set(r.aL, -1.75 - b * .16, 0, .12); set(r.aL.f, -.12 - Math.max(0, -a) * .5, 0, 0); } // grabs for him, one hand and then the other
      if (r.mouth) { r.mouth.scale.set(1.5, .95 + b * .2, 1); r.tongue.scale.setScalar(.01); for (const e of [r.eR, r.eL]) { e.scale.setScalar(1.45); e.rotation.set(0, 0, 0); } } r.dirty = true; r.root.updateMatrixWorld(true); };
    for (let f = 0; f < N; f++) {
      pose(TAU * 4 + f * TAU / N); const hid = []; for (const c of sc.children) if (c !== r.root && !c.isLight && c.visible) { hid.push(c); c.visible = false; } sc.fog = null; sc.background = null; const D = 6.1, p = r.root.position; cam.position.set(p.x + sin(ang) * D, p.y + 1.25, p.z + Math.cos(ang) * D); cam.lookAt(p.x, p.y + 1.04, p.z); cam.updateMatrixWorld(true);
      const pts = []; sc.traverse(o => { if (o.isPointLight) { pts.push([o, o.intensity]); o.intensity = 0; } }); ren.setRenderTarget(rt); ren.setClearColor(0, 0); ren.clear(); ren.render(sc, cam); const px = new Float32Array(w * S * h * S * 4); ren.readRenderTargetPixels(rt, 0, 0, w * S, h * S, px); ren.setRenderTarget(null); for (const [o, i] of pts) o.intensity = i; for (const c of hid) c.visible = true; sc.fog = F; sc.background = B;
      const c = document.createElement('canvas'); c.width = w * S; c.height = h * S; const g = c.getContext('2d'), im = g.createImageData(w * S, h * S), sr = v => { v = Math.max(0, Math.min(1, v * 1.15)); return 255 * (v < .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055); };
      for (let y = 0; y < h * S; y++) for (let x = 0; x < w * S; x++) { const s = ((h * S - 1 - y) * w * S + x) * 4, d = (y * w * S + x) * 4; for (let k = 0; k < 3; k++) im.data[d + k] = sr(px[s + k]); im.data[d + 3] = px[s + 3] > .5 ? 255 : 0; } g.putImageData(im, 0, 0);
      const k = document.createElement('canvas'); k.width = w * S; k.height = h * S; const q = k.getContext('2d'); for (let i = 0; i < 20; i++) q.drawImage(c, Math.cos(i / 20 * TAU) * 6, sin(i / 20 * TAU) * 6); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#0b0a16'; q.fillRect(0, 0, w * S, h * S); q.globalCompositeOperation = 'source-over'; q.drawImage(c, 0, 0); og.imageSmoothingQuality = 'high'; og.drawImage(k, f * w, row * h, w, h);
    }
    r.root.position.copy(keep[0]); r.root.rotation.y = keep[1];
  });
  document.querySelector('#sp')?.remove(); out.id = 'sp'; out.style.cssText = 'position:fixed;left:0;top:0;width:100vw;z-index:99999;background:#a8508a'; document.body.append(out); window.SP = out; return [out.width, out.height];
};
