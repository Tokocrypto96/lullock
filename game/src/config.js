// Lullock — config.js
// One clear job: every number that tunes the session lives here, so the
// pacing, the dimming and the breathing cue can be read in one place.

/** Canvas size the layout is drawn for (the page scales it to the window). */
export const VIEW = { width: 1280, height: 800 };

/** How many star alignments make one full session. */
export const ROUNDS = 3;

/** Target dial angles, in degrees, one per round. Gentle, spread-out turns. */
export const TARGETS = [42, 168, 294];

/** Degrees of slack around a target that still counts as aligned. */
export const ALIGN_TOLERANCE = 7;

/** How fast the dial eases toward where the player leaves it (0..1 per frame). */
export const EASE = 0.12;

/** Dimming: overlay darkness at each stage, 0 = opening light, 3 = almost night. */
export const DIM_LEVELS = [0.0, 0.22, 0.45, 0.66];

/** Ambient sound: starting gain, then how much quieter each alignment gets. */
export const AUDIO = { startGain: 0.07, quietStep: 0.22, baseHz: 196.0, fifthHz: 294.0 };

/** Breathing cue: seconds in, seconds out, and how many slow breaths close the night. */
export const BREATH = { inSeconds: 4, outSeconds: 6, breaths: 3 };

/** Soft low-contrast palette: dusk blues and warm moonlight, never pure black. */
export const PALETTE = {
  skyTop: ['#8fa8c8', '#6d84a8', '#46587a', '#2c3a58'],
  skyBottom: ['#d9c9a8', '#b3a586', '#7d7460', '#4a4450'],
  moon: '#f2e6c4',
  star: '#fff6d8',
  ring: '#e8ddc0',
  tile: '#cdd6e4',
  text: '#f4eeda',
  dimText: '#d8d2bd',
};
