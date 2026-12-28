// Pressbyrån in the T-banehuset: the door is in the passage of the tunnelbana, there is none towards the square, and people, the dead and the player find their way in and out.
(async () => {
  const G = __blod, P = G.P, bad = [], o = {}; localStorage.clear(); G.manual = true; G.films = false; G.begin(false); G.S.q.met = 1; const R = G.ROOMS[0], W = (u, v) => G.roomWorld(R, u, v), tick = (n, f) => { for (let i = 0; i < n; i++) { f?.(i); G.step(1 / 60); } };
  const loc = (x, z) => { const [a, b] = G.trenchWorld(0, 0), [c, d] = G.trenchWorld(1, 0), [e, f] = G.trenchWorld(0, 1); return [(x - a) * (c - a) + (z - b) * (d - b), (x - a) * (e - a) + (z - b) * (f - b)]; };
  if (R.logo !== 'pressbyran' || R.n !== 0) bad.push('BAD number ' + R.logo + R.n);
  { const [t, s] = loc(R.x, R.z); o.door = [t.toFixed(1), s.toFixed(1)]; if (Math.abs(s + 3.6) > .1 || t < -30 || t > -24) bad.push('BAD door ' + o.door); const z = q => G.zoneOf({ x: q[0], y: 0, z: q[1] }); o.zone = [z(W(0, -1)), z(W(0, 1)), z(W(0, 7))]; if (o.zone.some(q => q !== 'mhall')) bad.push('BAD zone ' + o.zone); }
  // from the square into the windows: you stay outside, everywhere along them
  const walk = (from, to, n = 260) => { P.p.set(from[0], 0, from[1]); G.stream(true); for (let i = 0; i < n; i++) { for (const e of G.enemies) if (e.p.distanceTo(P.p) < 20) e.p.y = -50; const dx = to[0] - P.p.x, dz = to[1] - P.p.z, l = Math.hypot(dx, dz); if (l < .3) break; P.yaw = Math.atan2(-dx, -dz); G.keys.KeyW = 1; P.inv = 9; G.step(1 / 60); } G.keys.KeyW = 0; return Math.hypot(to[0] - P.p.x, to[1] - P.p.z); };
  o.out = []; for (const v of [.6, 2, 4, 6, 7.4]) { const d = walk(W(6, v), W(2, v), 150); o.out.push(d.toFixed(1)); if (G.roomAt(P.p.x, P.p.z) || d < 1) bad.push('BAD in through the window ' + v); }
  // from the square through the passage and in, and out again
  { let d = walk(G.trenchWorld(-34, 0), G.trenchWorld(-27.1, 0)); d = Math.max(d, walk([P.p.x, P.p.z], W(0, 1.2))); o.in = [d.toFixed(2), G.roomAt(P.p.x, P.p.z)?.logo, R.open.toFixed(1)]; if (d > .5 || G.roomAt(P.p.x, P.p.z) !== R) bad.push('BAD not in ' + o.in); d = walk([P.p.x, P.p.z], W(0, -1.6)); if (d > .5) bad.push('BAD not out ' + d); }
  // the one behind the till, the customer, and the visitors in town have their places
  { const f = G.shopsOut?.() || []; o.shops = f.includes(R); if (!o.shops) bad.push('BAD nobody there'); o.way = f.filter(q => q !== R).slice(0, 6).map(q => +G.wayWorst(q, R).toFixed?.(1)); if (o.way.every(q => q < 0)) bad.push('BAD no way for visitors ' + o.way); }
  // the way to the back is free, so what lies there can be fetched
  { G.begin(false); G.S.q.met = 1; let d = walk(W(0, .8), W(0, 3.8)); d = Math.max(d, walk([P.p.x, P.p.z], W(1.6, R.d - .8))); o.back = d.toFixed(2); if (d > .9) bad.push('BAD no way to the back ' + d); }
  // one of the dead comes from the square and beats on the door in the passage, then gets in
  { G.begin(false); G.S.q.met = 1; const [x, z] = W(1, 3); P.p.set(x, 0, z); G.stream(true); tick(5); const [a, b] = G.trenchWorld(-37, -6), e = G.spawn('gast', a, b, { raw: 1 }); let near = 99, hit = 0, at = 0; for (let i = 0; i < 60 * 60 && !at; i++) { P.p.set(x, 0, z); P.inv = 9; P.hp = 6; e.st === 'idle' && (e.st = 'chase'); e.see = true; e.last = P.p.clone(); e.lost = 0; G.step(1 / 60); near = Math.min(near, Math.hypot(e.p.x - R.x, e.p.z - R.z)); if (R.hp < 7) hit = 1; if (e.room === R) at = i; } o.dead = [e.kind, near.toFixed(1), hit, at]; if (!hit || !at) bad.push('BAD the dead do not find in ' + o.dead); }
  // the sheet of light: the sign over the door, and one towards the square
  o.signs = G.W.signs.filter(s => s.k === 'pressbyran').length; if (o.signs !== 1) bad.push('BAD signs ' + o.signs);
  o.bad = bad; G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify(o);
})();
