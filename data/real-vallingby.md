# How the game differs from the real Vällingby Centrum

Measured 2026-12-25. Sources: the outlines of the houses from OpenStreetMap (compared with the satellite picture of Google Maps), the width of the shops from the centre's own map (September 2022, vallingbycentrum.se), today's shops from the centre's list of shops, ground heights from Min karta by Lantmäteriet (the Swedish land survey), and the looks from Street View 2016 to 2026.
The widths are read off a drawn map: reckon with an error of a metre or so. x = east, z = south, in metres from the middle of the game.

## Already right
- The position and size of the houses and the distances between them. The game is built on the outlines of the map. Spot check: the long side of the Åhléns house is 87 m on the map and about 88 m in the satellite picture.
- The centre itself really is flat: Pajalagatan, Vällingbygången, Vännäsgången, the square and Vällingbyplan all lie between 29.0 and 29.7 m above the sea. The bus station is flat too (it is on a deck, the car park is 4 to 5 m lower).

## 1. Slopes
| Place | In reality | In the game |
|---|---|---|
| The stairs between Fontänen and the dentist (-64,24 to -75,34) | up 4.5 m, 36 steps | built |
| The stairs between Trappan and S:t Tomas kyrka (-110,-25 to -118,7) | up 5 m, 40 steps | built |
| The place behind Fontänen, Tegelhögen, the library, Folkets hus | 5 to 8 m above the square | built at real heights |
| Vittangigatan | 32 m in the north, 38 by the library, 33 by Vittangiplan, 27 in the south: a ridge 8 m above the square | built inside the limit |
| The stairs at (-28,118) | down about 4 m, 30 steps | built |
| Ångermannagatan southwards, from (148,-20) to (184,90) | down 2.5 m | flat |
| Vällingbyvägen past Västerortskyrkan, from the crossing (165,34) to (250,-3) | down 3 m at (222,14), 5 m at (250,-3), 8 m at the bend (293,-52) | built in `src/oster.js`, Street View July 2026 |
| Ångermannagatan northwards, from (62,-112) to (-20,-190) | down 2 m, then the hill at 170 and 172 | only the hill |
| Årevägen, from (160,132) to (84,226) | down 5 m and on down to 15 m above the sea | the hill is there |

## 2. Shops with the wrong width or place
"Can enter" = has a room. Almost every room is 6.2 m wide and 5.8 m deep in the game, whatever the shop.

