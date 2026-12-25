import { G, init, press, look, resize, pace } from './game.js';
import { ui } from './ui.js';
import { wordy } from './icons.js';
import { endWheel, pickWheel } from './wheel.js';
import { start as startAudio, setVolume, sfx } from './audio.js';
const $ = s => document.querySelector(s), cv = $('#view');
const lock = () => { try { const p = cv.requestPointerLock?.(); p?.catch?.(() => { }); } catch { } };
function pause(on) { if (on && G.mode === 'play') { G.mode = 'pause'; G.keys = {}; G.rmb = false; $('#hswap').hidden = $('#home').hidden = !G.hunt; $('#tototem').hidden = !!G.hunt; $('#pause').classList.add('on'); document.exitPointerLock?.(); } else if (!on && G.mode === 'pause') { G.mode = 'play'; $('#pause').classList.remove('on'); $('#hunt').classList.remove('on'); lock(); } }
function begin(c) { G.hunt = null; $('#title').classList.remove('on'); $('#end').classList.remove('on'); G.begin(c); setVolume(G.set.vol); lock(); if (!c) setTimeout(() => ui.toast('k:W k:A k:S k:D = run', 5), 3600); }
const MAPK = { Space: 'roll', KeyE: 'use', KeyC: 'crouch', KeyR: 'reload', KeyQ: 'aimtoggle', KeyX: 'swap', Digit1: 'heal', KeyF: 'jump', KeyG: 'pick can', KeyH: 'pick bang', KeyJ: 'attack', KeyV: 'heavy' };
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey && e.code !== 'ControlLeft') return; if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) && G.mode !== 'title' && G.mode !== 'pause') e.preventDefault(); if (e.repeat) return; if (ui.key(e.code)) return; if (/^Digit[1-9]$/.test(e.code) && pickWheel(+e.code.slice(5) - 1)) return; if (e.code === 'KeyM' || (e.code === 'Escape' && G.mode === 'map')) return ui.map(); if (e.code === 'Escape' || e.code === 'KeyP') return pause(G.mode === 'play'); G.keys[e.code] = true; if (MAPK[e.code]) press(MAPK[e.code]); });
addEventListener('keyup', e => { if (e.code === 'Tab' && G.keys.Tab && !endWheel()) press('lock'); G.keys[e.code] = false; }); addEventListener('blur', () => { G.keys = {}; G.rmb = G.lmb = false; });
// the mouse wheel: one notch, one weapon. A trackpad sends a stream of small steps, so they are added up and there is a short rest between two
let roll = 0, rolled = 0; addEventListener('wheel', e => { if (G.mode !== 'play') return; e.preventDefault(); const t = performance.now(); if (t - rolled < 130) return; if (t - rolled > 400 && Math.sign(e.deltaY) !== Math.sign(roll)) roll = 0; roll += e.deltaY * (e.deltaMode ? 30 : 1); if (Math.abs(roll) < 30) return; press(roll > 0 ? 'next' : 'prev'); roll = 0; rolled = t; }, { passive: false });
// mouse4 is F as well, held along a wall too. To the browser it means 'back', which would leave the game
for (const t of ['mousedown', 'mouseup', 'auxclick']) addEventListener(t, e => { if (e.button !== 3) return; e.preventDefault(); if (t === 'mousedown' && G.mode === 'play') { G.keys.Mouse4 = true; press('jump'); } if (t === 'mouseup') G.keys.Mouse4 = false; });
let drag = null; cv.addEventListener('mousedown', e => { if (G.mode === 'talk') return ui.click(); if (G.mode === 'film') return G.skipFilm(); if (G.mode !== 'play') return; const L = document.pointerLockElement === cv; if (!L) { lock(); drag = [e.clientX, e.clientY]; } if (e.button === 0) { G.lmb = true; press('attack'); } if (e.button === 2) G.rmb = true; if (e.button === 1) { e.preventDefault(); press('lock'); } });
addEventListener('mouseup', e => { if (e.button === 0) G.lmb = false; if (e.button === 2) G.rmb = false; drag = null; }); cv.addEventListener('contextmenu', e => e.preventDefault()); $('#talk').addEventListener('mousedown', e => { if (!e.target.closest('button')) ui.click(); });
// Without pointer lock (e.g. inside a sandboxed frame) the view follows the plain mouse movement.
addEventListener('mousemove', e => { if (Math.abs(e.movementX) < 400) { if (document.pointerLockElement) ui.aim(e.movementX); } if (Math.abs(e.movementX) < 400) look(e.movementX, e.movementY); });
let had = false; document.addEventListener('pointerlockchange', () => { const l = document.pointerLockElement === cv; if (had && !l) { if (G.mode === 'play') pause(true); else ui.unlocked(); } had = l; });
$('#new').onclick = () => begin(false); $('#cont').onclick = () => begin(true); $('#resume').onclick = () => pause(false); $('#roam').onclick = () => { $('#end').classList.remove('on'); G.mode = 'play'; lock(); }; $('#tototem').onclick = () => { G.toTotem(); pause(false); };
// the boss hunt: chosen from the title, changed from the pause, and asked again when five of them are down
const hunt = on => $('#hunt').classList.toggle('on', on); let safe = false; const home = () => location.reload();
$('#hb').onclick = $('#hswap').onclick = () => hunt(true); $('#home').onclick = home; $('#hback').onclick = () => { hunt(false); if (G.hunt?.over) home(); };
$('#hsafe').onclick = e => { safe = !safe; $('#hsafe').setAttribute('aria-pressed', safe); if (G.hunt) G.hunt.safe = safe; };
for (const b of document.querySelectorAll('#hunt [data-k]')) b.onclick = () => { hunt(false); for (const s of ['#title', '#pause', '#end']) $(s).classList.remove('on'); G.startHunt(b.dataset.k, safe); setVolume(G.set.vol); lock(); };
G.huntDone = () => { G.mode = 'pause'; G.keys = {}; G.rmb = G.lmb = false; document.exitPointerLock?.(); hunt(true); };
// what you choose here stays on this computer, apart from the saved game: one screen is darker than another
const SET = 'vasterort-val', keep = () => { try { localStorage.setItem(SET, JSON.stringify(G.set)); } catch { } }, show = () => { $('#vol').value = G.set.vol; $('#sens').value = G.set.sens; $('#pix').value = G.set.px; $('#gfx').value = G.set.gfx; $('#fps').hidden = !G.set.fps; $('#fpsb').textContent = G.set.fps ? 'På' : 'Av'; $('#fpsb').classList.toggle('on', !!G.set.fps); for (const q of document.querySelectorAll('.lum')) q.value = G.set.lum; };
try { const d = JSON.parse(localStorage.getItem(SET)); for (const k in d) if (k in G.set && Number.isFinite(d[k])) G.set[k] = d[k]; } catch { } show();
for (const q of document.querySelectorAll('.lum')) q.oninput = e => { G.set.lum = +e.target.value; show(); keep(); };
$('#vol').oninput = e => { G.set.vol = +e.target.value; setVolume(G.set.vol); keep(); }; $('#sens').oninput = e => { G.set.sens = +e.target.value; keep(); }; $('#pix').onchange = e => { G.set.px = +e.target.value; G.cap = 0; resize(); keep(); }; $('#gfx').onchange = e => { G.set.gfx = +e.target.value; G.set.auto = 3; G.cap = 0; G.setLevel(); resize(); keep(); }; $('#fpsb').onclick = () => { G.set.fps = G.set.fps ? 0 : 1; show(); keep(); }; G.keep = keep;
// pictures in the last half second, and the slowest one of them
let fN = 0, fT = 0, fW = 0; const count = dt => { fN++; fT += dt; fW = Math.max(fW, dt); if (fT < .5) return; if (G.set.fps) { const n = Math.round(fN / fT), e = $('#fps'); e.textContent = `${n} fps · långsammast ${Math.round(fW * 1000)} ms · grafik ${['', 'låg', 'mellan', 'hög'][G.level]} ${G.ren.domElement.height}p`; e.classList.toggle('bad', n < 50); } fN = fT = fW = 0; };
async function boot() {
  await Promise.all(['60px Spartan', '60px Yellowtail', '20px Barlow'].map(f => document.fonts.load(f, 'ABCÅÄÖåäö'))).catch(() => { }); await new Promise(r => setTimeout(r, 30));
  ui.init(); try { init(cv); } catch (err) { console.error(err); $('#load').textContent = 'Spelet kunde inte starta. Det behöver WebGL 2: prova en aktuell version av Chrome, Safari eller Firefox.'; return; } ui.pictures(); $('#load').remove(); performance.mark('ready'); if (G.hasSave()) { $('#cont').hidden = false; } $('#title').classList.add('on');
  let last = performance.now(); const loop = t => { requestAnimationFrame(loop); const real = (t - last) / 1000, dt = Math.min(.05, real); last = t; count(real); if (G.manual) return; if (G.mode === 'play') pace(real); if (G.mode !== 'pause') G.step(dt); G.render(dt); ui.draw(dt); G.fps = G.fps ? G.fps * .95 + .05 / Math.max(.001, dt) : 60; }; requestAnimationFrame(loop); window.__blod = G; G.ui = ui; G.wordy = wordy;
}
boot();
