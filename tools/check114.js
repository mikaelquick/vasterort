// In-page check of what Gunilla and Amina say the first time: the whole story to somebody new, and nothing of it to somebody who comes to them with a boss already beaten.
(() => {
  const G = __blod, o = {}, bad = o.bad = [], talk = G.ui.talk; G.manual = true; G.films = false; G.hunt = null; let got = null; G.ui.talk = (n, l, d) => { got = l.map(q => Array.isArray(q) ? q[1] : q); d?.(); };
  const t = G.inter.find(i => i.label === 'Prata med Gunilla och Amina'), PLOT = /bomb|bossar|Polisen|Skogsrået|Chefen|redan tagit|Alla sju/;
  const ask = q => { G.begin(false); got = null; Object.assign(G.S.q, q); t.fn(); return got || []; };
  o.ny = ask({}); if (!o.ny.some(l => PLOT.test(l)) || o.ny.length < 8) bad.push('BAD a new player is told nothing'); if (!G.S.q.met) bad.push('BAD not met');
  for (const k of ['polis', 'ra', 'chef', 'vagnvakt', 'styrelsen', 'grannfru']) { const l = o[k] = ask({ [k]: 1 }); if (!l.length || l.length > 4) bad.push('BAD long ' + k + ' ' + l.length); if (l.some(s => PLOT.test(s))) bad.push('BAD the story again ' + k); if (!l.some(s => /Sparat/.test(s))) bad.push('BAD does not say it is saved ' + k); if (!G.S.q.met) bad.push('BAD not met ' + k); }
  G.ui.talk = talk; G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
