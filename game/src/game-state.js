// Pure game rules for The Forger's Ledger: finding, scoring, hints, clock.
// No canvas, no DOM — main.js feeds it clicks and ticks, render.js
// reads it. That split keeps the rules testable on their own.
import { LEVELS } from './scenes.js';

export const HINTS_PER_LEVEL = 3;
export const WRONG_PENALTY_SEC = 5;
export const HINT_COST = 50;

export function newGame(levelIndex = 0) {
  const level = LEVELS[levelIndex];
  return {
    levelIndex,
    found: new Set(),
    score: 0,
    combo: 0,
    bestCombo: 0,
    mistakes: 0,
    hintsLeft: HINTS_PER_LEVEL,
    hintIndex: -1,
    hintUntil: 0,
    timeLeft: level.seconds,
    phase: 'playing', // playing | won | lost | paused
    message: 'Examine the forgery — click every slip you catch',
    log: [], // ledger entries, in the order slips were caught
    lastFindAt: 0,
    startedAt: 0,
    cleared: new Set(),
    stars: {},
  };
}

export function remaining(state) {
  return LEVELS[state.levelIndex].diffs.length - state.found.size;
}

/** Try to mark a difference at panel-local (x, y). Returns what happened. */
export function tryMark(state, x, y, now) {
  if (state.phase !== 'playing') return 'ignored';
  const diffs = LEVELS[state.levelIndex].diffs;
  let best = -1, bestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best === -1) {
    state.mistakes++;
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_PENALTY_SEC);
    state.message = `No slip there — the ledger docks ${WRONG_PENALTY_SEC} seconds`;
    if (state.timeLeft <= 0) state.phase = 'lost';
    return 'wrong';
  }
  if (state.found.has(best)) {
    state.message = 'Already in the ledger — keep examining';
    return 'already';
  }
  state.found.add(best);
  state.log.push(best);
  state.combo++;
  state.bestCombo = Math.max(state.bestCombo, state.combo);
  const gained = 100 + (state.combo - 1) * 25;
  state.score += gained;
  state.lastFindAt = now;
  if (state.hintIndex === best) state.hintIndex = -1;
  if (remaining(state) === 0) {
    const timeBonus = Math.round(state.timeLeft) * 5;
    state.score += timeBonus;
    state.phase = 'won';
    state.cleared.add(state.levelIndex);
    state.stars[state.levelIndex] = starRating(state);
    state.message = `Plate authenticated! Time bonus +${timeBonus}`;
    return 'won';
  }
  state.message = `Slip caught! +${gained}${state.combo > 1 ? ` · combo x${state.combo}` : ''} · ${remaining(state)} still hiding`;
  return 'found';
}

/** Spend a hint: pulse one unfound difference and show its clue. */
export function useHint(state, now) {
  if (state.phase !== 'playing') return null;
  if (state.hintsLeft <= 0) { state.message = 'No hints left this level'; return null; }
  const diffs = LEVELS[state.levelIndex].diffs;
  const open = diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!open.length) return null;
  // Deterministic pick (first unfound) keeps screenshot mode stable.
  const pick = open[0];
  state.hintsLeft--;
  state.score = Math.max(0, state.score - HINT_COST);
  state.hintIndex = pick;
  state.hintUntil = now + 2600;
  state.message = `Hint: ${diffs[pick].clue} (−${HINT_COST})`;
  return pick;
}

/** Advance the clock by dt seconds. */
export function tick(state, dt) {
  if (state.phase !== 'playing') return;
  state.timeLeft = Math.max(0, state.timeLeft - dt);
  if (state.timeLeft <= 0) {
    state.phase = 'lost';
    state.message = 'Time up — the forgery keeps its secrets';
  }
}

export function starRating(state) {
  const level = LEVELS[state.levelIndex];
  const timeRatio = state.timeLeft / level.seconds;
  if (state.mistakes === 0 && timeRatio > 0.35) return 3;
  if (state.mistakes <= 3 && timeRatio > 0.15) return 2;
  return 1;
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
