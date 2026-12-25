// In-page check of the metro station: walk centre → buses, the barriers, both stairs, and enemies that follow or stay on their own level.
(async () => {
  const G = __blod, P = G.P, o = {}, TW = G.trenchWorld, god = () => { P.inv = 9; P.hp = 20; };
  const go = pts => { for (const [t, s] of pts) { const [x, z] = TW(t, s); let n = 0; while (Math.hypot(P.p.x - x, P.p.z - z) > .5 && n++ < 2400) { god(); P.yaw = Math.atan2(P.p.x - x, P.p.z - z); G.keys.KeyW = true; G.step(1 / 60); } G.keys.KeyW = false; if (n >= 2400) return 'stuck at ' + t + ',' + s; } return G.zoneOf(P.p) + ' ' + P.p.y.toFixed(1); };
  const at = (t, s, y = 0) => { const [x, z] = TW(t, s); P.p.set(x, y, z); P.v.set(0, 0, 0); };
  G.manual = true; G.begin(false); at(-34, 0); o.through = go([[-20, 0], [0, 0], [14, 0]]); o.back = go([[0, 0], [-36, 0]]);
  // in through the short sides, and out on the other; the guard and nothing else is in the way
  at(-10.4, -37); o.west = go([[-10.4, -20], [-10.4, -2]]); o.east = go([[-10.4, 20], [-10.4, 31]]); o.home = go([[-10.4, 20], [-10.4, 0], [14, 0]]); if (/stuck/.test(o.west + o.east + o.home) || !/^mhall/.test(o.west) || !/^out/.test(o.east) || !/^out/.test(o.home)) o.bad = ['BAD the short sides ' + [o.west, o.east, o.home]];
  o.hunt = [[-10.4, -40, -10.4, 0], [-10.4, 33, -10.4, 0], [-10.4, 0, -10.4, 34]].map(([t0, s0, t1, s1]) => { G.begin(false); G.S.q.met = 1; at(t1, s1); G.stream(true); for (const q of G.enemies) q.p.set(9000, 0, 9000); const [x, z] = TW(t0, s0), e = G.spawn('jatte', x, z, { raw: 1 }); let n = 0; for (; n < 1500 && e.p.distanceTo(P.p) > 3; n++) { god(); at(t1, s1); e.st = 'chase'; e.lost = 0; e.last = P.p.clone(); G.step(1 / 60); } if (n >= 1500) (o.bad ||= []).push('BAD he does not find the way ' + [t0, s0]); return (n / 60).toFixed(1); }).join();
  G.begin(false); for (const s of [1, -1]) { const g = s > 0 ? [[-9, 0], [-5.4, 3.9], [-2.6, 6.4], [-1, 6.2]] : [[-9, 0], [-7.6, -5.7], [-4.5, -5.7], [-1, -6.2]]; at(-20, 0); o['down' + s] = go([...g, [12, 6.2 * s], [30, 6.2 * s], [125, 6.2 * s]]); o['up' + s] = go([[30, 6.2 * s], [12, 6.2 * s], ...g.slice().reverse(), [12, 0]]); if (!/^mlow/.test(o['down' + s]) || !/^out/.test(o['up' + s])) (o.bad ||= []).push('BAD the stairs ' + s); }
  // someone who hunts you comes down the stairs too
  at(-20, 0); G.stream(true); go([[-9, 0]]); const e = G.enemies.find(e => e.kind === 'gast' && e.p.y > -1); for (const q of G.enemies) if (q !== e) { q.p.x += 5000; q.st = 'idle'; } { const [x, z] = TW(-14, 0); e.p.set(x, 0, z); } at(30, 6, -4.6); let t = 0; while (t++ < 40 * 60 && e.p.y > -4) { god(); e.st = 'chase'; e.see = true; e.last && e.last.copy?.(P.p); G.step(1 / 60); } o.chase = [(t / 60).toFixed(1), G.zoneOf(e.p), e.p.y.toFixed(1)].join(' ');
  // over and under each other: no contact
  at(40, 6, -4.6); { const [x, z] = TW(40, 6); e.p.set(x, 0, z); } P.inv = 0; const hp = P.hp; for (let i = 0; i < 180; i++) { for (const q of G.enemies) if (q !== e) q.p.x = 5000; G.step(1 / 60); } o.apart = [P.hp === hp, e.p.y.toFixed(1), P.p.y.toFixed(1)].join(' ');
  localStorage.clear(); G.manual = false; return JSON.stringify(o);
})()
