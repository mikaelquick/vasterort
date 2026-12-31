// The women by the lanterns: whoever walks past any of them is told where a boss is that is still alive, every time, never about a dead one, a new one each time, and the game goes on. And talking to them ends with one too
(() => {
  const G = __blod, P = G.P, $ = q => document.querySelector(q), bad = [], o = {}; localStorage.clear(); G.manual = true; G.films = false; const KEYS = Object.keys(G.TIPS).filter(k => k !== 'stins');
  const step = n => { for (let i = 0; i < n; i++) { P.hp = 12; P.inv = 9; for (const e of G.enemies) e.p.set(9000, 0, 9000); G.step(1 / 60); } }, put = (x, z) => { P.p.set(x, G.groundY(x, z), z); P.v.set(0, 0, 0); };
  const away = () => { put(-100, 100); step(20); }, by = t => { put(t.x + Math.sin(t.a) * 6, t.z + Math.cos(t.a) * 6); step(4); const c = G.tipsar(); return c && c.l; }, vem = l => Object.keys(G.TIPS).find(k => G.TIPS[k].includes(l));
  G.begin(false); G.S.q.met = 1; const T = G.W.totems; step(30); if (G.tipsar()) bad.push('BAD at once where he wakes up');
  o.by = T.map((t, i) => { const l = []; for (let k = 0; k < 7; k++) { away(); const s = by(t); if (!s || !vem(s)) { bad.push('BAD silent ' + i + ' ' + k); break; } l.push(vem(s)); if (!$('#talk').classList.contains('on') || G.mode !== 'play') bad.push('BAD no bubble ' + i); step(30); if (k === 0) { step(600); if (G.tipsar() || $('#talk').classList.contains('on')) bad.push('BAD never stops'); step(200); if (G.tipsar()) bad.push('BAD says it twice'); } } if (new Set(l).size !== 7) bad.push('BAD the same again ' + l); return l.join(); });
  // only those who are left
  for (const k of KEYS) if (k !== 'galt' && k !== 'chef') G.S.q[k] = 1; const l = []; for (let k = 0; k < 6; k++) { away(); l.push(vem(by(T[1 + k % 3]))); } o.left = l.join(); if (l.some(k => k !== 'galt' && k !== 'chef') || new Set(l).size !== 2) bad.push('BAD tells of the dead ' + l);
  // in the middle of it he talks to her: the bubble is hers, and it ends with a boss
  away(); by(T[1]); const said = []; const t = G.ui.talk; G.ui.talk = (w, q) => { said.push(q.at(-1)); }; put(T[1].x + Math.sin(T[1].a) * 2, T[1].z + Math.cos(T[1].a) * 2); step(5); G.ui.key('KeyE'); G.press?.('use'); step(5); G.ui.talk = t; o.talk = said; if (said.length && !vem(said[0])) bad.push('BAD no boss in what she says ' + said);
  G.S.q.galt = G.S.q.chef = 1; away(); if (vem(by(T[2])) !== 'stins') bad.push('BAD not Stinsen'); G.S.q.win = 1; away(); if (by(T[2])) bad.push('BAD all dead and still talks');
  G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify({ bad, ...o });
})()
