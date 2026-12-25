// In-page check of the stairs outside the short side of the metro house: down, stopped by the fence, up again, and those who hunt you find the way down and go round the hole.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], TW = G.trenchWorld, { A, B, L, R, STOP, mid } = G.KT, s0 = mid - 1.2; G.manual = true; G.begin(false); G.S.q.met = 1;
  const clear = () => { for (const e of G.enemies) e.p.set(9000, 0, 9000); }, at = (t, s, y = 0) => { const [x, z] = TW(t, s); P.p.set(x, y, z); P.v.set(0, 0, 0); };
  const go = (t, s, max = 900) => { const [x, z] = TW(t, s); let n = 0; while (Math.hypot(P.p.x - x, P.p.z - z) > .5 && n++ < max) { P.inv = 9; P.hp = 20; clear(); P.yaw = Math.atan2(P.p.x - x, P.p.z - z); G.keys.KeyW = true; G.step(1 / 60); } G.keys.KeyW = false; return n < max; };
  at(A - 3, s0); G.stream(true); for (const id of ['kt0', 'kt1']) { const e = G.enemies.find(e => e.spot?.id === id); if (!e) bad.push('BAD nobody below'); else if (e.p.y > -3.5 || G.zoneOf(e.p) !== 'kor') bad.push('BAD he stands in the street ' + e.p.y); }
  for (const s of [s0, mid + 1.4]) { at(A - 3, s); if (!go((B + STOP) / 2, s)) bad.push('BAD not down'); if (P.p.y > -3.9) bad.push('BAD not deep ' + P.p.y); o.fence = go(STOP + 2, s, 400); if (o.fence) bad.push('BAD through the fence'); if (!go(A - 3, s) || P.p.y < -.05) bad.push('BAD not up ' + P.p.y); }
  // in the street above nobody falls in
  at(STOP - 8, mid); if (Math.abs(P.p.y) > .01 || G.zoneOf(P.p) !== 'out') bad.push('BAD the street over it');
  o.hunt = [[A - 14, mid, 18, mid, -4], [HE(), L - 4, 18, mid, -4], [18, mid, A - 8, mid, 0], [1, L - 4, 1, R + 2.6, 0]].map(([t0, u0, t1, u1, y], i) => { at(t1, u1, y); G.stream(true); clear(); const [x, z] = TW(t0, u0), e = G.spawn(i % 2 ? 'gast' : 'jatte', x, z, { raw: 1 }); if (i === 2) e.p.y = -4; let n = 0; for (; n < 1800 && e.p.distanceTo(P.p) > 3; n++) { P.inv = 9; P.hp = 20; at(t1, u1, y); e.st = 'chase'; e.lost = 0; e.last = P.p.clone(); G.step(1 / 60); } if (n >= 1800) bad.push('BAD he does not find the way ' + [i, ...G.trenchLocal(e.p.x, e.p.z).map(v => v.toFixed(1)), e.p.y.toFixed(1)]); return (n / 60).toFixed(1); }).join();
  function HE() { return B + 3; }
  G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
