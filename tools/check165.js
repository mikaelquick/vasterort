// In-page check of two things that hung over from what was before: whoever stands outside a shop does not push him through the wall, and the end of one game is not shown in the middle of the next.
(async () => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], wait = ms => new Promise(r => setTimeout(r, ms)); G.manual = true; G.films = false; G.begin(false, 'bla'); G.S.q.met = 1;
  const calm = () => { for (const e of G.enemies) e.p.set(9000, 0, 9000); P.inv = 9; P.hp = 12; P.st = 100; }, seen = {}; let n = 0, inne = 0;
  for (const f of G.folk) { const R = f.R; if (R.y0 || R.broken || seen[R.logo]) continue; seen[R.logo] = 1; for (let k = 0; k < 14; k++) { const [x, z] = G.roomWorld(R, (k % 2 ? 1 : -1) * (1.6 + k * .1), -.44 - (k % 3) * .04); if (!G.isFree(x, z, .3) || G.inBuilding(x, z)) continue; P.p.set(x, 0, z); P.jump = null; P.hop = 0; P.roof = false; P.v.set(0, 0, 0); calm(); G.step(1 / 60); if (!f.r) break; n++; const s = (k % 5 - 2) * .09; f.at = 'out'; f.path = null; f.next = 99; f.x = P.p.x + R.nx * .12 + R.ux * s * .5; f.z = P.p.z + R.nz * .12 + R.uz * s * .5; for (let i = 0; i < 25; i++) { calm(); G.step(1 / 60); } if (G.inBuilding(P.p.x, P.p.z) && !P.room) { inne++; (o.where ||= []).push(R.logo); } } }
  o.pushed = [n, inne]; if (n < 60) bad.push('BAD too few pushed ' + n); if (inne) bad.push('BAD pushed into the wall ' + inne);
  // he wins, and begins another game before the end is shown
  const win = () => { G.begin(false, 'bla'); Object.assign(G.S.q, { met: 1, polis: 1, ra: 1, chef: 1, vagnvakt: 1, styrelsen: 1, grannfru: 1, galt: 1, st2: 1 }); P.p.set(-36, 0, 10); G.startBoss(); const e = G.getBoss().e; for (let i = 0; i < 30; i++) { P.inv = 9; G.step(1 / 60); } for (let i = 0; i < 400 && !G.S.q.win; i++) { P.inv = 9; P.hp = 12; G.mode = 'play'; G.hurtE(e, 9999, P.p, false, 'gun'); G.step(1 / 60); } return !!G.S.q.win; };
  o.won = win(); if (!o.won) bad.push('BAD he cannot win'); G.begin(false, 'bla'); G.S.q.met = 1; await wait(5600); o.next = G.mode; if (G.mode === 'end') bad.push('BAD the end in a new game');
  // paused meanwhile: it waits for him
  win(); G.mode = 'pause'; await wait(5600); if (G.mode !== 'pause') bad.push('BAD the end over the pause ' + G.mode); G.mode = 'play'; await wait(700); o.end = G.mode; if (G.mode !== 'end') bad.push('BAD the end never comes ' + G.mode);
  document.querySelector('#end').classList.remove('on'); G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
