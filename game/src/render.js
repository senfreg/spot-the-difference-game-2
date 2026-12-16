// Rendering for The Forger's Ledger: gilt frames, parchment ledger,
// numbered slip markers with type tags, a real 2.2x loupe, a UV lamp
// mode and a 24-plate gallery wall. The brief in one frame — original
// vs forgery side by side, rings on caught slips, several still
// hiding, and a big counter between the frames.
import { LEVELS, TOTAL_PLATES, TOTAL_SLIPS } from './scenes.js';
import { remaining, formatTime } from './game-state.js';
import { drawGarden } from './draw-garden.js';
import { drawOasis } from './draw-oasis.js';
import { drawAurora } from './draw-aurora.js';
import { drawReef } from './draw-reef.js';
import { drawDensity } from './density.js';
import { circle, rr } from './draw-common.js';

export const W = 1280;
export const H = 720;
export const PANEL_Y = 104;
export const PANELS = [
  { x: 28, y: PANEL_Y, w: 560, h: 470 },
  { x: 692, y: PANEL_Y, w: 560, h: 470 },
];
export const BUTTONS = [
  { id: 'hint', label: 'Hint (H)', x: 812, y: 618, w: 104, h: 38 },
  { id: 'loupe', label: 'Loupe (L)', x: 924, y: 618, w: 112, h: 38 },
  { id: 'uv', label: 'UV Lamp (U)', x: 1044, y: 618, w: 122, h: 38 },
  { id: 'gallery', label: 'Plates (G)', x: 1174, y: 618, w: 78, h: 38 },
  { id: 'prev', label: '‹ Prev', x: 812, y: 664, w: 104, h: 38 },
  { id: 'next', label: 'Next ›', x: 924, y: 664, w: 112, h: 38 },
  { id: 'pause', label: 'Pause (P)', x: 1044, y: 664, w: 122, h: 38 },
  { id: 'restart', label: 'Restart (R)', x: 1174, y: 664, w: 78, h: 38 },
];
export const GALLERY_CELLS = LEVELS.map((_, i) => ({
  x: 44 + (i % 6) * 202, y: 118 + Math.floor(i / 6) * 142, w: 186, h: 128,
}));

const PAINTERS = { garden: drawGarden, oasis: drawOasis, aurora: drawAurora, reef: drawReef };
const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = '"Segoe UI", system-ui, -apple-system, sans-serif';

