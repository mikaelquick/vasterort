// In-page check of the advice for him who dies often: nothing for one or two deaths or for deaths far apart, the third gives advice, then not until two more, never the same kind twice running, only what he has not done himself, and the same at every save point. Also a real death from beginning to end.
(async () => {
  const G = __blod, P = G.P, T = G.dod, o = {}, bad = o.bad = []; G.manual = true; G.films = false; if (!T?.RAD) return JSON.stringify({ bad: ['BAD not there'] });
  const all = Object.entries(T.RAD).flatMap(([k, l]) => l.map(x => [k, x[0], x])), head = () => document.querySelector('#talk p').dataset.line, kind = () => all.find(a => a[1] === head())?.[0] || '-', shut = () => { let n = 0; while (G.mode === 'talk' && n++ < 30) G.ui.click(); };
  const start = i => { G.begin(false); T.forget(); G.S.q.met = 1; G.S.totem = i; G.S.q.revolver = 1; for (const e of G.enemies) e.p.set(9000, 0, 9000); }, die = gap => { G.stats.time += gap; G.mode = 'play'; T.fallen(null); T.welcome(); const k = kind(); shut(); return k; }, row = (n, gap) => Array.from({ length: n }, () => die(gap));
  start(0); o.often = row(9, 80); if (o.often.join() !== '-,-,parry,-,glid,-,dojo,-,parry') bad.push('BAD often ' + o.often);
  start(1); o.seldom = row(6, 400); if (o.seldom.some(k => k !== '-')) bad.push('BAD seldom ' + o.seldom);
  start(2); for (let i = 0; i < 3; i++) T.can('parry'); o.parries = row(3, 80); if (o.parries[2] !== 'glid') bad.push('BAD he can parry ' + o.parries);
  start(3); for (let i = 0; i < 3; i++) T.can('parry'); T.can('glid'); o.both = row(3, 80); if (o.both[2] !== 'dojo') bad.push('BAD he can both ' + o.both);
  start(0); G.S.q.revolver = 0; for (let i = 0; i < 3; i++) T.can('parry'); o.unarmed = row(3, 80); if (o.unarmed[2] !== 'slag') bad.push('BAD without a gun ' + o.unarmed);
  // a new game forgets it
  start(0); row(2, 80); G.begin(false); G.S.q.met = 1; if (die(80) !== '-') bad.push('BAD remembers the last game');
  // sliding and shooting for real counts
  start(1); row(2, 80); { P.dead = 0; G.mode = 'play'; P.p.set(-36, 0, 20); const e = G.spawn('gast', -36, 14, { raw: 1 }); e.max = e.hp = 99; for (let i = 0; i < 3; i++) T.can('parry'); P.slide = .3; G.hurtE(e, 1, P.p, false, 'gun'); P.slide = 0; const k = die(10); o.slid = k; if (k !== 'dojo') bad.push('BAD the slide does not count ' + k); }
  // keys are drawn as keys, and every line fits in the bubble
  for (const [k, , l] of all) { if (l.length !== 3) bad.push('BAD parts ' + k); for (const x of l) { const s = Array.isArray(x) ? x[1] : x; if (/k:\w+[.,]|m:\w+[.,]/.test(s)) bad.push('BAD key ' + s); if (s.length > 125) bad.push('BAD long ' + s.length + ' ' + s); } }
  // a real death: he falls, wakes up, and is told
  start(0); row(2, 5); G.mode = 'play'; P.dead = 0; P.inv = 0; P.hp = 1; G.stats.time += 5; const q = G.spawn('gast', P.p.x + 1, P.p.z, { raw: 1 }); G.hurt(9, q); if (!P.dead) bad.push('BAD he does not die'); for (let i = 0; i < 60 && G.mode !== 'talk'; i++) await new Promise(r => setTimeout(r, 100)); o.real = [G.mode, kind(), P.dead]; if (o.real[1] !== 'parry') bad.push('BAD the real one ' + o.real); shut();
  G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
