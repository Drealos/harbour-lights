[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Drealos/harbour-lights/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Drealos/harbour-lights/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

# Harbour Lights — Spot the Difference

A complete, original spot-the-difference game that plays offline in a desktop
browser. Two near-identical hand-drawn pictures sit side by side; click every
difference you can find, in either picture. Found differences get a glowing
ring on both pictures, and the counter always shows how many are left.

## The scenes

1. **Dusk Harbour** — lighthouse, sailboats, string lights and a harbour cat.
2. **Snowy Village** — cabins, a decorated pine, a snowman and a red sled.
3. **Desert Oasis** — palms, a camel, a striped tent and a water lily.
4. **Coral Reef** — a turtle, a jellyfish, a seahorse and a treasure chest.

Each scene hides 10 differences — 40 in all. Every scene is drawn procedurally on canvas —
no images, fonts or audio files are loaded, so the game makes no network
requests at all. Sounds are synthesised with WebAudio.

## How to play

- **Mouse:** click a difference in either picture. The 🔍 **magnifier lens**
  (button or `M`) zooms 1.9x wherever you point it, for the sneaky ones.
- **Keyboard:** arrow keys move the golden ring (it crosses between the two
  pictures), Enter or Space guesses, `H` uses a hint, `R` restarts the scene.
- Correct finds score 100+ (combo bonus grows with streaks). Wrong clicks
  cost 25, hints cost 50, and finishing fast earns a time bonus. A scene with
  no mistakes earns three stars.

## Run it

```sh
node serve.ts          # then open http://localhost:8080
```

Or serve `game/` with any static HTTP server and open `game/index.html`.

## Handing it in (make.fun)

`main.ts` (Node 22+) copies `game/` and `screenshots/` to `/output` and writes
`dossier.json` using `buildDossier` from `vendor/makefun-game.ts` (the kit
library, copied unchanged). Locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — page shell and canvas
- `game/style.css` — page styling
- `game/src/main.js` — game state, HUD, input, markers, particles, overlays
- `game/src/scenes.js` — the four scenes and their difference lists
- `game/src/draw.js` — shared procedural drawing helpers
- `game/src/audio.js` — WebAudio sound synth
- `screenshots/` — real renders of the game, first by name is the cover
- `vendor/makefun-game.ts` — make.fun kit library, unchanged

MIT licensed; see `LICENSE`.