function text(ctx, str, x, y, size, color, align = 'left', weight = 600, font = SANS) {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

/** Paint one scene (art + density + tint) in panel-local coords. */
function paintScene(ctx, level, alt, t) {
  PAINTERS[level.id](ctx, alt, t);
  drawDensity(ctx, level.id, level.variant, alt);
  ctx.fillStyle = level.tint;
  ctx.fillRect(0, 0, 560, 470);
}

function giltFrame(ctx, panel) {
  rr(ctx, panel.x - 10, panel.y - 10, panel.w + 20, panel.h + 20, 10, '#8a6420');
  rr(ctx, panel.x - 6, panel.y - 6, panel.w + 12, panel.h + 12, 8, '#d9a441');
  rr(ctx, panel.x - 3, panel.y - 3, panel.w + 6, panel.h + 6, 6, '#f4e3b2');
}

function drawPanel(ctx, state, panel, alt, t, ui) {
  const level = LEVELS[state.levelIndex];
  giltFrame(ctx, panel);
  ctx.save();
  ctx.beginPath(); ctx.rect(panel.x, panel.y, panel.w, panel.h); ctx.clip();
  ctx.translate(panel.x, panel.y);
  paintScene(ctx, level, alt, t);
  if (ui.uv) {
    ctx.fillStyle = alt ? 'rgba(80,40,160,.34)' : 'rgba(60,30,120,.22)';
    ctx.fillRect(0, 0, 560, 470);
    // Under UV the forger's fresh paint fluoresces on the copy.
    if (alt) {
      for (const d of level.diffs) {
        const g = ctx.createRadialGradient(d.x, d.y, 2, d.x, d.y, 30);
        g.addColorStop(0, 'rgba(190,255,140,.55)');
        g.addColorStop(1, 'rgba(190,255,140,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(d.x, d.y, 30, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
  ctx.restore();
  // Brass nameplate under each frame
  const label = alt
    ? `THE FORGERY — Plate ${level.roman} · ${level.light}`
    : `THE ORIGINAL — Plate ${level.roman}`;
  rr(ctx, panel.x + panel.w / 2 - 190, panel.y + panel.h + 12, 380, 24, 6, '#3a2c18');
  text(ctx, label, panel.x + panel.w / 2, panel.y + panel.h + 25, 14,
    alt ? '#ffb84d' : '#f4e3b2', 'center', 700, SERIF);
}

function drawMarker(ctx, panel, d, index, t, fresh) {
  const x = panel.x + d.x, y = panel.y + d.y;
  const pop = fresh ? 1 + Math.max(0, 0.35 - (t - fresh) / 900) : 1;
  const r = Math.min(d.r, 38) * pop;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#fff8e6'; ctx.lineWidth = 7; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#c22e4a'; ctx.lineWidth = 4; ctx.stroke();
  // Number badge
  const bx = x + r * 0.72, by = y - r * 0.72;
  circle(ctx, bx, by, 13, '#c22e4a');
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.strokeStyle = '#fff8e6'; ctx.lineWidth = 2.6; ctx.stroke();
  text(ctx, String(index + 1), bx, by + 1, 14, '#ffffff', 'center', 800);
  // Type tag under the ring
  ctx.font = `800 11px ${SANS}`;
  const tw = ctx.measureText(d.type).width + 14;
  const tx = Math.max(panel.x + 4, Math.min(x - tw / 2, panel.x + panel.w - tw - 4));
  const ty = Math.min(y + r + 4, panel.y + panel.h - 20);
  rr(ctx, tx, ty, tw, 18, 9, 'rgba(58,44,24,.92)');
  text(ctx, d.type, tx + tw / 2, ty + 10, 11, '#ffd968', 'center', 800);
}

function drawRemainingBadge(ctx, state, t) {
  const left = remaining(state);
  const pulse = 1 + Math.sin(t / 420) * 0.03;
  ctx.save();
  ctx.translate(640, PANEL_Y + 228);
  ctx.scale(pulse, pulse);
  circle(ctx, 0, 0, 54, '#f7ecd2');
  ctx.beginPath(); ctx.arc(0, 0, 54, 0, Math.PI * 2);
  ctx.strokeStyle = '#8a6420'; ctx.lineWidth = 7; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 45, 0, Math.PI * 2);
  ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, String(left), 0, -13, 52, '#3a2c18', 'center', 800, SERIF);
  text(ctx, 'SLIPS LEFT', 0, 25, 14, '#8a6420', 'center', 800);
  ctx.restore();
  text(ctx, `${state.found.size} of ${LEVELS[state.levelIndex].diffs.length} caught`,
    640, PANEL_Y + 228 + 76, 14, '#e8d9b8', 'center', 700);
  text(ctx, 'VS', 640, PANEL_Y + 120, 26, '#d9a441', 'center', 800, SERIF);
}

function drawHeader(ctx, state, ui) {
  const level = LEVELS[state.levelIndex];
  text(ctx, "The Forger's Ledger", 30, 32, 33, '#f7ecd2', 'left', 800, SERIF);
  text(ctx, `${TOTAL_PLATES} PLATES · ${TOTAL_SLIPS} SLIPS · ORIGINAL vs FORGERY`,
    32, 62, 13.5, '#d9a441', 'left', 800);
  text(ctx, `Plate ${level.roman} of ${TOTAL_PLATES} · ${level.name} — ${level.light}`,
    470, 34, 19, '#ffffff', 'left', 700, SERIF);
  text(ctx, ui.uv ? 'UV lamp ON — fresh paint fluoresces'
    : 'Catch every slip the forger left behind',
  470, 62, 14.5, ui.uv ? '#b8ff8c' : '#cbbd97', 'left', 600);
  const urgent = state.timeLeft <= 30 && state.phase === 'playing';
  text(ctx, `Score ${state.score}`, 1250, 30, 22, '#f7ecd2', 'right', 800);
  text(ctx, `⏱ ${formatTime(state.timeLeft)}`, 1250, 62, 24,
    urgent ? '#ff7a7a' : '#ffffff', 'right', 800);
  text(ctx, `Hints ${'●'.repeat(state.hintsLeft)}${'○'.repeat(3 - state.hintsLeft)}`,
    1052, 62, 16, '#ffd968', 'right', 700);
  if (state.combo > 1) {
    text(ctx, `COMBO x${state.combo}`, 1052, 30, 20, '#ffb84d', 'right', 800);
  }
  const ratio = Math.max(0, state.timeLeft / level.seconds);
  rr(ctx, 28, 84, 1224, 9, 5, 'rgba(255,255,255,.14)');
  if (ratio > 0) rr(ctx, 28, 84, 1224 * ratio, 9, 5, urgent ? '#ff5a5a' : '#d9a441');
}

function drawLedger(ctx, state, ui) {
  const level = LEVELS[state.levelIndex];
  // Parchment ledger panel, bottom left
  rr(ctx, 24, 612, 776, 96, 10, '#f7ecd2');
  ctx.beginPath(); ctx.roundRect(24, 612, 776, 96, 10);
  ctx.strokeStyle = '#8a6420'; ctx.lineWidth = 2.5; ctx.stroke();
  text(ctx, 'LEDGER OF SLIPS', 42, 630, 13, '#8a6420', 'left', 800);
  text(ctx, state.message, 196, 630, 15.5, '#3a2c18', 'left', 700);
  const entries = state.log.slice(-3);
  if (!entries.length) {
    text(ctx, 'No slips entered yet — examine both plates and click what the forger changed.',
      42, 662, 15, '#7a6a4a', 'left', 600, SERIF);
  }
  entries.forEach((idx, row) => {
    const d = level.diffs[idx];
    const y = 654 + row * 19;
    text(ctx, `#${idx + 1}`, 42, y, 14, '#c22e4a', 'left', 800);
    text(ctx, d.type, 76, y, 12.5, '#8a6420', 'left', 800);
    text(ctx, d.log, 176, y, 14.5, '#3a2c18', 'left', 600, SERIF);
  });
  // Progress pips, top right of the ledger
  level.diffs.forEach((_, i) => {
    const x = 578 + i * 21, y = 630;
    circle(ctx, x, y, 8.5, state.found.has(i) ? '#2fae5f' : 'rgba(58,44,24,.18)');
    if (state.found.has(i)) text(ctx, '✓', x, y + 1, 11, '#fff', 'center', 800);
  });
  for (const btn of BUTTONS) {
    const active = (btn.id === 'uv' && ui.uv) || (btn.id === 'loupe' && ui.loupe);
    const hover = ui.hoverButton === btn.id;
    const label = btn.id === 'pause' && state.phase === 'paused' ? 'Resume (P)' : btn.label;
    rr(ctx, btn.x, btn.y, btn.w, btn.h, 9,
      active ? '#8a6420' : hover ? '#4a3a20' : 'rgba(255,255,255,.10)');
    ctx.beginPath(); ctx.roundRect(btn.x, btn.y, btn.w, btn.h, 9);
    ctx.strokeStyle = active ? '#ffd968' : 'rgba(217,164,65,.55)';
    ctx.lineWidth = 1.8; ctx.stroke();
    text(ctx, label, btn.x + btn.w / 2, btn.y + btn.h / 2 + 1, 15.5, '#f7ecd2', 'center', 700);
  }
}

function drawLoupe(ctx, state, ui) {
  if (!ui.cursor.visible || state.phase !== 'playing') return;
  const level = LEVELS[state.levelIndex];
  const panel = PANELS[ui.cursor.panel];
  const cx = panel.x + ui.cursor.x, cy = panel.y + ui.cursor.y;
  if (!ui.loupe) {
    ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,248,230,.95)'; ctx.lineWidth = 3; ctx.stroke();
    circle(ctx, cx, cy, 3, '#fff8e6');
    return;
  }
  // Real 2.2x loupe: repaint the scene scaled inside the lens.
  const R = 78, ZOOM = 2.2;
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#1c1410'; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  ctx.translate(cx, cy);
  ctx.scale(ZOOM, ZOOM);
  ctx.translate(-ui.cursor.x, -ui.cursor.y);
  paintScene(ctx, level, ui.cursor.panel === 1, ui.t);
  if (ui.uv && ui.cursor.panel === 1) {
    ctx.fillStyle = 'rgba(80,40,160,.34)';
    ctx.fillRect(0, 0, 560, 470);
  }
  ctx.restore();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.strokeStyle = '#8a6420'; ctx.lineWidth = 9; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, R - 5, 0, Math.PI * 2);
  ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 2.5; ctx.stroke();
  // Handle + label
  ctx.beginPath();
  ctx.moveTo(cx + R * 0.72, cy + R * 0.72);
  ctx.lineTo(cx + R * 0.72 + 34, cy + R * 0.72 + 34);
  ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.stroke();
  rr(ctx, cx - 44, cy + R - 12, 88, 22, 11, 'rgba(58,44,24,.94)');
  text(ctx, 'LOUPE 2.2×', cx, cy + R - 1, 12.5, '#ffd968', 'center', 800);
  circle(ctx, cx, cy, 2.6, 'rgba(194,46,74,.9)');
}

const THUMB_CACHE = new Map();
function thumbnail(level) {
  let cv = THUMB_CACHE.get(level.plate);
  if (!cv) {
    cv = document.createElement('canvas');
    cv.width = 372; cv.height = 196;
    const g = cv.getContext('2d');
    g.scale(372 / 560, 196 / 470);
    paintScene(g, level, false, 0);
    THUMB_CACHE.set(level.plate, cv);
  }
  return cv;
}

function drawGallery(ctx, state, ui) {
  text(ctx, 'The Gallery Wall', 44, 44, 34, '#f7ecd2', 'left', 800, SERIF);
  text(ctx, `${TOTAL_PLATES} plates seized from the forger · ${TOTAL_SLIPS} slips to catch · click a plate to examine it`,
    46, 78, 16, '#d9a441', 'left', 700);
  text(ctx, `Authenticated ${state.cleared.size} / ${TOTAL_PLATES} · Score ${state.score}`,
    1236, 48, 18, '#f7ecd2', 'right', 800);
  GALLERY_CELLS.forEach((cell, i) => {
    const level = LEVELS[i];
    const hover = ui.hoverCell === i;
    rr(ctx, cell.x - 4, cell.y - 4, cell.w + 8, cell.h + 8, 7, hover ? '#d9a441' : '#8a6420');
    ctx.drawImage(thumbnail(level), cell.x, cell.y, cell.w, cell.h - 30);
    rr(ctx, cell.x, cell.y + cell.h - 30, cell.w, 30, 4, '#f7ecd2');
    const stars = state.stars[i] ? ' ' + '★'.repeat(state.stars[i]) : '';
    text(ctx, `${level.roman} · ${level.light.replace(' Copy','')}${stars}`,
      cell.x + 8, cell.y + cell.h - 15, 13.5, '#3a2c18', 'left', 700, SERIF);
    text(ctx, `${level.diffs.length} slips`, cell.x + cell.w - 8,
      cell.y + cell.h - 15, 12.5, '#c22e4a', 'right', 800);
    if (i === state.levelIndex) {
      ctx.beginPath(); ctx.roundRect(cell.x - 4, cell.y - 4, cell.w + 8, cell.h + 8, 7);
      ctx.strokeStyle = '#ffd968'; ctx.lineWidth = 3; ctx.stroke();
    }
  });
  text(ctx, 'Press G or click a plate to return to the examination table',
    640, 700, 15, '#cbbd97', 'center', 600);
}

function drawOverlay(ctx, state) {
  if (state.phase === 'playing') return;
  ctx.fillStyle = 'rgba(24,16,8,.55)';
  ctx.fillRect(0, PANEL_Y - 6, W, 510);
  rr(ctx, 380, 216, 520, 262, 14, '#f7ecd2');
  ctx.beginPath(); ctx.roundRect(380, 216, 520, 262, 14);
  ctx.strokeStyle = '#8a6420'; ctx.lineWidth = 3; ctx.stroke();
  const level = LEVELS[state.levelIndex];
  if (state.phase === 'won') {
    const stars = state.stars[state.levelIndex] || 1;
    text(ctx, 'Plate Authenticated!', 640, 268, 38, '#3a2c18', 'center', 800, SERIF);
    text(ctx, '★'.repeat(stars) + '☆'.repeat(3 - stars), 640, 322, 46, '#d9a441', 'center', 800);
    text(ctx, `Plate ${level.roman} · ${level.name} · Score ${state.score} · Best combo x${state.bestCombo}`,
      640, 368, 18, '#7a6a4a', 'center', 600);
    text(ctx, state.levelIndex < LEVELS.length - 1
      ? 'Press Enter to examine the next plate'
      : 'Every plate authenticated — press R to reopen the ledger',
    640, 416, 18, '#3a2c18', 'center', 700);
  } else if (state.phase === 'lost') {
    text(ctx, 'The Trail Went Cold', 640, 272, 36, '#3a2c18', 'center', 800, SERIF);
    text(ctx, `${remaining(state)} slip${remaining(state) === 1 ? '' : 's'} stayed hidden on Plate ${level.roman}`,
      640, 330, 19, '#7a6a4a', 'center', 600);
    text(ctx, 'Press R to examine it again', 640, 392, 19, '#3a2c18', 'center', 700);
  } else {
    text(ctx, 'Examination Paused', 640, 300, 36, '#3a2c18', 'center', 800, SERIF);
    text(ctx, 'Press P to keep examining', 640, 356, 19, '#7a6a4a', 'center', 600);
  }
}

export function render(ctx, state, ui) {
  const t = ui.t;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#2b2013'); bg.addColorStop(1, '#191008');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // Wall panelling stripes
  ctx.fillStyle = 'rgba(217,164,65,.05)';
  for (let x = 0; x < W; x += 64) ctx.fillRect(x, 0, 30, H);

  if (ui.gallery) { drawGallery(ctx, state, ui); return; }

  drawHeader(ctx, state, ui);
  drawPanel(ctx, state, PANELS[0], false, t, ui);
  drawPanel(ctx, state, PANELS[1], true, t, ui);

  const level = LEVELS[state.levelIndex];
  for (const panel of PANELS) {
    for (const i of state.found) {
      drawMarker(ctx, panel, level.diffs[i], i, t, ui.foundAt?.[i]);
    }
    if (state.hintIndex >= 0 && t < state.hintUntil && !state.found.has(state.hintIndex)) {
      const d = level.diffs[state.hintIndex];
      const r = 30 + Math.sin(t / 160) * 9;
      ctx.beginPath(); ctx.arc(panel.x + d.x, panel.y + d.y, r, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffd968'; ctx.lineWidth = 5; ctx.stroke();
      ctx.beginPath(); ctx.arc(panel.x + d.x, panel.y + d.y, r + 12, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,217,104,.45)'; ctx.lineWidth = 3; ctx.stroke();
    }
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

  for (const p of ui.particles) {
    const age = (t - p.at) / 800;
    if (age > 1) continue;
    ctx.save(); ctx.globalAlpha = 1 - age;
    circle(ctx, p.x + p.vx * age * 60, p.y + p.vy * age * 60 + age * age * 70, 4.5, p.color);
    ctx.restore();
  }
  // Floating score text on a catch
  for (const f of ui.floaters ?? []) {
    const age = (t - f.at) / 1100;
    if (age > 1) continue;
    ctx.save(); ctx.globalAlpha = 1 - age * age;
    text(ctx, f.str, f.x, f.y - age * 54, 27, '#ffd968', 'center', 800, SERIF);
    ctx.restore();
  }

  drawLoupe(ctx, state, ui);
  drawLedger(ctx, state, ui);
  drawOverlay(ctx, state);
}
