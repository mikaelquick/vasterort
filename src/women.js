// The women who keep the lights on. Five of them, no two alike. Talking to one saves the game, and that is where you wake up.
const col = (coat, pants, skin, hair, o = {}) => ({ coat, pants, shirt: coat, belt: coat, metal: '#d8b050', boots: '#2a1c18', skin, hair, ...o });
export const WOMEN = {
  gunilla: { fotsid: 1, col: col('#b02a5c', '#4a2438', '#e6bfa6', '#d8d4cc', { scarf: '#e0b030' }), fyll: { belly: 1.12, hip: 1.1, bust: 1.08 }, bun: 1, kjol: 1, glas: 1, scarf: 1, scale: .95 },
  amina: { fotsid: 1, col: col('#137a78', '#137a78', '#b07c54', '#1c120c', { scarf: '#e8c8a0', lips: '#8a3a34' }), fyll: { belly: .98, hip: 1.26, bust: 1 }, sjal: 1, kjol: 1, scale: 1.02 },
  marisol: { col: col('#d42030', '#d42030', '#a06a44', '#140c08', { stripe: '#ffffff', boots: '#f4f4f0', lips: '#a01c28' }), fyll: { belly: 1.02, hip: 1.24, bust: 1.18 }, track: 1, lang: 1, scale: 1.08 },
  brittmarie: { col: col('#7a5ac0', '#2c3450', '#ecc8b0', '#b8582a', { boots: '#e8c020', frame: '#c42030' }), fyll: { belly: 1.45, hip: 1.36, bust: 1.3 }, glas: 1, bob: 1, pearls: 1, scale: .98 },
  ebele: { col: col('#e87a18', '#1f3c94', '#5a3826', '#120a08', { scarf: '#f0c030', boots: '#d8b050', lips: '#7a1c30' }), fyll: { belly: 1.14, hip: 1.44, bust: 1.24 }, bun: 2, kjol: 1, sash: 1, pearls: 1, scale: 1.13 }
};
// by save point; the two on the square share the first
const ME = 'DU';
export const HOSTS = [
  { who: 'GUNILLA', name: 'Gunilla', skin: 'gunilla' },
  { who: 'MARISOL', name: 'Marisol', skin: 'marisol', label: 'Prata med Marisol', hi: ['Marisol. Ful jacka du har.', [ME, 'Hej på dig med.']], tips: ['Hoppa med k:F. Över bilar också, om du orkar.', 'Håll in k:F längs en vägg så springer du på den. Skryt inte.', 'Vagnvakten vid Willys har en spikpistol. Du törs ändå inte.', 'Styrelsen på Vittangigatan har tre huvuden. Skjut det som vaknar.', 'Grannfrun på Solursgränd har en yxa. Den fastnar i backen. Slå då.', 'Ingen parkerar bakom bussarna längre. Titta upp om du går dit.', 'Löparen tappar saker. Om du hinner ikapp, sengångare.', 'Håll in k:Tab och byt vapen. Svårare är det inte.', 'Spring och tryck k:C så glider du. På rumpan, som vanligt.', 'Tryck k:Space precis när de slår. Inte sen, som du brukar.'] },
  { who: 'BRITT-MARIE', name: 'Britt-Marie', skin: 'brittmarie', label: 'Prata med Britt-Marie', hi: ['Britt-Marie. Torka av fötterna.', [ME, 'Vi är utomhus.']], tips: ['Rusar jätten, rulla undan. Stå inte där och gapa.', 'Är de många? Göm dig i en port, fegis.', 'k:1 för piller. Du ser hemsk ut.'] },
  { who: 'EBELE', name: 'Ebele', skin: 'ebele', label: 'Prata med Ebele', hi: ['Ebele. Fatta dig kort.', [ME, 'Jag har inte sagt något.']], tips: ['Ta fram slagträet så laddas pistolen. Till och med du klarar det.', 'Måsarna snor dina piller. Skjut dem.', 'Smyg bakom dem och tryck k:E. Tyst, för en gångs skull.'] }
];
