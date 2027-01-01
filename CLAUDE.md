# Västerort: karta för den som ändrar i koden

Ett 3D-äventyr i webbläsaren (three.js, esbuild, ren JavaScript). Allt byggs till en enda fil, `dist/index.html`.
Det här är kartan. Detaljer om varje fil står i `UTVECKLING.md`: sök där efter filnamnet (`grep grannfrun UTVECKLING.md`), läs inte hela.

## Arbetsgång

1. Hitta filen i kartan nedan och läs bara den delen.
2. Ändra. Dev-servern (`npm run dev`, port 5174) bygger om vid varje omladdning. Kolla först om den redan är igång.
3. `node tools/prov.mjs` visar vilka prov som hör till ändringen. Kör dem, inte alla.
4. Visa på localhost. Publicera först när det är sagt: commit på svenska, `git push`, `npm run deploy`, och jämför sedan den publika sidan med `dist/index.html`.

## Var saker finns

**Kärnan**
| Vad | Var |
| --- | --- |
| Spelaren, fienderna, slag, hopp, uppdrag, spara, spelets varv | `game.js` (se nedan) |
| Alla figurer och vapen som former, `animate` | `characters.js`, ansikten i `drawn.js` och `faces.js` |
| Staden, kollision (`isFree`, `groundY`, `rayWalls`, `nearWall`) | `world.js`, kartan i `data/map.json` |
| Ljud / texturer / himmel / dag och natt | `audio.js` / `textures.js` / `sky.js` / `dygn.js` |
| Menyer, text, ikoner, tangenter | `ui.js`, `icons.js`, `knappar.js`, `main.js`, `index.html` |
| Vad folk säger | `prat.js`, `gab.js`, `skamt.js` |
| Prestanda | `latt.js`, `ordning.js`, `skuggor.js`, `takt.js`, `andas.js` |

**`game.js`, uppifrån och ned** (sök på namnet, radnummer flyttar sig)
| Del | Sök efter |
| --- | --- |
| Start och uppvärmning | `init`, `warm` |
| Skada på spelaren, skott, ladda om | `hurtPlayer`, `fire`, `hitscan`, `reload` |
| Spelarens slag | `slash`, `special`, `melee`; träffen räknas i `updPlayer` |
| Tangenter | `press` |
| Undanmanöver och parering | `evade`, `clash`, `parry`, `tire`, `updLeap`, `updBeat` |
| Hoppa, klättra, räcken, balans | `jump`, `vault`, `updJump`, `updClimb`, `updGrind`, `updBal` |
| Fiender: sorter, skapa, skada, tänka | `KIND`, `spawn`, `hurtE`, `updEnemies` |
| Stinsen (sista bossen) | `startBoss`, `spade`, `updBoss` |
| Saker, uppdrag, samtal, butik | `take`, `buildQuests`, `hostTalk`, `shop` |
| Spara, laddning, varje bildruta | `hel`, `step`, `render` |

**Bossar** (`kind` i koden: `polis`, `ra` = Skogsrået, `chef` = Handlaren på Coop, `vagnvakt`, `styrelsen`, `grannfru`, `galt` = Vildsvinet, `stins`)
| Vad | Var |
| --- | --- |
| Slagserier, takt, tider, lugna serier | `skogsra.js`: `MOVES`, `WILD`, `TAKT`, `BEAT`, `BLOWS`, `VILA` (gäller alla bossar, inte bara Skogsrået) |
| Hur de rör sig och väger | `steg.js`, `tyngd.js`, `svep.js` |
| En boss för sig | `chef.js`, `vagnvakt.js`, `styrelsen.js`, `grannfrun.js`, `galt.js` och `vildsvin.js`, `stinsen.js`, `satsa.js` (Polisens rusning) |
| Hur man parerar, vägar undan | `parad.js`, `egna.js` |
| Fatality | `brutal.js` (regler, kostnad, skratt), `domar.js` (varje rörelse som platser och tider) |
| Andfådd boss | `pusta` och `tire` i `game.js` |
| Entréer och sista ord | `film.js` |
| Tips och träning | `tips.js`, `bosstips.js`, `traning.js` |
| Ringen av andra runt striden | `respekt.js` |

