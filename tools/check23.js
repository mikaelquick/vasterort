// In-page check of the way up from a dodge (no shaking), the levels of picture, what is drawn far away and the numbers for fps.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], $ = q => document.querySelector(q); G.manual = true; while (G.mode === 'talk') G.ui.key('Escape');
  const dodge = (ev, key) => {
    G.begin(false); G.S.q.met = 1; P.p.set(-40, 0, 40); G.stream(true); for (const e of G.enemies) e.p.set(9000, 0, 9000); for (let i = 0; i < 30; i++) G.step(1 / 60);
    const e = G.spawn('gast', P.p.x + Math.sin(P.yaw + Math.PI) * 1.5, P.p.z + Math.cos(P.yaw + Math.PI) * 1.5, { raw: 1 }); e.st = 'chase'; e.last = P.p.clone(); if (ev < 3) for (let n = 0; n < 400 && e.st !== 'swing' && !(e.st === 'wind' && e.wind - e.t < .09); n++) { P.hp = 12; e.see = true; G.step(1 / 60); } else e.p.set(9000, 0, 9000);
    const was = P.how; if (key) G.keys[key] = true; P.ev0 = (ev + 2) % 3; const rnd = Math.random; Math.random = () => .9; G.press('roll'); Math.random = rnd; const T = []; for (let i = 0; i < 80; i++) { G.step(1 / 60); T.push(P.r.body.position.y); } G.keys = {}; e.p.set(9000, 0, 9000);
    let turns = 0, way = 0, jerk = 0, at = 0; for (let i = 2; i < T.length; i++) { const d = T[i] - T[i - 1]; { const j = Math.abs(d - T[i - 1] + T[i - 2]); if (i > 8 && j > jerk) { jerk = j; at = i; } } if (Math.abs(d) > .004 && !key) { if (way && Math.sign(d) !== way) turns++; way = Math.sign(d); } } const rolled = key && P.r && !(P.leap > 0) && P.how === was; const s = `${rolled ? 'roll' : P.how} ${P.ev} ${key || 'still'} turns ${turns} jerk ${jerk.toFixed(3)}@${at} low ${Math.min(...T).toFixed(2)}`; if (turns > 3 || jerk > .06) bad.push('BAD shakes: ' + s); return s;
  };
  o.dodge = [[0], [1], [2], [3], [0, 'KeyD'], [1, 'KeyW'], [2, 'KeyA']].map(a => dodge(...a));
  G.begin(false); P.p.set(-40, 0, 40); const seen = () => G.W.small.filter(s => s.m.visible).length, set = v => { const e = $('#gfx'); e.value = v; e.onchange({ target: e }); for (let i = 0; i < 20; i++) G.step(1 / 60); G.render(1 / 60); return seen(); };
  o.small = [3, 2, 1].map(set); if (!(o.small[0] > o.small[1] && o.small[1] > o.small[2])) bad.push('BAD details ' + o.small); o.of = G.W.small.length; if (G.level !== 1 || JSON.parse(localStorage['vasterort-val']).gfx !== 1) bad.push('BAD level is not kept'); set(0); if (G.level !== 3) bad.push('BAD auto starts at ' + G.level);
  const f = $('#fps'), h0 = f.hidden; $('#fpsb').click(); if (f.hidden === h0) bad.push('BAD fps button'); if (JSON.parse(localStorage['vasterort-val']).fps !== (h0 ? 1 : 0)) bad.push('BAD fps is not kept'); $('#fpsb').click();
  G.begin(false); G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
