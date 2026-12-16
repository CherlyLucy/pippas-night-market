// audio.js — every sound is synthesized with WebAudio: chime arpeggios for a
// find, a soft thud for a miss, a shimmer for hints, a fanfare for the win,
// and a gentle lantern-lit pad loop you can toggle. No audio files at all.

let context = null;
let masterGain = null;
let ambientNodes = null;
export let soundEnabled = true;

function ensureContext() {
  if (context) {
    if (context.state === 'suspended') context.resume();
    return context;
  }
  const AudioCtor = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtor) return null;
  context = new AudioCtor();
  masterGain = context.createGain();
  masterGain.gain.value = 0.5;
  masterGain.connect(context.destination);
  return context;
}

function tone({ frequency, at = 0, duration = 0.25, type = 'sine', volume = 0.3, slideTo = null }) {
  if (!soundEnabled || !ensureContext()) return;
  const start = context.currentTime + at;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(masterGain);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

/** Rising chime; climbs the scale as the streak grows. */
export function playFindChime(streak = 1) {
  const step = Math.min(streak - 1, PENTATONIC.length - 2);
  tone({ frequency: PENTATONIC[step], duration: 0.35, type: 'triangle', volume: 0.32 });
  tone({ frequency: PENTATONIC[step + 1], at: 0.07, duration: 0.4, type: 'triangle', volume: 0.3 });
  tone({ frequency: PENTATONIC[step] * 2, at: 0.14, duration: 0.5, volume: 0.14 });
}

export function playWrongThud() {
  tone({ frequency: 150, slideTo: 70, duration: 0.28, type: 'sine', volume: 0.4 });
  tone({ frequency: 90, duration: 0.2, type: 'triangle', volume: 0.22 });
}

export function playHintShimmer() {
  [1318.5, 1568, 2093].forEach((frequency, i) =>
    tone({ frequency, at: i * 0.09, duration: 0.45, volume: 0.13 }));
}

export function playWinFanfare() {
  [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((frequency, i) =>
    tone({ frequency, at: i * 0.13, duration: 0.55, type: 'triangle', volume: 0.3 }));
  tone({ frequency: 261.63, at: 0.1, duration: 1.1, type: 'sine', volume: 0.18 });
}

export function playGameOver() {
  [392, 329.63, 261.63].forEach((frequency, i) =>
    tone({ frequency, at: i * 0.22, duration: 0.6, type: 'triangle', volume: 0.26 }));
}

export function playButtonTick() {
  tone({ frequency: 880, duration: 0.08, type: 'triangle', volume: 0.12 });
}

/** Slow two-oscillator pad with a breathing filter — the market at night. */
export function toggleAmbientPad(forceOn = null) {
  if (!ensureContext()) return false;
  const shouldPlay = forceOn ?? !ambientNodes;
  if (!shouldPlay && ambientNodes) {
    ambientNodes.gain.gain.linearRampToValueAtTime(0, context.currentTime + 0.6);
    const nodes = ambientNodes;
    setTimeout(() => nodes.oscillators.forEach((o) => o.stop()), 700);
    ambientNodes = null;
    return false;
  }
  if (shouldPlay && !ambientNodes) {
    const gain = context.createGain();
    gain.gain.value = 0;
    gain.gain.linearRampToValueAtTime(0.05, context.currentTime + 1.2);
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 700;
    const lfo = context.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = context.createGain();
    lfoGain.gain.value = 260;
    lfo.connect(lfoGain).connect(filter.frequency);
    const oscillators = [220, 329.63, 440].map((frequency, i) => {
      const osc = context.createOscillator();
      osc.type = i === 2 ? 'sine' : 'triangle';
      osc.frequency.value = frequency;
      osc.detune.value = i * 4 - 4;
      osc.connect(filter);
      osc.start();
      return osc;
    });
    lfo.start();
    oscillators.push(lfo);
    filter.connect(gain).connect(masterGain);
    ambientNodes = { gain, oscillators };
    return true;
  }
  return Boolean(ambientNodes);
}

export function setSoundEnabled(enabled) {
  soundEnabled = enabled;
  if (!enabled) toggleAmbientPad(false);
  return soundEnabled;
}
