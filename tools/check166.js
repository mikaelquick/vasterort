// In-page check of saves that are broken: every one of them can be gone on with, and what is whole in it is kept.
(async () => {
  const G = __blod, P = G.P, K = 'blod-i-vasterort', o = {}, bad = o.bad = []; G.manual = true; G.films = false; G.begin(false, 'bla'); G.S.q.met = 1; G.S.kr = 77; G.stats.kills = 5; for (let i = 0; i < 20; i++) G.step(1 / 60); G.save();
  const good = localStorage.getItem(K), but = f => { const d = JSON.parse(good); f(d); return JSON.stringify(d); };
  const T = { empty: '', junk: '{{{', nothing: 'null', number: '5', list: '[]', bare: '{}', noS: but(d => { d.S = null; }), noStats: but(d => { delete d.stats; }), statsNull: but(d => { d.stats = null; }), noTime: but(d => { d.stats.time = null; }), totem: but(d => { d.S.totem = 99; }), noHeart: but(d => { d.S.hpMax = 0; }), who: but(d => { d.S.vem = 'ingen'; }) };
  for (const k of Object.keys(JSON.parse(good).S)) { T[k + ' gone'] = but(d => { delete d.S[k]; }); T[k + ' null'] = but(d => { d.S[k] = null; }); }
  for (const k in T) {
    localStorage.setItem(K, T[k]);
    try {
      G.begin(true); for (let i = 0; i < 12; i++) { G.step(1 / 60); if (i % 6 === 0) G.ui.draw(1 / 60); } G.save(); G.begin(true); G.step(1 / 60);
      if (![P.p.x, P.p.y, P.p.z, P.hp, G.S.kr, G.S.ammo, G.stats.time, G.stats.kills].every(Number.isFinite) || P.hp <= 0) bad.push('BAD odd after ' + k);
    } catch (e) { bad.push('BAD ' + k + ': ' + e.message); }
  }
  o.n = Object.keys(T).length; localStorage.setItem(K, but(d => { d.S.totem = 99; })); G.begin(true); if (G.S.kr !== 77 || G.stats.kills !== 5) bad.push('BAD the rest was lost'); localStorage.setItem(K, good); G.begin(true); if (G.S.kr !== 77 || !G.S.q.met) bad.push('BAD a whole save is changed');
  localStorage.clear(); G.begin(false); G.films = undefined; G.manual = false; return JSON.stringify(o);
})();
