// The women by the lanterns: nobody calls out when you walk past, but whoever talks to any of them is told where a boss is that is still alive, every time, never about a dead one, and a new one each time
(() => {
  const G = __blod, P = G.P, $ = q => document.querySelector(q), bad = [], o = {}; localStorage.clear(); G.manual = true; G.films = false; const KEYS = Object.keys(G.TIPS).filter(k => k !== 'stins'), T = G.W.totems, vem = l => Object.keys(G.TIPS).find(k => G.TIPS[k].includes(l));
  const step = n => { for (let i = 0; i < n; i++) { P.hp = 12; P.inv = 9; for (const e of G.enemies) e.p.set(9000, 0, 9000); G.step(1 / 60); } }, put = (x, z) => { P.p.set(x, G.groundY(x, z), z); P.v.set(0, 0, 0); };
  let said = null; const talk = G.ui.talk; const ask = i => { said = null; G.ui.talk = (w, q) => { said = q; }; const t = T[i]; put(t.x + Math.sin(t.a) * 2, t.z + Math.cos(t.a) * 2); step(3); G.press('use'); step(3); G.ui.talk = talk; return said && vem(said.at(-1)); };
  G.begin(false); G.S.q.met = 1; T.forEach((t, i) => { put(-100, 100); step(20); put(t.x + Math.sin(t.a) * 6, t.z + Math.cos(t.a) * 6); for (let k = 0; k < 40; k++) { step(3); if ($('#talk').classList.contains('on')) { bad.push('BAD she calls out ' + i); break; } } });
  o.by = [1, 2, 3].filter(i => T[i]).map(i => { const l = []; for (let k = 0; k < 7; k++) { const b = ask(i); if (!b) { bad.push('BAD no boss ' + i + ' ' + JSON.stringify(said)); break; } l.push(b); } if (new Set(l).size !== 7) bad.push('BAD the same again ' + l); return l.join(); });
  for (const k of KEYS) if (k !== 'galt' && k !== 'chef') G.S.q[k] = 1; const l = []; for (let k = 0; k < 6; k++) l.push(ask(1 + k % 3)); o.left = l.join(); if (l.some(k => k !== 'galt' && k !== 'chef') || new Set(l).size !== 2) bad.push('BAD tells of the dead ' + l);
  G.S.q.galt = G.S.q.chef = 1; if (ask(2) !== 'stins') bad.push('BAD not Stinsen ' + said); G.S.q.win = 1; if (ask(2)) bad.push('BAD all dead and still a boss');
  G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify({ bad, ...o });
})()
