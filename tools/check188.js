// Only one boss left: the staff in the shops, the armed ones, the guard and Korv-Göte say who and where. Not with two left, not when it is all over, not in the boss hunt, and every other time they talk as usual
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], F = ['polis', 'ra', 'chef', 'vagnvakt', 'styrelsen', 'grannfru', 'galt'], flat = l => l.map(q => Array.isArray(q) ? q[1] : q).join('|');
  const PLATS = { polis: /centrum/, ra: /Soluret/, chef: /Coop/, vagnvakt: /Lidl/, styrelsen: /källare.*höghusen|höghusen.*källare/, grannfru: /Soluret/, galt: /[Pp]arkeringen vid bussarna/, stins: /torget/ }, ALL = {};
  for (const k in PLATS) { ALL[k] = G.SISTA[k].map(flat); if (ALL[k].length < 3) bad.push('BAD few ' + k); for (const l of G.SISTA[k]) { if (l.length !== 3) bad.push('BAD shape ' + flat(l)); if (!PLATS[k].test(flat(l))) bad.push('BAD no place ' + flat(l)); for (const q of l) { const t = Array.isArray(q) ? q[1] : q; if (t.length > 62 || !/[.?!]$/.test(t)) bad.push('BAD line ' + t); } } }
  G.manual = true; G.films = false; const talk = G.ui.talk, shop = G.ui.shop; let got = '', shops = 0; G.ui.talk = (w, l, d) => { got = flat(l); d?.(); }; G.ui.shop = () => { shops++; };
  const at = n => G.inter.find(i => n.test(i.label || '')), ask = u => { got = ''; u.fn(); return got; }, fresh = (...kvar) => { G.hunt = null; G.begin(false); const q = G.S.q; q.met = q.vakt = q.tips = 1; for (const k of F) if (!kvar.includes(k)) q[k] = 1; };
  const staff = G.folk.find(f => f.staff && !f.pharm && f.skin !== 'arg'), kund = G.folk.find(f => !f.staff), W = G.walkers[0], who = () => ({ staff: staff.use, armed: W.use, guard: at(/spärrvakten/), gote: at(/Göte/) });
  for (const k of [...F, 'stins']) { fresh(...k === 'stins' ? [] : [k]); if (G.sist() !== k) bad.push('BAD wrong one ' + k + G.sist()); const U = who(); for (const n in U) { const a = ask(U[n]), b = ask(U[n]), c = ask(U[n]); if (!ALL[k].includes(a)) bad.push(`BAD ${n} silent about ${k}: ${a}`); if (ALL[k].includes(b)) bad.push(`BAD ${n} twice ${k}`); if (ALL[k].includes(c) === (n === 'gote')) bad.push(`BAD ${n} third ${k}`); } if (ALL[k].includes(ask(kund.use))) bad.push('BAD a customer knows'); }
  if (shops !== 24) bad.push('BAD the hatch ' + shops);
  const quiet = name => { const U = who(); for (const n in U) for (let i = 0; i < 2; i++) { const a = ask(U[n]); if (Object.values(ALL).some(l => l.includes(a))) bad.push(`BAD ${n} ${name}: ${a}`); } };
  fresh('polis', 'galt'); quiet('two left'); fresh(); G.S.q.win = 1; quiet('all over'); fresh('ra'); G.hunt = { list: ['polis'], i: 0, wait: 9, e: null, loop: true, won: 0 }; quiet('hunt'); G.hunt = null;
  // woken again, all but one beaten
  fresh('galt'); G.S.q.win = 1; G.S.q.igen = 2; if (!ALL.galt.includes(ask(staff.use))) bad.push('BAD second time round');
  // for real: the box on the screen, and the hatch opens afterwards
  G.ui.talk = talk; G.ui.shop = shop; fresh('chef'); at(/Göte/).fn(); G.render?.(1 / 60); o.real = [G.mode, document.querySelector('#talk p').dataset.line]; for (let i = 0; i < 12 && !document.querySelector('#talk.shop'); i++) { for (let j = 0; j < 90; j++) G.step(1 / 60); G.ui.key('Space'); } if (!document.querySelector('#talk.shop')) bad.push('BAD the hatch stays shut'); G.ui.closeTalk();
  G.with = null; G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
