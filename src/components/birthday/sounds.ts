// Synthesized sounds via Web Audio (no files needed). Browser-only.
let ctx: AudioContext | null = null;
function ac() {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function noise(c: AudioContext, seconds: number) {
  const buf = c.createBuffer(1, Math.floor(c.sampleRate * seconds), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  return src;
}

/** Soft airy whoosh for clouds drifting away. */
export function playWhoosh(relaxed = false) {
  const c = ac();
  if (!c) return;
  const t = c.currentTime;
  const dur = 2.2;
  const src = noise(c, dur);
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.Q.value = 0.8;
  f.frequency.setValueAtTime(300, t);
  f.frequency.exponentialRampToValueAtTime(relaxed ? 750 : 1400, t + dur * 0.5);
  f.frequency.exponentialRampToValueAtTime(500, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(relaxed ? 0.1 : 0.35, t + dur * 0.4);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + dur);
}

/** Paper page-turn: rustle + soft snap. */
export function playPageFlip() {
  const c = ac();
  if (!c) return;
  const t = c.currentTime;
  const dur = 0.55;
  const src = noise(c, dur);
  const hp = c.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.setValueAtTime(1200, t);
  hp.frequency.linearRampToValueAtTime(3500, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.25, t + 0.08);
  g.gain.linearRampToValueAtTime(0.12, t + 0.35);
  g.gain.exponentialRampToValueAtTime(0.5, t + 0.45);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(hp).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + dur);
}

// ============= "Happy Birthday to You" as a soft music box =============
const N = {
  G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25,
  D5: 587.33, E5: 659.25, F5: 698.46, G5: 784.0,
} as const;
// [note, start beat, length in beats] — 3/4 waltz feel, 4 lines of 6 beats.
const MELODY: [number, number, number][] = [
  [N.G4, 0, 0.5], [N.G4, 0.5, 0.5], [N.A4, 1, 1], [N.G4, 2, 1], [N.C5, 3, 1], [N.B4, 4, 2],
  [N.G4, 6, 0.5], [N.G4, 6.5, 0.5], [N.A4, 7, 1], [N.G4, 8, 1], [N.D5, 9, 1], [N.C5, 10, 2],
  [N.G4, 12, 0.5], [N.G4, 12.5, 0.5], [N.G5, 13, 1], [N.E5, 14, 1], [N.C5, 15, 1], [N.B4, 16, 1], [N.A4, 17, 2],
  [N.F5, 18, 0.5], [N.F5, 18.5, 0.5], [N.E5, 19, 1], [N.C5, 20, 1], [N.D5, 21, 1], [N.C5, 22, 2.5],
];

let melodyPlaying = false;

/** Music-box "Happy Birthday" — gentle bell tones with a soft shimmer. */
export function playBirthdayMelody(relaxed = false) {
  const c = ac();
  if (!c || melodyPlaying) return;
  melodyPlaying = true;
  const beat = relaxed ? 0.56 : 0.42; // seconds per beat
  const t0 = c.currentTime + 0.05;
  const master = c.createGain();
  master.gain.value = relaxed ? 0.36 : 0.9;
  // warm the tone slightly with a lowpass "music box" color
  const tone = c.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = relaxed ? 1800 : 5200;
  master.connect(tone).connect(c.destination);

  for (const [f, start, len] of MELODY) {
    const at = t0 + start * beat;
    const stop = at + Math.max(len * beat * 1.5, 0.8);

    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(relaxed ? 0.15 : 0.22, at + (relaxed ? 0.06 : 0.015));
    g.gain.exponentialRampToValueAtTime(0.0001, stop);
    g.connect(master);

    // fundamental + bell-like partials
    for (const [mult, vol, detune] of [[1, 1, 0], [2, 0.28, 4], [4, 0.09, -3], [6.05, 0.04, 6]] as const) {
      const o = c.createOscillator();
      o.type = "sine";
      o.frequency.value = f * mult * (relaxed ? 0.5 : 1);
      o.detune.value = detune;
      const og = c.createGain();
      og.gain.value = vol;
      o.connect(og).connect(g);
      o.start(at);
      o.stop(stop);
    }
  }

  const total = t0 + 24.5 * beat - c.currentTime;
  window.setTimeout(() => {
    melodyPlaying = false;
  }, total * 1000);
}

/** Quiet, rounded chime for the opening counter, without the balloon snap. */
export function playCountdownChime(step = 0) {
  const c = ac();
  if (!c) return;
  const at = c.currentTime;
  const notes = [261.63, 293.66, 329.63, 392, 440];
  const oscillator = c.createOscillator();
  const gain = c.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = notes[step % notes.length] ?? 261.63;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(0.045, at + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.75);
  oscillator.connect(gain).connect(c.destination);
  oscillator.start(at);
  oscillator.stop(at + 0.8);
}

/** Short balloon pop. */
export function playPop() {
  const c = ac();
  if (!c) return;
  const t = c.currentTime;
  const src = noise(c, 0.15);
  const f = c.createBiquadFilter();
  f.type = "highpass";
  f.frequency.value = 900;
  const g = c.createGain();
  g.gain.setValueAtTime(0.8, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
  src.connect(f).connect(g).connect(c.destination);
  src.start(t);
  src.stop(t + 0.15);
}
