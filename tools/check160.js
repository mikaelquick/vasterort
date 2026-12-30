// In-page check that a blow always lands on the arms of whoever blocks it, however late he presses: every blow of every boss, pressed from two hundredths of a second before it lands and up. It must never go into the ground beside him while he stands there with his arms up.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], X = -40, Z = 20, D = { stins: 3.4, chef: 1.8, ra: 2.8, polis: 2.8, vagnvakt: 3, styrelsen: 3.4, grannfru: 2.8 }, B = () => G.getBoss(), act = e => e.boss ? B()?.act : e.st; G.manual = true; G.films = false;
  const step = e => { for (const q of G.enemies) if (q !== e) q.p.set(9000, 0, 9000); e.miss = 0; G.step(1 / 60); };
  for (const k of Object.keys(D)) { let n = 0, fel = 0; for (const a of [0, 1]) for (const mv of new Set(G.MOVES[k][a])) for (const early of [.02, .05, .08, .11]) {
    G.begin(false); G.keys = {}; G.S.q.met = 1; for (const g in G.GUN) G.S[G.GUN[g].clip] = G.S[G.GUN[g].ammo] = 0; P.eq = 'bat'; P.p.set(X, 0, Z); P.v.set(0, 0, 0); P.st = 100; P.evc = 0; P.beat = null; P.yaw = 0; G.stream(true); let e;
    if (k === 'stins') { G.startBoss(); e = B().e; B().intro = 0; B().sum = 9; e.p.set(X, 0, Z - D[k]); } else { e = G.spawn(k, X, Z - D[k], { raw: 1 }); e.st = 'chase'; e.see = true; e.last = P.p.clone(); e.cd = 0; } e.a = 0; e.hp = e.max * (a ? k === 'stins' ? .7 : .45 : .9);
    for (let i = 0; i < 300 && !(e.mv === mv && act(e) === 'wind'); i++) { e.only = mv; if (e.boss) { B().cd = .2; B().sw = 0; } P.p.set(X, 0, Z); P.v.set(0, 0, 0); P.inv = 9; step(e); } e.only = null; P.inv = 0; P.hp = 12; let last = -1; const got = {};
    for (let i = 0; i < 1100 && e.mv === mv && (['wind', 'swing'].includes(act(e)) || P.leap > 0); i++) { if (!e.done && last !== e.n && act(e) === 'swing' && G.eta(e) < early) { G.press('roll'); if (P.blk?.e === e && !P.blk.hit) { last = e.n; got[e.n] = 0; } } const q = last; step(e); if (q >= 0 && q === last && P.blk?.hit > 0) got[q] = 1; P.hp = 12; }
    for (const i in got) { n++; if (!got[i]) { fel++; if (fel < 5) bad.push(`BAD ${k} ${mv} blow ${+i + 1} (${mv[i]}) pressed ${early} before: never lands on him`); } } }
    o[k] = n + '/' + fel; if (n < 20) bad.push('BAD too few ' + k + ' ' + n); }
  G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
