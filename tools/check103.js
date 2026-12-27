// In-page check of the yard at Vittangiplan (level, the wall stops you both below and on top) and of the pill: what he holds is on his back first and the hand never goes into his body.
(() => {
  const G = __blod, P = G.P, o = {}, bad = []; G.manual = true; G.films = false; G.begin(false); G.S.q.met = 1; while (G.mode === 'talk') G.ui.key('Escape'); const V = P.p.constructor, clear = () => { for (const e of G.enemies) if (e.st !== 'dead') e.p.set(9000, 0, 9000); };
  const y = [[-60, 71], [-63, 72], [-66, 72.5], [-65, 75]].map(q => +G.groundY(...q, 9).toFixed(1)), up = [[-71, 73], [-69, 78], [-72, 66]].map(q => +G.groundY(...q, 9).toFixed(1)); o.yard = y; o.up = up; if (Math.max(...y) > 1.4) bad.push('BAD yard slopes ' + y); if (Math.min(...up) < 4.8) bad.push('BAD shelf is low ' + up);
  const walk = (x, z, dx, dz, s = 4) => { clear(); P.p.set(x, G.groundY(x, z, 9), z); P.v.set(0, 0, 0); P.yaw = Math.atan2(-dx, -dz); G.keys = { KeyW: true }; for (let i = 0; i < s * 60; i++) { clear(); P.hp = G.S.hpMax; P.yaw = Math.atan2(-dx, -dz); G.step(1 / 60); } G.keys = {}; return [P.p.x, P.p.z, P.p.y].map(v => +v.toFixed(1)); };
  o.below = walk(-60, 73, -1, .15); if (o.below[2] > 2) bad.push('BAD up through the wall ' + o.below); o.top = walk(-72, 79, 1, -.35); if (o.top[2] < 3.5) bad.push('BAD down through the railing ' + o.top); o.walls = walk(-60, 80, 0, -1); if (o.walls[1] > 74) bad.push('BAD cannot cross the yard ' + o.walls);
  for (const [k, set] of [['bat', () => { P.eq = 'bat'; }], ['gun', () => G.equip('revolver')], ['walking', () => { P.eq = 'bat'; G.keys.KeyW = true; }]]) {
    G.begin(false); G.S.q.met = 1; G.S.q.revolver = 1; G.keys = {}; P.p.set(128, 0, -206); P.v.set(0, 0, 0); P.eat = 0; set(); for (let i = 0; i < 40; i++) { clear(); G.step(1 / 60); } P.hp = 3; G.S.korv = 2; G.press('heal'); let n = 0, inside = 0, held = 0, t = 0, at = 0, back = 0;
    for (; t < 150; t++) { clear(); G.step(1 / 60); if (!at && P.hp > 3) at = t; if (!P.eat) { if (n && P.w.bat.visible) { back = t; break; } continue; } P.r.root.updateMatrixWorld(true); const q = P.r.torso.worldToLocal(P.r.handL.getWorldPosition(new V())); n++; if (P.lh.pill.visible && P.w.bat.visible) held++; if (P.eat > .1 && P.eat < .6 && Math.abs(q.x) < .2 && q.y > 0 && q.y < .55 && Math.abs(q.z) < .11) inside++; }
    G.keys = {}; o[k] = { helps: (at / 60).toFixed(2), again: (back / 60).toFixed(2), inside, held }; if (inside || held || !at || at > 60 || !back) bad.push('BAD pill ' + k + ' ' + JSON.stringify(o[k]));
  }
  localStorage.clear(); return JSON.stringify({ bad, ...o });
})()
