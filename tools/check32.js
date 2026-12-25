// In-page check of the house with Hemköp and Coop: the gallery round the well, both ways into Hemköp, the escalators, the closed shops below, and those who hunt you there.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; G.manual = true; G.begin(false); G.S.q.met = 1;
  const W = (u, v) => G.storeWorld(u, v), clear = () => { for (const e of G.enemies) e.p.set(9000, 0, 9000); }, put = (u, v) => { const [x, z] = W(u, v); P.p.set(x, G.groundY(x, z), z); P.v.set(0, 0, 0); };
  const go = (u, v, max = 900) => { const [x, z] = W(u, v); let n = 0; while (Math.hypot(P.p.x - x, P.p.z - z) > .5 && n++ < max) { P.inv = 9; P.hp = 20; P.st = 100; clear(); P.yaw = Math.atan2(P.p.x - x, P.p.z - z); G.keys.KeyW = true; G.step(1 / 60); } G.keys.KeyW = false; return n < max; };
  const walk = (name, ...pts) => { put(...pts[0]); G.stream(true); for (const p of pts.slice(1)) if (!go(...p)) { bad.push('BAD stuck: ' + name + ' ' + G.storeLocal(P.p.x, P.p.z).map(q => q.toFixed(1))); break; } };
  walk('gallery', [15, -3], [15, 3], [25, 13], [29, 12.4], [34, 14], [34, 18.5], [36, 22.7]); if (P.p.y < -.2) bad.push('BAD fell ' + P.p.y);
  walk('Hemköp', [14, 13], [14, 18.5]); walk('down', [25, 8], [35, 6.7], [45, 8]); o.low = +P.p.y.toFixed(1); if (P.p.y > -4.3) bad.push('BAD not down'); walk('up', [45, 9], [35, 9.3], [25, 8]); if (Math.abs(P.p.y) > .2) bad.push('BAD not up ' + P.p.y);
  put(35, 13.5); G.stream(true); if (go(35, 8, 240)) bad.push('BAD through the railing'); put(24, 13.5); if (go(24, 18, 240)) bad.push('BAD through the glass');
  const HUNT = [[[15, -4], [34, 13.6]], [[34, 13.6], [15, 4]], [[34, 13.6], [47, 8]], [[47, 8], [38, 13.6]], [[36.8, 22.7], [15, 4]], [[14, 20], [36.8, 22.7]], [[25, 7], [36.8, 22.7]]];
  o.hunt = HUNT.map(([a, b], i) => { put(...b); G.stream(true); clear(); const e = G.spawn('gast', ...W(...a), { raw: 1 }); e.p.y = G.groundY(...W(...a)); let n = 0; for (; n < 2400 && e.p.distanceTo(P.p) > 2.4; n++) { P.inv = 9; P.hp = 20; put(...b); e.st = 'chase'; e.lost = 0; e.last = P.p.clone(); G.step(1 / 60); } if (n >= 2400) bad.push('BAD he does not find the way ' + [i, ...G.storeLocal(e.p.x, e.p.z).map(q => q.toFixed(1)), e.p.y.toFixed(1)]); return (n / 60).toFixed(1); }).join();
  // nobody who belongs in here stands inside a shelf or a wall
  for (const s of G.spots.filter(s => s.id.startsWith('bh'))) if (G.zoneOf({ x: s.x, y: 0, z: s.z }) !== 'hemkop') bad.push('BAD spot ' + s.id);
  G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
