// Life in the town: somebody opens a window, waves and shuts it, only when you can see it; two who meet laugh, dance or kiss and go back; one at a time, never among the dead, and the young kiss nobody. And the lids in the street are as big as lids
(() => {
  const G = __blod, P = G.P, L = G.liv, bad = [], o = {}, rnd = Math.random; localStorage.clear(); G.manual = true; G.films = false; let near = null, seed = 7; Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const step = (n, f) => { for (let i = 0; i < n; i++) { P.hp = 12; P.inv = 9; for (const e of G.enemies) if (e !== near) e.p.set(9000, 0, 9000); G.step(1 / 60); G.cam.updateMatrixWorld(); if (f?.(i)) return i; } return -1; }, put = (x, z) => { P.p.set(x, G.groundY(x, z), z); P.v.set(0, 0, 0); };
  G.begin(false); step(10); const progs = G.ren.info.programs.length, kids = G.scene.children.length;
  // the window: stand before a good many of them and look
  let seen = 0, tried = 0; const long = [];
  for (const p of G.W.fonster.filter((p, i) => i % 9 === 0)) { const d = Math.max(13, (p.y + p.h) * 2.2), x = p.x + p.n[0] * d, z = p.z + p.n[2] * d; if (!G.isFree(x, z, .5)) continue; tried++; put(x, z); P.yaw = Math.atan2(x - p.x, z - p.z); P.pitch = 0; step(20); L.wave(p); const w = L.fonster(); if (w.st !== 'stangt') bad.push('BAD open at once'); if (step(120, () => w.st === 'oppet') < 0) continue; seen++; let waved = 0; const n = step(1200, () => { waved = Math.max(waved, w.up); return !L.fonster(); }); if (n < 0) bad.push('BAD never shuts'); if (waved < 1) bad.push('BAD nobody leans out'); long.push(n / 60 | 0); }
  o.windows = [seen, tried, Math.max(...long)]; if (seen < tried * .5) bad.push('BAD hardly ever seen ' + o.windows);
  { const p = G.W.fonster.find(p => { const d = Math.max(13, (p.y + p.h) * 2.2), x = p.x + p.n[0] * d, z = p.z + p.n[2] * d; if (!G.isFree(x, z, .5)) return; put(x, z); P.yaw = Math.atan2(x - p.x, z - p.z); step(20); L.wave(p); return step(120, () => L.fonster()?.st === 'oppet') >= 0; }); step(120); P.kick = 1; step(2); if (L.fonster()?.st !== 'stanger') bad.push('BAD waves on when there is shooting'); step(200); if (L.fonster()) bad.push('BAD still there'); }
  // whose legs were taken away must have them back
  if (L.folk.some(f => f.r && f.r.lR.scale.x !== 1)) bad.push('BAD somebody without legs');
  // two who meet
  const can = f => !f.staff && !f.pharm && !f.pin && !f.sit, R = L.folk.find(f => can(f) && L.folk.filter(q => q.R === f.R && can(q)).length > 1).R, [a, b] = L.folk.filter(q => q.R === R && can(q)); put(R.x + R.nx * 8, R.z + R.nz * 8); step(30);
  const out = () => { L.slut(); for (const f of [a, b]) G.stroll(f, true, true) || bad.push('BAD cannot go out'); step(20); };
  for (const k of ['skratt', 'dans', 'kyss']) { out(); if (!L.mote(a, b, k)) { bad.push('BAD do not meet ' + k); continue; } if (step(700, () => L.moter()?.st === 'nu') < 0) bad.push('BAD never get there ' + k); step(60); const d = Math.hypot(a.x - b.x, a.z - b.z); if (d < .4 || d > 1.3 || !(a.dans?.w > .9)) bad.push('BAD do nothing ' + k + ' ' + d + ' ' + a.dans?.w); if (step(1500, () => !L.moter()) < 0) bad.push('BAD never done ' + k); step(60); for (const f of [a, b]) if (f.at === 'out' && !f.path && (f.liv || f.dans?.w || Math.hypot(f.x - f.spot[0], f.z - f.spot[1]) > .1)) bad.push('BAD not back ' + k); }
  { const s = a.skin; out(); a.skin = 'ung'; L.mote(a, b, 'kyss'); if (L.moter()?.kind === 'kyss') bad.push('BAD a young one kisses'); a.skin = s; }
  out(); L.mote(a, b, 'dans'); step(200); near = G.enemies.find(e => e.st !== 'dead'); if (near) { near.p.set(R.x + R.nx * 5, 0, R.z + R.nz * 5); near.st = 'chase'; if (step(90, () => !L.moter()) < 0) bad.push('BAD dances among the dead'); near.p.set(9000, 0, 9000); near = null; }
  o.programs = G.ren.info.programs.length - progs; o.more = G.scene.children.length - kids; const iron = G.W.paving.put.filter(q => q.k < 2); o.lids = iron.length; if (new Set(iron.filter(q => !q.k).map(q => q.v)).size !== 3) bad.push('BAD not A, K and the water company');
  Math.random = rnd; G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify({ bad, ...o });
})()
