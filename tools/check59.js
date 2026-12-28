// The way in to Coop and Hemköp lies at the corner, clear of V-Grillen: walk in from three sides, out again, and see that the house has its heights
(async () => { const G = __blod, P = G.P, bad = [], o = {}; localStorage.clear(); G.manual = true; G.films = false; G.begin(false);
  const loc = (u, v) => G.storeWorld(u, v), run = s => { for (let i = 0; i < s * 60; i++) { P.inv = 9; P.hp = 12; for (const e of G.enemies) e.p.set(9000, 0, 9000); G.step(1 / 60); } };
  const go = (n, ...w) => { const [x, z] = loc(...w[0]); P.p.set(x, 0, z); G.stream(true); run(.2); for (const q of w.slice(1)) { const [a, b] = loc(...q); let t = 0; while (Math.hypot(a - P.p.x, b - P.p.z) > .7 && t < 12) { const f = Math.atan2(-(a - P.p.x), -(b - P.p.z)); P.yaw = f; G.keys.KeyW = 1; run(.1); t += .1; } G.keys.KeyW = 0; if (t >= 12) { bad.push('BAD ' + n + ' stuck before ' + q); return; } } o[n] = G.zoneOf(P.p); };
  go('from the square', [5.8, -9], [5.8, -2], [5.8, 3]); go('from the grill', [16, -4], [6.4, -3], [5.8, 3]); go('from Solursgången', [-2, -4], [5, -3], [5.8, 3]); go('out', [5.8, 4], [5.8, -5]);
  for (const k of ['from the square', 'from the grill', 'from Solursgången']) if (o[k] !== 'hall') bad.push('BAD ' + k + ': ' + o[k]); if (o.out !== 'out') bad.push('BAD out: ' + o.out);
  { const [x, z] = loc(5.8, 0), d = Math.hypot(x + 4.2, z + 59.2); o.grill = +d.toFixed(1); if (d < 10) bad.push('BAD grill in front of the door'); }
  return JSON.stringify({ bad, ...o }); })()
