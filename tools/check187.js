// A boss who kills you laughs: each of the eight, at the same place as you, head back and jaw going, standing still, and he lets go of it when you are back. An ordinary one of the dead does not
(async () => {
  const G = __blod, P = G.P, bad = [], o = {}; localStorage.clear(); G.manual = true; G.films = false; const X = -36, Z = 20;
  for (const k of ['polis', 'ra', 'chef', 'vagnvakt', 'styrelsen', 'grannfru', 'galt', 'stins', 'gast']) {
    G.begin(false); G.S.q.met = 1; const e = k === 'stins' ? (G.startBoss(), G.getBoss().intro = 0, G.getBoss().sum = 9, G.getBoss().e) : G.spawn(k, X, Z - 3, { raw: 1 }); const away = () => { for (const q of G.enemies) if (q !== e) q.p.set(9000, 0, 9000); };
    P.p.set(X, 0, Z); e.p.set(X, 0, Z - 3); e.a = 0; e.st = 'chase'; e.see = true; e.cd = 9; for (let i = 0; i < 10; i++) { away(); P.inv = 9; G.step(1 / 60); } P.inv = 0; P.hp = 1; G.hurt(9, e.p, e); if (!P.dead) bad.push('BAD not dead ' + k);
    let jaw = 0, jmin = 9, head = 9, on = 0, x0 = 0, z0 = 0, moved = 0; for (let i = 0; i < 150; i++) { away(); G.step(1 / 60); const h = G.hanState(); if (h?.on) { if (!on++) { x0 = e.p.x; z0 = e.p.z; } moved = Math.max(moved, Math.hypot(e.p.x - x0, e.p.z - z0)); if (on > 20) { jaw = Math.max(jaw, e.r.jaw?.rotation.x ?? 0); jmin = Math.min(jmin, e.r.jaw?.rotation.x ?? 0); head = Math.min(head, e.r.head.rotation.x); } } }
    o[k] = [on, +jaw.toFixed(2), +jmin.toFixed(2), +head.toFixed(2), +moved.toFixed(2)]; if (k === 'gast') { if (on) bad.push('BAD a dead one laughs'); } else { if (on < 90) bad.push('BAD no laugh ' + k); if (e.r.jaw && jaw - jmin < .3) bad.push('BAD jaw ' + k); if (head > -.1) bad.push('BAD head ' + k); if (moved > .6) bad.push('BAD walks ' + k); }
    P.dead = 0; P.hp = 9; P.inv = 9; G.step(1 / 60); if (G.hanState() || e.own) bad.push('BAD goes on ' + k);
  }
  G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify({ bad, ...o });
})()
