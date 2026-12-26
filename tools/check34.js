// In-page check of Solursparken: the walk from Solursgången to the fence at Soluret and how long it is, that nobody gets in where it glows but you see it, and the one who lives there finds you.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], [SX, SZ] = G.W.sundial; G.manual = true; G.begin(false); G.S.q.met = 1;
  const clear = () => { for (const e of G.enemies) e.p.set(9000, 0, 9000); }, put = (x, z) => { P.p.set(x, 0, z); P.v.set(0, 0, 0); };
  const go = (x, z, max = 1500) => { let n = 0, l = 0; while (Math.hypot(P.p.x - x, P.p.z - z) > .6 && n++ < max) { P.inv = 9; P.hp = 20; P.st = 100; clear(); P.yaw = Math.atan2(P.p.x - x, P.p.z - z); G.keys.KeyW = true; const a = P.p.x, b = P.p.z; G.step(1 / 60); l += Math.hypot(P.p.x - a, P.p.z - b); } G.keys.KeyW = false; o.l = l; return n < max; };
  const walk = (name, ...pts) => { put(...pts[0]); G.stream(true); let l = 0; for (const p of pts.slice(1)) { if (!go(...p)) { bad.push('BAD stuck: ' + name + ' ' + [P.p.x.toFixed(1), P.p.z.toFixed(1)]); break; } l += o.l; } return +l.toFixed(0); };
  o.metres = walk('to Soluret', [104, -136.5], [117, -152], [124.6, -157.6], [140, -166], [150, -200], [155, -211]); { const d = Math.hypot(P.p.x - SX, P.p.z - SZ); o.view = d.toFixed(0); if (d > 24) bad.push('BAD too far to see Soluret'); if (G.rayWalls(P.p.x, 1.6, P.p.z, SX, 2, SZ + 4) < 1) bad.push('BAD something in the way of Soluret'); }
  o.alley = walk('between the lindens', [139.8, -165.6], [168, -190.8], [184, -203]); for (const x of [110, 130, 150, 165]) { put(x, -205); if (go(x, -222, 240) || P.p.z < -215) bad.push('BAD through the fence at ' + x); }
  walk('west side', [97, -166], [97.4, -181]); walk('east side', [188, -198], [175, -168]);
  { const out = G.spots.filter(s => s.x > 60 && s.x < 230 && s.z < -150 && (s.z < -214 || s.z < -190 && s.x < 97)); o.outside = out.length; if (out.length) bad.push('BAD outside the fence: ' + out.map(s => [s.id, s.x | 0, s.z | 0]).join(' ')); }
  const R = G.spots.find(s => s.id === 'ra'); o.boss = [R.x.toFixed(0), R.z.toFixed(0)]; { const d = Math.hypot(R.x - 124.6, R.z + 157.6); o.near = d.toFixed(0); if (d > 45 || d < 20) bad.push('BAD the boss is somewhere else'); }
  const HUNT = [[[134, -192], [118, -158]], [[153, -208], [110, -175]], [[118, -158], [157, -210]], [[180, -200], [102, -190]]];
  o.hunt = HUNT.map(([a, b], i) => ['gast', 'ra'].map(k => { put(...b); G.stream(true); clear(); const e = G.spawn(k, ...a, { raw: 1 }); let n = 0; for (; n < 2400 && Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z) > 3.2; n++) { P.inv = 9; P.hp = 20; put(...b); if (G.mode === 'film') G.skipFilm?.(); e.st = e.st === 'idle' ? 'chase' : e.st; e.lost = 0; e.last = P.p.clone(); G.step(1 / 60); } if (n >= 2400) bad.push('BAD he does not find the way ' + [i, k, e.p.x.toFixed(1), e.p.z.toFixed(1), e.st, G.mode]); return (n / 60).toFixed(0); }).join('/')).join();
  delete o.l; G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
