// In-page check of what they say when you have shot at them: everybody can be talked to while the flag is up, wherever he stands, also a while after; they are angry, never say the same twice in a row, and are themselves again afterwards.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; G.manual = true; G.films = false; G.begin(false); G.S.q.met = 1; const step = n => { for (let i = 0; i < n; i++) { P.inv = 9; P.hp = 12; for (const e of G.enemies) e.p.set(9000, 0, 9000); G.step(1 / 60); } };
  const flat = l => l.map(q => Array.isArray(q) ? q[1] : q).join('|'), SHOT = G.angry.ARGA.map(flat), CLUB = G.angry.SLAG.map(flat); o.lines = [new Set(SHOT).size, new Set(CLUB).size]; if (o.lines[0] < 20) bad.push('BAD too few');
  for (const l of [...G.angry.ARGA, ...G.angry.SLAG]) { if (l.length !== 3) bad.push('BAD shape ' + flat(l)); for (const q of l) { const t = Array.isArray(q) ? q[1] : q; if (t.length > 62 || !/[.?!]$/.test(t)) bad.push('BAD line ' + t); } }
  const talk = G.ui.talk; let got = null, who = ''; G.ui.talk = (w, l) => { who = w; got = flat(l); };
  const go = (q, d = 2) => { for (let a = 0; a < 16; a++) { const x = q.x + Math.cos(a * .393) * d, z = q.z + Math.sin(a * .393) * d; if (G.isFree(x, z, .35) || a === 15) { P.p.set(x, q.y || 0, z); break; } } P.v.set(0, 0, 0); };
  const ask = () => { got = null; const n = G.near; n?.fn(); return got; };
  // one of each: a host, somebody in a shop, somebody on his way, and all the armed ones
  o.who = []; const n = G.npcs[0], f = G.folk.find(f => !f.pharm && !f.staff), s = G.folk.find(f => f.staff && f.R !== f.pharm), out = G.folk.find(g => g !== f && G.stroll(g, true, true));
  for (const [name, q] of [['host', n], ['shop', f], ['staff', s], ['outside', out], ...G.walkers.map(w => ['armed ' + w.name, w])]) { go(q); step(30); if (!q.r) { bad.push('BAD not there ' + name); continue; } G.yieldNow(q); go(q); step(3); const a = ask(); o.who.push(name + ' ' + who); if (!SHOT.includes(a)) bad.push('BAD not angry ' + name + ' ' + a); step(2); go(q); step(2); const b = ask(); if (SHOT.includes(b)) bad.push('BAD angry twice for one shot ' + name); }
  // he has put the flag away: still sore, but not for ever; and not in the next game
  { const q = out; go(q); step(20); G.yieldNow(q); step(700); go(q); step(2); const a = ask(); if (q.flag || !SHOT.includes(a)) bad.push('BAD forgotten at once ' + !!q.flag + a); go(q); step(5); G.yieldNow(q, 'club'); go(q); step(2); if (!CLUB.includes(ask())) bad.push('BAD the club'); G.yieldNow(q); G.begin(false); G.S.q.met = 1; go(q); step(20); if (SHOT.includes(ask())) bad.push('BAD remembers the last game'); }
  // sixty shots go through all the different answers
  { const l = []; for (let i = 0; i < 60; i++) { go(n); step(2); G.yieldNow(n); go(n); step(2); l.push(ask()); } o.different = new Set(l).size; if (o.different < 24 || l.some((v, i) => v === l[i - 1])) bad.push('BAD repeats ' + o.different); }
  // for real, with the box on the screen: the flag stays up while he speaks and comes down after
  { G.ui.talk = talk; step(800); go(n); step(2); G.yieldNow(n); step(80); go(n); step(2); G.near?.fn(); const m = G.mode; let up = 0; for (let i = 0; i < 120; i++) { G.step(1 / 60); if (n.flag) up++; } o.real = [m, up, G.speaker() === n]; if (m !== 'talk' || up < 118 || !o.real[2]) bad.push('BAD for real ' + o.real); while (G.mode === 'talk') G.ui.key('Escape'); step(700); if (n.flag) bad.push('BAD the flag stays'); }
  G.ui.talk = talk; G.with = null; G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
