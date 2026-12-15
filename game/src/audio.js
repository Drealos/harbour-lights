// Tiny WebAudio synth: every sound is generated, no audio files are loaded.
let ctx = null;
let master = null;

export function unlockAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
}

function tone(freq, start, dur, type = 'sine', vol = 0.22, slideTo = null) {
  if (!ctx) return;
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playFind(combo = 0) {
  const base = 660 * Math.pow(1.059, Math.min(combo, 6));
  tone(base, 0, 0.16, 'sine', 0.24);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.2);
  tone(base * 2, 0.14, 0.3, 'triangle', 0.14);
}

export function playWrong() {
  tone(180, 0, 0.22, 'square', 0.07, 120);
}

export function playHint() {
  tone(880, 0, 0.14, 'triangle', 0.16);
  tone(1174, 0.1, 0.2, 'triangle', 0.14);
}

export function playClick() {
  tone(520, 0, 0.07, 'triangle', 0.12);
}

export function playLevelClear() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.2));
}

export function playWin() {
  [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.2));
  tone(262, 0, 1.1, 'sine', 0.1);
}
