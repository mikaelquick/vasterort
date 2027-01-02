// In-page check of the third part of the training, getting about: at every place there is room for the lesson, what they teach can be done there by doing just that, and running about does not count.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; G.manual = true; G.films = false; while (G.mode === 'talk') G.ui.key('Escape'); G.set.kap = 0; const skip = () => { for (let i = 0; i < 60 && G.mode === 'talk'; i++) G.ui.key('Space'); };
  const lesson = (k, right, max) => {
    G.mode = 'play'; G.startTraning(k); const h = G.hunt, K = G.KAPITEL[k], m = K.move, y0 = P.a, start = P.p.clone(), two = G.npcs.slice(0, 2).map(n => +Math.hypot(n.x - P.p.x, n.z - P.p.z).toFixed(1)); if (!G.walk(P.p.x, P.p.z, P.p.y)) bad.push('BAD stands in something ' + K.name); for (const n of G.npcs.slice(0, 2)) if (!G.isFree(n.x, n.z, .3) || Math.abs(n.y - P.p.y) > .7) bad.push('BAD trainer in something ' + K.name); skip();
    let t = 0, done = 0, n = 0, wait = 0, s = 0; const real = G.kapDone, reset = () => { G.keys = {}; P.p.copy(start); P.v.set(0, 0, 0); P.jump = P.next = null; P.hop = P.slide = 0; P.roof = false; P.a = y0; P.yaw = y0 + Math.PI; wait = 20; s = 0; }; G.kapDone = () => { done = 1; };
    for (; t < max * 60 && !done; t++, s++) {
      if (wait) wait--; else if (h.step === 'go') {
        if (h.n > n || s > 170) { n = h.n; reset(); } else { G.keys.KeyW = G.keys.ShiftLeft = true; P.yaw = y0 + Math.PI - (m === 'wall' || m === 'kick' ? .12 : 0) * (right ? -1 : 0); const f = Math.hypot(P.p.x - start.x, P.p.z - start.z), go = { long: 3, vault: 2.2, wall: 1.6, kick: 1.6, climb: 1.6, pole: 4, rail: 1.4, trick: 1.4 }[m];
          if (right && !P.jump && !P.slide && f > go && !s.done && s < 150) { if (m === 'long') G.press('crouch'); else { G.keys.KeyF = true; G.press('jump'); } } if (right && m === 'long' && P.slide > .25) G.press('jump'); if (right && m === 'trick' && P.jump?.k === 'grind' && !P.jump.in) { G.keys.KeyF = false; if (P.jump.lift === undefined ? P.jump.t > .3 : !P.trix) G.press('jump'); } if (right && m === 'kick' && P.jump?.wt > .2) { G.keys.KeyF = false; G.press('jump'); } } } else G.keys = {};
      G.step(1 / 60); skip(); if (P.dead) { bad.push('BAD died'); break; } }
    G.kapDone = real; G.keys = {}; return { t: +(t / 60).toFixed(1), done, n: h.n, two }; };
  o.k = G.KAPITEL.map((K, k) => { if (K.grp !== 2) return; const a = lesson(k, true, 40), b = lesson(k, false, 8); if (!a.done || !G.klar(k)) bad.push('BAD not passed ' + JSON.stringify([K.name, a])); if (b.n) bad.push('BAD passed by running ' + K.name); return [K.name, a.t, a.two].join(' '); }).filter(Boolean);
  G.set.kap = 0; G.hunt = null; G.begin(false); document.exitPointerLock?.(); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
