// In-page check that no colour gets stuck in a film: the red of a blow and the gold of a parry go out on both of you and over the picture, in the attack after your parries (brutal.js), in the last words of all the great ones (film.js), when they have fallen, and in the boar's last charge.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; G.manual = true; let e;
  const ny = kind => { G.films = false; G.sista = false; G.begin(false); G.S.q.met = 1; G.keys = {}; P.p.set(-36, 0, 20); P.v.set(0, 0, 0); if (kind === 'stins') { G.startBoss(); const B = G.getBoss(); B.intro = 0; B.sum = 9; B.stage = 3; e = B.e; e.p.set(-36, 0, 17); } else if (kind === 'chef') { const [x, z] = G.storeWorld(40, 30); e = null; P.p.set(x, -5.2, z); st(4); e = G.chef(); e.p.set(x, -5.2, z - 3); } else e = G.spawn(kind, -36, 17, { raw: 1 }); e.st = 'chase'; st(3); }, st = n => { while (n-- > 0) { P.hp = 12; P.inv = 9; for (const q of G.enemies) if (q !== e) q.p.set(9000, 0, 9000); G.step(1 / 60); } };
  const c = r => { const k = r.meshes[0].material.emissive; return Math.max(k.r, k.g); }, out = () => c(e.r) < .03 && c(P.r) < .03 && !(P.gold > 0) && !(P.hurt > 0), shine = () => { P.gold = 1; P.hurt = .8; e.fl = 1; e.open = 1.5; e.lit = true; };
  for (const k of ['polis', 'chef', 'vagnvakt', 'styrelsen', 'grannfru', 'galt', 'ra', 'stins']) {
    // the attack after the parries
    ny(k); P.tire = e; e.st = 'chase'; e.miss = 0; st(2); let w = 0; for (; w < 120 && G.mode !== 'film'; w++) { e.miss = 99; e.tired = 3; e.kneel = 3; e.matt = 1; st(1); } if (G.mode === 'film') { shine(); st(35); if (G.mode !== 'film' || !out()) bad.push('BAD stuck in the attack ' + k + ' ' + [c(e.r).toFixed(2), c(P.r).toFixed(2), P.gold]); (o.attack ||= []).push(k); }
    // the last blow, the last words, and then dead
    ny(k); G.films = true; shine(); st(1); shine(); e.open = 1.5; G.hurtE(e, 9999, P.p); for (w = 0; w < 60 && G.mode !== 'film'; w++) st(1); if (G.mode !== 'film') { bad.push('BAD no last words ' + k + ' ' + G.mode); continue; } st(35); if (!out()) bad.push('BAD stuck in the last words ' + k + ' ' + [c(e.r).toFixed(2), c(P.r).toFixed(2), P.gold]); for (w = 0; w < 1200 && G.mode === 'film'; w++) st(1); if (G.mode === 'play') { st(40); if (c(e.r) > .03) bad.push('BAD the dead one glows ' + k + ' ' + c(e.r).toFixed(2)); } (o.words ||= []).push(k); }
  // the boar's last charge
  ny('galt'); G.sista = true; shine(); G.hurtE(e, 9999, P.p); st(100); o.last = [e.gom, c(e.r).toFixed(2)]; if (e.gom !== 10 || c(e.r) > .03) bad.push('BAD stuck in the last charge ' + o.last);
  G.sista = undefined; G.hunt = null; G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
