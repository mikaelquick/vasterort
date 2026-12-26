// In-page check of stealth, the shops, streaming and permanent deaths.
(async () => {
  const G = __blod, P = G.P, o = {}, run = s => { for (let i = 0; i < s * 60; i++) G.step(1 / 60); }, at = (u, v) => { const [x, z] = G.storeWorld(u, v); P.p.set(x, G.groundY(x, z), z); P.v.set(0, 0, 0); }; G.noChef = 1; /* the manager would shut the shop */
  const fresh = () => { G.manual = true; G.begin(false); P.inv = 1e9; P.crouch = false; }, only = e => { for (const q of [...G.enemies]) if (q !== e) { q.p.x += 5000; q.st = 'idle'; } };
  // deaths survive dying, leaving the area and reloading
  fresh(); P.p.set(36, 0, -40); G.stream(true); const v = G.enemies.find(e => e.spot.id.startsWith('h0') && e.st !== 'dead'), id = v.spot.id; o.horde = G.enemies.filter(e => e.st !== 'dead').length; G.hurtE(v, 99, P.p); run(2); const n = () => G.enemies.filter(e => e.spot?.id === id).map(e => e.st).join();
  o.dead = [n()]; P.p.set(42, 0, -210); run(1); o.dead.push('gone:' + n()); P.p.set(36, 0, -40); G.stream(true); o.dead.push(n()); G.begin(true); P.p.set(36, 0, -40); G.stream(true); o.dead.push('reload:' + n());
  // an enemy chases from the street down to Coop
  fresh(); at(5.8, -4); G.stream(true); const c = G.enemies.find(e => e.kind === 'gast' && !e.zone && e.st !== 'dead'); at(56, 8); only(c); { const [x, z] = G.storeWorld(5.8, -5); c.p.set(x, 0, z); } c.st = 'chase'; let t = 0; while (t < 40 && c.p.distanceTo(P.p) > 3) { c.last = P.p.clone(); c.lost = 0; P.inv = 9; run(.25); t += .25; } o.chase = t < 40 ? t + 's' : 'BAD stuck ' + c.p.toArray().map(Math.round) + G.zoneOf(c.p);
  // hide in a locker: the pursuer gives up
  fresh(); at(57, 25.6); G.stream(true); const l = G.inter.find(i => i.label === 'Göm dig' && Math.hypot(i.x - P.p.x, i.z - P.p.z) < 2.5); for (const e of G.enemies) { e.see = false; if (e.st !== 'dead') e.st = 'idle'; } l.fn(); o.hid = !!P.hid; const hp = P.hp; const h = G.enemies.find(e => e.zone === 'coop'); h.st = 'chase'; h.last = P.p.clone(); P.inv = 0; run(20); o.giveUp = h.st; o.unhurt = P.hp === hp; G.press('use'); o.out = !P.hid;
  // time to be noticed at 9 m, standing in light against crouching in darkness
  const spot = (light, crouch) => { fresh(); P.p.set(36, 0, -40); G.stream(true); const e = G.enemies.find(e => e.kind === 'gast' && e.st !== 'dead'); only(e); let q = 0; for (; q < 6 && e.st === 'idle'; q += 1 / 60) { P.p.set(128, 0, -206); P.crouch = crouch; P.light = light; e.p.set(128, 0, -215); e.a = 0; e.t = 9; e.go = null; G.step(1 / 60); } return +q.toFixed(1); }; o.lit = spot(1, false); o.dark = spot(0, true);
  // a thrown can draws them
  fresh(); P.p.set(36, 0, -40); P.crouch = true; G.stream(true); const cans = G.S.cans; G.press('can'); run(1.5); o.can = cans - G.S.cans; o.lured = G.enemies.filter(e => e.srch > 0).length;
  // frame cost in the crowd and in Coop
  const perf = async f => { fresh(); f(); G.stream(true); const a = []; const gl = G.ren.getContext(); G.ren.info.autoReset = false; let calls = 0; for (let i = 0; i < 240; i++) { P.yaw += .03; P.inv = 9; const s = performance.now(); G.step(1 / 60); G.ren.info.reset(); G.render(1 / 60); G.ui.draw(1 / 60); a.push(performance.now() - s); calls = Math.max(calls, G.ren.info.render.calls); if (i % 20 === 0) { gl.finish(); await new Promise(r => setTimeout(r, 0)); } } G.ren.info.autoReset = true; a.sort((x, y) => x - y); return { live: G.enemies.length, med: +a[120].toFixed(1), p95: +a[228].toFixed(1), max: +a[239].toFixed(1), calls }; };
  o.street = await perf(() => P.p.set(36, 0, -40)); o.coop = await perf(() => at(56, 14));
  // loading while running through the town
  fresh(); { const a = []; for (let i = 0; i < 900; i++) { P.p.set(-40 + i * .14, 0, -100 + i * .14); P.inv = 9; const s = performance.now(); G.step(1 / 60); a.push(performance.now() - s); } a.sort((x, y) => x - y); o.run = { p95: +a[855].toFixed(1), max: +a[899].toFixed(1) }; }
  G.manual = false; G.noChef = 0; return JSON.stringify(o);
})()