**Spelarens utseende på rörelser:** `hugg.js` (slag), `kombo.js` (specialslag), `reload.js`, `hands.js`. Vem man är: `vem.js`, `hiphop.js`.
**Vapen:** `melee.js`, `bage.js`, `minigun.js`, `specials.js`, `wheel.js`.
**Vanliga zombier:** `looks.js`, `sorter.js`, `fler.js`, `dwellers.js`, `wave.js`, `omvag.js`, `around.js`.
**Levande folk:** `people.js`, `walkers.js`, `duell.js`, `flag.js`, `women.js`, `fest.js`.
**Platser:** en fil per plats, med platsens namn. Räcken i `racken.js`, tak i `taken.js`, vägar i `gator.js`, höjder i `hojd.js`, `parkhojd.js`, `bilvag.js`.

## Regler som är lätta att bryta

- **Inga `//` mitt i en lång rad.** Resten av raden försvinner. Använd `/* */`. Gäller även GLSL.
- **Sparnyckeln `blod-i-vasterort` byts aldrig**, och kapitel i träningen tas aldrig bort: båda är sparade hos spelarna.
- **Nya saker i världen läggs sist i bygget**, och nya rum sist i `ROOMS`. Slumpen är seedad, så annars flyttar sig träd, lådor och fiender.
- **En ny slagserie** ska ha rad i `TAKT`, och minst cirka 0,65 s mellan slagen. Stinsens serier ska in i både `MOVES` och `WILD`.
- **Det som ändras på en boss ska återställas** i `hel` i `characters.js`, annars ärver nästa likadana boss det.
- **Ingenting skapas för första gången mitt i spelet.** Det ger hack. Värm upp det vid laddningen.
- **Fart går före.** Fråga vid varje ändring om den kan ge lagg, och mät med `tools/perf*.js` om svaret är kanske.
- Spelet visar bilder i stället för text, utom när någon pratar och i menyerna.
- Kommentarer i koden på engelska. Text i spelet och commits på svenska.

## Proven

De körs inne i sidan. Använd `a.localhost:5174` till `d.localhost:5174`, aldrig `localhost:5174`: proven tömmer sparfilen, och där ligger den riktiga.

```js
for (const f of ['run', 'svit']) (0, eval)(await (await fetch('/' + f + '.js')).text());
RUN(24, 145);   // svarar direkt, arbetar vidare i bakgrunden
FEL();          // {"done":1,...} och inget efter = allt grönt
RES.c145        // hela svaret från ett prov
```

- Högst fyra flikar samtidigt, och rör inte källfilerna medan de går.
- `?koll` krävs av 97, 109, 111, 113 och 117. Kör 95 och 121 utan den. 90 och 105 behöver en synlig flik.
- 72 tar cirka 160 sekunder, 150 cirka 50.
- Några prov har slump i sig (bland annat 20, 21, 25, 30, 50, 139, 179). Blir ett rött: kör det ensamt två gånger i en ny flik innan du letar fel.
- Spelet styrs med `__blod` (`G`): `G.manual = true`, `G.step(1/60)`, `G.render(1/60)`, `G.spawn(kind, x, z, { raw: 1 })`, `P = G.P`.

| Ändrat | Prov som brukar räcka |
| --- | --- |
| Slagserier och bossars takt | 36, 55, 72, 76, 78, 150, 161, 191 |
| Parering och undanmanöver | 13, 24, 41, 75, 84, 125, 139, 192 |
| Fatality | 145, 146, 149, och bossens egna: 178 Handlaren, 182 och 193 Grannfrun, 194 Polisen |
| Spelarens slag | 23, 24, 27, 73, 94, 104, 110, 130 |
| Hopp, räcken, tak | 18, 60, 70, 142, 143, 154, 157, 162, 163, 189 |
| Vanliga zombier | 7, 26, 37, 66, 88, 118, 168 |
| Väggar, mark, platser | 52, 97, 109, 172 och platsens eget prov |
| Spara, dö, vakna, byta figur | 2, 74, 133, 134, 140, 166 |
| Menyer och start | 105, 131, 135, 136, 137 |
| Prestanda | 95, 116, 121, 129, 180 |

## Titta på något

Ladda `/rida.js` på samma sätt som proven. `BRUTAL('polis', { gone: 2 })` ritar upp en fatality bild för bild (`gone` = hur många som redan är gjorda), `RIDA(kind, slag)` en undanmanöver, `SLAGEN([[kind, slag]])` en boss slag från sidan.
