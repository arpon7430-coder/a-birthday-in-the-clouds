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
export function playWhoosh() {
  const c = ac();
  if (!c) return;
  const t = c.currentTime;
  const dur = 2.2;
  const src = noise(c, dur);
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.Q.value = 0.8;
  f.frequency.setValueAtTime(300, t);
  f.frequency.exponentialRampToValueAtTime(1400, t + dur * 0.5);
  f.frequency.exponentialRampToValueAtTime(500, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.35, t + dur * 0.4);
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
const N: Record<string, number> = {
  G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25,
  D5: 587.33, E5: 659.25, F5: 698.46, G5: 784.0,
};
// [note, start beat, length in beats] — 3/4 waltz feel, 4 lines of 6 beats.
const MELODY: [keyof typeof N, number, number][] = [
  ["G4", 0, 0.5], ["G4", 0.5, 0.5], ["A4", 1, 1], ["G4", 2, 1], ["C5", 3, 1], ["B4", 4, 2],
  ["G4", 6, 0.5], ["G4", 6.5, 0.5], ["A4", 7, 1], ["G4", 8, 1], ["D5", 9, 1], ["C5", 10, 2],
  ["G4", 12, 0.5], ["G4", 12.5, 0.5], ["G5", 13, 1], ["E5", 14, 1], ["C5", 15, 1], ["B4", 16, 1], ["A4", 17, 2],
  ["F5", 18, 0.5], ["F5", 18.5, 0.5], ["E5", 19, 1], ["C5", 20, 1], ["D5", 21, 1], ["C5", 22, 2.5],
];

let melodyPlaying = false;

/** Music-box "Happy Birthday" — gentle bell tones with a soft shimmer. */
export function playBirthdayMelody() {
  const c = ac();
  if (!c || melodyPlaying) return;
  melodyPlaying = true;
  const beat = 0.42; // seconds per beat
  const t0 = c.currentTime + 0.05;
  const master = c.createGain();
  master.gain.value = 0.9;
  // warm the tone slightly with a lowpass "music box" color
  const tone = c.createBiquadFilter();
  tone.type = "lowpass";
  tone.frequency.value = 5200;
  master.connect(tone).connect(c.destination);

  for (const [key, start, len] of MELODY) {
    const f = N[key];
    const at = t0 + start * beat;
    const stop = at + Math.max(len * beat * 1.5, 0.8);

    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(0.22, at + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, stop);
    g.connect(master);

    // fundamental + bell-like partials
    for (const [mult, vol, detune] of [[1, 1, 0], [2, 0.28, 4], [4, 0.09, -3], [6.05, 0.04, 6]] as const) {
      const o = c.createOscillator();
      o.type = "sine";
      o.frequency.value = f * mult;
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
