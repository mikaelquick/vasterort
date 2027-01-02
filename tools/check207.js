// In-page check of the loading: the bar reaches the end with a word for what is being done, and the other levels of graphics are made when they are asked for (nivaer.js), one program at a time, without a jolt and with nobody moved there before they are ready.
(async () => {
  const G = __blod, o = {}, bad = o.bad = [], $ = q => document.querySelector(q), set = { ...G.set }, keep = G.keep, wait = ms => new Promise(r => setTimeout(r, ms)); G.keep = () => { }; G.begin(false); G.S.q.met = 1;
  o.bar = [$('#load .mat').getAttribute('aria-valuenow'), $('#load .vad').textContent]; if (+o.bar[0] !== 100 || !o.bar[1]) bad.push('BAD bar ' + o.bar); if (G.ren.info.programs.some(p => !p.isReady())) bad.push('BAD a program is not ready');
  const t0 = performance.now(), from = G.level, now = async l => { G.manual = false; G.set.gfx = l; G.setLevel(); const at = G.level, due = G.waiting(); let n = 0; G.manual = false; for (; G.level !== l && performance.now() - t0 < 30000; n++) { G.render(1 / 60); if (G.level === l && G.rest()[l - 1]) bad.push('BAD moved before it was ready'); if (n % 4 === 0) await wait(1); } if (due && at === l) bad.push('BAD at once'); if (G.level !== l) bad.push('BAD never gets level ' + l); return n; };
  o.pictures = []; for (const l of [1, 2, from]) o.pictures.push(await now(l)); o.rest = G.rest(); if (o.rest[0] || o.rest[1]) bad.push('BAD left ' + o.rest);
  // everything is there now: drawn at each level, nothing new is made
  const made = G.ren.info.programs.length; for (const l of [1, 2, 3, from]) { G.set.gfx = l; G.setLevel(); G.step(1 / 60); G.render(1 / 60); G.render(1 / 60); } o.programs = [made, G.ren.info.programs.length]; if (from === 3 && o.programs[1] !== made) bad.push('BAD new programs in the game ' + o.programs);
  // he changes his mind before it is there
  Object.assign(G.set, set); G.keep = keep; G.level = 0; G.setLevel(); if (G.waiting()) bad.push('BAD still waits'); G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
