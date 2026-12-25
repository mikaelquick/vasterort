// In-page check of the block: a perfect dodge against a boss is taken on crossed arms. It rings when the blow lands and not before, he slides back unhurt, strikes back, and it always ends; zombies and a boss that charges are still dodged.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; G.manual = true; G.films = false; const X = -190, Z = 150, V = P.p.constructor;
  const go = (k, d = 2.4, w = 'bat') => { G.begin(false); G.keys = {}; G.rmb = false; G.S.q.met = 1; G.S.clip = w === 'bat' ? 6 : 0; G.S.ammo = 0; P.p.set(X, 0, Z); P.v.set(0, 0, 0); P.yaw = 0; P.a = Math.PI; P.inv = P.evc = 0; G.stream(true); P.eq = w; P.gun = 'revolver'; const e = G.spawn(k, X, Z - d, { raw: 1 }); e.st = 'chase'; e.see = true; e.last = P.p.clone(); e.a = 0; e.cd = 0; return e; };
  const step = e => { for (const q of G.enemies) if (q !== e) q.p.set(9000, 0, 9000); G.step(1 / 60); }, B = () => G.getBoss();
  const due = e => { const st = e.boss ? B()?.act : e.st; return !e.rush && (st === 'swing' || st === 'wind' && e.wind - e.t < .06 && e.kind !== 'ra' && !e.boss); };
  const one = (name, e, setup = () => { }) => {
    for (let i = 0; i < 900 && !due(e); i++) { P.hp = 12; P.inv = 0; setup(); step(e); } const p0 = P.p.clone(), hp = P.hp = 12; P.evc = P.inv = 0; G.press('roll'); if (!P.blk || P.how !== 'duck') { bad.push('BAD no block ' + name + ' ' + P.how); return; } if (P.gold > .9) bad.push('BAD rings too early ' + name);
    let n = 0, hit = 0, cross = 0, hard = 0, slid = 0; const a = new V(), b = new V(); while (n++ < 240 && (P.leap > 0 || P.swing > 0)) { step(e); if (P.leap > 0 && P.blk.hit > 0 && !hit) { hit = n; if (!(P.gold > .8)) bad.push('BAD silent ' + name); } if (P.leap > 0 && !P.blk.hit && n > 12) { P.r.root.updateMatrixWorld(true); P.r.hand.getWorldPosition(a); P.r.handL.getWorldPosition(b); P.r.torso.worldToLocal(a); P.r.torso.worldToLocal(b); if (a.x > .05 && b.x < -.05 && a.y > .7 && b.y > .7) cross++; } if (P.leap > 0) slid = P.p.distanceTo(p0); if (P.hard) hard = 1; }
    o[name] = ['hit ' + hit, 'crossed ' + cross, 'slid ' + slid.toFixed(2), 'back ' + hard, n]; if (!hit) bad.push('BAD never lands ' + name); if (cross < 5 && hit > 18) bad.push('BAD arms not crossed ' + name); if (slid < .2 || slid > 1.6) bad.push('BAD slide ' + name); if (P.hp < hp) bad.push('BAD hurt ' + name); if (n > 200) bad.push('BAD never ends ' + name); if (P.eq === 'bat' && !hard) bad.push('BAD no blow back ' + name);
    for (let i = 0; i < 40; i++) step(e); if (P.r.body.rotation.z || P.leap > 0 || P.guard) bad.push('BAD he stays like that ' + name);
  };
  one('polis', go('polis')); one('chef', go('chef', 1.8)); one('ra', go('ra', 2.8)); one('ra gun', go('ra', 2.8, 'revolver'));
  { G.begin(false); G.S.q.met = 1; P.p.set(-40, 0, 40); G.startBoss(); const e = B().e; P.eq = 'bat'; G.S.clip = 6; for (let i = 0; i < 230; i++) step(e); one('stins', e, () => { const d = e.p.distanceTo(P.p); if (!B().act && (d > 3.2 || d < 1.6)) P.p.set(e.p.x + Math.sin(e.a) * 2.8, 0, e.p.z + Math.cos(e.a) * 2.8); B().sw = 0; B().cd = Math.max(.1, Math.min(B().cd, .4)); }); }
  // his leap ends on the arms, not in the empty air on the way
  { const e = go('ra', 9); for (let i = 0; i < 900 && !(e.st === 'swing' && e.leap && e.p.distanceTo(P.p) < 6); i++) { P.hp = 12; P.inv = 0; step(e); } G.press('roll'); let d = 0; for (let i = 0; i < 200 && P.leap > 0; i++) { step(e); if (P.blk?.hit > 0 && !d) d = e.p.distanceTo(P.p); } o.leap = d.toFixed(1); if (!d || d > 3.2) bad.push('BAD the leap'); }
  // he dies while you stand there: it lets go
  { const e = go('polis'); for (let i = 0; i < 900 && !due(e); i++) { P.inv = 0; P.hp = 12; step(e); } G.press('roll'); step(e); e.hp = .1; G.hurtE(e, 50, P.p, true, 'grab'); let n = 0; while (P.leap > 0 && n++ < 200) step(e); if (n > 60) bad.push('BAD holds against nobody'); }
  { const e = go('gast', 1.6); for (let i = 0; i < 900 && !due(e); i++) { P.inv = 0; P.hp = 12; step(e); } G.press('roll'); if (P.how !== 'duck' || P.blk) bad.push('BAD zombie blocked'); }
  G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
