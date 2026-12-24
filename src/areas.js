// The town is one world with four quarters, each with its own boss and its own dead: the police round Vällingbyplan, the forest in the park, the staff in the shops and the railway people by the metro.
// Between them, on the square and in the streets, walk ordinary people. Figures exist only close to you, so you never carry more than the quarter you are in.
import { DEAD } from './characters.js';
import { ROOMS } from './rooms.js';
const no = k => DEAD.indexOf(k) + 3, PLAIN = ['tant', 'kontor', 'bygg', 'gubbe', 'sjal', 'mamma', 'ung'].map(no);
let police = [0, 0];
export function quarter(s) { const near = (x, z, r) => Math.hypot(s.x - x, s.z - z) < r; return s.zone === 'coop' || s.zone === 'hemkop' ? 'shop' : s.y < 0 || near(-112, -75, 34) ? 'metro' : near(...police, 62) ? 'police' : near(112, -190, 82) ? 'forest' : 'town'; }
export function themes(spots, polis) {
  police = polis; const shops = ROOMS.filter(q => q.logo === 'hjartat');
  spots.forEach((s, i) => {
    const q = s.at = quarter(s), other = PLAIN[(i * 5 + 3) % 7]; if (q === 'forest' && (s.kind === 'skytt' || s.kind === 'lopare')) s.kind = 'hund'; if (s.kind !== 'gast') return; // nobody in the forest but animals and what became of the ramblers
    s.skin = s.zone === 'hemkop' ? no('hemkop') : q === 'shop' ? no(i % 2 ? 'coop' : 'coop2') : q === 'metro' ? no('sl') : q === 'police' ? no('snut') : q === 'forest' ? no('skog') : s.id[0] === 'a' || shops.some(p => Math.hypot(s.x - p.x, s.z - p.z) < 16) ? no(i % 2 ? 'apotek' : 'apotek2') : i % 5 < 2 ? s.skin : other;
  });
}
