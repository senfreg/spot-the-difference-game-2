# The Forger's Ledger — 24 Plates, 240 Slips

A complete, original spot-the-difference game that runs offline in a
desktop browser from plain static files. You are the authenticator: a
forger copied four paintings six times each under different light —
**24 plates, 240 slips** — and each plate hangs the original beside
the forgery. Click every slip the forger left behind; each catch is
ringed, numbered, tagged by type (GONE / REPAINTED / SWAPPED / COUNT /
EXTRA / SHAPE / MOVED / SHRUNK) and entered in the parchment ledger,
while the gilt counter between the frames shows how many still hide.

## Bounty

This game is an entry for the make.fun bounty
[Make the best spot the difference game](https://make.fun/c/best-spot-the-difference-game-20261216-0400).

![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/senfreg/spot-the-difference-game-2/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/senfreg/spot-the-difference-game-2/reward.svg)

## How to play

- **24 plates, 10 slips each:** Sakura Tea Garden, Desert Oasis Camp,
  Aurora Observatory and Coral Reef Cove, each in Dawn, Noon, Dusk,
  Rain, Lamplight and Festival copies with different seeded props and
  fresh slips. Press `G` for the gallery wall of all 24 plates.
- Click a slip in **either** picture. Caught slips get a numbered ring
  and type tag on both pictures, a ledger entry, confetti, a floating
  score and a combo bonus. Wrong clicks cost 5 seconds.
- **Loupe (L):** a real 2.2x magnifier follows your cursor.
  **UV Lamp (U):** the forger's fresh paint fluoresces on the copy.
  **Hint (H):** 3 per plate, pulses a ring and reads the clue aloud
  in the ledger, for 50 points.
- Keyboard: arrows / `WASD` move the loupe, `Enter` marks, `Q` switches
  picture, `G` gallery, `[` / `]` previous / next plate, `P` pause,
  `R` restart, `M` mute.
- Authenticate a plate to earn 1–3 stars; cleared plates are starred
  on the gallery wall.

Every scene is drawn in code on a canvas — no image, font or sound
files. Chimes are synthesized with WebAudio. No network requests.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

or serve `game/` with any static file server and open `game/index.html`.

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with the kit's
`vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html`, `game/style.css` — page frame
- `game/src/main.js` — boot, input, animation loop, screenshot presets
- `game/src/game-state.js` — pure rules: finding, scoring, hints, clock
- `game/src/render.js` — gilt frames, ledger, loupe, UV lamp, gallery wall
- `game/src/scenes.js` — 24 plate definitions generated from 4 scenes
- `game/src/density.js` — seeded prop scatter and per-plate slip objects
- `game/src/draw-garden.js`, `draw-oasis.js`, `draw-aurora.js`,
  `draw-reef.js` — the four illustrated scenes, each painted twice
  (original / changed)
- `game/src/draw-common.js` — shared canvas helpers
- `game/src/sound.js` — synthesized WebAudio chimes
- `screenshots/` — real screenshots of the game being played

## License

MIT — see `LICENSE`.
