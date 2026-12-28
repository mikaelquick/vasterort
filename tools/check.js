// Paste-able in-page check: flood-fills the walkable map and plays through every quest step.
(() => {
  const G = __blod, P = G.P, out = {}; G.manual = true; G.begin(false);
  const run = (s) => { for (let i = 0; i < s * 30; i++) G.step(1 / 30); };
  const N = 1, seen = new Set(), k = (x, z) => x + ',' + z, W = G.walk;
  const flood = () => { seen.clear(); const lv = y => y < -2 ? 'u' : '', s = [[Math.round(G.W.totems[0].sx), Math.round(G.W.totems[0].sz), 0]]; seen.add(k(...s[0])); while (s.length) { const [x, z, y] = s.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Z = z + b, Y = G.groundY(X, Z, y), q = k(X, Z) + lv(Y); if (Math.abs(Y - y) > 1.6 || seen.has(q) || !W(X, Z, y) || G.rayWalls(x, y + .9, z, X, Y + .9, Z) < 1) continue; seen.add(q); s.push([X, Z, Y]); } } };
  const near = (x, z, r = 2, u = '') => { for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) if (Math.hypot(a, b) <= r + .3 && seen.has(k(Math.round(x) + a, Math.round(z) + b) + u)) return true; return false; };
  flood(); out.cells = seen.size; out.unreach = G.inter.filter(i => i.y > -2 && !near(i.x, i.z, 2, i.y < -2 ? 'u' : '')).map(i => i.label + ' ' + i.x.toFixed(0) + ',' + i.z.toFixed(0)); out.badE = G.spots.filter(e => e.kind !== 'mas' && e.y > -2 && !near(e.x, e.z, 2, G.groundY(e.x, e.z) < -2 ? 'u' : '')).map(e => e.id + e.kind + e.x.toFixed() + ',' + e.z.toFixed()); out.spots = G.spots.length;
  const god = () => { P.inv = 1e9; P.hp = G.S.hpMax; }, tp = (x, z) => { P.p.set(x, G.groundY(x, z), z); P.v.set(0, 0, 0); god(); }, talk = () => { let n = 0; while (G.mode === 'talk' && n++ < 20) G.ui.key('KeyE'); }, useAt = (i) => { tp(i.x + 1.2, i.z + 1.2); run(.1); G.near = i; G.press('use'); talk(); run(.4); };
  const I = s => G.inter.find(i => i.label.includes(s)), C = id => { const c = G.chests.find(c => c.id === id); return G.inter.find(i => i.x === c.x && i.z === c.z); }, kill = f => { for (const e of [...G.enemies]) if (f(e)) G.hurtE(e, 999, P.p); }, grab = () => { run(.8); for (const q of [...G.picks]) { tp(q.m.position.x, q.m.position.z); run(.2); } };
  out.start = [G.S.q.revolver, G.S.clip, G.S.ammo]; useAt(I('Prata med Gunilla och Amina')); out.met = G.S.q.met; useAt(C('rev')); out.rev = [G.S.q.revolver, G.S.clip, G.S.ammo];
  useAt(C('A')); out.A = G.S.q.c_A;
  tp(112, -186); G.stream(true); kill(e => e.kind === 'ra'); grab(); out.ra = [G.S.q.ra, G.S.q.armborst]; tp(-12, 112); G.stream(true); kill(e => e.kind === 'polis'); grab(); out.polis = [G.S.q.polis, G.S.q.smg]; G.chefSafe.fn(); run(1); kill(e => e.kind === 'chef'); grab(); out.chef = [G.S.q.chef, G.S.q.gevar]; out.marks = G.objective();
  useAt(G.inter.find(i => i.label.includes('spärr'))); out.vakt = G.S.q.vakt; useAt(C('punch')); flood(); out.Creach = near(C('C').x, C('C').z, 2, 'u'); out.lowBad = G.spots.filter(e => e.y < -2 && !near(e.x, e.z, 2, 'u')).map(e => e.id); useAt(C('C')); out.C = G.S.q.c_C;
  for (const h of ['h1', 'h2', 'h3', 'h4', 'gun']) useAt(C(h)); out.hp = G.S.hpMax; out.gun = G.S.q.shotgun;
  useAt(I('Prata med Gunilla och Amina')); out.boss = !!G.getBoss(); const acts = {}; for (let i = 0; i < 60 * 30; i++) { god(); G.step(1 / 30); const b = G.getBoss(); if (b) { acts[b.act + (b.act === 'cast' ? b.kind : '')] = 1; if (b.wait) { const [x, z] = G.trenchWorld(20, 6); P.p.set(x, -4.6, z); out.below = 1; } else if (i % 300 === 299) G.hurtE(b.e, 40, P.p, false, 'train'); } } out.acts = Object.keys(acts); kill(e => e.boss); out.win = G.S.q.win; run(2);
  P.inv = 0; G.manual = false; return JSON.stringify(out);
})()
