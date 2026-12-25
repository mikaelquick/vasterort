// In-page check of the small talk: it comes now and then but not all the time, to you and to friends, only close by, and never while you are talking to somebody.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], town = G.spots.splice(0); G.manual = true; const near = q => Math.hypot(q.x - P.p.x, q.z - P.p.z);
  let on = 0, all = 0, me = 0, pal = 0, mouth = 0, turned = 0, said = 0, two = 0, lastG = null; const who = new Set(), hosts = new Set();
  const watch = s => { for (let i = 0; i < s * 60; i++) { P.inv = 9; P.hp = 10; for (const e of G.enemies) if (e.st !== 'dead') e.p.set(9000, 0, 9000); G.step(1 / 60); all++; const l = [...G.folk, ...G.npcs].filter(q => q.gab); if (new Set(l.map(q => q.gab)).size > 1) two++; if (!l.length) continue; on++; const g = l[0].gab; if (g !== lastG) { lastG = g; g.to === P.p ? me++ : pal++; (g.who.R ? who : hosts).add(g.who); } if (l.some(q => near(q) > 14.5)) bad.push('BAD too far away'); if (G.t - g.t > .9 && G.t - g.t < 1.3) { said++; if (g.who.r.mouth.scale.y > .15 || g.who.r.mouth.scale.x > .3) mouth++; const a = Math.atan2(g.to.x - g.who.x, g.to.z - g.who.z) - g.who.r.root.rotation.y; if (Math.cos(a) > .8) turned++; } } };
  for (const logo of ['hjartat', 'espresso', 'olearys', 'lindex', 'normal']) { const R = G.ROOMS.find(R => R.logo === logo); G.begin(false); G.S.q.met = 1; P.p.set(R.x + R.nx * 2.5, 0, R.z + R.nz * 2.5); G.stream(true); watch(60); }
  for (const n of G.npcs.filter((n, i) => i % 2 === 0)) { G.begin(false); G.S.q.met = 1; P.p.set(n.x + Math.sin(n.a) * 3, 0, n.z + Math.cos(n.a) * 3); G.stream(true); watch(20); }
  o.share = (on / all).toFixed(2); o.lines = [me + ' to you', pal + ' to friends']; o.who = [who.size, hosts.size]; o.mouth = (mouth / said).toFixed(2); o.turned = (turned / said).toFixed(2);
  if (on / all < .05 || on / all > .35) bad.push('BAD how often ' + o.share); if (!me || !pal) bad.push('BAD only one kind'); if (two) bad.push('BAD two at once'); if (turned / said < .8) bad.push('BAD not turned'); if (mouth / said < .5) bad.push('BAD shut mouth');
  // nobody far away does it
  G.begin(false); P.p.set(-200, 0, 180); G.stream(true); const b = on; watch(20); if (on !== b) bad.push('BAD somewhere empty');
  // it stops when you talk to somebody
  { const f = G.folk.find(f => !f.pharm && !f.staff), R = f.R; G.begin(false); P.p.set(R.x + R.nx * 2, 0, R.z + R.nz * 2); G.stream(true); for (let i = 0; i < 90 && !G.gabbing(); i++) watch(1); f.use.fn(); G.step(1 / 60); if (G.gabbing() || G.folk.some(q => q.gab)) bad.push('BAD goes on while you talk'); for (let n = 0; G.mode === 'talk' && n < 60; n++) G.ui.key('Escape'); }
  G.spots.push(...town); G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
