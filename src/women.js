// The women who keep the lights on. Five of them, no two alike. Talking to one saves the game, and that is where you wake up.
const col = (coat, pants, skin, hair, o = {}) => ({ coat, pants, shirt: coat, belt: coat, metal: '#d8b050', boots: '#2a1c18', skin, hair, ...o });
export const WOMEN = {
  gunilla: { col: col('#b02a5c', '#4a2438', '#e6bfa6', '#d8d4cc', { scarf: '#e0b030' }), fyll: { belly: 1.12, hip: 1.1, bust: 1.08 }, bun: 1, kjol: 1, glas: 1, scarf: 1, scale: .95 },
  amina: { col: col('#137a78', '#137a78', '#b07c54', '#1c120c', { scarf: '#e8c8a0', lips: '#8a3a34' }), fyll: { belly: .98, hip: 1.26, bust: 1 }, sjal: 1, kjol: 1, scale: 1.02 },
  marisol: { col: col('#d42030', '#d42030', '#a06a44', '#140c08', { stripe: '#ffffff', boots: '#f4f4f0', lips: '#a01c28' }), fyll: { belly: 1.02, hip: 1.24, bust: 1.18 }, track: 1, lang: 1, scale: 1.08 },
  brittmarie: { col: col('#7a5ac0', '#2c3450', '#ecc8b0', '#b8582a', { boots: '#e8c020', frame: '#c42030' }), fyll: { belly: 1.45, hip: 1.36, bust: 1.3 }, glas: 1, bob: 1, pearls: 1, scale: .98 },
  ebele: { col: col('#e87a18', '#1f3c94', '#5a3826', '#120a08', { scarf: '#f0c030', boots: '#d8b050', lips: '#7a1c30' }), fyll: { belly: 1.14, hip: 1.44, bust: 1.24 }, bun: 2, kjol: 1, sash: 1, pearls: 1, scale: 1.13 }
};
// by save point; the two on the square share the first
export const HOSTS = [
  { who: 'GUNILLA', name: 'Gunilla', skin: 'gunilla' },
  { who: 'MARISOL', name: 'Marisol', skin: 'marisol', label: 'Prata med Marisol', tips: ['”Tips: löpare blir snabbt trötta. Spring ifrån dem!”', '”Tips: håll in Tab för att byta vapen.”', '”Tips: spring och tryck C, så glider du.”', '”Tips: tryck mellanslag precis när någon slår. Då hoppar du undan och kan skjuta!”'] },
  { who: 'BRITT-MARIE', name: 'Britt-Marie', skin: 'brittmarie', label: 'Prata med Britt-Marie', tips: ['”Tips: den stora vakten rusar rakt fram. Kliv åt sidan!”', '”Tips: göm dig i en butik om många jagar dig.”', '”Tips: korv ger dig liv. Tryck F.”'] },
  { who: 'EBELE', name: 'Ebele', skin: 'ebele', label: 'Prata med Ebele', tips: ['”Tips: vapen laddas själva när du slåss med träet.”', '”Tips: måsar snor din korv. Skjut dem!”', '”Tips: smyg bakom en zombie och tryck E.”'] }
];
