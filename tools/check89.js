// In-page check of J.M. Tobak: it has its front and its sign, you walk in through the door and round to the sweets and the fridges, not in behind the counter and not down into Coop, the sweets heal once, the woman at the till talks, and in Coop below the room is not to be seen.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], R = G.ROOMS.find(r => r.logo === 'jmtobak'); G.manual = true; G.films = false; if (!R) return JSON.stringify({ bad: ['BAD no shop'] });
  const at = (u, v) => G.roomWorld(R, u, v), loc = () => G.roomLocal(R, P.p.x, P.p.z), fresh = (u, v) => { G.begin(false); G.keys = {}; G.S.q.met = 1; P.v.set(0, 0, 0); const [x, z] = at(u, v); P.p.set(x, 0, z); G.stream(true); for (const e of G.enemies) e.p.set(9000, 0, 9000); };
  if (R !== G.ROOMS.filter(q => q.logo !== 'tju').at(-2)) bad.push('BAD not last, the others have changed numbers'); if (G.W.signs.filter(s => s.k === 'jmtobak').length !== 1) bad.push('BAD signs');
  // on foot from the street
  const go = (...l) => { for (const [u, v] of l) { for (let i = 0; i < 240; i++) { const [a, b] = loc(); if (Math.hypot(a - u, b - v) < .25) break; const [x, z] = at(u, v), dx = x - P.p.x, dz = z - P.p.z; P.yaw = Math.atan2(-dx, -dz); G.keys.KeyW = true; for (const e of G.enemies) e.p.set(9000, 0, 9000); G.step(1 / 60); } } G.keys = {}; const [a, b] = loc(); return [a, b]; };
  for (const [n, l] of [['sweets', [[0, -2], [.2, 1.2], [.9, 3], [1.25, 5.5]]], ['fridges', [[0, -2], [.2, 1], [3.6, 1], [4.3, 4], [4.6, 5]]], ['fireworks', [[0, -2], [.2, 1], [3.6, 1], [5.2, 2]]]]) { fresh(0, -3.5); const [a, b] = go(...l), e = l.at(-1), d = Math.hypot(a - e[0], b - e[1]); (o.walk ||= {})[n] = d.toFixed(2); if (d > .4) bad.push('BAD cannot reach ' + n + ' ' + [a.toFixed(1), b.toFixed(1)]); if (P.room !== R || P.p.y < -.1 || G.zoneOf(P.p) !== 'out') bad.push('BAD where ' + [P.room?.logo, P.p.y, G.zoneOf(P.p)]); }
  fresh(.2, 3.6); { const [a] = go([-1.2, 3.6]); o.counter = a.toFixed(2); if (a < -.1) bad.push('BAD through the counter ' + a); } fresh(.2, 1.2); { const [a] = go([-1.2, 1.2], [-1.3, 3]); if (loc()[1] > 1.9) bad.push('BAD behind the counter ' + a); }
  // the sweets
  { fresh(1.25, 5.4); P.hp = 5; for (let i = 0; i < 10; i++) G.step(1 / 60); G.press('use'); for (let i = 0; i < 20; i++) G.step(1 / 60); const a = P.hp; G.press('use'); for (let i = 0; i < 20; i++) G.step(1 / 60); o.sweets = [a, P.hp]; if (a !== 7 || P.hp !== 7) bad.push('BAD sweets ' + o.sweets); while (G.mode === 'talk') G.ui.key('Escape'); }
  // she at the till
  { fresh(.1, 3.75); for (let i = 0; i < 30; i++) G.step(1 / 60); G.press('use'); for (let i = 0; i < 5; i++) G.step(1 / 60); o.talk = G.mode; if (G.mode !== 'talk') bad.push('BAD she does not talk'); while (G.mode === 'talk') G.ui.key('Escape'); }
  // underneath
  { G.begin(false); const [x, z] = at(3, 4); P.p.set(x, -4.5, z); for (let i = 0; i < 10; i++) G.step(1 / 60); const g = G.scene.getObjectByName('jm'); o.below = [G.zoneOf(P.p), P.p.y.toFixed(1), g?.visible]; if (G.zoneOf(P.p) !== 'coop' || P.p.y > -4 || g?.visible) bad.push('BAD Coop below ' + o.below); P.p.set(...at(0, -4).flatMap((q, i) => i ? [0, q] : [q])); for (let i = 0; i < 12; i++) G.step(1 / 60); if (!g?.visible) bad.push('BAD not seen from the street'); }
  G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
