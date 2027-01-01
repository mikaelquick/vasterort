// Vagnvakten's three: his cap with the top of his head in it, then his eyes, then his head, and he does not get up from that; the next one of him is whole. His trolleys are never in whoever does it
(() => {
  const G = __blod, P = G.P, o = { arm: [], rad: [] }, bad = []; localStorage.clear(); G.manual = true; G.films = false; let e; const A = P.p.clone();
  const st = (n = 1) => { for (let i = 0; i < n; i++) { P.hp = 12; for (const q of G.enemies) if (q !== e) q.p.set(9000, 0, 9000); G.step(1 / 60); } }, on = q => q.scale.x > .5 ? 1 : 0, har = () => [on(e.r.lock), on(e.r.skalle), on(e.r.ogon), on(e.r.halor), on(e.r.head), on(e.r.halsM)].join('');
  const ny = () => { G.begin(false); G.S.q.met = 1; G.keys = {}; P.p.set(-36, 0, 20); P.v.set(0, 0, 0); e = G.spawn('vagnvakt', -36, 17, { raw: 1 }); e.a = 0; e.see = true; e.last = P.p.clone(); };
  const en = i => { let arm = 0, n = 0, rad = 9; e.hp = e.max; P.leap = 0; P.beat = null; e.st = 'chase'; P.tire = e; for (let k = 0; k < 90 && G.mode !== 'film'; k++) st(); if (G.mode !== 'film') bad.push('BAD does not begin ' + i);
    while (G.mode === 'film' && n++ < 900) { st(); const F = G.film(); if (F?.hander && F.t > .5) for (const h of [P.r.hand, P.r.handL]) { const w = h.getWorldPosition(new P.p.constructor()); arm = Math.max(arm, Math.min(...F.hander.map(q => q.distanceTo(w)))); } if (F?.t > .45) { e.r.root.updateMatrixWorld(true); for (let z = 0; z < 1.9; z += .2) { A.set(0, 0, z); e.r.rad.localToWorld(A); rad = Math.min(rad, Math.hypot(A.x - P.r.root.position.x, A.z - P.r.root.position.z)); } } }
    o.arm.push(+arm.toFixed(2)); o.rad.push(+rad.toFixed(2)); if (arm > .35) bad.push('BAD his hands are not there ' + i + ' ' + arm.toFixed(2)); if (rad < .8) bad.push('BAD stands in the trolleys ' + i + ' ' + rad.toFixed(2)); if (!G.isFree(P.p.x, P.p.z, .2)) bad.push('BAD stuck ' + i); };
  ny(); const l = [har()]; for (let i = 0; i < 3; i++) { en(i); l.push(har() + (e.st === 'dead' ? ' dead' : '')); if (e.st !== 'dead') st(60); }
  o.kvar = l.join('|'); if (o.kvar !== '101010|011010|010110|010101 dead') bad.push('BAD what is left of him ' + o.kvar); ny(); if (har() !== '101010' || Math.abs(e.r.head.position.y - .72) > .01) bad.push('BAD the next one is not whole ' + har());
  G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify({ bad, ...o });
})()
