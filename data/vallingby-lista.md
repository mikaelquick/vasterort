# Vad som skiljer spelet från riktiga Vällingby centrum

Uppmätt 2026-12-25. Källor: husens konturer från OpenStreetMap (jämförda med Google Maps satellitbild), butikernas bredd från centrumets egen karta (september 2022, vallingbycentrum.se), dagens butiker från centrumets butikslista, markhöjder från Lantmäteriets Min karta och utseendet från Street View 2016 till 2026.
Bredderna är avlästa ur en ritad karta: räkna med någon meters fel. x = öster, z = söder, i meter från spelets mitt.

## Stämmer redan
- Husens läge, storlek och avstånden mellan dem. Spelet bygger på kartans konturer. Stickprov: Åhlénshusets långsida är 87 m på kartan och cirka 88 m på satellitbilden.
- Själva centrumet är plant på riktigt: Pajalagatan, Vällingbygången, Vännäsgången, torget och Vällingbyplan ligger alla mellan 29,0 och 29,7 m över havet. Bussplatsen är också plan (den ligger på ett däck, parkeringen är 4 till 5 m lägre).

## 1. Sluttningar
| Plats | På riktigt | I spelet |
|---|---|---|
| Trappan mellan Fontänen och tandvården (-64,24 till -75,34) | upp 4,5 m, 36 steg | byggd |
| Trappan mellan Trappan och S:t Tomas kyrka (-110,-25 till -118,7) | upp 5 m, 40 steg | byggd |
| Platsen bakom Fontänen, Tegelhögen, biblioteket, Folkets hus | 5 till 8 m högre än torget | byggt i riktiga höjder |
| Vittangigatan | 32 m i norr, 38 vid biblioteket, 33 vid Vittangiplan, 27 i söder: en rygg 8 m över torget | byggd innanför gränsen |
| Trapporna vid (-28,118) | ner cirka 4 m, 30 steg | byggda |
| Ångermannagatan söderut, från (148,-20) till (184,90) | ner 2,5 m | plant |
| Vällingbyvägen förbi Västerortskyrkan, från korsningen (165,34) till (250,-3) | ner 3 m vid (222,14), 5 m vid (250,-3), 8 m vid kröken (293,-52) | byggd i `src/oster.js`, Street View juli 2026 |
| Ångermannagatan norrut, från (62,-112) till (-20,-190) | ner 2 m, sedan backen vid 170 och 172 | bara backen |
| Årevägen, från (160,132) till (84,226) | ner 5 m och vidare ner till 15 m över havet | backen finns |

## 2. Butiker med fel bredd eller läge
"Går in" = har ett rum. Nästan alla rum är 6,2 m breda och 5,8 m djupa i spelet, oavsett butik.

