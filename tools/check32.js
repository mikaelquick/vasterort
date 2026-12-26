// In-page check of the house with Hemköp and Coop: the escalators straight ahead, Hemköp to the left and right over the passage, Coop to the left at the foot, and those who hunt you there.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; G.noChef = 1; /* the manager would shut the shop */ G.manual = true; G.begin(false); G.S.q.met = 1;
  const SL = (x, z) => [(x - 17) * -.719 + (z + 62.9) * -.695, (x - 17) * .695 + (z + 62.9) * -.719], W = (u, v) => G.storeWorld(u, v), clear = () => { for (const e of G.enemies) e.p.set(9000, 0, 9000); }, put = (u, v) => { const [x, z] = W(u, v); P.p.set(x, G.groundY(x, z), z); P.v.set(0, 0, 0); };
  const go = (u, v, max = 900) => { const [x, z] = W(u, v); let n = 0; while (Math.hypot(P.p.x - x, P.p.z - z) > .5 && n++ < max) { P.inv = 9; P.hp = 20; P.st = 100; clear(); P.yaw = Math.atan2(P.p.x - x, P.p.z - z); G.keys.KeyW = true; G.step(1 / 60); } G.keys.KeyW = false; return n < max; };
  const walk = (name, ...pts) => { put(...pts[0]); G.stream(true); for (const p of pts.slice(1)) if (!go(...p)) { bad.push('BAD stuck: ' + name + ' ' + SL(P.p.x, P.p.z).map(q => q.toFixed(1))); break; } };
  walk('straight down', [5.8, -3], [5.8, 3], [13.4, 7.6], [13.4, 11], [13.4, 27]); o.low = +P.p.y.toFixed(1); if (P.p.y > -4.3) bad.push('BAD not down'); walk('left to Coop', [15, 28], [30, 29.5], [46.5, 30], [51.5, 30.4]); if (G.zoneOf(P.p) !== 'coop') bad.push('BAD not in Coop'); walk('back up', [46.5, 30], [16.6, 29.5]);
  if (!go(16.6, 7) || Math.abs(P.p.y) > .2) bad.push('BAD not up ' + P.p.y);
  walk('left to Hemköp', [5.8, -3], [5.8, 3], [16, 5], [24.6, 7.3], [27.4, 7.8], [32, 7.8]); walk('over the passage', [40.4, 20], [40.4, 30], [29, 30], [24, 27], [21, 27], [20.6, 36], [11.5, 47], [11.5, 53]); if (Math.abs(P.p.y) > .2) bad.push('BAD fell ' + P.p.y);
  put(20.6, 17); G.stream(true); if (go(15, 17, 240)) bad.push('BAD through the railing'); put(21, 17); if (go(25, 17, 240)) bad.push('BAD through the glass');
  const HUNT = [[[5.8, -4], [36.5, 30]], [[36.5, 30], [15, 4]], [[36.5, 30], [47, 8]], [[47, 8], [6, 20]], [[5.8, -4], [47, 30]], [[20.6, 17], [9, 25]], [[9, 40], [20.6, 12]], [[6, 20], [15, 22]], [[11.5, 53], [40.4, 12]], [[52, 30.4], [32.5, 20]], [[28.7, 20], [36.5, 38]], [[36.5, 20], [24, 7.3]], [[16, -5], [8, 20]], [[8, 20], [16, -5]], [[36.5, 30], [16, -5]], [[-2, -5], [21, 6]]];
  o.hunt = HUNT.map(([a, b], i) => { put(...b); G.stream(true); clear(); const e = G.spawn('gast', ...W(...a), { raw: 1 }); e.p.y = G.groundY(...W(...a)); let n = 0; for (; n < 2400 && e.p.distanceTo(P.p) > 2.4; n++) { P.inv = 9; P.hp = 20; put(...b); e.st = 'chase'; e.lost = 0; e.last = P.p.clone(); G.step(1 / 60); } if (n >= 2400) bad.push('BAD he does not find the way ' + [i, ...SL(e.p.x, e.p.z).map(q => q.toFixed(1)), e.p.y.toFixed(1)]); return (n / 60).toFixed(1); }).join();
  // nobody who belongs in here stands inside a shelf or a wall
  for (const s of G.spots.filter(s => s.id.startsWith('bh'))) if (G.zoneOf({ x: s.x, y: 0, z: s.z }) !== 'hemkop') bad.push('BAD spot ' + s.id);
  G.begin(false); G.manual = false; localStorage.clear(); G.noChef = 0; return JSON.stringify(o);
})()
