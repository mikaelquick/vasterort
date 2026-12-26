// Solursgränd: both lanes and the drives can be walked end to end, the doors of the tall houses are free, and nobody stands inside anything. And on a phone only the hero is built, not the game
(async () => {
  const G = __blod, bad = [], o = {}, W = (u, v) => G.garWorld(u, v), ok = (u, v) => G.walk(...W(u, v)); G.manual = true;
  const lane = (n, u0, u1, v0, v1) => { let stuck = 0; for (let u = u0; u <= u1; u += .5) { let free = false; for (let v = v0; v <= v1; v += .4) if (ok(u, v)) free = true; if (!free) stuck++; } o[n] = stuck; if (stuck) bad.push('BAD ' + n + ' shut in ' + stuck); };
  lane('house', 1, 101, 18.4, 22); lane('towers', 5, 99, 38, 41.4); lane('out', 1.5, 12.5, -4, 4); lane('in', 89.5, 101, -4, 4);
  for (const R of G.ROOMS.filter(r => [14051, 63916, 63917].includes(r.b))) { const [x, z] = G.roomWorld(R, 0, -1.6); if (!G.walk(x, z)) bad.push('BAD door ' + R.b); }
  for (const e of G.enemies) if (e.st !== 'dead' && e.p.y > -1 && e.p.y < 1) { const [a, b] = [e.p.x - 81.2, e.p.z + 99.4], u = a * .68 + b * .7332, v = a * .7332 - b * .68; if (u > 0 && u < 102 && v > 14.4 && v < 48 && !G.walk(e.p.x, e.p.z)) bad.push('BAD somebody inside something ' + [u, v].map(n => n.toFixed(1))); }
  const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;left:0;top:0;width:390px;height:760px;opacity:.01;pointer-events:none'; f.src = '/?mobil'; document.body.append(f); await new Promise(r => f.onload = r); await new Promise(r => setTimeout(r, 1500));
  const w = f.contentWindow, d = f.contentDocument, m = d.querySelector('#phone'); if (!m) bad.push('BAD no page for phones'); else { if (w.__blod) bad.push('BAD the game starts on a phone'); if (!/dator/.test(m.textContent)) bad.push('BAD does not say computer'); if (m.scrollWidth > m.clientWidth) bad.push('BAD wider than the phone'); if (!w.__phone?.ren.info.render.triangles) bad.push('BAD no hero'); m.querySelector('.who').click(); if (m.querySelector('.say').hidden) bad.push('BAD he says nothing'); o.hero = w.__phone?.ren.info.render.triangles; }
  f.remove(); G.manual = false; return JSON.stringify({ bad: bad.slice(0, 8), n: bad.length, ...o });
})()
