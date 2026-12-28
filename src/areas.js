// The town is one world with four quarters, each with its own boss and its own dead: the police round Vällingbyplan, the forest in the park, the staff in the shops and the railway people by the metro.
// Between them, on the square and in the streets, walk ordinary people. Figures exist only close to you, so you never carry more than the quarter you are in.
import { DEAD } from './characters.js';
import { ROOMS } from './rooms.js';
const no = k => DEAD.indexOf(k) + 3, PLAIN = ['tant', 'kontor', 'bygg', 'gubbe', 'sjal', 'mamma', 'ung', 'sjuk', 'brev', 'rock', 'student', 'bagare', 'morgon', 'fan'].map(no);
let police = [0, 0];
export function quarter(s) { const near = (x, z, r) => Math.hypot(s.x - x, s.z - z) < r; return s.zone === 'coop' || s.zone === 'hemkop' ? 'shop' : s.y < 0 || near(-112, -75, 34) ? 'metro' : near(...police, 62) ? 'police' : near(138, -198, 82) ? 'forest' : 'town'; }
export function themes(spots, polis) {
  police = polis; const shops = ROOMS.filter(q => q.logo === 'hjartat');
  spots.forEach((s, i) => {
    const q = s.at = quarter(s), other = PLAIN[(i * 5 + 3) % PLAIN.length]; if (q === 'forest' && (s.kind === 'skytt' || s.kind === 'lopare')) s.kind = 'hund'; if (s.kind !== 'gast') return; // nobody in the forest but animals and what became of the ramblers
    s.skin = s.zone === 'hemkop' ? no('hemkop') : q === 'shop' ? no(i % 2 ? 'coop' : 'coop2') : q === 'metro' ? no('sl') : q === 'police' ? no('snut') : q === 'forest' ? no('skog') : s.id[0] === 'a' || shops.some(p => Math.hypot(s.x - p.x, s.z - p.z) < 16) ? no(i % 2 ? 'apotek' : 'apotek2') : i % 5 < 2 ? s.skin : other;
  });
}

// small packs in the streets that used to be empty, each with one in it who changes how you take them: a runner, a screamer, a rifleman, a blind one who hears, a bull. Never by the hosts, the shops or the bosses, so there is always somewhere to breathe.
// Nor where people walk between the shops: a pack there keeps the armed ones indoors (check66). The order is in the save, so change a place but never take one out
// x, z, how many ordinary ones, and who else
export const FLOCKS = [
  [170, 136, 5, 'lopare'], [-60, -206, 5, 'skrik'], [20, -181, 4, 'hund', 'hund'], [-184, -60, 5, 'lopare'], [-118, -152, 4, 'blind'], [134, -8, 6, 'skrik'], [-22, -96, 5, 'lopare', 'lopare'], [184, -186, 3, 'hund', 'hund'], [126, 154, 5, 'skytt'],
  [96, -54, 6, 'lopare'], [-28, 56, 4, 'blind'], [188, 94, 4, 'jatte'], [74, 266, 5, 'lopare'], [-146, 52, 5, 'skrik'], [66, -156, 4, 'hund'], [-86, 52, 4, 'lopare'], [-62, -92, 5, 'skytt'], [-84, 88, 5, 'lopare'], [174, 218, 5, 'skrik'], [182, -58, 4, 'lopare', 'blind'], [-196, -20, 6, 'lopare'], [-92, -126, 4, 'jatte']];
