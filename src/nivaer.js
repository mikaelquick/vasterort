// The three levels of graphics have different numbers of lamps, and so programs of their own for the graphics card: some eighty each. The first time anybody comes here the card makes them from nothing, and that is most of the loading.
// So only the level he is going to play with is made then. The card stands still for a moment for every program it makes, so the others are made one at a time, and only when he needs them: nobody is moved to a level that is not ready (G.setLevel), and until then only the lines are fewer (takt.js).
// Whoever has been here before has them in the browser already. That is tried on the start page, and if it goes fast the rest are taken at once.
import { G } from './game.js';
const LAMPS = [0, 2, 3, 5], next = [0, 0, 0, 0], fresh = [[], [], [], []]; let few = null, tools = null, want = 0, odd = 0, asked = 0, slow = 0; // next: how many kinds of the level are ordered, fresh: programs on their way
// one of each kind is enough to order by: what three.js looks at is the material and a few things about the mesh. There are thousands of them in the town and some hundred kinds
function kinds(scene) {
  const T = new Map(); scene.traverse(o => { if (!(o.isMesh || o.isPoints || o.isLine || o.isSprite) || !o.material) return; const A = o.geometry?.attributes || {}, M = o.geometry?.morphAttributes || {}, k = [o.material].flat().map(m => m.id) + ':' + [o.type, !!o.isInstancedMesh, !!o.instanceColor, !!o.morphTexture, !!o.isSkinnedMesh, !!o.receiveShadow, A.color?.itemSize, ...['tangent', 'normal', 'uv', 'uv1', 'uv2', 'uv3'].map(q => q in A), M.position?.length, !!M.normal, !!M.color]; if (!T.has(k)) T.set(k, o); }); return [...T.values()];
}
// orders the next kinds of level l: all of them, or until something new has been asked for
function order(l, all) {
  const [ren, scene, cam, lights, rt] = tools, was = lights.map(q => q.visible), to = ren.getRenderTarget(), n = ren.info.programs.length; lights.forEach((q, i) => q.visible = i < LAMPS[l]); ren.setRenderTarget(rt());
  do { const some = all ? few : few.slice(next[l], next[l] + 12); next[l] = all ? few.length : Math.min(few.length, next[l] + 12); ren.compile({ traverse: f => some.forEach(f), traverseVisible() { } }, cam, scene); } while (next[l] < few.length && ren.info.programs.length === n);
  ren.setRenderTarget(to); lights.forEach((q, i) => q.visible = was[i]); fresh[l].push(...ren.info.programs.slice(n));
}
// while the game is loading: the level it begins with
export function first(l, ...all) { tools = all; few = kinds(all[1]); order(l, true); fresh[l] = []; }
const there = l => !few || (next[l] === few.length && !fresh[l].length);
// may he have it? If not he gets it as soon as it is there
export const ready = l => { want = 0; if (G.manual || there(l)) return true; want = l; return false; }, waiting = () => want;
// once in every picture
export function after() {
  if (!few) return; const play = G.mode === 'play'; if (play && (!want || odd++ % 4)) return; const l = want || (slow || G.mode !== 'title' ? 0 : [3, 2, 1].find(q => q < G.level && !there(q))); if (!l) return;
  const p = fresh[l][0]; if (p) { if (!p.isReady()) { if (performance.now() - asked > 45) slow = 1; return; } p.getUniforms(); fresh[l].shift(); if (performance.now() - asked > 45) slow = 1; } else if (next[l] < few.length) { asked = performance.now(); order(l); }
  if (want && there(want)) { want = 0; G.setLevel(); }
}
export const rest = () => [1, 2, 3].map(l => few ? few.length - next[l] + fresh[l].length : -1);
