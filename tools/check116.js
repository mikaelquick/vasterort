// In-page check of how the game fits itself to the computer: made-up computers, each with its own time for a picture, are let run by the clock.
(() => {
  const G = __blod, o = {}, bad = o.bad = [], keep = G.keep, set = { ...G.set }; let saved = 0; G.manual = true; G.keep = () => saved++;
  // load: seconds for a picture drawn in full, cpu: what does not get less when less is drawn, hz: how often the screen shows one
  const part = () => [0, .34, .62, 1][G.level] * (Math.min(G.set.px, G.cap || 9999) / 900) ** 2, run = (sec, load, cpu = 0, hz = 60) => { let t = 0, ok = null, calls = 0; while (t < sec) { const real = Math.max(1 / hz, cpu + load * part()), dt = Math.ceil(real * hz - .01) / hz; G.pace(dt); t += dt; if (dt <= 1 / 50) ok ??= t; else ok = null; } return ok; }, fresh = (gfx = 0) => { G.set.gfx = gfx; G.set.px = 900; G.rhythm(true); saved = 0; }, at = () => G.set.steg + ':' + G.level + ':' + Math.min(G.set.px, G.cap);
  fresh(); run(120, .008); o.good = at(); if (G.set.steg !== 0) bad.push('BAD a good computer is made worse ' + at());
  fresh(); o.middle = [run(30, .024), at()]; if (!(o.middle[0] < 5) || G.set.steg > 2) bad.push('BAD middling ' + o.middle); fresh(); run(30, .02); o.nearly = at(); if (G.level !== 3 || G.set.steg !== 1) bad.push('BAD nearly there loses the best picture ' + at());
  fresh(); o.weak = [run(30, .06), at()]; if (!(o.weak[0] < 7)) bad.push('BAD weak ' + o.weak); if (!saved) bad.push('BAD not remembered');
  fresh(); o.awful = [run(30, .35), at()]; if (G.set.steg !== 6) bad.push('BAD four pictures a second gets no help ' + at()); { const t = []; fresh(); for (let s = 0; s < 12 && G.set.steg < 6; s += .35) { G.pace(.35); t.push(s); } o.awfulTime = +t.at(-1).toFixed(1); if (o.awfulTime > 8) bad.push('BAD slow to help ' + o.awfulTime); }
  // it begins next time where it ended, and settings from before there were steps are understood
  fresh(); run(30, .06); { const was = at(); G.rhythm(); if (at() !== was) bad.push('BAD begins anew ' + was + ' ' + at()); G.set.steg = -1; G.set.auto = 1; G.rhythm(); if (G.level !== 1) bad.push('BAD old settings ' + at()); }
  // something else took the computer for a while: it comes back by itself, and does not go up and down for ever
  fresh(); run(12, .06); const low = G.set.steg; run(600, .008); o.back = [low, G.set.steg]; if (!low || G.set.steg !== 0) bad.push('BAD never comes back ' + o.back); fresh(); { let n = 0, was = 0; for (let k = 0; k < 900; k++) { run(1, .03); if (G.set.steg !== was) n++; was = G.set.steg; } o.changes = n; if (n > 12) bad.push('BAD up and down ' + n); }
  // thirty pictures a second whatever is drawn: then it stays as it was
  fresh(); run(60, .004, 0, 30); o.thirty = at(); if (G.set.steg !== 0) bad.push('BAD coarse for nothing ' + at());
  // he has chosen himself: only the lines are changed. A hidden window means nothing
  fresh(3); run(30, .06); o.own = at(); if (G.level !== 3) bad.push('BAD his own choice is changed'); fresh(); for (let i = 0; i < 40; i++) { G.pace(4); for (let k = 0; k < 90; k++) G.pace(1 / 60); } if (G.set.steg) bad.push('BAD hidden window ' + at());
  // it is drawn at every step
  fresh(); for (const i of [0, 1, 2, 3, 4, 5, 6]) { G.set.steg = i; G.rhythm(); G.step(1 / 60); G.render(1 / 60); const c = G.ren.domElement; if (c.height > innerHeight + 1 || !c.height) bad.push('BAD size ' + c.height); }
  Object.assign(G.set, set); G.keep = keep; G.rhythm(); G.manual = false; return JSON.stringify(o);
})()