| Place on the centre's map | Shop | Real width | In the game | Middle of the wall (x,z) | Place of the sign |
|---|---|---|---|---|---|
| H1 | (small premises) | 7 m | MISSING | 22,-48 |  |
| H2 | Guldfynd | 9 m | sign | 27,-42 | off by 7 m |
| H3 | Twilfit | 8 m | sign | 34,-36 | off by 88 m |
| H4 | Åhléns towards Pajalagatan | 20 m | MISSING | 44,-26 |  |
| H5 | Carlings | 8 m | sign | 54,-16 |  |
| H6 | BikBok | 9 m | sign | 60,-11 | off by 6 m |
| H7 | Dressmann | 10 m | sign | 66,-4 | off by 4 m |
| H8 | Normal | 17 m | can enter | 76,5 | off by 6 m |
| H10 | Tele2 | 6 m | sign | 68,25 |  |
| H11 | Barnbolaget | 14 m | MISSING | 61,32 |  |
| H12 | Elgiganten Phone House | 6 m | sign | 53,40 | off by 4 m |
| H13 | Apotek Hjärtat | 29 m | can enter | 41,53 | off by 9 m |
| H15 | In & Finn | 12 m | MISSING | 12,45 |  |
| H16 | Restaurang (Re:bel 2022) | 12 m | MISSING | 4,37 |  |
| H17 | Partyland | 12 m | sign | -5,29 | off by 16 m |
| H18 | O'Learys towards the south | 32 m | can enter | -20,13 | off by 28 m |
| H18 | O'Learys towards the square | 37 m | can enter | -19,-11 | off by 4 m |
| H4 | Åhléns towards the square | 10 m | MISSING | -2,-28 |  |
| H19 | Interflora | 9 m | can enter | 5,-35 | off by 3 m |
| I8 | Lekia | 9 m | sign | 90,20 | off by 4 m |
| I10 | Vällingby Outlet | 8 m | MISSING | 102,31 |  |
| I11 | Klackenbergs | 10 m | sign | 108,37 | off by 9 m |
| I12 | Hallbergs Guld | 9 m | sign | 115,44 | off by 5 m |
| I4 | Lindex | 15 m | can enter | 62,43 | off by 7 m |
| I2 | Ticket | 10 m | sign | 48,57 | off by 4 m |
| I14 | Stockholms Stadsmission | 29 m | sign | 97,68 | off by 3 m |
| I15 | FS Guld | 7 m | MISSING | 85,81 |  |
| G5 | Espresso House | 10 m | can enter | -12,-73 | off by 4 m |
| G7 | Pressbyrån | 12 m | can enter | -37,-40 | off by 9 m |
| G3 | Baronen | 10 m | can enter | -50,-84 | off by 9 m |
| G9 | Hårateljén | 6 m | sign | -59,-37 | off by 2 m |
| G1 | Hårstudio Sthlm | 10 m | MISSING | -33,-94 |  |
| E14 | Cubus (2022) | 14 m | MISSING | 30,-51 |  |
| E13 | (none given) | 18 m | MISSING | 41,-41 |  |
| E12 | Glitter | 9 m | sign | 51,-31 | off by 9 m |
| E11 | Ur & Penn | 8 m | sign | 57,-26 | off by 9 m |
| E10 | Jarméus | 13 m | MISSING | 65,-18 |  |
| E9 | KappAhl | 15 m | sign | 74,-9 | off by 4 m |
| E8 | Din Sko | 11 m | sign | 83,-0 | off by 4 m |
| E7 | Synoptik | 20 m | sign | 104,-15 | off by 4 m |
| E17 | Forex | 9 m | sign | 46,-78 | off by 17 m |
| D2 | Mangal | 9 m | sign | -40,-118 | off by 0 m |
| D3 | JM Tobak | 10 m | sign | -33,-111 | off by 1 m |
| D4 | Umi & Chao | 8 m | sign | -26,-105 | off by 2 m |
| D5 | Polisen | 8 m | sign | -20,-99 | off by 0 m |
| D6 | Taco Bar | 8 m | sign | -15,-93 | off by 3 m |
| D8 | Wayne's Coffee | 19 m | sign | 1,-78 | off by 11 m |
| A1 | Smarteyes | 13 m | sign | 86,-95 | off by 6 m |
| A2 | Arken Zoo | 16 m | sign | 95,-84 | off by 6 m |
| A3 | Specsavers | 13 m | can enter | 105,-74 | off by 5 m |
| A4 | Volkswagen | 20 m | MISSING | 116,-62 |  |
| A5 | Shades | 22 m | MISSING | 131,-46 |  |

The places of Glitter, Ur & Penn, Forex, Twilfit and Wayne's differ between the centre's map and OpenStreetMap, and are to be checked in Street View before they are moved.
O'Learys: the map draws 32 x 37 m, the game has 23 x 11 m after photos. Check before it is rebuilt.

**Built (`src/butiker.js`):** widths, places and today's shops in the table, after the centre's newer map from April 2026.

## 3. Shops that have been replaced
Corrected after the map from April 2026: Partyland (H17) and Sushi Yama (G16) are still there. BikBok, Nilson, Backmans and Direkten are gone. Twilfit is at I10 and Rituals at H3. Panduro is not on the map.

