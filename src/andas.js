// While the game is loading there is a great deal to do, and all of it stands in the way of the browser: when it has got no answer for some seconds it says that the page has hung. So the work is cut in pieces with a breath between them.
// Not a timer: they stand nearly still in a tab nobody looks at.
let last = 0;
export async function andas(name) {
  if (name) performance.mark(name); if (performance.now() - last < 400) return; /* not oftener: every breath costs the browser some time of its own, and with forty of them a second the loading took twice as long */
  await new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); }); last = performance.now();
}
const vila = ms => new Promise(r => setTimeout(r, ms));
// until the card has done all it was asked for, without standing still meanwhile
export async function kortet(gl) { const s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); if (!s) return; gl.flush(); const t = performance.now(); await andas(); while (gl.getSyncParameter(s, gl.SYNC_STATUS) !== gl.SIGNALED && performance.now() - t < 30000 && !gl.isContextLost()) await vila(4); gl.deleteSync(s); }
// Every program is ordered at once, and the card makes them side by side. Asked for one at a time, as they were needed, they took twenty seconds the first time anybody came here
export async function programmen(ren) { const t = performance.now(); while (ren.info.programs.some(p => !p.isReady()) && performance.now() - t < 60000 && !ren.getContext().isContextLost()) await vila(20); performance.mark('program'); }
// everything drawn once, some of it at a time, so that nothing is new to the card when the game is going. n: how many in each picture
export async function rita(ren, scene, draw, n) {
  const all = []; scene.traverse(o => { if (o.isMesh || o.isPoints || o.isLine || o.isSprite) all.push([o, o.layers.mask]); }); for (const [o] of all) o.layers.mask = 0;
  for (let i = 0; i < all.length; i += n) { const l = all.slice(i, i + n); for (const [o, m] of l) o.layers.mask = m; draw(); for (const [o] of l) o.layers.mask = 0; await kortet(ren.getContext()); } for (const [o, m] of all) o.layers.mask = m;
}
