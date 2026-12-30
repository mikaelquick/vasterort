// In-page check of the dead who find a way round: after you from places where they used to be stuck behind a wall for ever, not when you are up on something, and never two searches in one picture.
(() => {
  const G = __blod, P = G.P, o = { came: [] }, bad = o.bad = []; G.manual = true; G.films = false; G.hunt = null; G.begin(false, 'bla'); G.S.q.met = 1; G.waves = false;
  const hunt = (a, b, s, up = 0) => { const y = G.groundY(b[0], b[2], b[1]) + up, e = G.spawn('gast', a[0], a[2], { raw: 1, y: G.groundY(a[0], a[2], a[1]) }); let t = 0, looked = 0; for (; t < s * 60; t++) { P.p.set(b[0], y, b[2]); P.v.set(0, 0, 0); P.inv = 9; P.hp = 12; for (const q of G.enemies) if (q !== e) q.p.set(9000, 0, 9000); if (!['chase', 'wind', 'swing'].includes(e.st)) e.st = 'chase'; e.see = true; e.det = 1; e.lost = 0; e.last = P.p.clone(); G.mode = 'play'; G.step(1 / 60); if (e.om) looked = 1; if (!up && e.p.distanceTo(P.p) < 2) break; } e.p.set(9000, 0, 9000); e.st = 'dead'; return [t < s * 60, +(t / 60).toFixed(0), looked]; };
  let there = 0; const L = [[[-9, 0, 100], [-18, 0, 120]], [[6, 0, 87], [-10, 0, 111]], [[-14, 0, 92], [-14, 0, 110]], [[110, 0, 212], [84, -3.4, 204]], [[104, -.2, 202], [78, -3.5, 200]], [[100, -2.8, 198], [117, 0, 218]], [[80, -4.9, 224], [103, 0, 219]], [[118, 2.8, -82], [102, 0, -68]]];
  for (const [a, b] of L) { const r = hunt(a, b, 45); o.came.push(r.join('/')); if (r[0]) there++; } if (there < L.length - 1) bad.push('BAD he does not come ' + there + ' of ' + L.length);
  { const r = hunt([-20, 0, 105], [-14, 0, 92], 12, 3); if (r[2]) bad.push('BAD looks for a way up on a roof'); }
  G.begin(false); localStorage.clear(); G.films = undefined; G.manual = false; return JSON.stringify(o);
})()
