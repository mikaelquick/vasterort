// In-page check of the dead: they lie where they fell for a minute, sink away and never come back, also after leaving, saving and loading.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; G.manual = true; while (G.mode === 'talk') G.ui.key('Escape'); G.begin(false); G.S.q.met = 1; const run = s => { for (let i = 0; i < s * 60; i++) { P.inv = 9; P.hp = 10; for (const e of G.enemies) if (e.st !== 'dead') e.p.set(9000, 0, 9000); G.step(1 / 60); } }, at = id => G.enemies.find(e => e.spot?.id === id), near = s => { P.p.set(s.x + 3, 0, s.z + 3); P.v.set(0, 0, 0); G.stream(true); };
  const s = G.spots.find(s => s.id === 'p13'); near(s); const e = at('p13'); if (!e) return JSON.stringify({ bad: ['BAD nobody to kill'] }); e.hp = .1; G.hurtE(e, 9, P.p, false, 'bat'); run(2); const y = e.r.root.position.y; o.lying = !!at('p13') && e.st === 'dead' && e.frozen; if (!o.lying) bad.push('BAD not lying');
  run(20); G.save(); G.begin(true); near(s); run(.3); o.loaded = at('p13')?.st; if (o.loaded !== 'dead') bad.push('BAD gone after loading: ' + o.loaded);
  run(35); if (!at('p13')) bad.push('BAD gone too early'); let t = 57.3; while (at('p13') && t < 80) { const b = at('p13'); o.sunk = +(y - b.r.root.position.y).toFixed(2); run(.25); t += .25; } o.gone = t; if (t < 60 || t > 66) bad.push('BAD gone at ' + t); if (!(o.sunk > .8)) bad.push('BAD did not sink');
  run(3); if (at('p13')) bad.push('BAD came back'); G.save(); G.begin(true); near(s); run(1); if (at('p13')) bad.push('BAD came back after loading');
  // an old save has no time in it: dead all the same, and no body
  G.S.dead.p13 = [s.x, s.z, 0, 0]; near(s); run(.5); if (at('p13')) bad.push('BAD old save');
  // somebody without a place of their own, and what the figures are used for next
  const f = G.spawn('gast', P.p.x + 2, P.p.z, { raw: 1 }); f.hp = .1; G.hurtE(f, 9, P.p, false, 'bat'); run(50); if (!G.enemies.includes(f)) bad.push('BAD spotless gone early'); run(15); if (G.enemies.includes(f)) bad.push('BAD spotless stays'); const n = G.spawn('gast', P.p.x + 2, P.p.z, { raw: 1 }); G.step(1 / 60); if (n.frozen || n.died !== undefined || Math.abs(n.r.root.position.y - n.p.y) > .3) bad.push('BAD new one is damaged');
  for (let i = 0; i < 25; i++) { const q = G.spawn('gast', P.p.x + 2 + i % 5, P.p.z + (i / 5 | 0), { raw: 1 }); q.hp = .1; G.hurtE(q, 9, P.p, false, 'bat'); } run(8); o.many = G.enemies.filter(e => e.st === 'dead' && !e.spot).length; if (o.many > 15) bad.push('BAD too many bodies');
  G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
