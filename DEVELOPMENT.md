# Västerort: for developers

A Zelda-like 3D adventure in a cursed Vällingby Centrum, with 90s tracksuits, boomboxes and concrete suburbs.

- **Play:** https://mikaelquick.github.io/vasterort/ or build it yourself and open `dist/index.html` (one single file, no network needed). Needs a keyboard and preferably a mouse.
- **Develop:** `npm install`, then `npm run dev` → http://localhost:5174. `npm run build` writes `dist/index.html`.
- **Publish:** `npm run deploy` builds the game and puts it on GitHub Pages.

Places, people and bosses keep their Swedish names here, as in the game and in the file names.

## Movement

- F or mouse4 (the side button) jumps, R or mouse5 (the front one) reloads. Cars, benches and crates are vaulted with a hand on the roof.
- Hold F along a wall to run on it and press F again to kick off. Every wall works (`nearWall` in `world.js`). He is held half a metre out (`WALLGAP`), and the kick-off and the jump from a rail give speed (tested by `/check142.js`, look with `SPRING` in `/rida.js`).
- F once more in the air, straight at a wall, takes a few steps straight up it, and with F held he grabs the edge if his hands reach (`upWall` and `runUp` in `game.js`). Once per wall, after that you have to kick across to the wall opposite. That is how every flat roof in the centre is reached: street, canopy, roof (tested by `/check157.js` and `/check158.js`). Houses without a roof to stand on cannot be entered from above.
- From a roof he flies over whatever stands down in the street, only what is as high as he is stops him, and he always lands on free ground (`nerom` in `game.js`, tested by `/check163.js`).
- F in the air beside a zombie kicks off from it and gives a higher jump. Hold F past a lamp post to swing round it, he lets go when he is heading where you steer.
- Different moves one after another give back stamina (the meter turns gold), and a blow at full speed does not slow him down (tested by `/check70.js`).
- C or space in the air becomes a slide or a roll on landing, a blow in the air is a blow from above, and F in a slide is a long jump. C or space just before landing from more than 2.2 metres becomes a roll with extra speed, otherwise it is a heavy landing without damage (tested by `/check162.js`).
- 1 takes a pill. The mouse wheel changes weapon, and while the weapon wheel (hold Tab) is up the game stands still.
- Rails stop you from both sides: F beside a rail puts you on top of it, there you balance, Shift slides the way you look, and F or a step to the side jumps off. Hold Shift and press F along a bench or a low wall to slide on it (F alone goes over it). F at the end of a rail, or while steering sideways, takes you on to the next rail, bench or fountain within reach (`nextRail` in `rorelse.js`).
- You can also slide round the edges of the fountains, and get up on flat roofs and on walls with ground behind them, for example Fontänen from the back (tested by `/check154.js`).

## Checks

Run `fetch('/check.js').then(r => r.text()).then(eval)` in the console on the dev server. It plays through every quest and checks that everything can be reached. `/run.js` runs several in a row. They clear the save on the origin they run on, so use `a.localhost:5174` if you have a game of your own on `localhost:5174`. `node tools/prov.mjs` tells which ones belong to a change. Those not listed here are named beside their file further down.

- `/check2.js` sneaking, the shops, loading, and that the dead stay dead (clears the save on the dev server)
- `/check3.js` the doorways and the small shops
- `/check4.js` the metro station
- `/check5.js` the bosses, the sneak attack, the lures and the zombie kinds
- `/check6.js` the stairs by Fontänen, the people in the shops, the uniforms and the pharmacy
- `/check7.js` the runner, the guard, the gulls, and shots that hit their own
- `/check8.js` slide, weapon wheel, reloading, the women, gestures and objective markers
- `/check9.js` slow motion, the shop menu with pictures, the shadows in the windows, the ruins and the aura
- `/check10.js` the police boss, the SMG, the weapons of the bosses and the weapons on the map
- `/check11.js` the leap backwards, the jump away from bullets, the flip and the spin past bosses
- `/check12.js` the pills
- `/check13.js` ducking and the tired bosses
- `/check14.js` the creatures in the shop windows
- `/check15.js` the picture language and the lines, the boss films and the areas
- `/check16.js` the broken shop windows and the ground
- `/check17.js` the change to a loaded weapon and the walk out of a duck
- `/check18.js` jumping, jumping over cars, wall running, wall jumps and the blow from above
- `/check19.js` the melee weapons and the glass roof
- `/check20.js` talking to the people in and outside the shops
- `/check21.js` the passage under Ångermannagatan
- `/check22.js` that the garage is closed, and the street outside (open the page with `?garage` to get in and test the inside)
- `/check23.js` getting up after a duck, the graphics levels and the fps display
- `/check24.js` that he does not strike back by himself after a perfect parry (that whoever presses gets there is tested by `/check192.js`), and McDonald's
- `/check25.js` Kirunaplan with the bus stops, and Läkarhuset
- `/check26.js` that the dead, bosses too, lie there for half a minute and then are gone for good
- `/check27.js` the blow from below (V with a melee weapon in hand) and the jump attack (mouse1 while running)
- `/check28.js` that the bosses outdoors find their way round cars, and that their intro only comes when you meet
- `/check29.js` the gulls, the rat, and day and night
- `/check30.js` the stairs at the short side and the closed-off part down there
- `/check31.js` the pavements, and the stairs, the ramp and the outdoor seating at the charcoal grill
- `/check32.js` the escalators, Hemköp and Coop
- `/check33.js` the small talk
- `/check34.js` Solursparken
- `/check35.js` the passage under the house by Solursgången
- `/check36.js` the blows of Skogsrået
- `/check37.js` the waves from the radiation
- `/check38.js` the weapons in both hands
- `/check39.js` the boss hunt
- `/check40.js` the white flag
- `/check41.js` blocking against bosses
- `/check42.js` Baronen (in and out, the old man, the railing)
- `/check43.js` that the quest is on and saved from the start, and that the third boss gives the ticket
- `/check44.js` the armed ones who walk between the shops
- `/check45.js` the call from the girls, and the flag when you hit somebody
- `/check46.js` the hill on Ångermannagatan
- `/check47.js` Årevägen, the car park by Willys, and O'Learys
- `/check48.js` the platforms, the stairs to the hall at Lyckselevägen, and that you cannot get out there
- `/check150.js` the quick blows of Polisen to the beat, and the blow after the charge
- `/check151.js` the way from Solursgången to Coop
- `/check152.js` the camera while talking to people in the shops
- `/check154.js` the rails from every side, the edges of the fountains, the roofs and the walls
- `/check155.js` that you can get past the places in `likt.js`

