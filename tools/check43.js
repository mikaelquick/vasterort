// In-page check that the task is yours from the start: saved and marked without talking to anybody, and that the two on the square still make sense whenever you come to them.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], $ = s => document.querySelector(s), KEY = 'blod-i-vasterort', ok = (c, t) => c || bad.push('BAD ' + t), saved = () => JSON.parse(localStorage.getItem(KEY)); G.manual = true; G.films = 0; localStorage.removeItem(KEY); G.hunt = null;
  const step = n => { for (let i = 0; i < n; i++) { P.inv = 9; P.hp = 12; G.step(1 / 60); G.ui.draw(1 / 60); } }, marks = () => G.objective()[1].map(m => m.k || m.t).join(), host = () => G.inter.find(i => i.label === 'Prata med Gunilla och Amina');
  const talk = () => { step(5); host().fn(); const l = []; let n = 0; while (G.mode === 'talk' && n++ < 60) { l.push($('#talk p').dataset.line); G.ui.key('Escape'); if (G.mode === 'talk') { G.ui.key('Space'); G.ui.key('Space'); } } return l.join(' | '); };
  // the button itself
  const me = () => $('#vem [data-v]').click(); $('#new').click(); ok(G.mode !== 'play' || $('#vem').classList.contains('on'), 'does not ask who you are'); me(); ok(G.mode === 'play', 'does not start'); ok(saved()?.S, 'not saved at the start'); ok(!G.S.q.met, 'met too early'); o.start = [G.objective()[0], marks()]; ok(marks() === 'polis,ra,chef', 'no task: ' + marks()); step(30);
  // carried on without ever having talked: the same task
  G.S.kr = 7; G.save(); G.begin(true); ok(G.S.kr === 7 && marks() === 'polis,ra,chef' && !G.S.q.met, 'lost when carried on');
  // one click on a new game must not eat the old one
  $('#new').click(); ok(saved().S.kr === 7 && $('#new').textContent !== 'Nytt spel', 'the old game went without asking'); $('#new').click(); ok(saved().S.kr === 7, 'gone before you have chosen'); $('#vem').classList.remove('tagen'); me(); ok(saved().S.kr === 0, 'second click does nothing');
  const set = q => { G.begin(false); Object.assign(G.S.q, q); G.S.totem = 0; };
  set({}); o.first = talk(); ok(/Och jag ska ta dem/.test(o.first) || G.S.q.met, 'no hello'); ok(G.S.q.met && saved().S.q.met, 'hello not saved');
  set({ polis: 1 }); ok(marks() === 'ra,chef', 'marks with one down ' + marks()); o.one = talk(); ok(G.S.q.met, 'no hello with one down');
  set({ polis: 1, ra: 1, chef: 1 }); ok(marks() === 'Gunilla och Amina', 'not sent back'); o.all = talk(); ok(G.S.q.met && G.S.q.boss, 'the last boss does not come'); 
  const guard = () => { const l = []; let n = 0; G.inter.find(i => i.label === 'Tala med spärrvakten').fn(); while (G.mode === 'talk' && n++ < 60) { l.push($('#talk p').dataset.line); G.ui.key('Space'); G.ui.key('Space'); } return l.join(' | '); };
  // the metro is open from the very start: the guard waves you through, and an old save that still had the gate shut works too
  set({}); o.guard = guard(); ok(G.S.q.vakt && saved().S.q.vakt, 'the guard says nothing'); { const at = (t, s) => { const [x, z] = G.trenchWorld(t, s); return [x, z]; }; for (const l of [[[-9, 0], [-7.6, -5.7], [-4.5, -5.7], [-1, -6.2], [12, -6.2]], [[-9, 0], [-5.4, 3.9], [-2.6, 6.4], [-.6, 6.2], [12, 6.2]]]) { const [x0, z0] = at(...l[0]); G.P.p.set(x0, 0, z0); for (const q of l) { const [x, z] = at(...q); let n = 0; for (; n < 900 && Math.hypot(G.P.p.x - x, G.P.p.z - z) > .4; n++) { G.P.inv = 9; for (const e of G.enemies) e.p.set(9000, 0, 9000); G.P.yaw = Math.atan2(G.P.p.x - x, G.P.p.z - z); G.keys.KeyW = true; G.step(1 / 60); } G.keys.KeyW = false; ok(n < 900, 'stuck on the way down at ' + q); } ok(G.P.p.y < -4, 'not down: ' + G.P.p.y); } }
  G.begin(false); G.hunt = null; G.manual = false; localStorage.removeItem(KEY); return JSON.stringify(o);
})()
