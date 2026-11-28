// Lullock — dial.js
// One clear job: the Moon Dial itself — its angle, its slow turning, and
// knowing when a star tile has settled onto its target.

import { ALIGN_TOLERANCE, EASE, ROUNDS, TARGETS } from './config.js';

/** Smallest signed gap between two angles, in degrees (-180..180). */
export function angleGap(a, b) {
  let gap = (a - b) % 360;
  if (gap > 180) gap -= 360;
  if (gap < -180) gap += 360;
  return gap;
}

/** A fresh dial: angle 0, first round waiting, nothing aligned yet. */
export function createDial() {
  return { angle: 0, round: 0, aligned: 0, locked: false, lockFlash: 0 };
}

/** The target angle of the round the player is on now. */
export function currentTarget(dial) {
  return TARGETS[Math.min(dial.round, ROUNDS - 1)];
}

/** Turn the dial by `delta` degrees; the turn stays slow and smooth. */
export function turnDial(dial, delta) {
  if (dial.locked) return;
  dial.angle = (dial.angle + delta * EASE * 4 + 360) % 360;
}

/** Nudge the dial a fixed gentle step (keyboard play). */
export function nudgeDial(dial, direction) {
  turnDial(dial, direction * 6);
}

/**
 * Settle check, run every frame: when the dial rests inside the tolerance
 * of its target it locks, counts one alignment and moves to the next round.
 * Returns true only on the frame an alignment completes.
 */
export function settleDial(dial) {
  if (dial.locked) {
    dial.lockFlash = Math.max(0, dial.lockFlash - 0.02);
    return false;
  }
  if (Math.abs(angleGap(dial.angle, currentTarget(dial))) <= ALIGN_TOLERANCE) {
    dial.angle = currentTarget(dial);
    dial.locked = true;
    dial.lockFlash = 1;
    dial.aligned += 1;
    return true;
  }
  return false;
}

/** Release the lock and open the next round; true when a round is left. */
export function nextRound(dial) {
  dial.locked = false;
  dial.round += 1;
  return dial.round < ROUNDS;
}

/** True once every round's star has been aligned. */
export function dialComplete(dial) {
  return dial.aligned >= ROUNDS;
}
