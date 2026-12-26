// In-page check of the streets and of what lies round Grekiska Kolgrillsbaren: pavements are higher than the road, the stone stairs, the way down for lorries, the deck, and those who hunt you there.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], { S, Z, top, ramp, deck } = G.KOL; G.manual = true; G.begin(false); G.S.q.met = 1;
  const clear = () => { for (const e of G.enemies) e.p.set(9000, 0, 9000); }, put = (x, z, y) => { P.p.set(x, y ?? G.groundY(x, z), z); P.v.set(0, 0, 0); };
  const go = (x, z, max = 900) => { let n = 0; while (Math.hypot(P.p.x - x, P.p.z - z) > .5 && n++ < max) { P.inv = 9; P.hp = 20; P.st = 100; clear(); P.yaw = Math.atan2(P.p.x - x, P.p.z - z); G.keys.KeyW = true; G.step(1 / 60); } G.keys.KeyW = false; return n < max; }, at = (F, u, n) => F.to(u, n);
  // pavement beside road, and none of it in houses or on the road
  let w = 0, r = 0; for (let x = -200; x < 220; x += 1.5) for (let z = -200; z < 230; z += 1.5) { const h = G.walkY(x, z), q = G.onRoad(x, z); if (h) w++; if (q) r++; if (h && q) bad.push('BAD both road and pavement'); } o.walk = w; o.road = r; if (w < 1500 || r < 4000) bad.push('BAD too little street');
  put(-142.9, 37.4); for (const [x, z] of [[-139, 42], [-120, 60]]) if (!go(x, z)) bad.push('BAD stuck along the street ' + [P.p.x | 0, P.p.z | 0]);
  // up the stone stairs, onto the street behind, and back
  put(...at(S, -3, 0)); G.stream(true); if (!go(...at(S, top, 0))) bad.push('BAD not up'); o.top = +P.p.y.toFixed(1); if (P.p.y < 3.7) bad.push('BAD not high ' + P.p.y); if (!go(...at(S, Z + 2, 0)) || P.p.y < 3.7) bad.push('BAD not level behind'); if (!go(...at(S, top, 0)) || !go(...at(S, -3, 0))) bad.push('BAD not back');
  // the way down, and the doors are shut
  put(ramp[0], ramp[1] + 4); G.stream(true); if (!go(ramp[0], ramp[2] + 2)) bad.push('BAD not down to the doors'); o.low = +P.p.y.toFixed(1); if (P.p.y > -3.6) bad.push('BAD not low'); if (go(ramp[0], ramp[2] - 4, 300)) bad.push('BAD through the doors'); if (!go(ramp[0], ramp[1] + 4)) bad.push('BAD not up again');
  // onto the deck by the opening in the rope
  put(...at(deck, 11.1, -5)); G.stream(true); if (!go(...at(deck, 11.1, -.9))) bad.push('BAD not in on the deck'); if (P.p.y < .2) bad.push('BAD not on the boards ' + P.p.y);
  const HUNT = [[at(S, -8, 0), at(S, top, 0)], [at(S, top, 0), at(S, -7, 3)], [at(S, 24, 8), at(S, 24, -6)], [[ramp[0], ramp[1] + 12], [ramp[0], ramp[2] + 3]], [[ramp[0], ramp[2] + 3], [ramp[0] + 9, ramp[1] - 8]], [at(deck, 11, -12), at(deck, 11, -.9)]];
  o.hunt = HUNT.map(([a, b], i) => [...'gj'].map(k => { if (i === 5 && k === 'j') return '-'; put(...b); G.stream(true); clear(); const e = G.spawn(k === 'j' ? 'jatte' : 'gast', ...a, { raw: 1 }); e.p.y = G.groundY(...a); let n = 0; for (; n < 2400 && e.p.distanceTo(P.p) > 3; n++) { P.inv = 9; P.hp = 20; put(...b); e.st = 'chase'; e.lost = 0; e.last = P.p.clone(); G.step(1 / 60); } if (n >= 2400) bad.push('BAD he does not find the way ' + [i, k, e.p.x.toFixed(1), e.p.z.toFixed(1), e.p.y.toFixed(1)]); return (n / 60).toFixed(1); }).join('/')).join();
  G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
