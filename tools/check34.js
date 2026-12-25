// In-page check of Solursparken: the walk from Solursgången to Soluret and how long it is, round the hedges, and the one who lives there finds you.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], [SX, SZ] = G.W.sundial; G.manual = true; G.begin(false); G.S.q.met = 1;
  const clear = () => { for (const e of G.enemies) e.p.set(9000, 0, 9000); }, put = (x, z) => { P.p.set(x, 0, z); P.v.set(0, 0, 0); };
  const go = (x, z, max = 1500) => { let n = 0, l = 0; while (Math.hypot(P.p.x - x, P.p.z - z) > .6 && n++ < max) { P.inv = 9; P.hp = 20; P.st = 100; clear(); P.yaw = Math.atan2(P.p.x - x, P.p.z - z); G.keys.KeyW = true; const a = P.p.x, b = P.p.z; G.step(1 / 60); l += Math.hypot(P.p.x - a, P.p.z - b); } G.keys.KeyW = false; o.l = l; return n < max; };
  const walk = (name, ...pts) => { put(...pts[0]); G.stream(true); let l = 0; for (const p of pts.slice(1)) { if (!go(...p)) { bad.push('BAD stuck: ' + name + ' ' + [P.p.x.toFixed(1), P.p.z.toFixed(1)]); break; } l += o.l; } return +l.toFixed(0); };
  o.metres = walk('to Soluret', [104, -136.5], [117, -152], [124.6, -157.6], [140, -166], [150, -200], [157, -227]); if (Math.hypot(P.p.x - SX, P.p.z - SZ) > 6) bad.push('BAD not there');
  o.alley = walk('between the lindens', [139.8, -165.6], [168, -190.8], [192, -212.8]); walk('round the back', [192, -214], [170, -231.8], [157, -238.6], [133.5, -239], [133.5, -249], [160, -251]); if (P.p.z > -250) bad.push('BAD the way out is shut');
  walk('west side', [97, -166], [94.4, -183], [85.8, -201], [83.6, -213]); walk('east side', [196, -213], [212.6, -194], [211.6, -170.6]);
  put(157, -238.6); if (go(157, -229, 200)) bad.push('BAD through Soluret'); put(110, -238.4); if (go(110, -247, 200)) bad.push('BAD through the hedge');
  const R = G.spots.find(s => s.id === 'ra'); o.boss = [R.x.toFixed(0), R.z.toFixed(0)]; if (Math.hypot(R.x - SX, R.z - SZ) > 16) bad.push('BAD the boss is somewhere else');
  const HUNT = [[[153, -221], [118, -158]], [[153, -221], [157, -249]], [[118, -158], [157, -231]], [[212, -180], [230, -180]], [[70, -215], [95, -205]], [[153, -221], [110, -175]]];
  o.hunt = HUNT.map(([a, b], i) => ['gast', 'ra'].map(k => { put(...b); G.stream(true); clear(); const e = G.spawn(k, ...a, { raw: 1 }); let n = 0; for (; n < 2400 && Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z) > 3.2; n++) { P.inv = 9; P.hp = 20; put(...b); if (G.mode === 'film') G.skipFilm?.(); e.st = e.st === 'idle' ? 'chase' : e.st; e.lost = 0; e.last = P.p.clone(); G.step(1 / 60); } if (n >= 2400) bad.push('BAD he does not find the way ' + [i, k, e.p.x.toFixed(1), e.p.z.toFixed(1), e.st, G.mode]); return (n / 60).toFixed(0); }).join('/')).join();
  delete o.l; G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
