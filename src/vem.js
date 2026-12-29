// Who you are, chosen when a new game begins: the one in the blue track suit, Korv-Göte, or one of the two on the square. Nobody else in town is any different.
// Everybody is built on the same joints (characters.js), so you move into another body with everything you carry.
// Are you Göte, the one in blue has his job. Are you Gunilla or Amina, she is not standing by the lantern any longer, and the one who is left has to say it all herself.
import * as THREE from 'three';
import { G, P, W, scene } from './game.js';
import { animate, human, SKINS } from './characters.js';
import { GOTE } from './grillen.js';
export const VILKA = {
  bla: { skin: 'hero' }, // the one in the blue suit. He is new in town: everybody stands where they always stand
  gote: { skin: 'korv', who: 'KORV-GÖTE', at: [GOTE[0], GOTE[1] + 3.3, Math.PI], calm: 26 }, // at: outside his own hatch, looking in at whoever has taken over
  gunilla: { skin: 'gunilla', who: 'GUNILLA', name: 'Gunilla', pal: 'AMINA', palName: 'Amina', i: 0 },
  amina: { skin: 'amina', who: 'AMINA', name: 'Amina', pal: 'GUNILLA', palName: 'Gunilla', i: 1 },
  algen: { skin: 'algen', last: 1 } // one of the antlered ones round Skogsrået. Not to be had until Stinsen has fallen once, and he brings the minigun with him
};
// won once on this computer, in whatever game: it is kept with the settings, so that a new game does not lock him in again
export const oppen = k => !VILKA[k]?.last || !!G.set.vunnit;
const FAR = 9000, bodies = {}; let now = null, look = 'bla', home = null, stand_in = null; // now: who the town takes you for (nobody in particular in the boss hunt, in the training and for the checks: then everybody stands where they always stand). look: what you look like
// what belongs to the body itself; the rest that hangs on it is what you carry
const minns = r => { r.own = new Set(); r.root.traverse(o => r.own.add(o)); r.gap = 1; /* now and then the mouth falls open (faces.js) */ return r; }, body = k => bodies[k] ||= minns(human(SKINS[VILKA[k].skin]));
export const kropp = () => body('bla'); // the first one, before anybody has been chosen
const joints = r => [r.root, r.body, r.torso, r.head, r.aR, r.aR.f, r.hand, r.aL, r.aL.f, r.handL, r.back, r.lR, r.lR.f, r.lL, r.lL.f], known = k => VILKA[k] ? k : null;
function wear(k) {
  look = known(k) || 'bla'; const a = P.r, to = body(look); to.lang = !!VILKA[look].pal; if (to === a) return; const l = joints(to); joints(a).forEach((j, i) => { for (const o of [...j.children]) if (!a.own.has(o)) l[i].add(o); });
  to.root.position.copy(a.root.position); to.root.rotation.y = a.root.rotation.y; to.root.visible = true; scene.remove(a.root); scene.add(to.root); P.r = to; animate(to, { speed: 0, dt: .05 }); kjol();
}
// the town makes room for you, and puts everybody back
const post = v => { const t = W.totems[0]; return v.i ? t.c2 : t.c; }, put = (n, r) => { r.root.position.copy(n.r.root.position); r.root.rotation.y = n.r.root.rotation.y; scene.remove(n.r.root); scene.add(r.root); const was = n.r; n.r = r; return was; };
function leave(v) { if (!v.who) return; if (v.at) { const n = G.npcs.find(q => q.who === v.who); home = put(n, stand_in ||= human(SKINS.hero)); return; } const n = G.npcs[v.i]; home = { x: n.x, z: n.z, y: n.y, a: n.a }; n.x = n.z = FAR; n.gab = n.mate = null; n.r.root.position.set(FAR, 0, FAR); post(v).lo = true; }
function back(v) { if (!v.who) return; if (v.at) return put(G.npcs.find(q => q.who === v.who), home); const n = G.npcs[v.i]; Object.assign(n, home); n.r.root.position.set(home.x, home.y, home.z); n.r.root.rotation.y = home.a; post(v).lo = false; }
export function bli(k, as = k) { k = known(k); if (k !== now) { if (now) back(VILKA[now]); if (k) leave(VILKA[k]); now = k; } wear(as); }
export const jag = () => now, ut = () => look, skin = () => VILKA[look].skin;
// the boss hunt deals you anybody. The town is as always there, only your body is another
export const dela = () => { if (G.manual) return null; /* the checks are always the one in blue */ const l = Object.keys(VILKA).filter(oppen); return l[Math.random() * l.length | 0]; };
// a new game begins at home: he at his grill, she where she always stands
export function hemma() { const v = now && VILKA[now]; if (!v?.who) return; const [x, z, a] = v.at || [home.x, home.z, home.a]; P.p.set(x, 0, z); P.a = a; P.yaw = a + Math.PI; }
// and as round the lanterns nobody stands there waiting for you
export const hemfrid = s => { const v = now && VILKA[now]; return !!v?.at && Math.hypot(s.x - v.at[0], s.z - v.at[1]) < v.calm; };
// The skirt goes with the legs: wherever a knee or a shoe would come through the cloth, that side of it is pushed out. The shape itself is hers, standing still nothing is changed
const TOP = -.04, sin = Math.sin, cos = Math.cos, cloths = new WeakMap(); let cloth = null; // one for each skirt, measured the first time while it hangs still: you can change bodies in the middle of a stride
// how far out a leg is at the height y: hip, knee, heel or toe, and below the foot as far as the foot
const legAt = (q, y, toe) => { const a = q.rotation.x, k = a + q.f.rotation.x, ky = -cos(a) * .45, kz = -sin(a) * .45, fy = ky - cos(k) * .43 + sin(k) * -toe, fz = kz - sin(k) * .43 + cos(k) * toe; if (y > ky) return kz * Math.max(0, y / ky); const t = Math.min(1, (y - ky) / Math.min(-.05, fy - ky)); return kz + (fz - kz) * t; };
// the eight corners of a shoe, as they lie in the body
const SKO = [], HK = new THREE.Vector3(), shoe = q => { let n = 0; for (const x of [-.075, .075]) for (const y of [-.51, -.39]) for (const z of [-.08, .2]) { HK.set(x, y, z).applyQuaternion(q.f.quaternion).add(q.f.position).applyQuaternion(q.quaternion).add(q.position); const s = SKO[n++] ||= []; s[0] = Math.abs(HK.x); s[1] = HK.y; s[2] = HK.z; } return SKO; };
export function kjol() {
  const r = P.r; if (!VILKA[look].pal) return; const m = r.body.userData.m, p = m.geometry.attributes.position;
  if (cloth?.p !== p) cloth = cloths.get(p); if (!cloth) { const rows = new Map(); for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > TOP) continue; const k = y.toFixed(2), w = rows.get(k) || rows.set(k, { y, l: [], wide: 0, F: 1, B: 1 }).get(k), z = p.getZ(i); w.l.push([i, z]); w.wide = Math.max(w.wide, Math.abs(z)); } m.geometry.computeBoundingSphere(); m.geometry.boundingSphere.radius *= 2.5; cloth = { p, rows: [...rows.values()].filter(w => w.wide > .1) }; cloth.hem = Math.min(...cloth.rows.map(w => w.y)); cloths.set(p, cloth); }
  let any = false; for (const w of cloth.rows) { const rad = w.y > -.5 ? .165 : .13; let f = 0, b = 0; for (const q of [r.lR, r.lL]) { f = Math.max(f, legAt(q, w.y, .2), legAt(q, w.y - .1, .2)); b = Math.min(b, legAt(q, w.y, -.07), legAt(q, w.y - .1, -.07)); }
    let sf = 0, sb = 0; for (const q of [r.lR, r.lL]) for (const [x, y, z] of shoe(q)) if (y > cloth.hem - .04 && Math.abs(y - w.y) < .26) { const o = (Math.abs(z) + .04) / Math.sqrt(1 - Math.min(.8, ((x + .02) / (w.wide * .95)) ** 2)); if (z > 0) sf = Math.max(sf, o); else sb = Math.max(sb, o); } // the cloth is an oval: a corner far out to the side needs more
    const F = Math.min(4, Math.max(1, (f + rad) * 1.1 / w.wide, sf / w.wide)), B = Math.min(4, Math.max(1, (rad - b) * 1.1 / w.wide, sb / w.wide)); if (Math.abs(F - w.F) + Math.abs(B - w.B) < .004) continue; w.F = F; w.B = B; any = true; for (const [i, z] of w.l) p.setZ(i, z * (z > 0 ? F : B)); }
  if (any) p.needsUpdate = true;
}
// ---- the two who are only one. den: who says it, kvar: the one who is left, or nothing when both are there
export const kvar = () => (now && VILKA[now].pal) || null, den = who => now && VILKA[now].pal && VILKA[now].who === who ? VILKA[now].pal : who;
export const paret = () => kvar() ? VILKA[now].palName : 'Gunilla och Amina', hos = i => i || !kvar() ? null : kvar().toLowerCase(); // her face, when it is not Gunilla's
export const mitt = t => { const p = kvar() && G.npcs.find(n => n.who === kvar()); return p && t === W.totems[0] ? p : null; }; // where she is, by that lantern
// what they say about his clothes has to be about the clothes you have on, and nobody talks about you as if you were not there
const KLADER = { bla: ['overallen', 'overall'], gote: ['rocken', 'rock'], gunilla: ['kappan', 'kappa'], amina: ['kappan', 'kappa'], algen: ['pälsen', 'päls'] };
export const mina = l => {
  if (Array.isArray(l)) return [den(l[0]), mina(l[1])]; const v = VILKA[now], w = VILKA[look]; { const [a, b] = KLADER[look]; l = l.replace(/\boverallen\b/g, a).replace(/\boverall\b/g, b); if (w.pal) l = l.replace('en man med pistol', 'en tant med pistol'); if (look === 'algen') l = l.replace('en man med pistol', 'en älg med pistol').replace('TA AV DIG MÖSSAN', 'TA AV DIG HORNEN').replace('Du har ju mössa.', 'Du har ju horn.').replace('MIN ÄR ARG!', 'MINA ÄR ARGA!'); if (look === 'bla') l = l.replace('TA AV DIG MÖSSAN', 'TA AV DIG HATTEN').replace('Du har ju mössa.', 'Du har ju hatt.'); else if (look !== 'gote') /* no hat */ l = l.replace('TA AV DIG MÖSSAN', 'TA AV DIG SKORNA').replace('Du har ju mössa.', 'Du har ju skor.').replace('MIN ÄR ARG!', 'MINA ÄR ARGA!'); } if (!v?.pal) return l;
  return l.replaceAll(v.name, v.palName).replace(/\S+ (sjöng|startade ditt)/, (m, q) => m.startsWith(v.palName) ? 'Jag ' + q : m);
};
