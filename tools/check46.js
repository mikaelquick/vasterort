// In-page check of Ångermannagatan at the crossing with Kirunagatan: it is shut there with low concrete. You see down the street, which falls two metres as in reality, but come no further, not with a jump either.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], at = G.backWorld; G.manual = true; G.films = false; G.hunt = null; G.begin(false);
  const away = () => { for (const e of G.enemies) e.p.set(9000, 0, 9000); }, put = (x, z) => { P.p.set(x, G.groundY(x, z, 0), z); P.v.set(0, 0, 0); G.stream(true); };
  let last = null, jump = 0, up = 0; for (let s = -4; s < 60; s += .25) { const y = G.groundY(...at(s, 0), 0); if (last !== null) { if (Math.abs(y - last) > .04) jump++; if (y > last + .01) up++; } last = y; } o.deep = last.toFixed(2); if (jump || up || last > -1.5 || last < -2.6) bad.push('BAD the slope ' + [jump, up, last]);
  // nobody gets out, walking, running or jumping, along the whole row
  const shut = [[-28, -178], [-22, -181], [-16, -184], [-10, -187.5], [-5, -190]]; for (const [x, z] of shut) for (const how of ['', 'roll', 'jump']) { put(x, z + 1); G.keys = { KeyW: true, ShiftLeft: !!how }; let far = 0; for (let i = 0; i < 240; i++) { P.yaw = .3; P.inv = 9; P.hp = 12; if (how && i % 40 === 20) G.press(how); if (i % 10 === 0) away(); G.step(1 / 60); const n = (P.p.x + 30) * -.442 + (P.p.z + 182.2) * -.897; far = Math.max(far, n); } G.keys = {}; (o.far ||= []).push(far.toFixed(1)); if (far > 1.2) bad.push('BAD out past the row ' + [x, z, how, far.toFixed(1)]); }
  { const A = at(-7, 0), B = at(40, 0), y = p => G.groundY(...p, 0) + 1.7, k = G.rayWalls(A[0], y(A), A[1], B[0], y(B), B[1]); o.view = k; if (k < 1) bad.push('BAD something unseen in the way of the view ' + k); }
  for (const i of G.inter) if (i.x < 0 && i.x > -62 && i.z < -200) bad.push('BAD out of reach ' + i.id); for (const e of G.enemies) if (e.home && e.home.z < -198 && e.home.x < 0 && e.home.x > -62) bad.push('BAD the dead out there');
  G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