| Plats på centrumets karta | Butik | Riktig bredd | I spelet | Mitt på väggen (x,z) | Skyltens läge |
|---|---|---|---|---|---|
| H1 | (liten lokal) | 7 m | SAKNAS | 22,-48 |  |
| H2 | Guldfynd | 9 m | skylt | 27,-42 | fel läge 7 m |
| H3 | Twilfit | 8 m | skylt | 34,-36 | fel läge 88 m |
| H4 | Åhléns mot Pajalagatan | 20 m | SAKNAS | 44,-26 |  |
| H5 | Carlings | 8 m | skylt | 54,-16 |  |
| H6 | BikBok | 9 m | skylt | 60,-11 | fel läge 6 m |
| H7 | Dressmann | 10 m | skylt | 66,-4 | fel läge 4 m |
| H8 | Normal | 17 m | går in | 76,5 | fel läge 6 m |
| H10 | Tele2 | 6 m | skylt | 68,25 |  |
| H11 | Barnbolaget | 14 m | SAKNAS | 61,32 |  |
| H12 | Elgiganten Phone House | 6 m | skylt | 53,40 | fel läge 4 m |
| H13 | Apotek Hjärtat | 29 m | går in | 41,53 | fel läge 9 m |
| H15 | In & Finn | 12 m | SAKNAS | 12,45 |  |
| H16 | Restaurang (Re:bel 2022) | 12 m | SAKNAS | 4,37 |  |
| H17 | Partyland | 12 m | skylt | -5,29 | fel läge 16 m |
| H18 | O'Learys mot söder | 32 m | går in | -20,13 | fel läge 28 m |
| H18 | O'Learys mot torget | 37 m | går in | -19,-11 | fel läge 4 m |
| H4 | Åhléns mot torget | 10 m | SAKNAS | -2,-28 |  |
| H19 | Interflora | 9 m | går in | 5,-35 | fel läge 3 m |
| I8 | Lekia | 9 m | skylt | 90,20 | fel läge 4 m |
| I10 | Vällingby Outlet | 8 m | SAKNAS | 102,31 |  |
| I11 | Klackenbergs | 10 m | skylt | 108,37 | fel läge 9 m |
| I12 | Hallbergs Guld | 9 m | skylt | 115,44 | fel läge 5 m |
| I4 | Lindex | 15 m | går in | 62,43 | fel läge 7 m |
| I2 | Ticket | 10 m | skylt | 48,57 | fel läge 4 m |
| I14 | Stockholms Stadsmission | 29 m | skylt | 97,68 | fel läge 3 m |
| I15 | FS Guld | 7 m | SAKNAS | 85,81 |  |
| G5 | Espresso House | 10 m | går in | -12,-73 | fel läge 4 m |
| G7 | Pressbyrån | 12 m | går in | -37,-40 | fel läge 9 m |
| G3 | Baronen | 10 m | går in | -50,-84 | fel läge 9 m |
| G9 | Hårateljén | 6 m | skylt | -59,-37 | fel läge 2 m |
| G1 | Hårstudio Sthlm | 10 m | SAKNAS | -33,-94 |  |
| E14 | Cubus (2022) | 14 m | SAKNAS | 30,-51 |  |
| E13 | (ingen angiven) | 18 m | SAKNAS | 41,-41 |  |
| E12 | Glitter | 9 m | skylt | 51,-31 | fel läge 9 m |
| E11 | Ur & Penn | 8 m | skylt | 57,-26 | fel läge 9 m |
| E10 | Jarméus | 13 m | SAKNAS | 65,-18 |  |
| E9 | KappAhl | 15 m | skylt | 74,-9 | fel läge 4 m |
| E8 | Din Sko | 11 m | skylt | 83,-0 | fel läge 4 m |
| E7 | Synoptik | 20 m | skylt | 104,-15 | fel läge 4 m |
| E17 | Forex | 9 m | skylt | 46,-78 | fel läge 17 m |
| D2 | Mangal | 9 m | skylt | -40,-118 | fel läge 0 m |
| D3 | JM Tobak | 10 m | skylt | -33,-111 | fel läge 1 m |
| D4 | Umi & Chao | 8 m | skylt | -26,-105 | fel läge 2 m |
| D5 | Polisen | 8 m | skylt | -20,-99 | fel läge 0 m |
| D6 | Taco Bar | 8 m | skylt | -15,-93 | fel läge 3 m |
| D8 | Wayne's Coffee | 19 m | skylt | 1,-78 | fel läge 11 m |
| A1 | Smarteyes | 13 m | skylt | 86,-95 | fel läge 6 m |
| A2 | Arken Zoo | 16 m | skylt | 95,-84 | fel läge 6 m |
| A3 | Specsavers | 13 m | går in | 105,-74 | fel läge 5 m |
| A4 | Volkswagen | 20 m | SAKNAS | 116,-62 |  |
| A5 | Shades | 22 m | SAKNAS | 131,-46 |  |

Lägena för Glitter, Ur & Penn, Forex, Twilfit och Wayne's skiljer sig mellan centrumets karta och OpenStreetMap och ska kontrolleras i Street View innan de flyttas.
O'Learys: kartan ritar 32 x 37 m, spelet har 23 x 11 m efter foton. Kontrollera innan den byggs om.

**Byggt (`src/butiker.js`):** bredder, lägen och dagens butiker i tabellen, efter centrumets nyare karta från april 2026.

## 3. Butiker som bytts ut
Rättat efter kartan från april 2026: Partyland (H17) och Sushi Yama (G16) finns kvar. BikBok, Nilson, Backmans och Direkten är borta. Twilfit ligger på I10 och Rituals på H3. Panduro finns inte på kartan.

- Finns i spelet men inte i centrumets lista i dag: BikBok, Partyland, Nilson, Backmans, Sushi Yama, Direkten.
- Finns i dag men saknas i spelet: Barnbolaget, Panduro, Godishuset, Khazzoum Guldsmedja, FS Guld, Jarméus, In & Finn, Mat Ceylon, Munchie Chicken, Babas Burgers, Vällingby Spel & Tobak, Hårstudio Sthlm, Shades, Matmissionen.

