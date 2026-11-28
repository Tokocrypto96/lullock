// Lullock — main.js
// One clear job: orchestration. It wires the dial, dimmer, sound and
// breathing cue together, reads pointer and keyboard input, runs the frame
// loop, and stages ?shot= scenes for screenshots.

import { quietAudio, startAudio } from './audio.js';
import { startBreathing, updateBreathing } from './breathing.js';
import { dialComplete, nextRound, nudgeDial, settleDial, turnDial } from './dial.js';
import { dimOneStep, updateDimmer } from './dimmer.js';
import { drawScene } from './render.js';
import { createState, stageShot } from './shots.js';
import { VIEW } from './config.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const state = createState();
// Exposed for automated checks only; the game never reads it back.
window.__lullock = state;

function fitCanvas() {
  const scale = Math.min(window.innerWidth / VIEW.width, window.innerHeight / VIEW.height);
  canvas.width = VIEW.width;
  canvas.height = VIEW.height;
  canvas.style.width = `${VIEW.width * scale}px`;
  canvas.style.height = `${VIEW.height * scale}px`;
}

function announce(text) {
  if (status) status.textContent = text;
}

/** One alignment completed: dim, quiet, and open the next round or the cue. */
function onAligned() {
  dimOneStep(state.dimmer);
  quietAudio(state.audio);
  announce(`Star ${state.dial.aligned} of 3 settled. The night grows darker and quieter.`);
  if (dialComplete(state.dial)) {
    state.screen = 'breath';
    startBreathing(state.breathing);
    announce('All three stars settled. Breathe in for 4, out for 6.');
    return;
  }
  window.setTimeout(() => nextRound(state.dial), 900);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.time += dt;
  updateDimmer(state.dimmer);
  if (state.screen === 'play') {
    if (settleDial(state.dial)) onAligned();
  } else if (state.screen === 'breath') {
    const done = updateBreathing(state.breathing, dt);
    if (done === 'done') {
      state.screen = 'end';
      announce('Good night.');
    }
  }
  drawScene(ctx, state, state.time);
  requestAnimationFrame(frame);
}

// ---- input: drag the dial, nudge with arrows, tap to begin again ----

let dragging = false;
let lastX = 0;

canvas.addEventListener('pointerdown', (event) => {
  startAudio(state.audio);
  if (state.screen === 'end') {
    Object.assign(state, createState());
    state.screen = 'play';
    announce('A new quiet night begins.');
    return;
  }
  dragging = true;
  lastX = event.clientX;
  canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener('pointermove', (event) => {
  if (!dragging || state.screen !== 'play') return;
  // Horizontal drag turns the dial; the turn stays gentle by design.
  turnDial(state.dial, (event.clientX - lastX) * 0.9);
  lastX = event.clientX;
});

canvas.addEventListener('pointerup', () => {
  dragging = false;
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    startAudio(state.audio);
    nudgeDial(state.dial, -1);
  } else if (event.key === 'ArrowRight') {
    startAudio(state.audio);
    nudgeDial(state.dial, 1);
  } else if (event.key === 'Enter' && state.screen === 'end') {
    Object.assign(state, createState());
    state.screen = 'play';
  }
});

// ---- start: a ?shot= scene for screenshots, else a fresh quiet night ----

fitCanvas();
window.addEventListener('resize', fitCanvas);
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) {
  state.screen = stageShot(shot, state);
  drawScene(ctx, state, state.time);
} else {
  announce('Lullock. Drag the moon dial until the bright tile meets the star.');
}
requestAnimationFrame(frame);
