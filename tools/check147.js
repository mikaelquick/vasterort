// In-page check of parkhojd.js: Solursparken lies as low as Lantmäteriet says, it is uphill all the way from Soluret to the tunnel, you can walk it both ways, the dead come after you there, and nobody down there is taken for being under the ground
(async () => {
  const G = __blod, P = G.P, o = {}, bad = o.bad = [], y = (x, z) => G.groundY(x, z, -7), T = (t, s = 0) => [25.5 + .7334 * t + .6798 * s, -62.6 - .6798 * t + .7334 * s]; G.manual = true; G.films = false;
  const ny = (x, z) => { G.begin(false); G.S.q.met = 1; G.keys = {}; for (const e of G.enemies) e.p.set(9000, 0, 9000); P.p.set(x, y(x, z), z); P.v.set(0, 0, 0); };
  // measured heights over the square: Soluret, the pond, the mouth, under the street
  for (const [k, x, z, m] of [['solur', 157, -231.9, -6.8], ['damm', 109.7, -157, -4.6], ['mynning', ...T(108), -4.9], ['gatan', ...T(55), -3.7], ['torget', -36, 20, 0]]) { const h = y(x, z); o[k] = +h.toFixed(1); if (Math.abs(h - m) > .5) bad.push('BAD height ' + k + ' ' + h); }
  let last = -99, dip = 0; for (let t = 215; t > 45; t--) { const h = y(...T(t)); dip = Math.max(dip, last - h); last = Math.max(last, h); } o.dip = +dip.toFixed(2); if (dip > .3) bad.push('BAD goes down on the way up ' + dip);
  // on foot, there and back, along the middle of the walk
  const walk = (a, b) => { ny(...T(a)); let n = 0, off = 0; const s = Math.sign(b - a); for (; n < 6000; n++) { const t = (P.p.x - 25.5) * .7334 - (P.p.z + 62.6) * .6798, l = (P.p.x - 25.5) * .6798 + (P.p.z + 62.6) * .7334; if ((b - t) * s < 1) break; const q = T(t + s * 5, l * .5); P.yaw = Math.atan2(-(q[0] - P.p.x), -(q[1] - P.p.z)); G.keys = { KeyW: 1 }; P.hp = 12; for (const e of G.enemies) e.p.set(9000, 0, 9000); G.step(1 / 60); off = Math.max(off, Math.abs(P.p.y - G.groundY(P.p.x, P.p.z, P.p.y))); } G.keys = {}; if (n >= 6000) bad.push('BAD stuck ' + [a, b, P.p.x.toFixed(), P.p.z.toFixed()]); if (off > .6) bad.push('BAD off the ground ' + off); return [(n / 60).toFixed(1), off.toFixed(2)].join(' '); };
  o.upp = walk(180, 48); o.ner = walk(48, 180);
  // one of the dead twelve metres away on the meadow comes and stands on the grass, and the walls around you are those above the ground
  ny(140, -190); { const e = G.spawn('gast', 140, -178, { raw: 1 }); e.det = 1; e.st = 'chase'; e.last = P.p.clone(); let n = 0, off = 0; for (; n < 900 && e.p.distanceTo(P.p) > 2.4; n++) { P.hp = 12; P.p.set(140, y(140, -190), -190); for (const q of G.enemies) if (q !== e) q.p.set(9000, 0, 9000); G.step(1 / 60); off = Math.max(off, Math.abs(e.p.y - y(e.p.x, e.p.z))); } o.dod = [(n / 60).toFixed(1), off.toFixed(2)].join(' '); if (n >= 900 || off > .5) bad.push('BAD the dead ' + o.dod); }
  G.begin(false); G.films = undefined; G.manual = false; localStorage.clear(); return JSON.stringify(o);
})()
