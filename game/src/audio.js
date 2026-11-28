// Lullock — audio.js
// One clear job: the ambient hum. Two soft WebAudio tones, generated in
// code — no audio files — that grow quieter with every alignment, never
// louder, never sudden.

import { AUDIO } from './config.js';

/** A fresh sound state: silent until the player first touches the game. */
export function createAudio() {
  return { context: null, gain: null, started: false, level: 0 };
}

/** Start the hum on the player's first gesture (browsers need a gesture). */
export function startAudio(audio) {
  if (audio.started) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audio.context = new Ctx();
    audio.gain = audio.context.createGain();
    audio.gain.gain.value = AUDIO.startGain;
    audio.gain.connect(audio.context.destination);
    for (const hz of [AUDIO.baseHz, AUDIO.fifthHz]) {
      const tone = audio.context.createOscillator();
      tone.type = 'sine';
      tone.frequency.value = hz;
      tone.connect(audio.gain);
      tone.start();
    }
    audio.started = true;
  } catch {
    // Silence is fine: the game stays playable with no sound at all.
    audio.started = false;
  }
}

/** One step quieter, called when an alignment completes. */
export function quietAudio(audio) {
  audio.level += 1;
  if (!audio.started || !audio.gain || !audio.context) return;
  const next = AUDIO.startGain * Math.max(0.2, 1 - audio.level * AUDIO.quietStep);
  audio.gain.gain.linearRampToValueAtTime(next, audio.context.currentTime + 2.5);
}

/** Current gain for display or tests (0 before the hum starts). */
export function audioGain(audio) {
  if (!audio.started || !audio.gain) return 0;
  return audio.gain.gain.value;
}
