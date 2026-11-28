# Lullock — the bedtime puzzle that dims you to sleep

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![license MIT](https://img.shields.io/badge/license-MIT-green)](./LICENSE)
[![no build step](https://img.shields.io/badge/build-none-lightgrey)](#how-to-play)

A complete, original bedtime puzzle game. One slow session: turn the Moon
Dial, settle three stars, and the night dims and quiets a little with each
one — then a short breathing cue (in for 4, out for 6, three breaths) closes
the night with a soft *good night*.

No score. No timer. No fail state. No fast action.

## How to play

Serve `game/` with any static server and open `game/index.html` in desktop
Chrome — no install, no network:

```sh
node serve.ts
# open http://localhost:8080
```

- **Drag** the moon dial (or use ← → arrow keys) to turn it gently.
- Line the bright moon tile up with the glowing star. When it settles, the
  sky darkens one step and the ambient hum grows quieter.
- Settle all **3 stars** and the breathing cue begins. Tap anywhere at the
  end to begin a new quiet night, slowly.

## How it works

- `game/src/dial.js` — the Moon Dial: turning, easing, alignment.
- `game/src/dimmer.js` — the slow dimming, one smooth step per star.
- `game/src/audio.js` — the ambient hum (WebAudio tones made in code, no
  audio files), quieter after every alignment.
- `game/src/breathing.js` — the closing breathing cue.
- `game/src/render.js` — drawing the night: sky, stars, moon, dial.
- `game/src/shots.js` — staging the screenshots from the real rules.
- `game/src/main.js` — orchestration, input, and the frame loop.
- `game/src/config.js` — every tuning number in one place.

All art is drawn in code (canvas + CSS gradients) and all sound is
generated in code — no commercial assets, no network requests.

## Screenshots

1. `screenshots/1-start.png` — the opening, bright dusk.
2. `screenshots/2-dimmed.png` — after a star settles, the night deepens.
3. `screenshots/3-breathing.png` — the closing breathing cue.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with `buildDossier` from
`vendor/makefun-game.ts`.

## Bounty

Built for the make.fun bounty
[Lullock: the bedtime puzzle that dims you to sleep](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95).
