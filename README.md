# Mira and the Sunken Bell

A complete point and click adventure for the make.fun bounty
"Make the best point and click game".

The storm knocked the harbour bell into the shallows, and a ship is steering
for the rocks. Play Mira, the lighthouse keeper's apprentice: explore the lamp
room, the cottage kitchen, the gallery and the shore; talk to Miso the cat, who
remembers what you did; bribe a gull; combine rope and hook; oil and re-gear
the rusty winch; then raise the bell and ring the ship safe.

- Four painted scenes with labelled, glowing hotspots
- Inventory with item use and item combination
- Dialogue, a remembering NPC, story-driven puzzles, hints, an ending, restart
- Static files under `game/`, no build step, plays offline in desktop Chrome
- `main.ts` (Node 22, standard library only) hands the game in: it copies
  `game/` and `screenshots/` to the output directory and writes
  `dossier.json` with the vendored make.fun library

Serve it locally with any static server, for example
`python3 -m http.server -d game 8080`, then open http://localhost:8080.

[![make.fun bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/abitaceng2221-cmyk/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/abitaceng2221-cmyk/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
