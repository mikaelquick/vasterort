// In-page check of the second half of the training, everything that is not parrying: each chapter is passed by doing what they say and not by doing something else. And of the blow after a perfect parry: slower and heavier as it goes in, but soon over, and never slower for you than for him.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; G.manual = true; G.films = false; while (G.mode === 'talk') G.ui.key('Escape'); G.set.kap = 0;
  const skip = () => { for (let i = 0; i < 60 && G.mode === 'talk'; i++) G.ui.key('Space'); }, act = e => e.st;
  const lesson = (k, right, max) => {
    G.mode = 'play'; G.startTraning(k); const h = G.hunt, K = G.KAPITEL[k], w = K.what; skip(); let t = 0, done = 0, most = 0, last = 0; const said = new Set(), real = G.kapDone; G.kapDone = () => { done = 1; }; G.keys = {}; G.rmb = false;
    for (; t < max * 60 && !done; t++) {
      const e = h.e; if (h.call) said.add(h.call.l); most = Math.max(most, G.enemies.length);
      if (e && h.step === 'go') { const d = e.p.distanceTo(P.p), on = ['wind', 'swing', 'rush'].includes(act(e)), q = on && !e.done ? G.eta(e) : 9, busy = P.leap > 0 || P.roll > 0 || P.swing > 0 || P.jump || P.slide > 0; P.yaw = Math.atan2(e.p.x - P.p.x, e.p.z - P.p.z) + Math.PI; P.pitch = -.06; P.lock = null;
        const press = (n, gap = 12) => { if (t - last >= gap) { last = t; G.press(n); } };
        if (!right) { if (w === 'counter' || w === 'dive') { if (d < 4) press('attack', 40); } else if (w === 'slide') { G.rmb = true; press('attack', 60); } else if (d < 2.3 && !busy) press(w === 'upper' ? 'attack' : w === 'run' || w === 'smash' ? 'attack' : 'heavy', 50); }
        else if (w === 'slide') { if (P.slide > 0) { G.rmb = true; press('attack', 8); } else { G.rmb = false; G.keys = { KeyW: true, ShiftLeft: true }; if (P.sprint && Math.hypot(P.v.x, P.v.z) > 7) press('crouch', 20); } }
        else if (w === 'dive') { if (P.leap > 0) { if (P.leap > .2) press('attack', 10); } else if (q < .4 && !busy) { G.keys = { KeyS: true }; G.press('roll'); G.keys = {}; } }
        else if (w === 'counter') { if (!busy && (q < G.NOW - .02 && h.slow === 1 || h.slow < 1)) G.press('roll'); else if (P.leap > .56) press('attack', 6); }
        else if (w === 'run') { G.keys = { KeyW: true, ShiftLeft: true }; if (P.sprint && !busy && d < 6) press('attack'); }
        else if (w === 'smash') { if (P.jump) { if (P.jump.t > .15) press('attack', 8); } else if (d < 2.3 && !busy) press('jump'); }
        else if (w === 'upper' && d < 2.2 && !busy) press('heavy', 30); } else G.keys = {};
      if (G.aiming) P.yaw += Math.asin(Math.min(.9, .95 / Math.max(1.1, h.e ? h.e.p.distanceTo(P.p) : 9))); /* he aims past his own shoulder */ G.step(1 / 60); G.render(1 / 60); skip(); if (P.dead) { bad.push('BAD died ' + K.name); break; } }
    G.kapDone = real; G.keys = {}; G.rmb = false; return { t: +(t / 60).toFixed(1), done, n: h.n, most, said: [...said].length }; };
  o.k = G.KAPITEL.map((K, k) => { if (K.grp !== 1) return; const a = lesson(k, true, 60), b = lesson(k, false, 14); if (!a.done || !G.klar(k)) bad.push('BAD not passed ' + JSON.stringify([K.name, a])); if (b.done || b.n) bad.push('BAD passed the wrong way ' + JSON.stringify([K.name, b])); if (!b.said) bad.push('BAD not told what is wrong ' + K.name); if (a.most > 1) bad.push('BAD others about ' + K.name); return [K.name, a.t, a.n, 'wrong ' + b.said].join(' '); }).filter(Boolean);
  // the blow itself: how long it lasts on the clock, and how slow it gets
  { const k = G.KAPITEL.findIndex(K => K.what === 'counter'); G.mode = 'play'; G.startTraning(k); skip(); const h = G.hunt; h.held = 9; let n = 0, slow = 0, hit = 0, at = 0, seen = 0; for (let i = 0; i < 1800; i++) { const e = h.e; if (e && !(P.leap > 0) && !P.swing && !seen && ['wind', 'swing'].includes(e.st) && !e.done && G.eta(e) < G.NOW - .02) G.press('roll'); G.step(1 / 60); if (P.hard === 1) { seen = 1; n++; slow = Math.max(slow, G.hv); if (P.hitDone && !hit) { hit = 1; at = G.hv; } } else if (seen) break; } let left = 0; while (G.hv > 0 && left < 99) { G.step(1 / 60); left++; } o.blow = { s: +(n / 60).toFixed(2), slow: +slow.toFixed(2), at: +at.toFixed(2), left }; if (!hit || at < .8 || n > 90 || n < 36 || left > 20) bad.push('BAD the blow back ' + JSON.stringify(o.blow)); }
  G.set.kap = 0; G.hunt = null; G.begin(false); if (G.hv) bad.push('BAD still slow'); document.exitPointerLock?.(); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
