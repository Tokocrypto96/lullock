// Lullock — shots.js
// One clear job: staging the screenshots. Each scene plays the real rules
// forward from a fresh session — no faked frames — so a shot is what a
// short game really looks like: start bright, dimmed after an alignment,
// breathing after the third.

import { createAudio } from './audio.js';
import { createBreathing, startBreathing } from './breathing.js';
import { createDial, currentTarget, dialComplete, nextRound, settleDial } from './dial.js';
import { createDimmer, dimOneStep, updateDimmer } from './dimmer.js';

/** A fresh session state, shared by the game and the shot staging. */
export function createState() {
  return {
    screen: 'play',
    dial: createDial(),
    dimmer: createDimmer(),
    audio: createAudio(),
    breathing: createBreathing(),
    time: 0,
  };
}

/** Turn the dial straight to its target and settle it, the honest way. */
function alignNow(state) {
  state.dial.angle = currentTarget(state.dial);
  if (settleDial(state.dial)) {
    dimOneStep(state.dimmer);
    for (let i = 0; i < 120; i += 1) updateDimmer(state.dimmer);
    if (!dialComplete(state.dial)) nextRound(state.dial);
  }
}

/**
 * Set `state` to the named scene ('start' | 'dimmed' | 'breathing'; anything
 * else is 'start') and return the screen to draw.
 */
export function stageShot(name, state) {
  if (name === 'dimmed') {
    alignNow(state);
    state.time = 8;
    return 'play';
  }
  if (name === 'breathing') {
    alignNow(state);
    alignNow(state);
    alignNow(state);
    startBreathing(state.breathing);
    state.breathing.phaseTime = 2;
    state.screen = 'breath';
    state.time = 20;
    return 'breath';
  }
  state.time = 2;
  return 'play';
}
