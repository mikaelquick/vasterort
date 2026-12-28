# Västerort

Ett Zelda-likt 3D-äventyr i ett förbannat Vällingby centrum, med 90-talets träningsoveraller, bergsprängare och betongförort.

- **Spela:** https://mikaelquick.github.io/vasterort/ eller bygg själv och öppna `dist/index.html` (en enda fil, kräver inget nät). Kräver tangentbord och helst mus.
- **Rörelse:** F eller mouse4 (sidoknappen på musen) hoppar. Över bilar, bänkar och lådor går det med en hand på taket. Håll in F längs en vägg för att springa på den och tryck F igen för att sparka ifrån. F i luften vid en zombie sparkar ifrån på den och ger ett högre hopp. Håll in F förbi en lyktstolpe för att svänga runt den, han släpper när han är på väg dit du styr. Olika rörelser efter varandra ger tillbaka ork (mätaren blir guld), och ett slag i full fart bromsar inte (testas av `/check70.js`). C eller mellanslag i luften blir slide eller rullning när man landar, slag i luften är ett slag uppifrån, och F i en slide är ett långhopp. 1 tar ett piller. Mushjulet byter vapen, och medan vapenhjulet (håll in Tab) är uppe står spelet still.
- **Utveckla:** `npm install`, sedan `npm run dev` → http://localhost:5174. `npm run build` skriver `dist/index.html`.
- **Publicera:** `npm run deploy` bygger och lägger upp spelet på GitHub Pages.
- **Testa:** kör `fetch('/check.js').then(r => r.text()).then(eval)` i konsolen på dev-servern. Det spelar igenom alla uppdrag och kontrollerar att allt går att nå. `/check2.js` testar smygande, butikerna, laddning och att döda förblir döda (rensar sparfilen på dev-servern), `/check3.js` testar portarna och de små butikerna, `/check4.js` testar tunnelbanestationen, `/check5.js` testar bossarna, smygattacken, lockbetena och zombietyperna, `/check6.js` testar trappan vid Fontänen, folket i butikerna, uniformerna och apoteket, `/check7.js` testar löparen, vakten, måsarna och skott som träffar egna, `/check8.js` testar slide, vapenhjulet, omladdning, kvinnorna, gester och målmarkörer, `/check9.js` testar slowmotion, butiksmenyn med bilder, skuggorna i fönstren, ruinerna och auran, `/check10.js` testar polisbossen, k-pisten, kottarna, surströmmingen och vapnen på kartan, `/check11.js` testar språnget bakåt, hoppet undan kulor, volten och snurren förbi bossar, `/check12.js` testar pillren, `/check13.js` testar duckningen och de trötta bossarna, `/check14.js` testar varelserna i skyltfönstren, `/check15.js` testar bildspråket och replikerna, bossfilmerna och områdena, `/check16.js` testar de trasiga skyltfönstren och marken, `/check17.js` testar bytet till ett laddat vapen och gången ut ur duckningen, `/check18.js` testar hopp, hopp över bilar, väggspring, vägghopp och slaget uppifrån, `/check19.js` testar närstridsvapnen och glastaket, `/check20.js` testar pratet med folket i och utanför butikerna, `/check21.js` testar gången under Ångermannagatan, `/check22.js` testar att garaget är stängt och gatan utanför (öppna sidan med `?garage` för att komma in och testa insidan), `/check23.js` testar uppresningen efter duckningen, grafiknivåerna och fps-visningen, `/check24.js` testar motslaget efter en perfekt duckning och McDonald’s, `/check25.js` testar Kirunaplan med busshållplatserna och Läkarhuset, `/check26.js` testar att de döda ligger kvar en minut och sedan försvinner för gott, `/check27.js` testar slaget underifrån (V med ett närstridsvapen i handen) och hoppattacken (mus1 när man springer), `/check28.js` testar att bossarna ute hittar runt bilar och att deras intro först kommer när man möts, `/check29.js` testar måsarna, råttan och dygnet, `/check30.js` testar trappan vid kortsidan och avstängningen där nere, `/check31.js` testar trottoarerna och trappan, nerfarten och uteserveringen vid kolgrillen, `/check32.js` testar rulltrapporna, Hemköp och Coop, `/check33.js` testar småpratet, `/check34.js` testar Solursparken, `/check35.js` testar gången under huset vid Solursgången, `/check36.js` testar Skogsråets slag, `/check37.js` testar vågorna från strålningen, `/check38.js` testar vapnen i båda händerna, `/check39.js` testar bosshunten, `/check40.js` testar den vita flaggan, `/check48.js` testar perrongerna, trapporna till hallen vid Lyckselevägen och att man inte kommer ut där, `/check47.js` testar Årevägen, parkeringen vid Willys och O'Learys, `/check46.js` testar backen på Ångermannagatan, `/check45.js` testar samtalet från tjejerna och flaggan när man slår någon, `/check44.js` testar de beväpnade som går mellan butikerna, `/check43.js` testar att uppdraget gäller och är sparat från start och att tredje bossen ger biljetten, `/check42.js` testar Baronen (gå in och ut, gubben, räcket), `/check41.js` testar blockeringen mot bossar, `/run.js` kör flera av dem i rad, och `/perf.js` och `/perf2.js` mäter bildrutor längs Pajalagatan och nere i tunnelbanan. `/perf3.js` mäter tid, trianglar och ritanrop från fyra platser och `/perf4.js` räknar sena bilder i 14 sekunders spel, båda i en synlig flik. Ljus, ljud och mus sparas per dator i `vasterort-val`, skilt från sparfilen.

