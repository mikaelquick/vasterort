// The game needs a keyboard and a mouse. Whoever opens it on a phone meets the hero, who thinks it is embarrassing.
// This lies first on the page, before the game: a picture of him in five turns of the head (mobil.webp) and a few words. As soon as it is on the screen the rest of the download is called off.
import hero from './mobil.webp';
const mm = q => typeof matchMedia === 'function' && matchMedia(q).matches;
// a phone or a tablet, but not a computer that happens to have a touch screen
const phone = () => /[?&]mobil\b/.test(location.search) || navigator.userAgentData?.mobile === true || /Android|iPhone|iPod|iPad|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 0 && !mm('(any-pointer:fine)'));
const POKES = ['Sluta peta på mig.', 'Jag är inte Candy Crush.', 'Du smetar ner hela Vällingby.', 'Zombierna har också tummar. De spelar ändå inte så här.', 'Svep åt höger. Nej, skoja. Det händer ingenting.', 'Mormor har en dator. Ring henne.', 'Jag kan stå här längre än ditt batteri.', 'Elva procent kvar? Klassiskt.', 'Okej, en gång till. Sen slår jag.'];
if (phone()) {
  window.PHONE = 1; const el = document.createElement('main'); el.id = 'phone';
  el.innerHTML = '<div class="who"><div class="him" role="img" aria-label="Hjälten i blå träningsoverall, fiskehatt och guldkedja skakar på huvudet"></div><p class="say" aria-live="polite" hidden></p></div><div class="txt"><h1>Mobilen?<br>Seriöst?</h1><p>Västerort går bara att spela på <b>dator</b>. Det behövs tangentbord, mus och lite självrespekt.</p><p>Hela Vällingby är dött, och du tänkte rädda det med tummen på toaletten.</p><button type="button">Kopiera länken</button><small>Öppna den på en dator. Jag väntar. Alla jag känner är ändå zombier.</small></div>'; document.body.append(el);
  const $ = s => el.querySelector(s), say = $('.say'), him = $('.him'), btn = $('button'), url = location.origin + location.pathname; let n = 0, hush = 0;
  btn.onclick = async () => { let ok = false; try { await navigator.clipboard.writeText(url); ok = true; } catch { const t = document.createElement('textarea'); t.value = url; t.readOnly = true; t.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(t); t.select(); t.setSelectionRange(0, 999); try { ok = document.execCommand('copy'); } catch { } t.remove(); } if (ok) { btn.textContent = 'Kopierad. Gå nu.'; setTimeout(() => btn.textContent = 'Kopiera länken', 3500); } else { btn.textContent = url.replace(/^https?:\/\//, ''); btn.classList.add('url'); } };
  $('.who').onclick = () => { say.textContent = POKES[n++ % POKES.length]; say.hidden = false; him.classList.remove('hit'); void him.offsetWidth; him.classList.add('hit'); clearTimeout(hush); hush = setTimeout(() => say.hidden = true, 3200); };
  him.style.backgroundImage = `url(${hero})`; const i = new Image(); i.src = hero; i.decode().catch(() => { }).then(() => requestAnimationFrame(() => setTimeout(() => window.stop(), 60))); // he is there: no need for the rest
}
