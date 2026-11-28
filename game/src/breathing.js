// Lullock — breathing.js
// One clear job: the closing breathing cue — slow breaths in and out,
// three of them, then a soft good night.

import { BREATH } from './config.js';

/** A fresh breathing cue: not started, first breath waiting. */
export function createBreathing() {
  return { active: false, done: false, breath: 0, phase: 'in', phaseTime: 0 };
}

/** Begin the cue once the last star is aligned. */
export function startBreathing(breathing) {
  breathing.active = true;
  breathing.done = false;
  breathing.breath = 1;
  breathing.phase = 'in';
  breathing.phaseTime = 0;
}

/**
 * Advance the cue by `dt` seconds. Returns 'breath' when a breath finishes,
 * 'done' when the last breath ends, otherwise null.
 */
export function updateBreathing(breathing, dt) {
  if (!breathing.active || breathing.done) return null;
  breathing.phaseTime += dt;
  const limit = breathing.phase === 'in' ? BREATH.inSeconds : BREATH.outSeconds;
  if (breathing.phaseTime < limit) return null;
  breathing.phaseTime = 0;
  if (breathing.phase === 'in') {
    breathing.phase = 'out';
    return null;
  }
  breathing.phase = 'in';
  if (breathing.breath >= BREATH.breaths) {
    breathing.done = true;
    breathing.active = false;
    return 'done';
  }
  breathing.breath += 1;
  return 'breath';
}

/** How full the breath circle is, 0..1, growing on the in-breath. */
export function breathFill(breathing) {
  const limit = breathing.phase === 'in' ? BREATH.inSeconds : BREATH.outSeconds;
  const p = Math.min(1, breathing.phaseTime / limit);
  return breathing.phase === 'in' ? p : 1 - p;
}

/** The words the cue shows right now. */
export function breathWords(breathing) {
  if (breathing.done) return 'good night';
  return breathing.phase === 'in' ? 'breathe in…' : 'breathe out…';
}
