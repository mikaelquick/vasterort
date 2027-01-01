// A jump in Coop is as high as one in the street, and nobody puts his head through a ceiling
(() => {
  const G = __blod, P = G.P, bad = [], o = {}; localStorage.clear(); G.manual = true; G.films = false; G.begin(false);
  const O = [17, -62.9], U = [-.719, -.695], V = [.695, -.719], at = (u, v) => [O[0] + U[0] * u + V[0] * v, O[1] + U[1] * u + V[1] * v];
  const hopp = (x, y, z, run) => { G.keys = Object.assign(G.keys, { KeyW: run }); P.jump = null; P.roll = P.slide = P.leap = P.swing = 0; P.hop = 0; P.st = 100; P.hp = 100; P.v.set(0, 0, 0); P.p.set(x, y, z); const still = () => { for (const e of G.enemies) e.p.set(9000, 0, 9000); P.inv = 9; }; for (let i = 0; i < 12; i++) { still(); G.step(1 / 60); } G.press('jump'); let m = 0; for (let i = 0; i < 90; i++) { still(); G.step(1 / 60); m = Math.max(m, P.hop || 0); } G.keys.KeyW = false; return +m.toFixed(2); };
  const P0 = { torget: [-36, 0, 20], coop: [...at(50, 41)], lagt: [...at(30, 20)], hemkop: [...at(33, 12)], hall: [...at(6, 15)] };
  for (const [k, p] of Object.entries(P0)) { const q = p.length === 3 ? p : [p[0], k === 'coop' || k === 'lagt' ? -5.2 : 0, p[1]]; o[k] = [hopp(...q, false), hopp(...q, true), +P.p.y.toFixed(1)]; }
  for (const k of ['coop', 'lagt']) if (Math.abs(o[k][0] - o.torget[0]) > .1) bad.push(k + ' ' + o[k]);
  for (const k of ['hemkop', 'hall']) if (o[k][0] < .9 || o[k][0] > 1.55) bad.push(k + ' ' + o[k]);
  // the passage from Solursgången: the ceiling is at -1.3 and the floor slopes, so he jumps lower where it is low
  o.gang = []; for (let v = 37; v < 54; v += 1) for (const u of [5.5, 2, -1]) { const [x, z] = at(u, v), h = hopp(x, -4.6, z, false), y = P.p.y; if (G.zoneOf && G.zoneOf(P.p) !== 'pass') continue; if (y > -3.9 || y < -5.3) continue; o.gang.push([u, v, +y.toFixed(1), h]); if (y + h + 1.85 > -1.25) bad.push('head ' + [u, v, y, h]); }
  if (!o.gang.some(q => q[3] < .5) || !o.gang.some(q => q[3] > 1.3)) bad.push('gang');
  return JSON.stringify(o) + (bad.length ? ' BAD ' + bad.join(', ') : ' ok');
})()