## 4. Utseende
Allt nedan är byggt i `src/pajala.js`, efter Street View maj 2016:
- Undersidan av skärmtaken är grågrön med svarta konlampor på Åhléns hus, och krämvit med räfflad kant och runda taklampor på andra sidan Pajalagatan. Taken där når 3 m ut.
- Åhléns har röda lösa bokstäver, egna fönster i mässing 20 m längs Pajalagatan och en ingång från torget.
- Pajalagatan har en lång bänk med röda gavlar, två med mörka, fyra blomlådor med affischer, två stenklot och en papperskorg. De står längs östra sidan, 3 m från fönstren.
- V-Grillen (`src/grillen.js`) har sju sidor: rostfri front rakt åt söder med blå oval skylt, trä och blå neon på sidorna och på de två väggar som möts i ett hörn mot norr, dörrarna mot Coop, tak som lutar upp mot kunderna. Efter foton på Google Maps 2021 och 2024 och Street View 2016.

- Huset med Coop, Hemköp och SATS (`src/coophuset.js`) är lågt, två våningar, med ljus sten och glasband. Mot Ångermannagatan och gaveln är bottenvåningen brun betong i relief. Bara 47 m längst bort på Pajalagatan har sex våningar, med vita band och orange markiser (Polisen). Glaslådan sitter över ingången till SATS. Efter Street View 2016, 2023 och juli 2026.
- Ingången till Coop och Hemköp ligger i hörnet mot Solursgången (`WAY` i `src/store.js`), inte mitt för V-Grillen. Grillen står kvar enligt kartan; mitt emot den ligger Wayne's Coffee.
- Den mörka lådan i hörnet av Solursgången har räfflor och tre smala fönster även på sidan mot backen.

**Jämfört plats för plats 2026-12-26, från samma punkt i Street View och i spelet, och stämmer:** torget, Fontänen, Vällingbygången, Ångermannagatan vid McDonald's, Solursgången, bussplatsen och Kirunaplan.

**Solursgränd och Solursgaraget, jämfört och rättat 2026-12-26 (Street View juni 2022 och juli 2026), `src/solgrand.js`:**
- Det långa huset och de tre höga: vita väggar med grå plåt mellan fönstren, vita balkonger och mörkgrå bottenvåning. Grågröna trapphus med plåttak och ekdörr på gårdssidan.
- Marken på gården: grå plattor längs husen, asfalt mellan två gatstensränder och en rostig ränna. Ingen mittlinje. Kartans gata runt gården slutar nu där gården börjar.
- Spjälstaket med buskar och träd vid bilarna, svart pergola mellan två av de höga husen, stora buskar i hörnet mot kyrkan.
- In- och utfarten är asfalt, inte plattor.
- Butikerna på garagets framsida, från utfarten: Smarteyes, Arken Zoo, Specsavers, port 146, fönster med bilder från 1954, Solarium, Sefina pantbank.
- Andra sidan: glas från stolpe till stolpe på övervåningen, Nordic Wellness lodrätt, Fuji Foto i rött.

**Solursgränd, höjden rättad 2026-12-28 (Street View juni 2022 och juli 2026, satellitbild), `src/solhojd.js`:** gården ligger 2,8 m över gatan. Rampen, betongmurarna, gräsbanken, trappan vid garagets utfart, häcken och de två parkeringarna står på sina riktiga platser. Rampens längd och murarnas höjd är avlästa ur bilder: räkna med någon halvmeters fel.

**Ångermannagatan 158 till 170, byggt 2026-12-28 (Street View maj 2021 och juli 2026, satellitbild), `src/lagahus.js`:** höga husen vita framåt och gula bakåt med mörka balkonger, låga hus mellan dem, plattor, lindar, Josephs Bar på 158. Husens lägen är avlästa ur satellitbilden: räkna med någon meters fel.

## 5. Marken
Förut låg samma gatstensbild (6,4 m, raka rader) på alla gågator och torg. På riktigt (Street View 2016 till 2026, rakt ner):

