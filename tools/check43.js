// In-page check that the task is yours from the start: saved and marked without talking to anybody, and that the two on the square still make sense whenever you come to them.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], $ = s => document.querySelector(s), KEY = 'blod-i-vasterort', ok = (c, t) => c || bad.push('BAD ' + t), saved = () => JSON.parse(localStorage.getItem(KEY)); G.manual = true; G.films = 0; localStorage.removeItem(KEY); G.hunt = null;
  const step = n => { for (let i = 0; i < n; i++) { P.inv = 9; P.hp = 12; G.step(1 / 60); G.ui.draw(1 / 60); } }, marks = () => G.objective()[1].map(m => m.k || m.t).join(), host = () => G.inter.find(i => i.label === 'Prata med Gunilla och Amina');
  const talk = () => { step(5); host().fn(); const l = []; let n = 0; while (G.mode === 'talk' && n++ < 60) { l.push($('#talk p').dataset.line); G.ui.key('Escape'); if (G.mode === 'talk') { G.ui.key('Space'); G.ui.key('Space'); } } return l.join(' | '); };
  // the button itself
  $('#new').click(); ok(G.mode === 'play', 'does not start'); ok(saved()?.S, 'not saved at the start'); ok(!G.S.q.met, 'met too early'); o.start = [G.objective()[0], marks()]; ok(marks() === 'polis,ra,chef', 'no task: ' + marks()); step(30);
  // carried on without ever having talked: the same task
  G.S.kr = 7; G.save(); G.begin(true); ok(G.S.kr === 7 && marks() === 'polis,ra,chef' && !G.S.q.met, 'lost when carried on');
  // one click on a new game must not eat the old one
  $('#new').click(); ok(saved().S.kr === 7 && $('#new').textContent !== 'Nytt spel', 'the old game went without asking'); $('#new').click(); ok(saved().S.kr === 0, 'second click does nothing');
  const set = q => { G.begin(false); Object.assign(G.S.q, q); G.S.totem = 0; };
  set({}); o.first = talk(); ok(/Och jag ska ta dem/.test(o.first) || G.S.q.met, 'no hello'); ok(G.S.q.met && saved().S.q.met, 'hello not saved');
  set({ polis: 1 }); ok(marks() === 'ra,chef', 'marks with one down ' + marks()); o.one = talk(); ok(G.S.q.met, 'no hello with one down');
  set({ polis: 1, ra: 1, chef: 1 }); ok(marks() === 'Gunilla och Amina,Spärrvakten', 'not sent back'); o.all = talk(); ok(G.S.q.met && G.S.q.boss, 'the last boss does not come'); 
  // the ticket: not before the third one falls, whichever it is; then the guard opens
  const guard = () => { const l = []; let n = 0; G.inter.find(i => i.label === 'Tala med spärrvakten').fn(); while (G.mode === 'talk' && n++ < 60) { l.push($('#talk p').dataset.line); G.ui.key('Space'); G.ui.key('Space'); } return l.join(' | '); };
  const slay = k => { P.p.set(-36, 0, 14); const e = G.spawn(k, -30, 14, { raw: 1 }); let n = 0; while (e.st !== 'dead' && n++ < 200) { G.hurtE(e, 40, P.p); G.step(1 / 60); } ok(e.st === 'dead', 'will not die ' + k); };
  for (const l of [['polis', 'ra'], ['ra', 'polis']]) { set({ chef: 1 }); slay(l[0]); ok(!G.S.q.punch, 'ticket too early'); o.no = guard(); ok(!G.S.q.gate, 'let in without a ticket'); slay(l[1]); ok(G.S.q.punch && saved().S.q.punch, 'no ticket from ' + l[1]); o.yes = guard(); ok(G.S.q.gate, 'the gate stays shut'); }
  set({ polis: 1, ra: 1, chef: 1 }); G.save(); G.begin(true); ok(G.S.q.punch, 'an old save has no ticket');
  G.begin(false); G.hunt = null; G.manual = false; localStorage.removeItem(KEY); return JSON.stringify(o);
})()
