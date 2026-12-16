// Rendering: page frame, HUD, both panels, markers and overlays.
// The brief in one frame — two near-identical pictures side by side,
// rings on the differences found, several still unfound, and a big
// counter between the panels showing how many remain.
import { LEVELS } from './scenes.js';
import { remaining, formatTime } from './game-state.js';
import { drawGarden } from './draw-garden.js';
import { drawOasis } from './draw-oasis.js';
import { drawAurora } from './draw-aurora.js';
import { drawReef } from './draw-reef.js';
import { circle, rr } from './draw-common.js';

export const W = 1280;
export const H = 720;
export const PANEL_Y = 106;
export const PANELS = [
  { x: 28, y: PANEL_Y, w: 560, h: 470 },
  { x: 692, y: PANEL_Y, w: 560, h: 470 },
];
export const LEVEL_PILLS = LEVELS.map((_, i) => ({ x: 470 + i * 54, y: 22, w: 46, h: 34 }));
export const BUTTONS = [
  { id: 'hint', label: 'Hint (H)', x: 806, y: 636, w: 128, h: 46 },
  { id: 'pause', label: 'Pause (P)', x: 946, y: 636, w: 128, h: 46 },
  { id: 'restart', label: 'Restart (R)', x: 1086, y: 636, w: 166, h: 46 },
];

const PAINTERS = { garden: drawGarden, oasis: drawOasis, aurora: drawAurora, reef: drawReef };
const FONT = '"Segoe UI", system-ui, -apple-system, sans-serif';

function text(ctx, str, x, y, size, color, align = 'left', weight = 600) {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function drawPanel(ctx, state, panel, alt, t) {
  const level = LEVELS[state.levelIndex];
  ctx.save();
  rr(ctx, panel.x - 5, panel.y - 5, panel.w + 10, panel.h + 10, 18, '#f4ead2');
  ctx.beginPath(); ctx.roundRect(panel.x, panel.y, panel.w, panel.h, 14); ctx.clip();
  ctx.translate(panel.x, panel.y);
  PAINTERS[level.id](ctx, alt, t);
  ctx.restore();
  // Panel caption
  text(ctx, alt ? 'PICTURE B — changed' : 'PICTURE A — original',
    panel.x + panel.w / 2, panel.y + panel.h + 20, 15, '#cfe3d4', 'center', 700);
}

function drawMarker(ctx, panel, d, t, fresh) {
  const x = panel.x + d.x, y = panel.y + d.y;
  const pop = fresh ? 1 + Math.max(0, 0.35 - (t - fresh) / 900) : 1;
  const r = Math.min(d.r, 40) * pop;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#e83e6b'; ctx.lineWidth = 4; ctx.stroke();
  // Check badge on the ring
  const bx = x + r * 0.72, by = y - r * 0.72;
  circle(ctx, bx, by, 13, '#2fae5f');
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 6, by); ctx.lineTo(bx - 2, by + 5); ctx.lineTo(bx + 7, by - 5);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}

function drawRemainingBadge(ctx, state, t) {
  const left = remaining(state);
  const pulse = 1 + Math.sin(t / 420) * 0.03;
  ctx.save();
  ctx.translate(640, PANEL_Y + 235);
  ctx.scale(pulse, pulse);
  circle(ctx, 0, 0, 52, '#fff8e6');
  ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2);
  ctx.strokeStyle = LEVELS[state.levelIndex].accent; ctx.lineWidth = 6; ctx.stroke();
  text(ctx, String(left), 0, -12, 52, '#24382c', 'center', 800);
  text(ctx, left === 1 ? 'LEFT' : 'LEFT', 0, 26, 17, '#6b7f6e', 'center', 800);
  ctx.restore();
  text(ctx, 'differences', 640, PANEL_Y + 235 + 72, 14, '#cfe3d4', 'center', 600);
}

