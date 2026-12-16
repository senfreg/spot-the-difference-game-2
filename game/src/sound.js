// Synthesized WebAudio chimes — no sound files, no network.
// The context is created lazily on the first user gesture.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  if (muted || !ensure()) return;
  const t0 = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(env).connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.05);
}

export function playFind(combo = 1) {
  const base = 660 + Math.min(combo - 1, 6) * 60;
  tone(base, 0, 0.22, 'sine', 0.14);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.12);
}

export function playWrong() {
  tone(196, 0, 0.24, 'triangle', 0.13);
  tone(165, 0.1, 0.3, 'triangle', 0.11);
}

export function playHint() {
  tone(880, 0, 0.18, 'sine', 0.09);
  tone(1175, 0.09, 0.24, 'sine', 0.08);
}

export function playWin() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.42, 'sine', 0.13));
}

export function playLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.4, 'triangle', 0.11));
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() { return muted; }
