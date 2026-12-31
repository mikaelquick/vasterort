// How seldom things happen in the town: in twenty minutes on one spot a few windows and at most a few meetings. Whoever stands behind the counter stays there, and where the dead are gone people come out oftener than among them
(() => {
  const G = __blod, P = G.P, L = G.liv, bad = [], o = {}, rnd = Math.random; localStorage.clear(); G.manual = true; G.films = false; let near = null, seed = 7; Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const step = (n, f) => { for (let i = 0; i < n; i++) { P.hp = 12; P.inv = 9; for (const e of G.enemies) if (e !== near) e.p.set(9000, 0, 9000); G.step(1 / 60); G.cam.updateMatrixWorld(); if (f?.(i)) return i; } return -1; }, put = (x, z) => { P.p.set(x, G.groundY(x, z), z); P.v.set(0, 0, 0); };
  G.begin(false); step(10);
  const can = f => !f.staff && !f.pharm && !f.pin && !f.sit, R = L.folk.find(f => can(f) && L.folk.filter(q => q.R === f.R && can(q)).length > 1).R; put(R.x + R.nx * 8, R.z + R.nz * 8); step(30);
  // how seldom, in twenty minutes on the same spot with everybody dead gone; who goes out
  for (const s of G.spots) G.S.dead[s.id] = 1; let m = 0, w = 0, m0 = null, w0 = null, ute = 0, n = 0; const staff = new Set(); put(R.x + R.nx * 9, R.z + R.nz * 9);
  step(20 * 3600, i => { const M = L.moter(), W = L.fonster(); if (M && M !== m0) m++; if (W?.st === 'oppet' && W !== w0) { w++; w0 = W; } m0 = M; if (i % 60 === 0) { P.yaw += .4; if (i > 7200) { n++; ute += L.folk.filter(f => f.R === R && f.at === 'out').length; } for (const f of L.folk) if (f.staff && f.at === 'out') staff.add(f.R.logo); } });
  o.twenty = { meetings: m, windows: w, out: +(ute / n).toFixed(2) }; o.staff = [...staff]; if (m > 5 || w > 12) bad.push('BAD too often'); if (staff.size) bad.push('BAD left the till ' + o.staff);
  // the same with the dead about
  const crowd = G.crowd; G.crowd = () => 4; ute = n = 0; step(8 * 3600, i => { if (i % 60 === 0 && i > 7200) { n++; ute += L.folk.filter(f => f.R === R && f.at === 'out').length; } }); G.crowd = crowd; o.outAmongDead = +(ute / n).toFixed(2); if (!(o.outAmongDead < o.twenty.out)) bad.push('BAD no difference when it is cleared');
  // and ten minutes where people live, looking about
  { const p = G.W.fonster.find(p => G.isFree(p.x + p.n[0] * 17, p.z + p.n[2] * 17, .5) && p.y < 7 && Math.hypot(p.x + 35, p.z) > 90); put(p.x + p.n[0] * 17, p.z + p.n[2] * 17); w = 0; w0 = null; step(10 * 3600, i => { const W = L.fonster(); if (W?.st === 'oppet' && W !== w0) { w++; w0 = W; } if (i % 60 === 0) P.yaw += .4; }); o.tenByTheHouses = w; if (w < 2 || w > 7) bad.push('BAD windows ' + w); }
  Math.random = rnd; G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify({ bad, ...o });
})()
