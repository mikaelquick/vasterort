<div align="center">

<h1><img src="docs/banner.jpg" alt="VÄSTERORT: a hand-drawn zombie action game set in a real Stockholm suburb"></h1>

### [▶ Play it now](https://mikaelquick.github.io/vasterort/)

Runs in your browser. No download, no account. Bring a keyboard and, ideally, a mouse.

<img src="docs/gameplay.webp" width="720" alt="Gameplay: sliding round a fountain, fighting a crowd, parrying a boss and finishing another one">

</div>

## The story so far

Something is wrong in Vällingby, the 1950s suburb in the west of Stockholm. The shops are lit, the fountains are running, and nearly everybody on the square is dead and still walking about. You have a tracksuit, a baseball bat and the whole town centre to run, climb and fight your way through.

Vällingby is a real place. The streets, buildings and heights are built from map data, and the façades are modelled on photographs. If you have been there, you will find your way.

<img src="docs/town.jpg" alt="Vällingby square at dusk, seen from above">

## What you do

<img src="docs/features.jpg" alt="Move: slide on rails, run on walls, cross the rooftops. Fight: combos, launchers, ground slams, bows and guns. Parry: every boss has its own rhythm, answer the glint. Finish it: parry enough blows and take something home.">

## The bosses

Eight of them, each with their own moves, rhythm and weapon to win. Kill them and they stay dead. Lose, and they laugh at you.

<img src="docs/bosses.jpg" alt="The eight bosses: the Officer, the Forest Warden, the Store Manager, the Trolley Guard, the Board, the Neighbour, the Wild Boar and the Station Master">

## Who you can be

<img src="docs/playable.jpg" alt="The five playable characters: the Kid in Blue, Korv-Göte, Gunilla, Amina and the Elk">

The Elk has to be earned: finish the game once.

## Controls

| Key | Action |
| --- | --- |
| <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> | Move |
| <kbd>Shift</kbd> | Sprint |
| <kbd>F</kbd> | Jump, vault, climb, wall run, slide on rails |
| <kbd>C</kbd> | Sneak, or slide while sprinting |
| Left mouse button | Attack |
| <kbd>V</kbd> | Knock an enemy into the air |
| <kbd>Space</kbd> | Parry when the weapon glints, otherwise roll |
| Right mouse button + left | Aim and shoot |
| <kbd>R</kbd> / <kbd>X</kbd> | Reload / switch gun |
| <kbd>Tab</kbd> | Hold for all weapons |
| <kbd>E</kbd> | Talk, open, pick up, take down from behind |
| <kbd>1</kbd> | Take a pill to heal |
| <kbd>M</kbd> / <kbd>Esc</kbd> | Map / pause and help |

There is a training mode for parrying, fighting and movement. The game itself is in Swedish, but most of it is told in pictures.

## How it is made

- Plain JavaScript and [three.js](https://threejs.org). No game engine.
- The ink-drawn textures are painted by code when the game starts.
- Everything is built into **one HTML file** that also runs offline.
- More than 180 in-game checks play through fights, jumps and quests to catch what breaks.

```sh
npm install
npm run dev      # http://localhost:5174
npm run build    # writes dist/index.html
```

Detailed developer notes, in Swedish, are in [UTVECKLING.md](UTVECKLING.md).

---

<sub>Contains cartoon violence and blood. A hobby project, not affiliated with any of the places, shops or authorities that appear in it.</sub>