- In the game but not in the centre's list today: BikBok, Partyland, Nilson, Backmans, Sushi Yama, Direkten.
- There today but missing in the game: Barnbolaget, Panduro, Godishuset, Khazzoum Guldsmedja, FS Guld, Jarméus, In & Finn, Mat Ceylon, Munchie Chicken, Babas Burgers, Vällingby Spel & Tobak, Hårstudio Sthlm, Shades, Matmissionen.

## 4. Looks
Everything below is built in `src/pajala.js`, after Street View May 2016:
- The underside of the canopies is grey-green with black cone lamps on the Åhléns house, and cream white with a fluted edge and round ceiling lamps on the other side of Pajalagatan. The roofs there reach 3 m out.
- Åhléns has loose red letters, brass windows of its own for 20 m along Pajalagatan and an entrance from the square.
- Pajalagatan has one long bench with red ends, two with dark ones, four flower boxes with posters, two stone balls and a litter bin. They stand along the east side, 3 m from the windows.
- V-Grillen (`src/grillen.js`) has seven sides: a stainless front straight to the south with an oval blue sign, wood and blue neon on the sides and on the two walls that meet in a corner to the north, the doors towards Coop, and a roof that slopes up towards the customers. After photos on Google Maps 2021 and 2024 and Street View 2016.

- The house with Coop, Hemköp and SATS (`src/coophuset.js`) is low, two floors, with light stone and bands of glass. Towards Ångermannagatan and the gable the ground floor is brown concrete in relief. Only 47 m at the far end of Pajalagatan has six floors, with white bands and orange awnings (the police). The glass box sits above the entrance to SATS. After Street View 2016, 2023 and July 2026.
- The entrance to Coop and Hemköp is in the corner towards Solursgången (`WAY` in `src/store.js`), not opposite V-Grillen. The grill stays where the map has it; opposite it is Wayne's Coffee.
- The dark box in the corner of Solursgången has flutes and three narrow windows on the side towards the hill too.

**Compared place by place 2026-12-26, from the same point in Street View and in the game, and right:** the square, Fontänen, Vällingbygången, Ångermannagatan by McDonald's, Solursgången, the bus station and Kirunaplan.

**Solursgränd and Solursgaraget, compared and corrected 2026-12-26 (Street View June 2022 and July 2026), `src/solgrand.js`:**
- The long house and the three tall ones: white walls with grey metal between the windows, white balconies and a dark grey ground floor. Grey-green stairwells with a metal roof and an oak door on the yard side.
- The ground in the yard: grey slabs along the houses, asphalt between two edges of setts and a rusty gutter. No centre line. The map's street round the yard now ends where the yard begins.
- A picket fence with bushes and trees by the cars, a black pergola between two of the tall houses, big bushes in the corner towards the church.
- The way in and out is asphalt, not slabs.
- The shops on the front of the garage, from the exit: Smarteyes, Arken Zoo, Specsavers, door 146, windows with pictures from 1954, Solarium, Sefina pantbank.
- The other side: glass from post to post on the upper floor, Nordic Wellness vertically, Fuji Foto in red.

**Solursgränd, the height corrected 2026-12-28 (Street View June 2022 and July 2026, satellite picture), `src/solhojd.js`:** the yard lies 2.8 m above the street. The ramp, the concrete walls, the grass bank, the stairs by the garage exit, the hedge and the two car parks are in their real places. The length of the ramp and the height of the walls are read off pictures: reckon with an error of half a metre or so.

**Ångermannagatan 158 to 170, built 2026-12-28 (Street View May 2021 and July 2026, satellite picture), `src/lagahus.js`:** the tall houses white in front and yellow at the back with dark balconies, low houses between them, slabs, limes, Josephs Bar at 158. The places of the houses are read off the satellite picture: reckon with an error of a metre or so.

## 5. The ground
Before, the same picture of setts (6.4 m, straight rows) lay on every pedestrian street and square. In reality (Street View 2016 to 2026, straight down):

