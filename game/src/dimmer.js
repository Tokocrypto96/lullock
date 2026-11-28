// Lullock — dimmer.js
// One clear job: the slow dimming. Each completed alignment deepens the
// night by one smooth step; nothing ever jumps darker in a single frame.

import { DIM_LEVELS } from './config.js';

/** A fresh dimmer: opening light, no dimming yet. */
export function createDimmer() {
  return { level: 0, shown: 0 };
}

/** Ask for one step darker (called when an alignment completes). */
export function dimOneStep(dimmer) {
  dimmer.level = Math.min(dimmer.level + 1, DIM_LEVELS.length - 1);
}

/** Ease the visible darkness toward its level a little each frame. */
export function updateDimmer(dimmer) {
  const target = DIM_LEVELS[dimmer.level];
  dimmer.shown += (target - dimmer.shown) * 0.02;
  if (Math.abs(target - dimmer.shown) < 0.001) dimmer.shown = target;
}

/** Current darkness, 0 (opening light) to about 0.66 (almost night). */
export function dimAmount(dimmer) {
  return dimmer.shown;
}

/** How bright the stars shine: they wake as the sky darkens. */
export function starBrightness(dimmer) {
  return 0.45 + dimmer.shown * 0.8;
}
