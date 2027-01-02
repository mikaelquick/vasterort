// While the game is loading there is a great deal to do, and all of it stands in the way of the browser: when it has got no answer for some seconds it says that the page has hung. So the work is cut in pieces with a breath between them.
// Not a timer: they stand nearly still in a tab nobody looks at.
let last = 0;
// How far it has come, and what is being done just now. In the order it happens, each with how much is done when it is reached. Only transform is moved, so it glides on by itself while the town is being built
const VAG = { himmel: [.07, 'Bygger hus i Vällingby'], hus: [.15, 'Lägger gatsten, en i taget'], v418: [.21, 'Rullar ut asfalten'], metro: [.3, 'Gräver tunnelbanan'], Are: [.35, 'Sätter upp skyltar'], mat: [.43, 'Lutar backarna lagom mycket'], raise: [.52, 'Planterar träd'], stad: [.58, 'Putsar räckena'], racken: [.62, 'Parkerar bilarna fel'], fiender: [.64, 'Fyller hyllorna på Coop'], packat: [.67, 'Väcker zombierna'], figurer: [.7, 'Slipar yxorna'], kropp: [.74, 'Blandar färgerna'] };
const $ = q => document.querySelector(q); let far = 0;
export function framsteg(k, text) { const b = $('#load .mat'); if (!b) return; far = Math.max(far, k); b.style.setProperty('--k', far); b.setAttribute('aria-valuenow', Math.round(far * 100)); const p = $('#load .vad'); if (text && p.textContent !== text) p.textContent = text; }
export async function andas(name) {
  if (name) { performance.mark(name); const q = VAG[name]; if (q) framsteg(...q); } if (performance.now() - last < 400) return; /* not oftener: every breath costs the browser some time of its own, and with forty of them a second the loading took twice as long */
  await new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); }); last = performance.now();
}
const vila = ms => new Promise(r => setTimeout(r, ms));
// until the card has done all it was asked for, without standing still meanwhile
export async function kortet(gl) { const s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); if (!s) return; gl.flush(); const t = performance.now(); await andas(); while (gl.getSyncParameter(s, gl.SYNC_STATUS) !== gl.SIGNALED && performance.now() - t < 30000 && !gl.isContextLost()) await vila(4); gl.deleteSync(s); }
// Every program is ordered at once, and the card makes them side by side. Asked for one at a time, as they were needed, they took twenty seconds the first time anybody came here
export async function programmen(ren) { const t = performance.now(), all = [...ren.info.programs]; let left = all; while ((left = left.filter(p => !p.isReady())).length && performance.now() - t < 60000 && !ren.getContext().isContextLost()) { framsteg(.78 + .14 * (1 - left.length / all.length), performance.now() - t > 2500 ? 'Blandar färgerna. Första gången tar det lite längre' : 0); await vila(50); } framsteg(.92, 'Sopar torget'); performance.mark('program'); }
// everything drawn once, some of it at a time, so that nothing is new to the card when the game is going. n: how many in each picture
export async function rita(ren, scene, draw, n) {
  const all = []; scene.traverse(o => { if (o.isMesh || o.isPoints || o.isLine || o.isSprite) all.push([o, o.layers.mask]); }); for (const [o] of all) o.layers.mask = 0;
  for (let i = 0; i < all.length; i += n) { const l = all.slice(i, i + n); for (const [o, m] of l) o.layers.mask = m; draw(); for (const [o] of l) o.layers.mask = 0; await kortet(ren.getContext()); framsteg(.92 + .08 * Math.min(1, (i + n) / all.length)); } for (const [o, m] of all) o.layers.mask = m;
}