| Place | In reality |
|---|---|
| Pajalagatan | smooth stone slabs: dark grey along the houses, brownish red bands and a light field in the middle divided into squares |
| Vännäsgången | dark smooth slabs, a grey frame round browner fields, low round stone bollards |
| Vällingbygången | small setts in arcs, with broad light bands that curve through the street |
| The square | setts in arcs round the rings; the stones follow the ring, there are no straight rows |
| Vällingbyplan by Lindex | the same arcs and light bands as on the square, a long granite kerb along the shops, about 4 m out |
| Solursgången | setts in arcs with light bands, granite walls on the sides |
| The bus station | smooth grey surface with joints and repairs; islands and pavement in setts with light arcs |
| Ångermannagatan | light grey asphalt, a middle strip of light stone with a low edge |

**Built (`src/mark.js`, the traffic island in `src/gator.js`):** everything in the table, also the island of light setts on Ångermannagatan with gaps at the crossings, the granite edge along the shops on Vällingbyplan, light arcs on Solursgången and the pavement by the bus station, and the three round stones on Vännäsgången.

**Colours and size (compared straight down in Street View 2016 to 2022):** the stones on the square are about 10 cm, in the game 17 cm so that they can be seen. The rings are brown inside with a cream white band of about a metre, the ground between them is dark blue-grey. Pajalagatan has dark grey slabs in straight rows, light grey edges and dull reddish brown bands. The asphalt is neutral grey. None of it is purple, that only comes from the sky.

**Round the centre (Street View 2016 to July 2026), built in `src/mark.js` (`SLABS`, `YARDS`, `VIT`):** smooth reddish brown slabs with grey bands along the shops on Ångermannagatan and round the corner towards Vittangigatan, small dark setts with light arcs along the wall by Vittangiplan, asphalt with a kerb behind Fontänen, by Kirunaplan and round the houses, lawns with a clean edge elsewhere. The pavements outside the centre are asphalt with a granite edge.

**Vittangigatan by the library (Street View July 2026), built in `src/vittangi.js`:** the long house has coarse brown render, three floors, white window frames and oak doors with white surrounds. The library and Tegelhögen are red brick with tall white windows and white bars at the bottom. Small setts between them and on the pavement in front, rhododendron along the library, a granite wall and a chestnut south of the crossing. The cars stand in a row on the side of the long house.

## 6. The hall below the escalator, and Coop
After photos on Google Maps from 2019 to December 2026.

| Place | In reality |
|---|---|
| The front of Coop | glass from floor to ceiling, a black band with a green logo and "Öppet 8–22", the checkouts are seen right beside the escalator |
| To the right of the entrance | two black bottle return machines with green squares |
| Opposite Coop | Hälsokosten: light blue lit sign, wooden floor, ceiling of wooden squares |
| Same floor | Kilimanjaro: yellow sign with black text, dark floor, shelves of hair |
| The hall | big grey stone slabs, white brick, a wine-red edge with a white line of light round the hole |

**Built (`src/store.js`):** everything in the table. Exactly where Kilimanjaro, the cash machine, the photo booth and the toilets are is a guess. The inside of Coop is made up on purpose, with Swedish goods.

## Review of 27 December 2026

Compared with Street View (Vällingbyplan June 2022, Kfem May 2019 and July 2026).

**Corrected:** on Vällingbyplan seven trees stand on a strip of stone between the two rows of the car park, and the car park is setts instead of grass. Kfem is closed with white glass panels towards Årevägen, with a steel door, and has shop windows only in the corner towards Vällingbyplan. The door on Bräckegatan that hung one floor up is gone. Three doors by the limit (192, 74), (-141, -85) and (-169, -75) can be walked all the way into.

**Still different:** the roof of Kfem slopes and sticks far out over the corner, and the entrance at the other end is set back under the house. O'Learys is 23 x 11 m in the game, 32 x 37 m on the map. The signs were not compared with the map from April 2026 this time.
