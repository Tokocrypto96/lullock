# Lullock

[![make.fun · u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![rank](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/Tokocrypto96/lullock/rank.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)
[![reward](https://make.fun/badge/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95/Tokocrypto96/lullock/reward.svg)](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95?utm_source=github&utm_medium=readme&utm_campaign=u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95)

A quiet bedtime puzzle game. The Moon Dial turns slowly as you drag it — line the bright moon tile up with the glowing star, and the night settles: the scene grows dimmer and the ambient sound fades a little with every star you align. Settle all three stars and a short breathing cue closes the night with a soft *good night*.

No score. No timer. No fail state. No fast action.

Built for the make.fun bounty [Lullock: the bedtime puzzle that dims you to sleep](https://make.fun/bounty/u-nimble-walrus-28-9890-lullock-the-bedtime-puzzle-3298bf95).

## How to play

- **Drag** the moon dial (or use the ← → arrow keys) to turn it gently.
- Line the bright moon tile up with the glowing star. When it settles, the sky darkens one step and the ambient hum grows quieter.
- Settle all **3 stars** and the breathing cue begins — in for 4, out for 6, three breaths. Tap anywhere at the end to begin a new quiet night.

## How to run

Serve `game/` with any static server and open `game/index.html` in desktop Chrome — no install, no network:

```sh
node serve.ts
# open http://localhost:8080
```

## How it works

- `game/src/dial.js` — the Moon Dial: turning, easing, alignment.
- `game/src/dimmer.js` — the slow dimming, one smooth step per star.
- `game/src/audio.js` — the ambient hum (WebAudio tones made in code, no audio files), quieter after every alignment.
- `game/src/breathing.js` — the closing breathing cue.
- `game/src/render.js` — drawing the night: sky, stars, moon, dial.
- `game/src/main.js` — orchestration, input, and the frame loop.
- `game/src/config.js` — every tuning number in one place.

All art is drawn in code (canvas + CSS gradients) and all sound is generated in code — no commercial assets, no network requests.

## Screenshots

1. `screenshots/1-start.png` — the opening, bright dusk.
2. `screenshots/2-dimmed.png` — after a star settles, the night deepens.
3. `screenshots/3-breathing.png` — the closing breathing cue.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`.

## Referral

make.fun referral code: `zxv8k0jn` — use it when signing up on make.fun.
