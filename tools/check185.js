// What stands on the roofs stands on them: every box up there has all its corners over the roof of some house, and the roof is right under it
(() => {
  const G = __blod, bad = [], H = G.W.map.buildings, inP = (x, z, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  const { tops, yOf } = G.allTops(), L = tops.filter(R => R.id === 'lada'); if (L.length < 10) bad.push('BAD only ' + L.length);
  for (const R of L) { const y = yOf(R), b = H.find(b => R.p.every(p => inP(...p, b.p))); if (!b) { bad.push('BAD hangs in the air ' + R.p[0].map(v => v.toFixed(0))); continue; } const under = tops.some(T => T !== R && R.p.every(p => inP(...p, T.p)) && y - yOf(T) > .2 && y - yOf(T) < 5); if (!under) bad.push('BAD no roof under ' + R.p[0].map(v => v.toFixed(0)) + ' ' + y.toFixed(1)); }
  return JSON.stringify({ bad, n: L.length });
})()