function drawHeader(ctx, state) {
  const level = LEVELS[state.levelIndex];
  text(ctx, 'Mirror Meadows', 30, 34, 30, '#fff8e6', 'left', 800);
  text(ctx, 'SPOT THE DIFFERENCE', 32, 62, 13, '#9fc4a8', 'left', 700);
  text(ctx, `Level ${state.levelIndex + 1} · ${level.name}`, 470, 72, 19, '#ffffff', 'left', 700);
  // Level pills
  LEVEL_PILLS.forEach((pill, i) => {
    const active = i === state.levelIndex;
    rr(ctx, pill.x, pill.y, pill.w, pill.h, 17, active ? level.accent : 'rgba(255,255,255,.14)');
    text(ctx, state.cleared.has(i) ? `${i + 1} ✓` : String(i + 1),
      pill.x + pill.w / 2, pill.y + pill.h / 2 + 1, 17, '#ffffff', 'center', 800);
  });
  // Score, clock, hints
  const urgent = state.timeLeft <= 30 && state.phase === 'playing';
  text(ctx, `Score ${state.score}`, 1250, 30, 22, '#fff8e6', 'right', 800);
  text(ctx, `⏱ ${formatTime(state.timeLeft)}`, 1250, 62, 24, urgent ? '#ff7a7a' : '#ffffff', 'right', 800);
  text(ctx, `Hints ${'●'.repeat(state.hintsLeft)}${'○'.repeat(3 - state.hintsLeft)}`,
    1030, 62, 17, '#ffd968', 'right', 700);
  if (state.combo > 1) text(ctx, `Combo x${state.combo}`, 1030, 30, 19, '#ffb84d', 'right', 800);
  // Time bar
  const ratio = Math.max(0, state.timeLeft / level.seconds);
  rr(ctx, 28, 88, 1224, 9, 5, 'rgba(255,255,255,.16)');
  if (ratio > 0) rr(ctx, 28, 88, 1224 * ratio, 9, 5, urgent ? '#ff5a5a' : level.accent);
}

function drawFooter(ctx, state, ui) {
  const level = LEVELS[state.levelIndex];
  text(ctx, state.message, 30, 622, 21, '#fff8e6', 'left', 700);
  // Progress dots: filled = found
  level.diffs.forEach((_, i) => {
    const x = 42 + i * 34, y = 658;
    circle(ctx, x, y, 11, state.found.has(i) ? '#2fae5f' : 'rgba(255,255,255,.18)');
    if (state.found.has(i)) text(ctx, '✓', x, y + 1, 13, '#fff', 'center', 800);
  });
  text(ctx, `${state.found.size} of ${level.diffs.length} found · ${level.tagline}`,
    30, 694, 15, '#9fc4a8', 'left', 600);
  for (const btn of BUTTONS) {
    const hover = ui.hoverButton === btn.id;
    const label = btn.id === 'pause' && state.phase === 'paused' ? 'Resume (P)' : btn.label;
    rr(ctx, btn.x, btn.y, btn.w, btn.h, 12, hover ? '#3d6b4f' : 'rgba(255,255,255,.13)');
    ctx.beginPath(); ctx.roundRect(btn.x, btn.y, btn.w, btn.h, 12);
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; ctx.stroke();
    text(ctx, label, btn.x + btn.w / 2, btn.y + btn.h / 2 + 1, 18, '#ffffff', 'center', 700);
  }
}

