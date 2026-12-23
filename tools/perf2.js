// In-page frame profile: walks through the metro station and both platforms, and names what the slow frames did.
(async () => {
  const G = __blod, P = G.P, gl = G.ren.getContext(), px = new Uint8Array(4); G.manual = true; G.begin(false);
  const pass = async (a, b, sp) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = L / sp * 60 | 0, R = []; let live = new Set(G.enemies), shop = !!G.shop3d, prog = G.ren.info.programs.length;
    for (let i = 0; i < n; i++) { P.inv = 9; P.hp = 12; P.dead = 0; P.p.x = a[0] + (b[0] - a[0]) * i / n; P.p.z = a[1] + (b[1] - a[1]) * i / n; P.yaw = Math.atan2(a[0] - b[0], a[1] - b[1]) + Math.sin(i * .02) * .8; const t0 = performance.now(); G.step(1 / 60); const t1 = performance.now(); G.render(1 / 60); G.ui.draw(1 / 60); const t2 = performance.now(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const t3 = performance.now();
      const add = G.enemies.filter(e => !live.has(e)).length; live = new Set(G.enemies); const pr = G.ren.info.programs.length; R.push({ i, step: t1 - t0, render: t2 - t1, gpu: t3 - t2, all: t3 - t0, add, shop: !!G.shop3d !== shop, prog: pr - prog }); shop = !!G.shop3d; prog = pr; if (i % 10 === 0) await new Promise(r => setTimeout(r, 0)); }
    const s = R.map(r => r.all).sort((x, y) => x - y), f = q => +q.toFixed(1); return { n, med: f(s[n >> 1]), p95: f(s[n * .95 | 0]), p99: f(s[n * .99 | 0]), over12: s.filter(x => x > 12).length, worst: R.sort((x, y) => y.all - x.all).slice(0, 3).map(r => `#${r.i} ${f(r.all)}ms step ${f(r.step)} render ${f(r.render)} gpu ${f(r.gpu)} +${r.add}${r.shop ? ' SHOP' : ''}${r.prog ? ' SHADER' + r.prog : ''}`) }; };
  const T = G.trenchWorld, o = {}, go = async (k, a, b, sp, y) => { if (y !== undefined) P.p.y = y; o[k] = await pass(T(...a), T(...b), sp); o[k].y = +P.p.y.toFixed(1); }; G.openGate(); P.v.set(0, 0, 0);
  await go('hall', [-40, 0], [16, 0], 5, 0); await go('stairs', [-1, 6.2], [14, 6.2], 4, 0); await go('hasselby', [14, 6], [142, 6], 8); await go('farsta', [142, -6], [14, -6], 8, -4.6); await go('up', [14, -6.2], [-1, -6.2], 4);
  G.manual = false; return JSON.stringify(o);
})()