`/perf.js` and `/perf2.js` measure frames along Pajalagatan and down in the metro. `/perf3.js` measures time, triangles and draw calls from four places, and `/perf4.js` counts late frames in 14 seconds of play, both in a visible tab. Light, sound and mouse are saved per computer in `vasterort-val`, apart from the save.

## Files

| File | What is in it |
| --- | --- |
| `src/world.js` | Buildings, ground, signs, props and collision |
| `src/game.js` | The player, the enemies, quests, camera |
| `src/textures.js` | Everything drawn: walls, windows, stones and leaves are drawn with a pen when the game starts |
| `src/characters.js`, `sky.js`, `audio.js`, `ui.js` | Figures, sky, sound, interface |
| `src/store.js` | The house with Hemköp and Coop: the escalator down to an open hall with the Coop checkouts beside it, Hälsokosten opposite and Kilimanjaro at the far end. Crunch & Sweets is up in the hall, Vapehuset and Nordiska Barber down there. Coop has a low ceiling at the checkouts and a high hall where the boss is (tested by `/check53.js`). Of the two gates into Coop the left one is open and the right one closed, and the zombies go round to the open one (tested by `/check101.js`). The back way from Solursgången (`passage`) comes out down here |
| `src/parkhojd.js` | Solursparken at its real heights (`data/parken.json`, measured in the map of Lantmäteriet, the Swedish land survey): five metres below the square at the mouth of the passage and seven at Soluret, so it is uphill all the way to Vällingby (tested by `/check147.js`) |
| `tools/dela.mjs` | Splits long lines in a source file, one statement per line: `node tools/dela.mjs src/game.js`. The file is only rewritten if it comes out the same when minified |
| `src/hojd.js` | The ground in the west at its real heights (`data/hojd.json`, measured in Lantmäteriet's map): the hill behind the square, Vittangigatan and four stairs up. Everything standing there is lifted when the town is built (tested by `/check54.js`; that the streets do not lie above the feet by `/check109.js`) |
| `src/bilvag.js` | The streets in the south-east at their real heights (measured in Lantmäteriet's map): Vittangigatan down to the crossing, Årevägen, and Ångermannagatan along Kfem |
| `src/varor.js` | The goods on the shelves, the pick and mix and the round pictures above the aisles, drawn in code |
| `src/butiker.js` | The real width, place and present name of the shops (tested by `/check51.js`) |
| `src/stangsel.js` | The limit of how far you can walk, along the backs of the houses (tested by `/check52.js`) |
| `src/rooms.js` | Doorways and small shops to hide in |
| `src/metro.js` | The metro station: the entrances from the square, the buses and the short sides of the house, the ticket gates, the stairs and the platforms |
| `src/lures.js` | The car alarms that lure zombies |
| `src/chef.js` | Handlaren, the shop manager in the dark at Coop. The shutter goes down behind you, and he stands chopping behind the meat counter on the open floor with glowing eyes. The others are among the shelves and can be taken by stealth. Come close and he climbs over the counter. At half his life the light almost goes out, and where he stands he draws a second axe; he never changes place, and what you have parried still counts. Five perfect dodges: the first time his glowing eyes are torn out, the second time his ears with the top of the head hanging after, the third time the whole head (tested by `/check69.js`, `/check173.js` and `/check178.js`) |
| `src/stinsstrid.js` | The last fight: how Stinsen arrives, his blows with the spade, the stamp, the train he calls and what happens when he falls. The variable `boss` lives here (tested by `/check55.js`, `/check76.js`, `/check78.js`, `/check80.js`, `/check102.js`, `/check156.js`, `/check87.js`, `/check92.js`) |
| `src/stinsen.js` | The second half of the last fight, on the square: Stinsen parries your blows and answers, and parried five times he goes down on his knee (tested by `/check76.js`). He telegraphs with the staff: a quick blow is short and a sweep is long, and the rows are R, CQ, SMS, AR, SK and 73 (`MORSE` and `TAKT` in `src/skogsra.js`, the beat is tested by `/check150.js`). Rows to a beat are always finished before he goes down on his knee. He never stands waiting on the ground, the stamp gives two waves towards the end, and the picture backs away at some parries. He never shoots, and the stamp is announced by a ring of fire that closes in on him (tested by `/check80.js`). He calls no help, it is only the two of you (tested by `/check156.js`) |
| `src/galen.js` | Stinsen goes mad in three steps (three quarters, half and a quarter of his life left): the cap slips and black runs from his eyes, he cracks and it burns inside, his chest bursts open, it gets dark and he laughs. Two short scenes, his twitching head, and how short the pauses between his rows are (`PAUS`). When no blow is on its way he laughs, shakes his fists or calls you to him (`hets`), so he never just stands there. How long he goes without a blow, and why, is measured with `/perf20.js`. From the second step the trains run on a timetable, and in the last there are two that cross (tested by `/check197.js`) |
| `src/vagor.js` | What Stinsen does to the ground: the wave of the stamp that you jump over (a standing jump is 1.5 m high), and the crack that glows before it bursts. Every boss blow into the ground throws up a ring that can be jumped (F), even in the middle of your own blow, but not if you stand exactly where the weapon lands (tested by `/check96.js`). `/check78.js` also covers his long rows, the first blow when he is on his knee, the stamina, the ammunition from the girls, and that what the bosses leave comes to you by itself |
| `src/bage.js` | The bow you have from the start: aim, hold and let go. The arrow really flies, drops a little at long range, stays where it hits and can be picked up, and whoever you kill leaves as many arrows as he was hit by. The arrows are shared with the crossbow (tested by `/check81.js`) |
| `src/vagnvakt.js` | Vagnvakten by Willys, one of the bosses you do not have to beat: the row of trolleys he always fights with and only holds in front of him when he runs at you, the trolleys he hurls away, how he follows, and what happens when half his life is gone. He has the nail gun (tested by `/check79.js`). `undan` rolls the row behind him while a fatality is done to him |
| `src/pressbyran.js` | Pressbyrån in the metro house: the door is inside the metro passage, towards the square there are only windows with yellow film, after photos from 2018 and 2022 |
| `src/porten.js` | The doorway of Styrelsen on Vittangigatan: the boss is hidden until you come too close, then there is a thumping and he breaks out through the wall |
| `src/styrelsen.js` | Styrelsen on Vittangigatan, optional: three heads on one body. The head that wakes shows which blow is coming, and a shot in it breaks the blow off. Throws the cars in the street, claps his hands together over whoever crouches, and hits himself when he is fooled at the end. Four of his rows are morse (`MORSE` in `src/skogsra.js`), a quick blow is short and a heavy one long: V, K, NU and SOS. The outer heads are torn off in the first two fatalities, and then the middle one has to warn for their blows too. In the third the last one is torn off, and he dies of it however much life he has left. Has the real revolver, `magnum` in the code (tested by `/check106.js`) |
| `src/vildsvin.js` | Vildsvinet, the boar in the car park behind Kirunaplan, optional and secret: when you walk in among the cars a shadow grows on the asphalt and he falls from the sky. Charges, bites in rows, tosses with the tusks, and rises on his hind legs and strikes the ground (a ring to jump over). Ordinary zombies keep away. Has the semi-automatic shotgun, `halvauto` in the code (tested by `/check132.js`, also that nobody hears or sees through the ground, `under` in `game.js`) |
| `src/sista.js` | The last charge of Vildsvinet: he looks dead but gets up, time sinks softly into slow motion, and three sore spots have to be shot before he arrives. If he arrives you die, if you dodge him he comes again. If every weapon is empty the pistol never runs out here (tested by `/check132.js`) |
| `src/vem.js` | Who you are. Can be changed in the middle of the game from the pause menu (tested by `/check136.js`). The blue one is a hip-hop guy in a blue tracksuit, bucket hat and gold chain, with a head drawn like those of the zombies (`src/hiphop.js`, `penHead` in `src/drawn.js`). A new game opens a page where you choose: the blue one, Göte, Gunilla or Amina (`#vem`). Göte starts outside his own hatch and the blue one sells instead. If you are Gunilla or Amina the other one stands alone by the lantern and says everything herself, and the skirt follows the legs. In Boss rush the looks are random (tested by `/check133.js`, `/check134.js` and `/check135.js`). The pictures `src/spring-*.webp` and `src/utseende.webp` are made with `tools/spring.js` |
| `src/galt.js` | The body of Vildsvinet and how it moves: four legs, jaw and tusks, with the hooves always on the ground |
| `src/grannfrun.js` | Grannfrun in the yard at Solursgränd, optional: an ordinary zombie with a pink bow and an axe as long as she is. When you come up into the yard the windows go dark one by one and then her door opens. The axe is too heavy for her: it drags, takes her round until she is dizzy, and gets stuck in the ground. Has the hunting rifle with a scope, `studsare` in the code (tested by `/check124.js`). The axe never goes through a body: `utanfor` moves it out (tested by `/check186.js`), and she drops it when a fatality begins, `slappYxan` (tested by `/check193.js`). Between the tricky rows comes a calm one, for her, Polisen, Skogsrået and Handlaren (`VILA` in `src/skogsra.js`): never more than two tricky ones in a row and never two calm ones (tested by `/check191.js`) |
| `src/hanskratt.js` | The boss who kills you laughs: he finishes his blow, turns to you, throws his head back and laughs in his own voice, and only then comes the death screen (tested by `/check187.js`) |
| `src/spark.js` | The electric scooter, secret: whoever has finished the game can take the one that the rider on Ångermannagatan falls off (E), and two always stand parked where he rides, also in a new game and after waking up. It has no engine sound, only the tyres and a thin whine (`rull` in `audio.js`), and rider and scooter lean as one piece (`stand` in `fler.js`). W throttle, S brake, A, D and the mouse steer, F jump, E get off. With the right button held he aims and shoots with one hand and keeps the other on the handlebars (`staPa`): the mouse is then free and only A and D steer, and afterwards he looks back to the road. The bow and the minigun take both hands, so another gun comes up (tested by `/check199.js`). Only outdoors and never against a boss (tested by `/check190.js`, the speed is measured with `/perf19.js`) |
| `tools/bild.js` | The pictures and the clip in `README.md`, taken from the game (the folder `docs`) |
| `src/skuggor.js` | The shadows of everything that stands still are kept and only redrawn when you have walked eight metres or something was moved; only what moves is drawn every time (tested by `/check180.js`) |
| `src/bosstips.js` | Talk to the women by the lanterns and they always tell you where there is a boss you have not beaten, a new one each time (tested by `/check175.js`) |
| `src/steg.js` | How each boss moves: Skogsrået circles and vanishes in leaves, Handlaren walks round you without leaping away or throwing anything, Polisen walks straight at you and charges, Vagnvakten backs up to get speed, Stinsen walks round you (tested by `/check82.js`) |
| `src/satsa.js` | The run-up of Polisen before the charge: he backs, drops his shoulder, scrapes with his foot and is off (tested by `/check82.js`) |
| `src/hallen.js` | Lidl, Willys and the pharmacy by the car park, which can be entered. What you see is built bit by bit when you come near and thrown away when you have left (tested by `/check83.js`) |
| `src/gatunamn.js` | The name of the street you stand in, top right. Off from the start, switched on in the pause menu (tested by `/check23.js`) |
| `src/racken.js` | Every rail you can slide on: each long thin bar drawn in the town becomes a rail by itself if you can stand beside it and on it. Hold F along the rail in either direction (tested by `/check143.js` and `/check154.js`, `RACKEN()` in `/rida.js` draws them on a map). `findSeats` finds the benches and the low walls in the same way |
| `src/brutal.js` | The reward when it is your own perfect dodges that have worn a boss out (not when he has run himself tired): a special attack of a few seconds that starts by itself and takes 18 % of his life the first time, 22 % the second and 28 % after that (`COST`), and if almost nothing is left after the third he dies of it. The drops above the boss's life show how many are left (`G.tror`): five for all of them, and being hit costs one. Skogsrået has a horn broken off, with a close-up of his scream and your own laugh, and the horn is thrown on the ground; when both are gone one of them is driven into his neck, and that kills him. It begins the moment the fifth parry lands, also in the middle of a long row, and afterwards you always laugh in close-up. Vildsvinet has a tusk torn off in the same way. The truncheon of Polisen is snapped over the knee and he then fights with the stump (shorter reach, slightly less damage), next time the cap is torn off with the scalp in it, and at last the head, which kills him (tested by `/check194.js`). Vagnvakten loses his cap with the top of his head in it, then the eyes and at last the head, which kills him (tested by `/check195.js`). Grannfrun loses the bow, then the eyes and at last the whole head, which kills her (tested by `/check182.js`), and Stinsen the cap, then the scarf and at last his head, which ends the game there and then, also in the first half (tested by `/check196.js`). The others are written as lists of places and times in `src/domar.js` (tested by `/check145.js` and at the bosses' own places by `/check146.js`, `BRUTAL('polis')` in `/rida.js` draws one) |
| `src/respekt.js` | While you fight a boss the others stand in a ring and watch. Those the boss has called (`kallad`) fight, and whoever you hit hits back (tested by `/check144.js`) |
| `src/skamt.js` | The texts painted straight on the walls in the small shops and stairwells, and the shops' own things |
| `src/willys.js` | The car park by Willys and Clas Ohlson after reality: the cars, the trolley shelters, the signs, the windows and the entrance (tested by `/check79.js`) |
| `src/parad.js` | How the bosses are parried, different for each blow and each boss: jump aside, flip backwards, roll over the staff, limbo under the axe, spin past and slide under the leap of Skogsrået. Four of the blows are answered instead: the truncheon is knocked away, the axe sticks in the bat, the staff is grabbed and the row of trolleys gets a kick. The heavy blows have two ways each that take turns (cartwheel, knee slide, corkscrew, somersault, kicking off with the foot), and the same moves sometimes come against ordinary zombies (tested by `/check75.js` and `/check94.js`). If Vagnvakten comes straight on with the trolleys you hook the bat into the first one so that he flies (tested by `/check104.js`) |
| `src/egna.js` | Six dodges that exist only against one boss: a turn in the air with her axe, a ride on the back of Vildsvinet, a toss from his snout, and against Skogsrået up his arm with a flip over the horns and a handstand on the horns. The picture in a perfect dodge against a boss is taken from the side and moves by itself far enough away for both to be seen whole, `rama` and `bada` in `game.js`, and they bleed from what they get, `sar` (tested by `/check141.js`; `ALLA` in `tools/rida.js` shows several blows in the same picture). Treetops and trunks between the camera and the player are opened meanwhile (`W.sikt` in `world.js`). The distance when parrying is `LUFT` in `parad.js` and `rum` in `game.js`: whoever stands too close slides back so that the weapons meet (tested by `/check125.js`) |
| `src/raknare.js` | How many have played, on the start page. The number is kept at Abacus and every browser is counted once, only on the public page. The key that can change the counter is not in the project (tested by `/check126.js`) |
| `src/hugg.js` | What the player's own blows look like: nineteen blows, and every melee weapon has its own rows that are never repeated straight away. The feet decide the height of the body so that one foot is always on the ground. Looks only, damage and timing are the same (tested by `/check94.js` and `/check110.js`; `STRIP` in `tools/titta.js` shows them frame by frame). Ordinary blows have a longer wind-up and a quick snap (tested by `/check130.js`, also that he never jumps by himself beside a boss and that a held button strikes as fast as clicking) |
| `src/latt.js` | Makes the town lighter to carry: every corner is sent once instead of twice, and pictures and houses are let go from memory once the graphics card has them, around 580 MB. A picture that is redrawn during the game must have `keep` on its texture (tested by `/check95.js`). What is not seen is not recalculated, flat transparent signs are drawn once instead of twice, loose stones and lamps are kept in squares, and trees far away have 20 sides per clump of leaves instead of 80 (tested by `/check121.js`). If the browser loses the graphics the game saves, shows the loading screen and reloads itself (`tappad` in `src/main.js`). With `?koll` in the address all shapes are kept, which is needed by `/check97.js`, which goes through the whole area: that everything can be reached, and that nothing hangs in the air or sticks up out of the road |
| `src/torget.js` | The stone stairs between Fontänen and Kulturhuset Trappan, the market stalls and the strings of lights |
| `src/tomas.js` | S:t Tomas kyrka after the architect's drawings and photos: the bell tower against the back wall, the door with lamps and a noticeboard, the steel cross, the concrete wall towards Kirunaplan, the row of clipped limes and the circles in the paving (tested by `/check153.js`) |
| `src/aronsson.js` | Albert Aronssons torg behind Trappan: the grass by the stairs, clipped limes and benches along the church, the church's band of windows, two trees and the entrance to the dance school |
| `src/vittplan.js` | Vittangiplan: the level yard, the granite wall with red doors and a railing that holds up the car park, and the back of the house in the same stone |
| `src/gulls.js` | The zombie gulls: circle, dive and take your pills |
| `src/tegel.js` | The youth centre Tegelhögen at Vittangigatan 22 after the city's photos, with the door towards the car park: a foyer with table tennis and computers, the hall with a stage, the studio and the drum room. The ball can be kicked (tested by `/check148.js`) |
| `src/fontanen.js` | The cinema Fontänen inside, after photos and the architect's section: the foyer with the film stars and the counter, the landing with the mural, and the big auditorium where the rows of seats climb the hill. The curtain opens and a film starts when you come in. The four small auditoriums under the square do not exist (tested by `/check179.js`) |
| `src/jmtobak.js` | J.M. Tobak & Godis on Pajalagatan after photos, which can be entered: fridges, pick and mix, counter, fireworks. The ceiling of Coop is lowered under the shop (tested by `/check89.js`) |
| `src/sorter.js` | Five zombie kinds that each belong to one place: the fare dodger in the metro jumps over gates and cars, the cashier in Coop throws goods, one lies under parked cars and grabs your leg, the mushroom picker in the woods looks like a bush, and the guard by the square has a shield that flies off him if you strike from below |
| `src/fler.js` | Three more zombie kinds: the lady on Vällingbyplan has a walker that stops shots from the front but not in the head, strike it and it flies away and she falls. The scooter rider on Ångermannagatan comes at full speed and crashes if you step aside. The drunk outside Baronen strikes when he does not know it himself, sometimes hits other zombies and sometimes falls (tested by `/check98.js`) |
| `src/looks.js` | Seven more looks for the ordinary zombies (hospital gown, postman, hard rocker, graduate, baker, dressing gown, football fan) and six ways of walking |
| `src/igen.js` | When everything is done the ladies can wake the zombies again, and the bosses if you like. Minigun, weapons and daylight stay, the party waits until they have gone back to sleep (tested by `/check99.js`) |
| `src/icons.js` | The picture language: everything shown is pictures instead of words. What people say is short, rude Swedish |
| `src/knappar.js` | Controls: which key does what, changed from the start page and the pause menu and saved separately. The rest of the game only knows the keys it was written with; they are translated on the way in and in the key pictures. Help with every trick is beside it. Going to the start page needs no reload (tested by `/check105.js`) |
| `src/film.js` | The entrances of the bosses with a line, and their last words, once each, can be skipped. Stinsen comes over the roof of the nearest house, speaks from the edge and jumps down (tested by `/check102.js`). The entrance also comes at once if you hit the boss from far away (tested by `/check58.js` and `/check100.js`). Red and gold also go out while a film is running (`slockna` in `game.js`, tested by `/check149.js`) |
| `src/areas.js` | The areas: the square, the shop, the station, the police and the woods, with their own enemies |
| `src/drawn.js` | Drawn details in the faces: scars, wrinkles, teeth and hairs |
| `src/faces.js` | Mouths, teeth, tongues and eyes, and the grimaces in the conversations |
| `src/ruins.js` | After the bomb: collapsed tower blocks, rubble, fires, smoke and the cordon round the map |
| `src/shades.js` | The shadow figures in lit windows |
| `src/melee.js` | The melee weapons: bat, floorball stick, knife, axe and shovel. You carry one and swap with E |
| `src/aura.js` | The glow round the women until you have talked to them |
| `src/vitrines.js` | The creatures walking about in some of the shop windows |
| `src/windows.js`, `dwellers.js` | Shop windows with curtains, planks and blinds, and the smashed ones with a dead one inside that can be shot and struck (the blows are tested by `/check118.js`, the shots by `/check128.js`) |
| `src/mark.js` | The ground street by street: smooth slabs, setts in arcs and light bands |
| `src/pajala.js` | Pajalagatan and Åhléns after Street View: the colours and lamps of the canopies, benches, flower boxes, stone balls and the shop windows of Åhléns (tested by `/check56.js`) |
| `src/rorelse.js` | The canopies you can climb onto (hold F at the edge) and the rails you can slide down: where they are and when they can be reached. Also the edges of the fountains, the flat roofs, the market tents, the sloping roof of V-Grillen (`addTent`, you walk on the cloth in its own shape, tested by `/check181.js`) and where you can stand on a rail |
| `src/scener.js` | Events that seem random but are planned: when Handlaren is dead ten gather up there and come down the escalator when you are on your way out |
| `src/prat.js` | Everything people say: own conversations for each one in the shops, shared ones for every kind of person, and those of the armed ones. One line is one conversation, easy to add to |
| `src/taget.js` | The train that is not in service: if you are alone on the platform for a while it rolls in, the doors open and twelve get off |
| `src/lina.js` | The strings of lights over the square: where they hang, how they are drawn and how they give. Hold F when your hands reach a string (from the roof of Åhléns, the roof of Fontänen or the canopies) to ride it with the bat across it, let go of F to drop (`updLina` in `game.js`). With F held over a crowd you run on from shoulder to shoulder, and those you have trodden on fall (`updHuvud`; tested by `/check183.js`) |
| `src/taken.js` | What stands on the flat roofs in the centre, after the picture from above: the lantern on the station house, the glass dome and the solar panels on Åhléns, fans and skylights. What is high is solid and can be stood on. You step up on the edge round the roofs, and if you stop there you stay (`uppe` in `rorelse.js`; tested by `/check174.js`) |
| `src/coophuset.js` | The house with Coop, Hemköp and SATS after Street View: two low floors, the concrete wall towards Ångermannagatan, the glass box and the six-storey part where Polisen is |
| `src/grillen.js` | V-Grillen after photos from 2021 and 2024: a seven-sided house with Korv-Göte in the hatch, bar stools, a glass sign and parasols (tested by `/check57.js`). The fountain in front, the light pillar and the black benches are in `src/world.js` (`GRILLF`), after the map, the satellite picture and a photo (tested by `/check172.js`) |
| `src/paving.js` | Heaved stones, weeds, puddles, leaves and chalk on the ground, and the manhole covers: Swedish covers after photos, with A, K or Stockholm Vatten, and two kinds of grating |
| `src/women.js` | The women at the save points: Gunilla, Amina, Marisol, Britt-Marie and Ebele |
| `src/wheel.js` | The weapon wheel (hold Tab), with pictures taken of the game's own models |
| `src/gator.js` | The streets after the map: asphalt, kerbs, raised pavements, centre lines and crossings |
| `src/hands.js` | The melee weapon in the left hand and the gun in the right, and how it is carried on the back or under the arm |
| `src/reload.js` | Reloading with one hand at the belt, what falls out, and the rare spin |
| `src/tillfallen.js` | The rare things: the man in uniform who sneaks on the roofs and vanishes when he is seen, and the trolley that comes rolling (tested by `/check71.js`) |
| `src/solgard.js` | The yard on top of Solursgaraget: grass, climbing pyramid, wine-red bushes, bins and rows of cars, after Street View and the satellite picture |
| `src/flag.js` | If you shoot at people they give up and wave a white flag while they talk. Whoever you have shot at or struck can always be talked to and tells you off, 32 conversations dealt like cards (tested by `/check68.js`) |
| `src/traning.js` | Training from the start page: Gunilla and Amina in ninja clothes teach the parries in nine chapters, the rest of the fighting in six (slide and shoot, dive and shoot, strike back, strike at speed, from the air and from below) and the movement in seven (long jump, cars, walls, roofs, posts and rails) against an opponent who really strikes. The first times time stops at the glint. Only which chapters are done is saved (tested by `/check84.js`, `/check85.js` and `/check86.js`) |
| `src/hunt.js` | Boss hunt: the same town without other enemies, the bosses come to the square. Nothing is saved |
| `src/wave.js` | Small waves of the dead that sometimes come in from the radiation area, always out of sight. None come when it is all over, until the ladies have woken them |
| `src/skogsra.js` | The blows of Skogsrået: quick right, slow left, both hands and a leap, with rhythm, poses and sound. Here are also the truncheon blows of Polisen, the cleaver of Handlaren and the spade of Stinsen (tested by `/check37.js` and `/check55.js`). Every boss has rhythms of his own (`TAKT`, `BEAT`). Whoever is hit in the middle of a rhythm gets the next one a little slower, three steps at most, and it quickens again once he keeps up (`/check161.js`) |
| `src/solgrand.js` | Solursgränd behind the long house: dark ground floor, stairwells, canopies, slabs, edges of setts and a gutter, picket fence and pergola. Also the glass wall on the other side of Ångermannagatan (tested by `/check77.js`) |
| `src/solhojd.js` | The yard on Solursgaraget lies 2.8 m above the street: the ramp of Solursgränd with a wall and a grass bank, the stairs at the gable, the two car parks, the white base of the house by the church, and the way up for whoever is chasing you (tested by `/check119.js`) |
| `src/lagahus.js` | Ångermannagatan 158 to 170: the three tall houses are white in front and yellow at the back, two low white houses between them, slabs all the way in, and Josephs Bar with a glass veranda, green tin roof and outdoor seating. The bar cannot be entered (tested by `/check120.js`) |
| `src/mobil.js` | On phones and tablets the game is not loaded. This comes first on the page: a picture of the blue one in five positions (`src/mobil.webp`, made with `SKAKA` in `tools/spring.js`), so that he shakes his head and tells you to get a computer. Then the rest of the download is stopped. Try it with `?mobil` (tested by `/check77.js`) |
| `src/spring-*.webp` | The four you can be, in ten positions of a stride, photographed in the game with `tools/spring.js`. All four run through Vällingby on the loading screen (`#load` in `src/index.html`), in a new order each time, and only `transform` is moved so that it keeps moving while the town is being built |
| `src/meny.webp` | Six people from the town beside the buttons in the pause menu, each with a gesture. Photographed with `MENY()` in `tools/spring.js`. The menu and the settings page are in `src/index.html` (tested by `/check131.js`) |
| `src/arkaden.js` | The corner at Solursgången: the upper floor on granite pillars and the closed shops below (Cubus, Nordea, Forex, photo) |
| `src/park.js` | Solursparken with Soluret, the pond, the avenue, the hedges, the playground and the big trees, at real size. There is radiation at Soluret: you see it through the fence but cannot get in (tested by `/check34.js`) |
| `src/kolgrillen.js` | Round Grekiska Kolgrillsbaren: outdoor seating, car park, the stone stairs and the ramp under Vittangigatan |
| `src/kortunnel.js` | The stairs at the short side of the metro house and the foot tunnel under Kirunaplan, which comes out on Bräckegatan |
| `src/oster.js` | Vällingbyvägen down the hill past Västerortskyrkan, closed off by a fallen oak (tested by `/check65.js`) |
| `src/kombo.js` | Melee for whoever learns it: the rhythm, the launch, the kick into the others, the thrust, the turn and the sweep after a roll. Explained under Help (tested by `/check73.js`) |
| `src/hemkomst.js` | If you die you wake up with the one you last saved with and hear about it, with Korv-Göte if you died near the grill, and against a boss with the nearest one (tested by `/check140.js`). Against bosses they keep count: how many times in a row, how many hits and how much he had left. Whoever dies often gets advice: parry, slide and shoot, or train. The lines are in `src/prat.js` (tested by `/check74.js`) |
| `src/tyngd.js` | The weight of the bosses: the whole body winds up and follows through, answers when you hit it and loses its footing when they miss. The weapon can get stuck in the ground. The bosses' blows and charges sweep other zombies aside, and a zombie that misses you can hit its friend (tested by `/check91.js`) |
| `src/svep.js` | That every blow from every boss can be blocked and rolled away from is tested by `/check72.js`. The heavy blows of the bosses: the air behind the weapon, stones that lift, cracks in the ground and the camera that backs away (tested by `/check65.js`). The glint on the weapon always comes the same time before the hit, and from then on it can be parried. A blow always lands on the arms however late you parry (`/check160.js`) |
| `src/minigun.js` | The minigun you get from Stinsen when it is all over: the barrels have to spin up, it never runs out but overheats, and the noise lures in new ones from outside (tested by `/check87.js`) |
| `src/vittangi.js` | Vittangigatan by the library after Street View: the long house, the brick houses, the setts, the wall and the chestnut |
| `src/specials.js` | What the bosses leave behind: the SMG, the crossbow of Skogsrået and the M16 of Handlaren (three shots per press, `updTri` in `game.js`), and the police car (tested by `/check10.js`, `/check67.js` and `/check122.js`, which also make sure that the eyes above zombies are not seen through walls and that shots are not heard through whole houses, `thick` in `game.js`) |
| `src/bracke.js` | The parking deck on the other side of Kirunagatan, Bräckegatan one floor down with a view of the platform, and Kirunagatan down the hill in the west. Both streets are closed off at the far end (tested by `/check64.js`) |
| `src/gangen.js` | Solursgången: the passage under Ångermannagatan between Hemköp and the park, with stairs and railings. It goes down all the way, since the park lies five metres below the square. Under the bridge two doors opposite each other, after the city's plan from 2004: the open one to Coop and that of the garage, which is closed |
| `src/garage.js` | Ångermannagatan with its traffic island and crossing, the house with the shops, and Solursgaraget. The garage is closed and its inside is not loaded; open the page with `?garage` (or set `OPEN` to true) to get in |
| `src/mcdonalds.js` | McDonald's at Ångermannagatan 157, closed down |
| `src/wild.js` | Kind gulls and a very rare rat, exist only when you are near |
| `src/dygn.js` | Day and night: ten minutes of night and ten minutes of day |
| `src/around.js` | The way round cars and other things for the big enemies |
| `src/kirunaplan.js` | Kirunaplan with the stops A–F and the buses, and Vällingby läkarhus |
| `data/gator.md` | Which street is which and what stands where, with the game's coordinates and map links. Made by `tools/gator.mjs` |
| `src/gab.js` | The small talk: people near you say something in passing, to you or to a friend |
| `src/fest.js` | When it is all over the town is happy: everybody alive goes to the square, also the shop people, the ticket inspector, Korv-Göte and the women by the other lanterns. They stand in a ring round a breakdance contest, or dance and talk two by two (tested by `/check92.js`) |
| `src/people.js` | The living in the shops: staff and customers |
| `src/fronts.js` | The shop windows (eight kinds of shops), the sign bands, the signs under the roofs and the fronts of Kfem, after Street View |
| `src/sparrhall.js` | The ticket hall after a photo: a high hall with black steel, the gates and the blue boards |
| `src/klotter.js` | Small lines people have written on the walls with pen or chalk, and Gabbe's big painting on the stone wall by the car park, opposite the door to Tegelhögen. Also puts up the two in `src/malningar.js` |
| `src/malningar.js` | Two more big paintings by friends, each in a style of its own: Niclas in chrome, small, on the back of Trappan, Hampus in green script on the dark gable by the pergola in the north-east (tested by `/check117.js`) |
| `src/malningar2.js` | Two small paintings by friends: Danne in comic book style in the yard with the bins at (59, 169), Stefan as a striped ribbon in 70s colours on the concrete by the tunnel (-133, -86) (tested by `/check117.js`) |
| `src/dack.js` | The car park under the buses, between the foot tunnel and the platform |
| `src/perrong.js` | The metro platforms after photos: the middle track, the pillars, the signs, the scribbles and the glass stairwell towards Lyckselevägen. At the bottom of the stairs the shutter is down, and behind it you see the small ticket hall (tested by `/check48.js`) |
| `src/arevagen.js` | Årevägen down towards Grimsta: the hill, the granite wall, the barrier at the foot, the car park and the building with Willys, Lidl and Clas Ohlson. The stairs up from Vilhelminagatan, and Matmissionen (tested by `/check93.js`) |
| `src/likt.js` | Eleven places corrected after Street View on 30 December: Kirunagatan 4, the tower block south of Vittangigatan, the closed side of Clas Ohlson, the wall and the entrance to Åregaraget, the glass roofs, the sign of Grekiska, the flower boxes, the outdoor seating of McDonald's, the wall by the car park and the ground along Kirunagatan and Årevägen (tested by `/check155.js`). Also the white and yellow tower blocks on Vittangigatan with hedges and a door, the pink gable at Solursgränd and the tall street lamps along the three big streets |
| `src/entre.js` | The main entrance of Kfem towards Ångermannagatan after Street View 2022 and 2026: red and dark blue overhangs, shop windows with mannequins, four doors, the stairs round the corner, the ramp and the railings (tested by `/check159.js`). The bronze sculpture on Pajalagatan (Street View 2016) is in `likt.js` |
| `src/langan.js` | The way behind the long yellow house: the stairs between the tower blocks at Vittangiplan, the yard, the narrow street down the hill with balconies on one side and a stone wall and a bank on the other, out at the foot of Årevägen inside the barrier, and the stairs up to Årevägen (tested by `/check113.js`) |
| `src/ordning.js` | Less work per pixel without changing the picture: what is near is drawn first and the ground last, and lamps are only counted where they reach. Transparent surfaces and the joints of the figures cost the processor nothing unnecessary (tested by `/check129.js`, measured with `/perf13.js`) |
| `src/takt.js` | Keeps the game smooth on weak computers: measures how long the frames take, makes the picture coarser in steps (several at once if it is bad), carefully tries upwards again and remembers the step for next time. Whoever has chosen graphics himself only gets fewer lines (tested by `/check116.js` with made-up computers; `/perf5.js` measures what a frame costs in different places, `/perf11.js` with the graphics card's own clock, `/perf10.js` finds what is drawn without being seen, and `/perf12.js` what a shot costs, and with `?namn` in the address `/perf8.js` and `/perf9.js` show which functions take the time and where it stutters). The lower levels are drawn once behind the loading screen, otherwise the picture freezes for a quarter of a second the first time they are needed |
| `src/grimsta.js` | The view from Årevägen that you see but never reach: the roundabout with the post and the red ring, Grimsta krog, Grimsta torg, Daisy's, St1 and ÖoB, at their real places (OpenStreetMap) and heights (`data/rondell.json`). The ground is one single painted picture, everything is drawn in nine goes (tested by `/check111.js`) |
| `src/tips.js` | The tip about parrying: the first time a boss hits you and you have never parried the game stops, and Gunilla and Amina show in a speech bubble how the same boss strikes, the weapon glints and space is pressed. Drawn directly by the game, no film. Once per saved game, never in the boss hunt, and can be switched off under Tips in the pause menu (`tools/check112.js`) |
| `src/olearys.js` | O'Learys: the entrance with the slanting roof, the outdoor seating and the inside |
| `src/backen.js` | Ångermannagatan past 170 and 172: the hill, the houses and the walls round it. It is closed off already at Kirunagatan and is only a view, at its real slope after Lantmäteriet (tested by `/check46.js`) |
| `src/call.js` | The call from the girls after the third boss: the ringing, the answer and the split picture |
| `src/walkers.js` | The four armed ones who walk between the shops: the routes, the visits, the small talk and the lines |
| `src/liv.js` | A little life in the town: somebody opens a window and waves, and two who are out at the same time laugh, dance or kiss. Seldom, near you and one thing at a time |
| `src/duell.js` | When one of the armed ones shoots: the chase, the flight, the death and the replacement (tested by `/check50.js`) |
| `src/baronen.js` | Restaurang Baron at Kirunaplan after photos: the front, the outdoor seating, the pub and the angry old man, who gestures silently and shouts when you talk to him |
| `src/logos.js` | Shop signs drawn after the real ones, with positions from OpenStreetMap (a fan project with no connection to the shops; the trademarks belong to their owners) |
| `tools/extract-map.mjs` | Makes `data/map.json` from OpenStreetMap data (`data/osm-raw.json`, not in the repo) |
| `src/andas.js` | Short pauses during loading, so that the browser has time to answer |
| `src/faren.js` | The seven sheep of light concrete, after close-ups in Street View |
| `src/foton.js` | Shop fronts painted after photos |
| `src/omvag.js` | A zombie that is chasing and has run into walls for a while looks for a way round (tested by `/check168.js`) |
| `src/tjugosju.js` | Vittangigatan 27 and 25: the stairwell, and the tunnel with woods and a hill (tested by `/check169.js`) |
| `tools/prov.mjs` | `node tools/prov.mjs` shows which checks belong to what was changed, `node tools/prov.mjs grannfrun.js axe` for a file or a word |

Map data © OpenStreetMap contributors, ODbL. Fonts: League Spartan, Yellowtail, Barlow (free licences via Fontsource). 3D: three.js (MIT).