| Plats | På riktigt |
|---|---|
| Pajalagatan | släta stenplattor: mörkgrå längs husen, brunröda band och ett ljust fält i mitten som delas av i rutor |
| Vännäsgången | mörka släta plattor, grå ram runt brunare fält, låga runda stenpollare |
| Vällingbygången | liten gatsten i bågar, med breda ljusa band som svänger genom gången |
| Torget | gatsten i bågar runt ringarna; stenarna följer ringen, raka rader finns inte |
| Vällingbyplan vid Lindex | samma bågar och ljusa band som på torget, lång kantsten av granit längs butikerna, cirka 4 m ut |
| Solursgången | gatsten i bågar med ljusa band, murar av granit på sidorna |
| Bussplatsen | slät grå beläggning med fogar och lagningar; refuger och trottoar i gatsten med ljusa bågar |
| Ångermannagatan | ljusgrå asfalt, mittremsa av ljus sten med låg kant |

**Byggt (`src/mark.js`, refugen i `src/gator.js`):** allt i tabellen, även refugen av ljus gatsten på Ångermannagatan med luckor vid övergångsställena, granitkanten längs butikerna på Vällingbyplan, ljusa bågar på Solursgången och trottoaren vid bussplatsen, och de tre runda stenarna på Vännäsgången.

**Färger och storlek (jämfört rakt ner i Street View 2016 till 2022):** stenarna på torget är cirka 10 cm, i spelet 17 cm för att de ska synas. Ringarna är bruna inuti med ett gräddvitt band på cirka en meter, marken mellan dem är mörkt blågrå. Pajalagatan har mörkgrå plattor i raka rader, ljusgrå kanter och dova rödbruna band. Asfalten är neutralt grå. Inget av det är lila, det kommer bara av himlen.

**Runt om centrum (Street View 2016 till juli 2026), byggt i `src/mark.js` (`SLABS`, `YARDS`, `VIT`):** släta plattor i rödbrunt med grå band längs butikerna på Ångermannagatan och runt hörnet mot Vittangigatan, mörk smågatsten med ljusa bågar längs muren vid Vittangiplan, asfalt med kantsten bakom Fontänen, vid Kirunaplan och runt husen, gräsmattor med ren kant i övrigt. Trottoarerna utanför centrum är asfalt med granitkant.

**Vittangigatan vid biblioteket (Street View juli 2026), byggt i `src/vittangi.js`:** det långa huset har brun grov puts, tre våningar, vita fönsterfoder och ekdörrar med vita omfattningar. Biblioteket och Tegelhögen är av rött tegel med höga vita fönster och vita galler nertill. Smågatsten mellan dem och på trottoaren framför, rhododendron längs biblioteket, granitmur och kastanj söder om övergångsstället. Bilarna står i rad på det långa husets sida.

## 6. Hallen nedanför rulltrappan och Coop
Efter foton på Google Maps 2019 till december 2026.

| Plats | På riktigt |
|---|---|
| Coops framsida | glas från golv till tak, svart band med grön logga och "Öppet 8–22", kassorna syns direkt bredvid rulltrappan |
| Till höger om ingången | två svarta pantmaskiner med gröna rutor |
| Mitt emot Coop | Hälsokosten: ljusblå lysande skylt, trägolv, tak av trärutor |
| Samma plan | Kilimanjaro: gul skylt med svart text, mörkt golv, hyllor med hår |
| Hallen | stora grå stenplattor, vitt tegel, vinröd kant med vit ljuslinje runt hålet |

**Byggt (`src/store.js`):** allt i tabellen. Exakt var Kilimanjaro, bankomaten, fotobåset och toaletterna sitter är en gissning. Coops insida är påhittad med flit, med svenska varor.

## Genomgång 27 december 2026

Jämfört med Street View (Vällingbyplan juni 2022, Kfem maj 2019 och juli 2026).

**Rättat:** på Vällingbyplan står sju träd på en stenremsa mellan parkeringens två rader, och parkeringen är gatsten i stället för gräs. Kfem är sluten med vita glasskivor mot Årevägen, med en ståldörr och skyltfönster bara i hörnet mot Vällingbyplan. Porten på Bräckegatan som hängde en våning upp är borta. Tre portar vid gränsen (192, 74), (-141, -85) och (-169, -75) går att gå in i hela vägen.

**Skiljer sig fortfarande:** Kfems tak lutar och sticker ut långt över hörnet, och entrén i andra änden ligger indragen under huset. O'Learys är 23 x 11 m i spelet, 32 x 37 m på kartan. Skyltarna är inte jämförda med kartan från april 2026 den här gången.
