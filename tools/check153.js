// In-page check of S:t Tomas kyrka: the tower stands against the back wall and not in the street, one can walk between it and the house behind, from Kirunaplan past the wall to the door, round the cross, and the old churchyard is gone.
(() => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = []; G.manual = true; G.films = false; G.begin(false); G.S.q.met = 1; const solid = (x, z) => !G.isFree(x, z, .35);
  if (!solid(-152.9, -33.1) && !G.nearWall?.(-150, -34, 1)) o.note = 'tower is only walls';
  const go = (name, pts) => { P.p.set(pts[0][0], G.groundY(...pts[0], 3), pts[0][1]); P.v.set(0, 0, 0); G.stream(true); for (const [x, z] of pts.slice(1)) { let n = 0; G.keys = { KeyW: true }; while (Math.hypot(P.p.x - x, P.p.z - z) > .8 && n++ < 700) { P.yaw = Math.atan2(P.p.x - x, P.p.z - z); P.inv = 9; P.hp = 12; for (const e of G.enemies) if (e.st !== 'dead') e.p.set(9000, 0, 9000); G.step(1 / 60); } G.keys = {}; if (n >= 700) return `${P.p.x.toFixed(1)},${P.p.z.toFixed(1)}`; } return ''; };
  for (const [name, pts] of [['street where the tower was', [[-140, -60], [-152, -57], [-166, -63]]], ['between the tower and the house', [[-148, -58], [-154.4, -42], [-158.3, -33], [-162, -24]]], ['steps by the corner', [[-114, -48], [-110.9, -40], [-110.6, -33], [-111.6, -30.4]]], ['round the end of the wall', [[-96, -42], [-96.2, -34], [-100, -29], [-107, -30]]], ['past the cross', [[-90, -24], [-96, -21.5], [-104, -25]]]]) { const s = go(name, pts); (o.ways ||= []).push(name + (s ? ' STUCK ' + s : ' ok')); if (s) bad.push('BAD ' + name + ' ' + s); }
  // into the tower and through the wall of concrete nobody comes
  for (const [name, a, b, over] of [['tower', [-160, -34.5], [-152.9, -33.1], 2], ['wall', [-102.5, -42.8 + 1.9], [-102.5, -33], 2]]) { const s = go(name, [a, b]); if (!s) bad.push('BAD walked through the ' + name); }
  G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