| Fil | Innehåll |
| --- | --- |
| `src/world.js` | Byggnader, mark, skyltar, rekvisita och kollision |
| `src/game.js` | Spelare, fiender, boss, uppdrag, kamera |
| `src/textures.js` | Allt tecknat: väggar, fönster, stenar och löv ritas med penna när spelet startar |
| `src/characters.js`, `sky.js`, `audio.js`, `ui.js` | Figurer, texturer, himmel, ljud, gränssnitt |
| `src/store.js` | Huset med Hemköp och Coop: rulltrappan ner till en öppen hall med Coops kassor bredvid, Hälsokosten mitt emot och Kilimanjaro längst in. Coop har lågt tak vid kassorna och en hög hall där bossen är (testas av `/check53.js`). Av de två grindarna in till Coop står den vänstra öppen och den högra är stängd, och zombierna går runt till den öppna (testas av `/check101.js`) |
| `src/hojd.js` | Marken i väster i riktiga höjder (`data/hojd.json`, mätta i Lantmäteriets karta): backen bakom torget, Vittangigatan och fyra trappor upp. Allt som står där lyfts när staden byggs (testas av `/check54.js`; att gatorna inte ligger över fötterna av `/check109.js`) |
| `src/varor.js` | Varorna i hyllorna, lösgodiset och de runda bilderna över gångarna, ritade i kod |
| `src/butiker.js` | Butikernas riktiga bredd, plats och dagens namn (testas av `/check51.js`) |
| `src/stangsel.js` | Gränsen för hur långt man kan gå, längs husens baksidor (testas av `/check52.js`) |
| `src/rooms.js` | Portar och små butiker att gömma sig i |
| `src/metro.js` | Tunnelbanestationen: ingångarna från torget, bussarna och husets kortsidor, spärrarna, trapporna och perrongerna |
| `src/lures.js` | Smällare och billarmen som lockar till sig zombies |
| `src/chef.js` | Butikschefen i mörkret på Coop, som stänger gallret bakom dig när du gått in (testas av `/check69.js`) |
| `src/stinsen.js` | Slutstridens andra halva på torget: Stinsen parerar dina slag och svarar, och pareras han tre gånger går han ner på knä (testas av `/check76.js`). Han står aldrig och väntar på marken, stampet ger två vågor mot slutet och bilden backar vid vissa parader. Han skjuter aldrig, och stampet förvarnas av en eldring som drar ihop sig mot honom (testas av `/check80.js`) |
| `src/vagor.js` | Vad Stinsen gör med marken: stampets våg som man hoppar över, och sprickan som glöder innan den brister. Alla bossars slag i marken kastar upp en ring som går att hoppa över (F), även mitt i ett eget slag, men inte om man står precis där vapnet landar (testas av `/check96.js`). Provet `/check78.js` täcker också hans långa slagserier, första slaget när han är på knä, orken, ammunitionen från tjejerna och att bossarnas saker kommer till en själv |
| `src/bage.js` | Pilbågen man har från början: sikta, håll in och släpp. Pilen flyger på riktigt, sjunker lite på långt håll, sitter kvar där den träffar och går att hämta, och den man dödar lämnar lika många pilar som han fick i sig. Pilarna delas med armborstet (testas av `/check81.js`) |
| `src/vagnvakt.js` | Vagnvakten vid Willys, en av två bossar man inte måste slå: vagnraden han alltid slåss med och bara har framför sig när han kör på en, vagnarna han slungar iväg, hur han följer efter och vad som händer när halva livet är borta. Han har spikpistolen (testas av `/check79.js`) |
| `src/pressbyran.js` | Pressbyrån i T-banehuset: dörren ligger inne i tunnelbanans gång, mot torget är det bara fönster med gul folie, efter foton från 2018 och 2022 |
| `src/porten.js` | Styrelsens port på Vittangigatan: bossen är gömd tills man kommer för nära, då dunkar det och han bryter sig ut genom väggen |
| `src/styrelsen.js` | Styrelsen på Vittangigatan, frivillig: tre huvuden på en kropp. Huvudet som vaknar visar vilket slag som kommer, och ett skott i det avbryter slaget. Kastar bilarna på gatan, klappar ihop händerna över den som hukar och slår sig själv när man lurar honom på slutet. Har den riktiga revolvern, `magnum` i koden (testas av `/check106.js`) |
| `src/steg.js` | Hur varje boss rör sig: Skogsrået cirklar och försvinner i löv, Butikschefen hoppar undan och kastar knivar, polisen går rakt på och rusar, Vagnvakten backar för att få fart, Stinsen går runt dig (testas av `/check82.js`) |
| `src/hallen.js` | Lidl, Willys och apoteket vid parkeringen, som man kan gå in i. Det man ser byggs bit för bit när man kommer nära och kastas när man gått (testas av `/check83.js`) |
| `src/gatunamn.js` | Namnet på gatan man står på, uppe till höger. Av från början, slås på i pausmenyn (testas av `/check23.js`) |
| `src/skamt.js` | Texterna målade direkt på väggarna i småbutikerna och trapphusen, och butikernas egna saker |
| `src/willys.js` | Parkeringen vid Willys och Clas Ohlson efter verkligheten: bilarna, vagnhusen, skyltarna, fönstren och entrén (testas av `/check79.js`) |
| `src/parad.js` | Hur man parerar bossarna, olika efter vilket slag som kommer, olika för varje boss: hopp åt sidan, volt bakåt, rulle över staven, limbo under yxan, snurr förbi och glid under Skogsråets hopp. Fem av slagen besvaras i stället: batongen slås undan, man svingar sig runt Skogsråets arm, yxan fastnar i slagträet, staven grips och vagnraden får en spark. De tunga slagen har två sätt var som turas om (hjulning, knäglid, skruv, kullerbytta, avspark med foten), och samma rörelser kommer ibland mot vanliga zombies (testas av `/check75.js` och `/check94.js`) Kommer Vagnvakten rakt fram med vagnraden avgör bössan: finns det skott hoppar man över honom och tömmer den av sig själv, annars hakar man slagträet i första vagnen så att han flyger (testas av `/check104.js`) |
| `src/hugg.js` | Hur spelarens egna slag ser ut: tjugo slag, och varje tillhygge har sina egna rader som aldrig upprepas direkt. Fötterna styr kroppens höjd så att en fot alltid står på marken. Bara utseende, skada och takt är desamma (testas av `/check94.js` och `/check110.js`; `STRIP` i `tools/titta.js` visar dem bild för bild) |
| `src/latt.js` | Gör stan lättare att bära: varje hörn skickas en gång i stället för två, och bilder och hus släpps ur minnet när grafikkortet har dem, runt 580 MB. En bild som ritas om i spelet måste ha `keep` på sin textur (testas av `/check95.js`). Med `?koll` i adressen behålls alla former, det behöver `/check97.js`, som går igenom hela området: att allt går att nå, att inget hänger i luften eller sticker upp ur vägen |
| `src/torget.js` | Stentrappan mellan Fontänen och Kulturhuset Trappan, torgstånden och ljusslingorna |
| `src/aronsson.js` | Albert Aronssons torg bakom Trappan: gräset vid trappan, klippta lindar och bänkar längs kyrkan, kyrkans fönsterband, två träd och ingången till dansskolan |
| `src/vittplan.js` | Vittangiplan: den plana gården, granitmuren med röda portar och räcke som håller upp parkeringen, och husets baksida i samma sten |
| `src/gulls.js` | Zombiemåsarna: cirklar, dyker och tar dina piller |
| `src/jmtobak.js` | J.M. Tobak & Godis på Pajalagatan efter foton, som man kan gå in i: kylskåp, lösgodis, disk, fyrverkerier. Coops tak är sänkt under butiken (testas av `/check89.js`) |
| `src/sorter.js` | Fem zombiesorter som hör hemma på var sitt ställe: plankaren i tunnelbanan hoppar över spärrar och bilar, kassörskan i Coop kastar varor, en ligger under parkerade bilar och tar tag i benet, svampplockaren i skogen ser ut som en buske, ordningsvakten vid torget har sköld |
| `src/fler.js` | Tre zombiesorter till: rullatortanten på Vällingbyplan har en rullator som stoppar skott framifrån men inte i huvudet, slår man på den flyger den iväg och hon ramlar. Elsparkcyklisten på Ångermannagatan kommer i full fart och kör omkull om man kliver åt sidan. Fyllot utanför Baronen slår när han själv inte vet, träffar ibland andra zombier och ramlar ibland (testas av `/check98.js`) |
| `src/looks.js` | Sju utseenden till för de vanliga zombierna (sjukhusrock, brevbärare, hårdrockare, student, bagare, morgonrock, fotbollsfan) och sex sätt att gå |
| `src/igen.js` | När allt är klart kan tanterna väcka zombierna igen, och bossarna om man vill. Minigun, vapen och dagsljus finns kvar, festen väntar tills de somnar om (testas av `/check99.js`) |
| `src/icons.js` | Bildspråket: allt som visas är bilder i stället för ord. Det folk säger är kort, otrevlig svenska |
| `src/knappar.js` | Kontroller: vilken tangent som gör vad, ändras från startsidan och pausmenyn och sparas för sig. Resten av spelet känner bara de tangenter det skrevs med; det översätts på vägen in och i tangentbilderna. Hjälp med alla knep ligger bredvid. Till startsidan går utan omladdning (testas av `/check105.js`) |
| `src/film.js` | Bossarnas entréer med en replik och deras sista ord, en gång var, går att hoppa över. Stinsen kommer över taket på närmaste hus, talar från kanten och hoppar ner (testas av `/check102.js`). Entrén kommer också direkt om man träffar bossen på långt håll (testas av `/check58.js` och `/check100.js`) |
| `src/areas.js` | Områdena: torget, affären, stationen, polisen och skogen, med egna fiender |
| `src/drawn.js` | Tecknade detaljer i ansiktena: ärr, rynkor, tänder och hårstrån |
| `src/faces.js` | Munnar, tänder, tungor och ögon, och grimaserna i samtalen |
| `src/ruins.js` | Efter bomben: raserade höghus, bråte, eldar, rök och avspärrningen runt kartan |
| `src/shades.js` | Skuggfigurerna i upplysta fönster |
| `src/melee.js` | Närstridsvapnen: slagträ, innebandyklubba, morakniv, yxa och skyffel. Man bär ett och byter med E |
| `src/aura.js` | Skenet kring kvinnorna tills man har pratat med dem |
| `src/vitrines.js` | Varelserna som går omkring i några av skyltfönstren |
| `src/windows.js`, `dwellers.js` | Skyltfönster med gardiner, plank och jalusier, och de krossade med en död där inne |
| `src/mark.js` | Marken gata för gata: släta plattor, gatsten i bågar och ljusa band |
| `src/pajala.js` | Pajalagatan och Åhléns efter Street View: skärmtakens färger och lampor, bänkar, blomlådor, stenklot och Åhléns skyltfönster (testas av `/check56.js`) |
| `src/rorelse.js` | Skärmtaken man kan klättra upp på (håll F vid kanten) och räckena man kan åka nerför: var de är och när de går att nå |
| `src/scener.js` | Händelser som verkar slumpade men är planerade: när Butikschefen är död samlas tio där uppe och kommer nerför rulltrappan när du är på väg ut |
| `src/prat.js` | Allt folk säger: egna samtal för var och en i butikerna, gemensamma för varje sorts person och de beväpnades. En rad är ett samtal, lätt att fylla på |
| `src/taget.js` | Tåget som inte är i trafik: är man ensam på perrongen en stund rullar det in, dörrarna öppnas och tolv kliver av |
| `src/coophuset.js` | Huset med Coop, Hemköp och SATS efter Street View: två låga våningar, betongväggen mot Ångermannagatan, glaslådan och sexvåningsdelen där Polisen sitter |
| `src/grillen.js` | V-Grillen efter foton 2021 och 2024: hus med sju sidor och Korv-Göte i luckan, barstolar, glasskylt och parasoller (testas av `/check57.js`) |
| `src/paving.js` | Uppdragna stenar, ogräs, pölar, brunnslock, löv och krita på marken |
| `src/women.js` | Kvinnorna vid sparplatserna: Gunilla, Amina, Marisol, Britt-Marie och Ebele |
| `src/wheel.js` | Vapenhjulet (håll in Tab), med bilder tagna av spelets egna modeller |
| `src/gator.js` | Gatorna efter kartan: asfalt, kantsten, upphöjda trottoarer, mittlinjer och övergångsställen |
| `src/hands.js` | Närstridsvapnet i vänster hand och skjutvapnet i höger, och hur det bärs till ryggen eller under armen |
| `src/reload.js` | Omladdning med en hand mot bältet, det som faller ut och den ovanliga snurren |
| `src/tillfallen.js` | Det sällsynta: mannen i uniform som smyger på taken och försvinner när man ser honom, och kundvagnen som kommer rullande (testas av `/check71.js`) |
| `src/solgard.js` | Gården på Solursgaraget: gräs, klätterpyramid, vinröda buskar, kärl och bilar i rader, efter Street View och satellitbilden |
| `src/flag.js` | Skjuter man mot folk ger de upp och viftar med vit flagga medan de pratar. Den du skjutit på eller slagit går alltid att prata med och skäller ut dig, 32 samtal som delas ut som kort (testas av `/check68.js`) |
| `src/traning.js` | Träning från startsidan: Gunilla och Amina i ninjakläder lär ut pareringarna i nio kapitel och resten av striden i sex (glida och skjuta, dyka och skjuta, slå tillbaka, slå i farten, från luften och underifrån) och rörelserna i sju (långhopp, bilar, väggar, tak, stolpar och räcken) mot en motståndare som slår på riktigt. Första gångerna stannar tiden vid glimten. Bara vilka kapitel som är klara sparas (testas av `/check84.js`, `/check85.js` och `/check86.js`) |
| `src/hunt.js` | Bosshunt: samma stad utan andra fiender, bossarna kommer till torget. Inget sparas |
| `src/wave.js` | Små vågor av döda som ibland kommer in från strålningsområdet, alltid utom synhåll. Inga kommer när allt är över, förrän tanterna har väckt dem |
| `src/skogsra.js` | Skogsråets slag: snabb höger, seg vänster, båda händerna och hopp, med rytm, poser och ljud. Här finns också polisens batongslag, Butikschefens köttyxa och Stinsens spade (testas av `/check37.js` och `/check55.js`) |
| `src/solgrand.js` | Solursgränd bakom det långa huset: mörk bottenvåning, trapphus, skärmtak, plattor, gatstensränder och ränna, spjälstaket och pergola. Även glasväggen på andra sidan Ångermannagatan (testas av `/check77.js`) |
| `src/mobil.js` | På mobil och surfplatta laddas inte spelet. Det här ligger först på sidan: en bild på hjälten i fem lägen (`src/mobil.webp`), så att han skakar på huvudet och säger åt en att skaffa en dator. Sedan avbryts resten av nedladdningen. Prova med `?mobil` (testas av `/check77.js`) |
| `src/arkaden.js` | Hörnet vid Solursgången: övervåningen på granitpelare och de stängda butikerna under (Cubus, Nordea, Forex, foto) |
| `src/park.js` | Solursparken med Soluret, dammen, allén, häckarna, lekplatsen och de stora träden, i verkliga mått. Vid Soluret strålar det: man ser det genom stängslet men kommer inte in (testas av `/check34.js`) |
| `src/kolgrillen.js` | Runt Grekiska Kolgrillsbaren: uteservering, parkering, stentrappan och nerfarten under Vittangigatan |
| `src/kortunnel.js` | Trappan vid tunnelbanehusets kortsida och gångtunneln under Kirunaplan, som mynnar på Bräckegatan |
| `src/oster.js` | Vällingbyvägen ner för backen förbi Västerortskyrkan, avspärrad av en fallen ek (testas av `/check65.js`) |
| `src/kombo.js` | Närstrid för den som lär sig den: rytmen, lyftet, avsparket in i de andra, stöten, varvet runt och svepet efter en rullning. Står under Hjälp (testas av `/check73.js`) |
| `src/hemkomst.js` | Dör man vaknar man hos den man sparade hos senast och får höra det. Mot bossar håller de räkningen: hur många gånger i rad, hur många träffar och hur mycket han hade kvar. Dör han ofta får han ett råd: parera, glid och skjut eller träna. Replikerna ligger i `src/prat.js` (testas av `/check74.js`) |
| `src/tyngd.js` | Bossarnas tyngd: hela kroppen laddar och följer med i slaget, svarar när man träffar och tappar fotfästet när de missar. Vapnet kan fastna i marken. Bossarnas slag och rusningar sopar undan andra zombier, och en zombie som missar en kan träffa sin kompis (testas av `/check91.js`) |
| `src/svep.js` | Att varje slag från varje boss går att blockera och rulla undan testas av `/check72.js`. Bossarnas tunga slag: luften efter vapnet, stenar som lyfter, sprickor i marken och kameran som backar (testas av `/check65.js`). Glimten på vapnet kommer alltid lika långt före träffen, och från den går det att parera |
| `src/minigun.js` | Minigunen man får av Stinsen när allt är över: piporna måste varva upp, den tar aldrig slut men blir för het, och oväsendet lockar in nya utifrån (testas av `/check87.js`) |
| `src/vittangi.js` | Vittangigatan vid biblioteket efter Street View: långa huset, tegelhusen, gatstenen, muren och kastanjen |
| `src/specials.js` | Det bossarna lämnar efter sig: k-pist, kottar, surströmming och Skogsråets armborst, och polisbilen (testas av `/check10.js` och `/check67.js`) |
| `src/bracke.js` | Parkeringsdäcket på andra sidan Kirunagatan, Bräckegatan en våning ner med utsikt mot perrongen, och Kirunagatan ner för backen i väster. Båda gatorna är avspärrade längst bort (testas av `/check64.js`) |
| `src/gangen.js` | Solursgången: gången under Ångermannagatan mellan Hemköp och parken, med trappa och räcken |
| `src/garage.js` | Ångermannagatan med refug och övergångsställe, huset med butikerna och Solursgaraget. Garaget är stängt och insidan laddas inte; öppna sidan med `?garage` (eller sätt `OPEN` till true) för att komma in |
| `src/mcdonalds.js` | McDonald's på Ångermannagatan 157, nerstängt |
| `src/wild.js` | Snälla måsar och en mycket sällsynt råtta, finns bara när man är nära |
| `src/dygn.js` | Dygnet: tio minuter natt och tio minuter dag |
| `src/around.js` | Vägen runt bilar och annat för de stora fienderna |
| `src/kirunaplan.js` | Kirunaplan med hållplatserna A–F och bussarna, och Vällingby läkarhus |
| `data/gator.md` | Vilken gata som är vilken och vad som ligger var, med spelets koordinater och kartlänkar. Skapas av `tools/gator.mjs` |
| `src/gab.js` | Småpratet: folk nära dig säger något i förbifarten, till dig eller till en kompis |
| `src/fest.js` | När allt är över är stan glad: alla som kan går till torget och står i ring runt en breakdancetävling eller dansar och pratar två och två. Butiksfolket är mest kvar men följer med ibland (testas av `/check92.js`) |
| `src/people.js` | De levande i butikerna: personal och kunder |
| `src/fronts.js` | Skyltfönstren (åtta sorters butiker), skyltbanden, skyltarna under taken och Kfems fasader, efter Street View |
| `src/sparrhall.js` | Spärrhallen efter foto: hög hall med svart stål, spärrarna och de blå tavlorna |
| `src/klotter.js` | Små rader som folk skrivit på väggarna med penna eller krita, och Gabbes stora målning på muren i backen på Ångermannagatan |
| `src/dack.js` | Parkeringen under bussarna, mellan gångtunneln och perrongen |
| `src/perrong.js` | Perrongerna i tunnelbanan efter foton: mittspåret, pelarna, skyltarna, trapporna till Lyckselevägen (blockerat), klottret |
| `src/arevagen.js` | Årevägen ner mot Grimsta: backen, granitmuren, avspärrningen vid foten, parkeringen och hallen med Willys, Lidl och Clas Ohlson. Trappan upp från Vilhelminagatan och Matmissionen (testas av `/check93.js`) |
| `src/grimsta.js` | Utsikten från Årevägen som man ser men aldrig når: Vällingby rondell med stolpen och den röda ringen, Grimsta krog, Grimsta torg, Daisy's, St1 och ÖoB, på sina riktiga platser (OpenStreetMap) och höjder (`data/rondell.json`). Marken är en enda målad bild, allt ritas i nio omgångar (testas av `/check111.js`) |
| `src/tips.js` | Tipset om att parera: första gången en boss träffar och man aldrig har parerat stannar spelet, och Gunilla och Amina visar i en pratbubbla hur samma boss slår, vapnet glimmar och mellanslag trycks ned. Ritas direkt av spelet, ingen film. En gång per sparat spel, aldrig i bossjakten, och går att stänga av under Tips i pausmenyn (`tools/check112.js`) |
| `src/olearys.js` | O'Learys: entrén med det sneda taket, uteserveringen och insidan |
| `src/backen.js` | Ångermannagatan förbi 170 och 172: backen, husen och murarna runt den och avspärrningen längst ner |
| `src/call.js` | Samtalet från tjejerna efter tredje bossen: signalen, svaret och den delade bilden |
| `src/walkers.js` | De fyra beväpnade som går mellan butikerna: vägarna, besöken, småpratet och replikerna |
| `src/duell.js` | När någon av de beväpnade skjuter: jakten, flykten, döden och ersättaren (testas av `/check50.js`) |
| `src/baronen.js` | Restaurang Baron vid Kirunaplan efter foton: fasaden, uteserveringen, puben och den arga gubben, som gestikulerar tyst och skriker när man pratar med honom |
| `src/logos.js` | Butiksskyltar ritade efter de riktiga, med positioner från OpenStreetMap (fanprojekt utan koppling till butikerna; varumärkena tillhör sina ägare) |
| `tools/extract-map.mjs` | Gör `data/map.json` av OpenStreetMap-data (`data/osm-raw.json`, ingår inte i repot) |

Kartdata © OpenStreetMaps bidragsgivare, ODbL. Typsnitt: League Spartan, Yellowtail, Barlow (fria licenser via Fontsource). 3D: three.js (MIT).
