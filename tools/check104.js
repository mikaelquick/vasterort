// In-page check of the row of trolleys coming straight at you: with something in the gun he goes over it and empties the gun by himself, whatever you press; with nothing he takes it with the club, and strikes back by himself.
(() => {
  const G = __blod, P = G.P, S = () => G.S, o = {}, bad = []; G.manual = true; G.films = false; const X = -40, Z = 20;
  const step = e => { for (const q of G.enemies) if (q !== e) q.p.set(9000, 0, 9000); G.step(1 / 60); };
  const go = (gun, n, eq, how, press) => {
    G.begin(false); G.keys = {}; G.rmb = G.lmb = false; S().q.met = 1; for (const g in G.GUN) { S()[G.GUN[g].clip] = S()[G.GUN[g].ammo] = 0; } if (gun) { S().q[gun] = 1; P.gun = gun; S()[G.GUN[gun].clip] = n; } P.eq = eq || 'bat'; P.p.set(X, 0, Z); P.v.set(0, 0, 0); P.a = Math.PI; P.yaw = 0; P.st = 100; P.evc = P.inv = 0; P.beat = null; G.stream(true);
    const D = how === 'rush' ? 9 : 3.6, e = G.spawn('vagnvakt', X, Z - D, { raw: 1 }); e.a = 0; e.see = true; e.last = P.p.clone(); e.cd = 0; e.lj = 9; e.done = e.snap = false; e.t = 0; if (how === 'rush') { e.st = 'rush'; e.rush = false; } else { e.mv = 'X'; e.n = 0; e.st = 'wind'; e.wind = G.BLOWS.X.wind; }
    let did = 0, way, hp = 0, t = 0, rel = 0, swung = 0, down = 0, mine = 0, hits = 0, last = 0, clip = 0, left = 0; P.hp = 12;
    for (; t < 700; t++) { if (!did) { P.p.set(X, 0, Z); P.v.set(0, 0, 0); if ((e.st === 'rush' || e.st === 'swing' || e.st === 'wind' && e.wind - e.t < .05) && G.eta(e) < .25) { did = t; hp = last = e.hp; G.press('roll'); way = P.glid?.k; clip = gun ? S()[G.GUN[gun].clip] : 0; } } else if (press && t % 7 === 0 && P.leap > 0 && !P.glid?.down) G.press('attack'); step(e); if (!did) continue;
      if (e.hp < last) { hits++; last = e.hp; } if (P.leap > 0 && P.glid?.k === 'surf' && !P.glid.down) { if (P.swing > 0) swung++; if (P.rel > 0) rel++; left = gun ? S()[G.GUN[gun].clip] : 0; } if (P.hard) mine = 1; if (e.kneel > 0) down = 1; if (!P.leap && !P.swing) break; }
    const r = { way, clip, shots: P.glid?.shots || 0, left, hits, took: +(hp - e.hp).toFixed(1), mine, down, me: P.hp, sec: +((t - did) / 60).toFixed(1) }; if (!did) bad.push('BAD never came ' + [gun, how]); if (P.hp < 12) bad.push('BAD hurt ' + [gun, how, P.hp]); if (swung || rel) bad.push('BAD busy in the air ' + [gun, swung, rel]); for (let i = 0; i < 50; i++) step(e); if (P.leap || P.salva || Math.abs(P.r.body.rotation.x) > .2 || Math.abs(P.r.body.rotation.z) > .2) bad.push('BAD stays like that ' + [gun, how]); return r;
  };
  for (const how of ['rush', 'X']) {
    for (const [g, n] of [['revolver', 6], ['shotgun', 2], ['smg', 24], ['armborst', 1], ['spikpistol', 20], ['magnum', 6], ['studsare', 4]]) for (const eq of ['bat', g]) { const r = go(g, n, eq, how, eq === 'bat'); o[g + ' ' + how + ' ' + (eq === 'bat')] = Object.values(r).join(); if (r.way !== 'surf' || r.left > 0 || r.shots < n || r.took <= 0 || r.hits < Math.min(n, 4) * .6) bad.push('BAD volley ' + [g, how, eq, JSON.stringify(r)]); }
    for (const [g, eq] of [[null, 'bat'], ['revolver', 'bat'], ['revolver', 'revolver'], ['shotgun', 'shotgun']]) { const r = go(g, 0, eq, how, false); o['tom ' + g + ' ' + eq + ' ' + how] = Object.values(r).join(); if (r.way !== 'krok' || r.shots || !r.down || !r.mine || r.took <= 0) bad.push('BAD club ' + [g, how, eq, JSON.stringify(r)]); }
  }
  G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify({ bad, ...o });
})()
