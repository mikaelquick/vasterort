// The scare on Vittangigatan: the board is not seen, shot or on the street until you come near its door, then it knocks, breaks out through the wall and is after you. It is at home again when you have died, and its entrance comes only once.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; localStorage.clear(); G.manual = true; G.films = false; const D = G.portDor(), at = (n, s = 0) => [D.x + D.nx * n + D.nz * s, D.z + D.nz * n - D.nx * s], hold = ([x, z]) => { P.p.set(x, G.groundY(x, z), z); P.v.set(0, 0, 0); P.inv = 9; P.hp = 12; }, him = () => G.enemies.find(e => e.kind === 'styrelsen');
  const fresh = p => { G.begin(false); G.keys = {}; G.S.q.met = 1; P.crouch = false; hold(p); G.stream(true); for (const e of G.enemies) if (e.kind !== 'styrelsen') e.p.set(9000, 0, 9000); }, run = (p, n, f) => { for (let i = 0; i < n; i++) { hold(p); G.step(1 / 60); if (f?.(i)) return i; } return -1; };
  // from the street, with noise: nothing of him, and nothing hurts him
  { fresh(at(16)); const e = him(); let seen = 0; run(at(16), 240, () => { if (e.r.root.visible) seen++; }); const hp = e.hp; G.hurtE(e, 50, P.p, true, 'gun'); o.wait = [e.gom, seen, hp - e.hp, G.portHal()]; if (e.gom !== 1 || seen || hp !== e.hp || G.portHal()) bad.push('BAD seen too early ' + o.wait); }
  // past on tiptoe
  { fresh(at(8)); const e = him(); P.crouch = true; run(at(8), 120, () => { P.crouch = true; }); o.sneak = e.gom; if (e.gom !== 1) bad.push('BAD hears you sneak'); P.crouch = false; }
  // too near: from all sides of the door
  o.out = []; for (const [n, s] of [[8, 0], [5, 8], [5, -8], [3, 0]]) { fresh(at(n, s)); const e = him(); let first = 0; const t = run(at(n, s), 240, i => { if (e.r.root.visible && !first) first = i; return !e.gom; }); const y = Math.hypot(e.p.x - e.home.x, e.p.z - e.home.z); o.out.push([first, t, y.toFixed(1), e.st, G.portHal()].join()); if (t < 30 || t > 130 || first < 20 || y > 1.5 || e.st !== 'chase' || !G.portHal() || !G.walk(e.p.x, e.p.z)) bad.push('BAD out ' + o.out.at(-1)); const p = e.p.clone(); run(at(14, s), 150); if (e.p.distanceTo(p) < 1 && !e.bil && e.st === 'chase') bad.push('BAD stuck'); }
  // the picture: he breaks out in it, and is on the street with everything in place afterwards, also when it is skipped
  for (const skip of [0, 1]) { G.films = true; fresh(at(8)); const e = him(); let film = 0, hole = 0, t = 0; for (let i = 0; i < 900; i++) { hold(at(8)); G.step(1 / 60); if (G.mode === 'film') { film++; if (G.portHal()) hole = 1; if (skip && film === 28) G.skipFilm?.(); } else if (film) { t = i; break; } } (o.film ||= []).push([film, hole, t, e.gom, e.st, Math.hypot(e.p.x - e.home.x, e.p.z - e.home.z).toFixed(1)].join()); if (!film || !t || e.gom || !G.portHal() || e.st !== 'chase') bad.push('BAD film ' + o.film.at(-1)); }
  // the second time there is no picture, but he comes all the same
  { G.save(); G.begin(true); hold(at(20)); G.stream(true); const e = him(), whole = !G.portHal(), g = e.gom; let film = 0; const t = run(at(8), 240, () => { if (G.mode === 'film') film++; return !e.gom; }); o.again = [whole, g, t, film]; if (!whole || g !== 1 || t < 0 || film) bad.push('BAD again ' + o.again); }
  // beaten: the hole stays
  { G.films = false; const e = him(); for (let i = 0; i < 200 && e.st !== 'dead'; i++) { G.hurtE(e, 99, P.p, false, 'bat'); G.step(1 / 60); } run(at(8), 200); G.save(); G.begin(true); o.dead = [!!G.S.dead.styrelsen, G.portHal()]; if (!o.dead.every(Boolean)) bad.push('BAD hole ' + o.dead); }
  G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify(o);
})();
