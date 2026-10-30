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