function drawOverlay(ctx, state) {
  if (state.phase === 'playing') return;
  ctx.fillStyle = 'rgba(16,30,24,.55)';
  ctx.fillRect(0, PANEL_Y - 6, W, 482);
  rr(ctx, 390, 216, 500, 258, 22, '#fff8e6');
  const level = LEVELS[state.levelIndex];
  if (state.phase === 'won') {
    const stars = state.stars[state.levelIndex] || 1;
    text(ctx, 'Level clear!', 640, 268, 40, '#24382c', 'center', 800);
    text(ctx, '★'.repeat(stars) + '☆'.repeat(3 - stars), 640, 322, 46, '#f2b63c', 'center', 800);
    text(ctx, `${level.name} · Score ${state.score} · Best combo x${state.bestCombo}`,
      640, 368, 19, '#5a6b5e', 'center', 600);
    text(ctx, state.levelIndex < LEVELS.length - 1
      ? 'Press Enter for the next level' : 'You cleared every picture — press R to replay',
    640, 414, 19, '#24382c', 'center', 700);
  } else if (state.phase === 'lost') {
    text(ctx, 'Time up', 640, 272, 40, '#24382c', 'center', 800);
    text(ctx, `${remaining(state)} difference${remaining(state) === 1 ? '' : 's'} stayed hidden in ${level.name}`,
      640, 330, 20, '#5a6b5e', 'center', 600);
    text(ctx, 'Press R to try again', 640, 392, 20, '#24382c', 'center', 700);
  } else {
    text(ctx, 'Paused', 640, 300, 40, '#24382c', 'center', 800);
    text(ctx, 'Press P to keep hunting', 640, 356, 20, '#5a6b5e', 'center', 600);
  }
}

export function render(ctx, state, ui) {
  const t = ui.t;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#1d3328'); bg.addColorStop(1, '#14231c');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  drawHeader(ctx, state);
  drawPanel(ctx, state, PANELS[0], false, t);
  drawPanel(ctx, state, PANELS[1], true, t);

  const level = LEVELS[state.levelIndex];
  for (const panel of PANELS) {
    for (const i of state.found) {
      drawMarker(ctx, panel, level.diffs[i], t, ui.foundAt?.[i]);
    }
    // Hint pulse ring
    if (state.hintIndex >= 0 && t < state.hintUntil && !state.found.has(state.hintIndex)) {
      const d = level.diffs[state.hintIndex];
      const r = 30 + Math.sin(t / 160) * 9;
      ctx.beginPath(); ctx.arc(panel.x + d.x, panel.y + d.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd968'; ctx.lineWidth = 5; ctx.stroke();
      ctx.beginPath(); ctx.arc(panel.x + d.x, panel.y + d.y, r + 12, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,217,104,.45)'; ctx.lineWidth = 3; ctx.stroke();
    }
    // Wrong-click ripple
    for (const ripple of ui.ripples) {
      if (ripple.panel !== panel) continue;
      const age = (t - ripple.at) / 450;
      if (age > 1) continue;
      ctx.beginPath(); ctx.arc(panel.x + ripple.x, panel.y + ripple.y, 8 + age * 30, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,90,90,${1 - age})`; ctx.lineWidth = 4; ctx.stroke();
      text(ctx, '−5s', panel.x + ripple.x, panel.y + ripple.y - 26 - age * 16, 19,
        `rgba(255,140,140,${1 - age})`, 'center', 800);
    }
  }

  drawRemainingBadge(ctx, state, t);

  // Confetti particles on a find
  for (const p of ui.particles) {
    const age = (t - p.at) / 800;
    if (age > 1) continue;
    ctx.save(); ctx.globalAlpha = 1 - age;
    circle(ctx, p.x + p.vx * age * 60, p.y + p.vy * age * 60 + age * age * 70, 4.5, p.color);
    ctx.restore();
  }

  // Keyboard / mouse magnifier cursor
  if (ui.cursor.visible && state.phase === 'playing') {
    const panel = PANELS[ui.cursor.panel];
    const x = panel.x + ui.cursor.x, y = panel.y + ui.cursor.y;
    ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(20,40,30,.35)'; ctx.lineWidth = 1.5; ctx.stroke();
    circle(ctx, x, y, 3, '#ffffff');
    line2(ctx, x + 19, y + 19, x + 34, y + 34);
  }

  drawFooter(ctx, state, ui);
  drawOverlay(ctx, state);
}

function line2(ctx, x1, y1, x2, y2) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke();
}
