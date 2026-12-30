// What the dead drop stays where he can take it: never through a wall of the room, never over the edge of a landing or a roof down to the ground.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; G.manual = true; G.films = false; G.hunt = null; G.begin(false); G.S.q.met = 1; G.waves = false; const { R } = G.tju();
  const at = (R, u, v) => [R.x + R.ux * u - R.nx * v, R.z + R.uz * u - R.nz * v], far = () => { for (const e of G.enemies) e.p.set(9000, 0, 9000); };
  const S = [['trapphus 2', ...at(R, 0, 5.4), R.y0 + 4.5], ['trapphus 3', ...at(R, .9, 5.2), R.y0 + 7.3], ['mellan', ...at(R, 0, .9), R.y0 + 3.1], ['port', ...at(R, 0, 1.5), R.y0 + .1]];
  for (const q of G.ROOMS) if (q !== R && q.w && q.d > 3) { const [x, z] = at(q, q.w / 2 - .8, q.d / 2); if (G.walk(x, z)) S.push(['rum ' + q.n, x, z, G.groundY(x, z)]); }
  let out = 0, down = 0, n = 0; for (const [id, x, z, y] of S) { P.p.set(x + 60, 0, z + 60); G.picks.length = 0; const p = P.p.clone().set(x, y, z), g0 = G.groundY(x, z, y + .1); for (let i = 0; i < 12; i++) G.drop('kr', p); for (let i = 0; i < 100; i++) G.updPicks(1 / 60); let a = 0, b = 0; for (const q of G.picks) { const m = q.m.position; n++; if (G.rayWalls(x, y + 1.9, z, m.x, y + 1.9, m.z) < 1) a++; /* over a low counter is allowed */ if (!id.startsWith('rum') && m.y < g0 - .6) b++; /* and down real stairs */ G.scene.remove(q.m); } G.picks.length = 0; out += a; down += b; if (a || b) bad.push(`BAD ${id} through ${a} down ${b}`); }
  Object.assign(o, { places: S.length, n, out, down }); far(); localStorage.clear(); G.manual = false; return JSON.stringify(o);
})()
