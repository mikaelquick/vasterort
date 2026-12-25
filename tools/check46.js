// In-page check of the hill on Ångermannagatan: down and up on foot, shut at the foot, no way out at the sides, zombies come after you and can be shot, and the stairs by the crossing.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], at = G.backWorld; G.manual = true; G.films = false; G.hunt = null; G.begin(false);
  const away = () => { for (const e of G.enemies) e.p.set(9000, 0, 9000); }, put = (x, z) => { P.p.set(x, G.groundY(x, z, 0), z); P.v.set(0, 0, 0); G.stream(true); };
  const walk = (b, s, each) => { let t = 0; G.keys = { KeyW: true }; while (t++ < s * 60 && Math.hypot(P.p.x - b[0], P.p.z - b[1]) > .7) { P.yaw = Math.atan2(P.p.x - b[0], P.p.z - b[1]); P.inv = 9; P.hp = 12; G.step(1 / 60); each?.(); if (t % 10 === 0) away(); } G.keys = {}; return Math.hypot(P.p.x - b[0], P.p.z - b[1]) < .8; };
  // the ground: no jumps along the street, and it goes down all the way
  let last = 0, jump = 0, up = 0; for (let s = -4; s < 60; s += .25) { const y = G.groundY(...at(s, 0), 0); if (Math.abs(y - last) > .08) jump++; if (y > last + .01) up++; last = y; } o.deep = last.toFixed(2); if (jump || up || last > -4) bad.push('BAD the slope ' + [jump, up, last]);
  // down on foot, never in the air or under the ground
  put(...at(-6, 0)); let off = 0; const feet = () => { const g = G.groundY(P.p.x, P.p.z, P.p.y); off = Math.max(off, Math.abs(P.p.y - g)); }; for (const s of [8, 20, 32, 46]) if (!walk(at(s, 0), 12, feet)) bad.push('BAD stuck on the way down ' + s + ' ' + [P.p.x.toFixed(1), P.p.z.toFixed(1)]); o.off = off.toFixed(2); if (off > .3) bad.push('BAD the feet leave the ground ' + off);
  // shut: over the blocks, along both walls and with a jump
  for (const n of [-6, -2, 2, 6]) { put(...at(46, n * .8)); walk(at(62, n), 5, () => { if (Math.random() < .02) G.press('roll'); }); const d = (P.p.x - at(50, 0)[0]) * -.234 + (P.p.z - at(50, 0)[1]) * -.972; if (d > 1.5) bad.push('BAD past the block ' + [n, d.toFixed(1)]); }
  for (const s of [14, 24, 34, 44]) for (const k of [-1, 1]) { put(...at(s, k * 4)); walk(at(s, k * 16), 4, () => { if (Math.random() < .02) G.press('roll'); }); if (!G.onHill(P.p.x, P.p.z)) bad.push('BAD out through the wall ' + [s, k, P.p.x.toFixed(1), P.p.z.toFixed(1), P.p.y.toFixed(1)]); }
  put(...at(46, 0)); for (const s of [32, 18, 4, -6]) if (!walk(at(s, 0), 12)) bad.push('BAD stuck on the way up ' + s); if (Math.abs(P.p.y) > .05) bad.push('BAD not up again ' + P.p.y);
  // from above nobody falls down over the railing
  for (const s of [16, 28]) { const p = at(s, -11); if (!G.isFree(...p, .5)) continue; put(...p); walk(at(s, 0), 4); if (G.onHill(P.p.x, P.p.z)) bad.push('BAD through the railing ' + s); }
  // the stairs up the bank
  { put(-44.8, -223.4); let top = 0; walk([-52, -227.8], 8, () => { top = Math.max(top, P.p.y); }); o.stairs = top.toFixed(2); if (top < 1.2) bad.push('BAD the stairs ' + top); }
  // a zombie comes after you down the hill and up again, and is hit by a shot along the slope
  for (const [a, b] of [[4, 36], [40, 6]]) { put(...at(b, 0)); away(); const e = G.spawn('gast', ...at(a, 0), { raw: 1 }); let d = 99; for (let i = 0; i < 60 * 40 && d > 2.2; i++) { P.inv = 9; P.hp = 12; for (const q of G.enemies) if (q !== e) q.p.set(9000, 0, 9000); e.st === 'idle' && (e.st = 'chase'); e.see = true; e.last = P.p.clone(); e.lost = 0; G.step(1 / 60); d = Math.hypot(e.p.x - P.p.x, e.p.z - P.p.z); } (o.chase ??= []).push(d.toFixed(1)); if (d > 2.2 || Math.abs(e.p.y - G.groundY(e.p.x, e.p.z, e.p.y)) > .4) bad.push('BAD he does not come ' + [a, b, d.toFixed(1), e.p.y.toFixed(1)]); e.p.set(9000, 0, 9000); }
  { const A = at(14, 0), B = at(40, 0), y = p => G.groundY(...p, 0) + 1.4; if (G.rayWalls(A[0], y(A), A[1], B[0], y(B), B[1]) < 1) bad.push('BAD something unseen in the line of fire'); const C = at(30, -14); if (G.rayWalls(B[0], y(B), B[1], C[0], .5, C[1]) === 1) bad.push('BAD one sees through the wall'); }
  // the waves of radiation work down here as well
  { put(...at(0, 0)); away(); let n = 0; try { o.wave = G.startWave(); put(...at(44, 0)); for (let i = 0; i < 60 * 12; i++) { P.inv = 9; P.hp = 12; G.step(1 / 60); n++; } } catch (e) { bad.push('BAD wave ' + e.message); } if (![P.p.x, P.p.y, P.p.z].every(Number.isFinite)) bad.push('BAD lost'); }
  // nothing that should be picked up or met lies out of reach here
  for (const i of G.inter) if (i.x < -20 && i.x > -62 && i.z < -222 && !G.onHill(i.x, i.z) && i.z < -256) bad.push('BAD out of reach ' + i.id);
  G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
