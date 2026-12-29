// When it is all over and he has the minigun, there is nobody left to use it on. The women can wake them again: first they ask about the dead, then about the bosses. It is day by then, and what he has won he keeps.
// S.q.igen: 1 the dead are up again, 2 the bosses too. S.q.win stays, so that the weapon and the daylight do; the party on the square waits until they sleep again.
import { G, P, burst, enemies, spawnAll, quake, sfx_ as sfx, ui } from './game.js';
import { lightOf, DAWN } from './dygn.js';
const BOSS = ['polis', 'ra', 'vagnvakt', 'styrelsen', 'grannfru', 'galt'], NOON = DAWN + 40;
// all of those who have to fall before the last one comes, in the order they are shown
export const FLAG = ['polis', 'ra', 'chef', 'vagnvakt', 'styrelsen', 'grannfru', 'galt'];
export const awake = () => (G.S?.q.win && G.S.q.igen) || 0;
export const alla = () => FLAG.every(k => G.S.q[k]);
export function vack(bosses) {
  const S = G.S, q = S.q; for (const s of G.spots) if (bosses || !BOSS.includes(s.kind)) delete S.dead[s.id]; if (bosses) { for (const k of FLAG) q[k] = 0; q.st2 = q.boss = 0; } q.igen = bosses || q.igen === 2 ? 2 : 1;
  if (lightOf(S.clock ?? 0).day < .9 || S.clock > 2 * DAWN - 400) S.clock = NOON; spawnAll(); G.save(); sfx('roar'); sfx('stomp'); quake(.8);
  for (const e of enemies) { const d = e.p.distanceTo(P.p); if (e.kind === 'mas' || e.lurk || d > 60) continue; e.upp = 1.2 + Math.random() * 1.1; if (d < 40) burst(e.p, 8, '#8a7a68', 2.6, .14, 2.6, 1.4, 4); } // up out of the ground they come
}
export function sov() { const S = G.S; S.q.igen = 0; for (const s of G.spots) S.dead[s.id] ||= [+s.x.toFixed(1), +s.z.toFixed(1), 0, s.y]; for (const k of FLAG) S.q[k] = 1; S.q.st2 = 1; spawnAll(); G.save(); sfx('bell'); }
export function fraga(who) {
  const up = awake(), no = () => up && ui.ask(who, 'Ska de somna om då?', sov); ui.ask(who, up ? 'Ska jag väcka alla igen?' : 'Ska jag väcka zombiesarna igen?', () => ui.ask(who, 'Bossarna också?', () => done(who, true), () => done(who, false)), no);
}
const done = (who, b) => ui.talk(who, [b ? 'Alla på en gång. Skyll dig själv.' : 'Då så. Skyll dig själv.'], () => vack(b));
