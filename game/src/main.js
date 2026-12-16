// Mirror Meadows — boot, input and the animation loop.
// Click a difference in either picture; keyboard players move a
// magnifier with arrows/WASD and mark with Enter. Query params
// ?shot=1..4 preset a mid-game frame for the maker's screenshots.
import { LEVELS } from './scenes.js';
import { newGame, tryMark, useHint, tick, remaining } from './game-state.js';
import { render, PANELS, LEVEL_PILLS, BUTTONS, W, H } from './render.js';
import { playFind, playWrong, playHint, playWin, playLose, toggleMute } from './sound.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

let state = newGame(0);
const ui = {
  t: 0,
  cursor: { panel: 0, x: 280, y: 235, visible: false },
  ripples: [],
  particles: [],
  foundAt: {},
  hoverButton: null,
};

function announce() {
  status.textContent =
    `${LEVELS[state.levelIndex].name}. ${state.message}. ${remaining(state)} differences remain.`;
}

function startLevel(index, keepProgress = true) {
  const cleared = keepProgress ? state.cleared : new Set();
  const stars = keepProgress ? state.stars : {};
  const score = keepProgress ? state.score : 0;
  state = newGame(index);
  state.cleared = cleared;
  state.stars = stars;
  state.score = score;
  ui.foundAt = {};
  ui.ripples = [];
  ui.particles = [];
  announce();
}

function burst(panelIndex, x, y) {
  const panel = PANELS[panelIndex];
  const colors = ['#ffd968', '#f28bb4', '#7fe0c0', '#ffffff', '#ffb84d'];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    ui.particles.push({
      x: panel.x + x, y: panel.y + y,
      vx: Math.cos(a) * (0.7 + (i % 5) * 0.22),
      vy: Math.sin(a) * (0.7 + (i % 3) * 0.25) - 0.5,
      color: colors[i % colors.length],
      at: ui.t,
    });
  }
}

function mark(panelIndex, x, y) {
  const before = new Set(state.found);
  const result = tryMark(state, x, y, ui.t);
  if (result === 'found' || result === 'won') {
    const idx = [...state.found].find((i) => !before.has(i));
    if (idx !== undefined) {
      ui.foundAt[idx] = ui.t;
      const d = LEVELS[state.levelIndex].diffs[idx];
      burst(panelIndex, d.x, d.y);
      burst(1 - panelIndex, d.x, d.y);
    }
    if (result === 'won') playWin(); else playFind(state.combo);
  } else if (result === 'wrong') {
    ui.ripples.push({ panel: PANELS[panelIndex], x, y, at: ui.t });
    playWrong();
    if (state.phase === 'lost') playLose();
  }
  announce();
}

function canvasPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (W / rect.width),
    y: (event.clientY - rect.top) * (H / rect.height),
  };
}

function hitButton(x, y) {
  return BUTTONS.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
}

canvas.addEventListener('pointermove', (event) => {
  const { x, y } = canvasPos(event);
  ui.hoverButton = hitButton(x, y)?.id ?? null;
  PANELS.forEach((panel, i) => {
    if (x >= panel.x && x <= panel.x + panel.w && y >= panel.y && y <= panel.y + panel.h) {
      ui.cursor = { panel: i, x: x - panel.x, y: y - panel.y, visible: true };
    }
  });
});

canvas.addEventListener('pointerdown', (event) => {
  const { x, y } = canvasPos(event);
  const pill = LEVEL_PILLS.findIndex((p) => x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h);
  if (pill >= 0) { startLevel(pill); return; }
  const btn = hitButton(x, y);
  if (btn) { pressButton(btn.id); return; }
  PANELS.forEach((panel, i) => {
    if (x >= panel.x && x <= panel.x + panel.w && y >= panel.y && y <= panel.y + panel.h) {
      ui.cursor = { panel: i, x: x - panel.x, y: y - panel.y, visible: true };
      mark(i, x - panel.x, y - panel.y);
    }
  });
});

function pressButton(id) {
  if (id === 'hint') {
    if (useHint(state, ui.t) !== null) playHint();
    announce();
  } else if (id === 'pause') {
    if (state.phase === 'playing') state.phase = 'paused';
    else if (state.phase === 'paused') state.phase = 'playing';
  } else if (id === 'restart') {
    startLevel(state.levelIndex);
  }
}

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 26 : 13;
  const move = (dx, dy) => {
    ui.cursor.visible = true;
    ui.cursor.x = Math.max(8, Math.min(552, ui.cursor.x + dx));
    ui.cursor.y = Math.max(8, Math.min(462, ui.cursor.y + dy));
  };
  if (key === 'arrowleft' || key === 'a') move(-step, 0);
  else if (key === 'arrowright' || key === 'd') move(step, 0);
  else if (key === 'arrowup' || key === 'w') move(0, -step);
  else if (key === 'arrowdown' || key === 's') move(0, step);
  else if (key === 'enter' || key === ' ') {
    if (state.phase === 'won' && state.levelIndex < LEVELS.length - 1) {
      startLevel(state.levelIndex + 1);
    } else {
      ui.cursor.visible = true;
      mark(ui.cursor.panel, ui.cursor.x, ui.cursor.y);
    }
    event.preventDefault();
  } else if (key === 'q') {
    ui.cursor.panel = 1 - ui.cursor.panel;
    ui.cursor.visible = true;
  } else if (key === 'h') pressButton('hint');
  else if (key === 'p') pressButton('pause');
  else if (key === 'r') pressButton('restart');
  else if (key === 'm') { state.message = toggleMute() ? 'Sound off' : 'Sound on'; announce(); }
  else if (['1', '2', '3', '4'].includes(key)) startLevel(Number(key) - 1);
});

// Screenshot presets: a real mid-game frame per level — some rings on
// found differences, several still hiding, counter in the middle.
function applyShot(preset) {
  const shots = [
    { level: 0, found: [1, 2, 5], timeLeft: 96, score: 350, combo: 3, cursor: [0, 402, 428] },
    { level: 1, found: [2, 5, 6], timeLeft: 121, score: 725, combo: 2, cursor: [1, 316, 356] },
    { level: 2, found: [0, 3, 5, 6], timeLeft: 148, score: 1150, combo: 4, cursor: [0, 402, 196] },
    { level: 3, found: [0, 1, 4, 8], timeLeft: 172, score: 1625, combo: 3, cursor: [1, 452, 120] },
  ];
  const shot = shots[preset - 1];
  if (!shot) return;
  state = newGame(shot.level);
  state.found = new Set(shot.found);
  state.timeLeft = shot.timeLeft;
  state.score = shot.score;
  state.combo = shot.combo;
  state.bestCombo = shot.combo;
  state.cleared = new Set([...Array(shot.level).keys()]);
  state.message = `Found! ${remaining(state)} differences still hiding — click one in either picture`;
  ui.cursor = { panel: shot.cursor[0], x: shot.cursor[1], y: shot.cursor[2], visible: true };
  shot.found.forEach((i) => { ui.foundAt[i] = -2000; });
  announce();
}

const shotParam = new URLSearchParams(location.search).get('shot');
if (shotParam) applyShot(Number(shotParam));
else announce();

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  ui.t = now;
  if (!shotParam) tick(state, dt);
  if (state.phase === 'lost' && !frame.lostPlayed) { frame.lostPlayed = true; playLose(); }
  if (state.phase === 'playing') frame.lostPlayed = false;
  ui.ripples = ui.ripples.filter((r) => now - r.at < 500);
  ui.particles = ui.particles.filter((p) => now - p.at < 850);
  render(ctx, state, ui);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
