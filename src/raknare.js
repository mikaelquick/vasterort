// How many have played, on the first page. The number lies with Abacus, a free counter that anybody may add to, so there is nothing secret in here; the key that can change or remove it is not in the project.
// A browser is counted the first time it starts a game of any kind, and only on the public page: never while we build and test. Nothing is sent about whoever plays. No answer: no number, and the game does not notice.
const URL_ = 'https://abacus.jasoncameron.dev/', ID = 'vasterort-spelet/spelare', KEY = 'vasterort-raknad', HOME = 'mikaelquick.github.io'; let busy = false;
const ask = async way => { const r = await fetch(URL_ + way + '/' + ID, { referrerPolicy: 'no-referrer', credentials: 'omit', signal: AbortSignal.timeout(5000) }); if (!r.ok) throw 0; const n = (await r.json()).value; if (!Number.isInteger(n)) throw 0; return n; };
const show = n => { const b = document.querySelector('#spelat'); b.hidden = !(n >= 0); b.textContent = n.toLocaleString('sv-SE') + ' har spelat'; };
export const visaAntal = () => ask('get').then(show).catch(() => { });
export async function spelat(host = location.hostname) {
  if (host !== HOME || busy) return; try { if (localStorage.getItem(KEY)) return; } catch { return; } // nowhere to remember it: better not counted than counted every time
  busy = true; try { const n = await ask('hit'); localStorage.setItem(KEY, '1'); show(n); } catch { } busy = false;
}
