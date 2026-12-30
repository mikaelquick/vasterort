// In-page check of the way to the party when the game is won more than once: everybody sets out from the door of the shop he is in, also those who have changed shops since the last time.
(() => {
  const G = __blod, P = G.P, F = G.fest, o = { n: 0, wrong: [] }, bad = o.bad = []; G.manual = true; G.films = false; G.hunt = null;
  const run = (s, f) => { for (let i = 0; i < s * 60; i++) { P.inv = 9; P.hp = 12; for (const e of G.enemies) e.p.set(9000, 0, 9000); if (f?.() === false) return; G.step(1 / 60); } };
  for (let k = 0; k < 5; k++) {
    G.begin(false); G.S.q.met = 1; run(1); for (const w of G.walkers) if (k && w.at === 'in') { const to = G.folk.filter(f => !f.R.broken && f.R !== w.R)[(k * 7 + G.walkers.indexOf(w) * 11) % 30]; if (to) w.R = to.R; }
    Object.assign(G.S.q, { polis: 1, ra: 1, chef: 1, st2: 1, win: 1, minigun: 1 }); G.dawnT = 1; P.p.set(-45, 0, 30); const seen = new Set();
    run(60, () => { for (const g of F.guests) if (g.fest?.path && !seen.has(g)) { seen.add(g); const p = [[g.x, g.z], ...g.fest.path], [x, z] = G.roomWorld(g.R, 0, -.9), i = p.findIndex(q => Math.hypot(q[0] - x, q[1] - z) < .05), l = i < 0 ? 999 : Math.hypot(p[i + 1][0] - x, p[i + 1][1] - z); o.n++; if (l > 12) o.wrong.push(g.R.logo + ' ' + l.toFixed(0)); } return seen.size < 45; });
  }
  if (o.n < 150) bad.push('BAD too few set out ' + o.n); if (o.wrong.length) bad.push('BAD sets out from another shop ' + o.wrong.length); o.wrong = o.wrong.slice(0, 8);
  G.begin(false); localStorage.clear(); G.films = undefined; G.manual = false; return JSON.stringify(o);
})()
