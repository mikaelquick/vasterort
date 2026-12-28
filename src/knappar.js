// Which key does what, and the page where you change it.
// The rest of the game only knows the keys it was written with ("logical": KeyF is always the jump). A key that has been changed is translated on the way in,
// and the pictures of the keys (icons.js) on the way out, so every tip, lesson and line of talk shows the key you really have.
const KEY = 'vasterort-knappar';
export const VAL = [ // [the logical key, the picture word for it, what it does, what it looks like]
  ['KeyW', 'W', 'Framåt', 'run'], ['KeyA', 'A', 'Vänster', 'run'], ['KeyS', 'S', 'Bakåt', 'run'], ['KeyD', 'D', 'Höger', 'run'], ['ShiftLeft', 'Shift', 'Spring', 'run'], ['KeyF', 'F', 'Hoppa', 'jump'], ['Space', 'Space', 'Parera och rulla', 'roll'], ['KeyC', 'C', 'Smyg och glid', 'sneak'],
  ['KeyJ', 'J', 'Slå och skjut', 'bat'], ['KeyV', 'V', 'Slå uppåt', 'up'], ['KeyQ', 'Q', 'Sikta', 'aim'], ['KeyR', 'R', 'Ladda', 'load'], ['KeyZ', 'Z', 'Kikarsikte av och på', 'lupp'], ['KeyX', 'X', 'Byt vapen', 'swap'], ['Tab', 'Tab', 'Alla vapen', 'revolver'],
  ['KeyE', 'E', 'Prata och öppna', 'talk'], ['Digit1', '1', 'Ta piller', 'korv'], ['KeyM', 'M', 'Karta', 'map']];
const WORD = Object.fromEntries(VAL.map(([c, w]) => [w, c])), own = {}; let back = {}; // own: logical -> [the real key, what is written on it]
const SIGN = { ShiftLeft: '⇧', ShiftRight: '⇧', Enter: '↵', Backspace: '⌫', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Space: 'Space', Tab: 'Tab' };
const real = c => own[c]?.[0] || c;
const turn = () => { back = {}; for (const [c] of VAL) back[real(c)] = c; };
// the key that was pressed, as the game knows it. A key that has been given away does nothing: null
export const logic = code => back[code] || (code === 'ShiftRight' && !own.ShiftLeft ? code : VAL.some(([c]) => c === code) ? null : code);
export const bound = code => !!back[code];
export const label = w => { const c = WORD[w], o = c && own[c]; return o ? o[1] : w === 'Shift' ? '⇧' : w; };
const not = /^(Escape|Control|Meta|OS|Alt|CapsLock|Fn|F\d|ContextMenu|Dead|PrintScreen|Unidentified|$)/; // these belong to the browser or to the pause
const sign = e => SIGN[e.code] || (/^(Key|Digit)/.test(e.code) && /^.$/u.test(e.key) && e.code.startsWith('Digit') ? e.code.slice(5) : e.code.startsWith('Numpad') ? 'N' + (e.key.length === 1 ? e.key : '↵') : e.key.length === 1 ? e.key.toUpperCase() : e.key.slice(0, 5));
const store = () => { try { if (Object.keys(own).length) localStorage.setItem(KEY, JSON.stringify(own)); else localStorage.removeItem(KEY); } catch { } };
// true if it was taken. A key that was in use changes places with the old one, so nothing is ever left without a key
export function bind(c, e) {
  if (not.test(e.code)) return false; const was = own[c] || [c, SIGN[c] || c.replace(/^(Key|Digit)/, '')], o = back[e.code]; if (o === c) return true;
  if (o) own[o] = was; own[c] = [e.code, sign(e)]; for (const k in own) if (own[k][0] === k) delete own[k]; turn(); store(); return true;
}
export const reset = () => { for (const k in own) delete own[k]; turn(); store(); };
try { const d = JSON.parse(localStorage.getItem(KEY)), seen = new Set(); for (const [c] of VAL) { const q = d?.[c]; if (Array.isArray(q) && typeof q[0] === 'string' && typeof q[1] === 'string' && !not.test(q[0])) own[c] = [q[0], q[1].slice(0, 5)]; } if (d && !d.KeyZ && !own.KeyZ) for (const k in own) if (own[k][0] === 'KeyZ') { own.KeyZ = [k, SIGN[k] || k.replace(/^(Key|Digit)/, '')]; for (let n = 0; n < 20 && Object.keys(own).some(q => q !== 'KeyZ' && own[q][0] === own.KeyZ[0]); n++) { const q = Object.keys(own).find(q => q !== 'KeyZ' && own[q][0] === own.KeyZ[0]); own.KeyZ = [q, SIGN[q] || q.replace(/^(Key|Digit)/, '')]; } break; } /* keys chosen before Z had a use: it gets the one that was left over */ for (const [c] of VAL) { if (seen.has(real(c))) { for (const k in own) delete own[k]; break; } seen.add(real(c)); } } catch { }
turn();
