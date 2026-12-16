# The Clockwork Observatory

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Zikri167/makefun-spot-diff-20261216-v1/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Zikri167/makefun-spot-diff-20261216-v1/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference hunt through an old clock tower observatory, built for
the [make.fun bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
Three hand-painted procedural scenes — a rooftop at dusk, the gear-filled
clock room, and a midnight terrace of stars — each hide seven differences
between the original and altered panels.

Click a difference on either panel and a numbered brass ring marks the pair.
The counter always shows how many you have found and how many remain. Wrong
clicks shake the panel, break your streak and add five seconds; hints gather
a soft glow where a difference hides; a magnifier, pause, restart, level
select with star progress, synthesized clockwork chimes and a full keyboard
reticle (arrow keys + Enter, Tab switches panel) round out the hunt.

## Run it

The game is static files with no build step and no network requests. Serve
the `game/` folder with any static server, or use the bundled one:

```sh
node serve.ts
```

Then open the printed address in desktop Chrome.

## Hand it in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes
`dossier.json` with the kit library in `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
node selftest.mjs
```

## Layout

- `game/index.html` + `game/style.css` — page shell and indigo/brass styling
- `game/src/levels-data.mjs` — the three levels and their seven differences
- `game/src/paint-primitives.mjs` — palette, seeded stars, gears, lanterns
- `game/src/scene-rooftop.mjs` — level 1 painter
- `game/src/scene-clockroom.mjs` — level 2 painter
- `game/src/scene-terrace.mjs` — level 3 painter
- `game/src/hunt-state.mjs` — pure scoring, streak, hint and win rules
- `game/src/chime-synth.mjs` — WebAudio chimes, no audio files
- `game/src/shot-director.mjs` — deterministic `?shot=N` screenshot staging
- `game/src/observatory-app.mjs` — rendering, input, overlays, magnifier
- `screenshots/` — four real renders of the running game
- `selftest.mjs` — deterministic checks of the hunt rules

MIT licensed; see `LICENSE`.
