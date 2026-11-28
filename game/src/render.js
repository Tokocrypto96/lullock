// Lullock — render.js
// One clear job: drawing the night — sky, stars, moon, the dial and the
// breathing circle — in soft low-contrast colours, on one canvas.

import { PALETTE, VIEW } from './config.js';
import { breathFill, breathWords } from './breathing.js';
import { currentTarget } from './dial.js';

const TAU = Math.PI * 2;

/** Stars scattered once, fixed for the whole session (seeded, not random). */
export const STARS = Array.from({ length: 90 }, (_, i) => ({
  x: ((i * 137.5) % 1280) / 1280,
  y: ((i * 89.3) % 620) / 800,
  r: 0.8 + ((i * 7) % 10) / 8,
  tw: (i % 5) * 0.7,
}));

/** Eight moon-phase tiles around the dial, one per octant. */
export const TILES = [0, 45, 90, 135, 180, 225, 270, 315];

function sky(ctx, level) {
  const top = PALETTE.skyTop[Math.min(3, level)];
  const bottom = PALETTE.skyBottom[Math.min(3, level)];
  const g = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
}

function drawStars(ctx, time, bright) {
  for (const s of STARS) {
    const a = bright * (0.55 + 0.45 * Math.sin(time * 0.6 + s.tw));
    ctx.globalAlpha = Math.max(0, Math.min(1, a));
    ctx.fillStyle = PALETTE.star;
    ctx.beginPath();
    ctx.arc(s.x * VIEW.width, s.y * VIEW.height, s.r, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawMoon(ctx, dim) {
  const x = 1060;
  const y = 130;
  const r = 52;
  ctx.fillStyle = PALETTE.moon;
  ctx.globalAlpha = 0.95 - dim * 0.25;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#8fa8c8';
  ctx.globalAlpha = 0.35;
  ctx.beginPath();
  ctx.arc(x - 18, y - 10, 9, 0, TAU);
  ctx.arc(x + 14, y + 16, 7, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawDial(ctx, dial, time) {
  const cx = VIEW.width / 2;
  const cy = 430;
  const ringR = 205;
  const target = currentTarget(dial);
  // Target star the player turns toward.
  const tx = cx + Math.cos((target - 90) * Math.PI / 180) * ringR;
  const ty = cy + Math.sin((target - 90) * Math.PI / 180) * ringR;
  ctx.strokeStyle = PALETTE.ring;
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, ringR, 0, TAU);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.fillStyle = PALETTE.star;
  ctx.save();
  ctx.translate(tx, ty);
  ctx.rotate(time * 0.2);
  ctx.beginPath();
  for (let i = 0; i < 5; i += 1) {
    const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
    const px = Math.cos(a) * 13;
    const py = Math.sin(a) * 13;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // The ring itself, turning with the dial angle.
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((dial.angle * Math.PI) / 180);
  for (const t of TILES) {
    const a = (t * Math.PI) / 180;
    const x = Math.cos(a) * ringR;
    const y = Math.sin(a) * ringR;
    const lit = t === 0;
    ctx.fillStyle = lit ? PALETTE.moon : PALETTE.tile;
    ctx.globalAlpha = lit ? 1 : 0.75;
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#5a6a86';
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.arc(x + (lit ? -8 : 6), y - 5, 8, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  // Centre moon that the dial turns around.
  ctx.fillStyle = PALETTE.moon;
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.arc(cx, cy, 62, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#5a6a86';
  ctx.font = '28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('☾', cx, cy + 2);
  // Lock flash when a star settles.
  if (dial.lockFlash > 0) {
    ctx.globalAlpha = dial.lockFlash * 0.5;
    ctx.strokeStyle = PALETTE.star;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, ringR + 18, 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

function drawText(ctx, dial, dim) {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = PALETTE.text;
  ctx.globalAlpha = 0.95 - dim * 0.2;
  ctx.font = '44px Georgia, serif';
  ctx.fillText('Lullock', VIEW.width / 2, 72);
  ctx.font = '19px Georgia, serif';
  ctx.fillStyle = PALETTE.dimText;
  ctx.fillText('the bedtime puzzle that dims you to sleep', VIEW.width / 2, 108);
  ctx.font = '20px Georgia, serif';
  ctx.fillStyle = PALETTE.text;
  const hint = dial.locked
    ? 'a star settles… breathe, the night deepens'
    : 'drag the moon dial, gently, until the bright tile meets the star';
  ctx.fillText(hint, VIEW.width / 2, 178);
  // Progress: three small moons, one lit per alignment.
  for (let i = 0; i < 3; i += 1) {
    const x = VIEW.width / 2 - 44 + i * 44;
    ctx.globalAlpha = i < dial.aligned ? 1 : 0.35;
    ctx.fillStyle = PALETTE.moon;
    ctx.beginPath();
    ctx.arc(x, 726, 11, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = PALETTE.dimText;
  ctx.fillText(`star ${Math.min(dial.aligned + 1, 3)} of 3 — no score, no timer, no hurry`, VIEW.width / 2, 762);
}

function drawBreathing(ctx, breathing, dim) {
  ctx.fillStyle = '#232c44';
  ctx.globalAlpha = 0.55 + dim * 0.2;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.globalAlpha = 1;
  const cx = VIEW.width / 2;
  const cy = 380;
  const r = 70 + breathFill(breathing) * 95;
  ctx.strokeStyle = PALETTE.moon;
  ctx.lineWidth = 3;
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TAU);
  ctx.stroke();
  ctx.fillStyle = PALETTE.moon;
  ctx.globalAlpha = 0.25 + breathFill(breathing) * 0.35;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = PALETTE.text;
  ctx.font = '40px Georgia, serif';
  ctx.fillText(breathWords(breathing), cx, 620);
  ctx.font = '20px Georgia, serif';
  ctx.fillStyle = PALETTE.dimText;
  ctx.fillText(`breath ${breathing.breath} of 3 — in for 4, out for 6`, cx, 662);
  ctx.font = '24px Georgia, serif';
  ctx.fillStyle = PALETTE.text;
  ctx.fillText('the night is done turning. rest now.', cx, 120);
}

function drawEnd(ctx) {
  ctx.fillStyle = '#1d2438';
  ctx.globalAlpha = 0.92;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.globalAlpha = 1;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = PALETTE.moon;
  ctx.font = '64px Georgia, serif';
  ctx.fillText('☾', VIEW.width / 2, 300);
  ctx.fillStyle = PALETTE.text;
  ctx.font = '52px Georgia, serif';
  ctx.fillText('good night', VIEW.width / 2, 400);
  ctx.font = '21px Georgia, serif';
  ctx.fillStyle = PALETTE.dimText;
  ctx.fillText('three stars settled, the room is dark, the hum is quiet.', VIEW.width / 2, 462);
  ctx.fillText('tap anywhere to begin again, slowly.', VIEW.width / 2, 496);
}

/** Draw one frame for the given state (screen: 'play' | 'breath' | 'end'). */
export function drawScene(ctx, state, time) {
  const dim = state.dimmer.shown;
  sky(ctx, state.dimmer.level);
  drawStars(ctx, time, 0.45 + dim * 0.8);
  if (state.screen === 'breath') {
    drawBreathing(ctx, state.breathing, dim);
    return;
  }
  if (state.screen === 'end') {
    drawEnd(ctx);
    return;
  }
  drawMoon(ctx, dim);
  drawDial(ctx, state.dial, time);
  drawText(ctx, state.dial, dim);
  if (dim > 0.02) {
    ctx.fillStyle = '#10182c';
    ctx.globalAlpha = dim * 0.55;
    ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    ctx.globalAlpha = 1;
  }
}
