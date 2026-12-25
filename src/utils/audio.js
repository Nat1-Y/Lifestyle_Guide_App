let context = null;
let noise = null;

// Browsers only allow sound after a tap, so call this from a click handler.
export const primeAudio = () => {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  context ??= new Ctx();
  if (context.state !== 'running') context.resume().catch(() => {});
  return context;
};

export const playChime = () => {
  if (!context || context.state !== 'running') return;
  [523.25, 659.25, 783.99].forEach((frequency, i) => {
    const at = context.currentTime + i * 0.22;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.12, at + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + 1.4);
    osc.connect(gain).connect(context.destination);
    osc.start(at);
    osc.stop(at + 1.5);
  });
};

// Soft brown noise, like distant rain, crossfaded so the loop has no click.
const makeNoiseBuffer = (ctx) => {
  const length = ctx.sampleRate * 12;
  const fade = ctx.sampleRate;
  const raw = new Float32Array(length + fade);
  let last = 0;
  for (let i = 0; i < raw.length; i += 1) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    raw[i] = last * 3.5;
  }
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const out = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    const t = i / fade;
    out[i] = t < 1 ? raw[i] * Math.sqrt(t) + raw[length + i] * Math.sqrt(1 - t) : raw[i];
  }
  return buffer;
};

export const startNoise = () => {
  const ctx = primeAudio();
  if (!ctx || noise) return;
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  source.buffer = makeNoiseBuffer(ctx);
  source.loop = true;
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 1);
  source.connect(gain).connect(ctx.destination);
  source.start();
  noise = { source, gain };
};

export const stopNoise = () => {
  if (!noise) return;
  const { source, gain } = noise;
  noise = null;
  gain.gain.cancelScheduledValues(context.currentTime);
  gain.gain.setTargetAtTime(0, context.currentTime, 0.1);
  source.stop(context.currentTime + 0.6);
};
