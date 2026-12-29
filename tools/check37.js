// In-page check of the waves from the radiation: nobody sees them appear, they find their way to you, they do not come at the wrong moment, and nothing is left behind.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; G.manual = true; G.waves = true; const PL = [[-30, 5], [60, 40], [150, -190], [20, 110], [42, -210], [120, 200], [-100, -120], [90, -40]];
  const set = (x, z, yaw) => { G.begin(false); G.keys = {}; G.S.q.met = 1; P.p.set(x, G.groundY(x, z), z); P.v.set(0, 0, 0); P.yaw = yaw; G.stream(true); for (const e of [...G.enemies]) e.p.set(9000, 0, 9000); for (let i = 0; i < 30; i++) step(); };
  const step = () => { P.inv = 9; P.hp = 12; for (const e of G.enemies) if (e.spot) e.p.set(9000, 0, 9000); G.step(1 / 60); };
  let born = 0, seen = 0, came = 0, waves = 0, none = 0; const times = [], sizes = [];
  PL.forEach(([x, z], k) => { set(x, z, k * 1.7); const X = P.p.x, Z = P.p.z; G.wave.wait = 0; const known = new Set(); let first = 0, t = 0; for (; t < 60 * 60; t++) { P.p.set(X, G.groundY(X, Z), Z); step(); for (const e of G.wave.list) if (!known.has(e)) { known.add(e); born++; if (!G.hidden(e.p.x, e.p.z)) seen++; if (!e.rays) bad.push('BAD no glow'); } if (!first && G.wave.list.some(e => Math.hypot(e.p.x - X, e.p.z - Z) < 9)) first = t; if (first && !G.wave.left) break; } if (!known.size) { none++; return; } waves++; sizes.push(known.size); if (first) { came++; times.push(Math.round(first / 60)); } });
  o.waves = [waves, 'none ' + none, 'born ' + born, 'seen ' + seen, 'came ' + came]; o.sizes = sizes.join(); o.secs = times.join(); if (seen) bad.push('BAD you see them appear'); if (waves < 6) bad.push('BAD too few places'); if (came < waves - 1) bad.push('BAD they do not come'); if (Math.max(...sizes) > 9 || Math.min(...sizes) < 2) bad.push('BAD size');
  // not beside a save point, not indoors, not when he is nearly dead
  const T = G.W.totems[0]; set(T.sx, T.sz, 0); G.wave.wait = 0; for (let i = 0; i < 120; i++) { P.p.set(T.sx, G.groundY(T.sx, T.sz), T.sz); step(); } if (G.wave.list.length) bad.push('BAD at a save point');
  // gone again when you leave them, and when you start over
  set(-30, 5, 0); G.wave.wait = 0; for (let i = 0; i < 300; i++) step(); const n = G.wave.list.length; P.p.set(190, 0, 100); for (let i = 0; i < 240; i++) { P.p.set(190, 0, 100); step(); } o.left = [n, G.wave.list.length]; if (G.wave.list.length) bad.push('BAD they stay for ever'); set(-30, 5, 0); G.wave.wait = 0; for (let i = 0; i < 300; i++) step(); G.begin(false); if (G.wave.list.length || G.enemies.some(e => e.rays) || G.wave.wait < 200) bad.push('BAD left over');
  G.waves = false; G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
