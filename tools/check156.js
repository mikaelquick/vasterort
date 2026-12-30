// Stinsen fights alone: whatever is left of him, and however long it takes, nobody else turns up
(async () => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; G.manual = true; G.films = false;
  for (const half of [0, 1]) { G.begin(false); G.keys = {}; G.S.q.met = 1; if (half) G.S.q.st2 = 1; P.p.set(-36, 0, 20); P.v.set(0, 0, 0); G.stream(true); G.startBoss(); const B = G.getBoss(), e = B.e; B.intro = 0; let most = 0; const ph = new Set();
    for (const k of half ? [.45, .3, .1] : [1, .8, .6]) { for (let i = 0; i < 60 * 25; i++) { e.hp = e.max * k; P.hp = 12; P.inv = 9; G.step(1 / 60); most = Math.max(most, G.enemies.filter(q => q !== e && q.st !== 'dead').length); ph.add(B.ph); } await new Promise(r => setTimeout(r)); }
    o[half ? 'second' : 'first'] = [most, [...ph].join()]; if (most) bad.push('BAD company ' + half + ' ' + most); if (!half && ph.size < 3) bad.push('BAD phases ' + [...ph]); }
  G.begin(false); return JSON.stringify(o);
})()
