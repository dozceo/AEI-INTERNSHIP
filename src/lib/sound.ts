const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
let audioCtx: AudioContext | null = null;

function getAudio() {
  if (!audioCtx) audioCtx = new AudioCtx();
  return audioCtx;
}

function playTone(freq = 440, type: OscillatorType = 'sine', duration = 0.12, gain = 0.06) {
  try {
    const ctx = getAudio();
    const osc = ctx.createOscillator();
    const gn  = ctx.createGain();
    osc.connect(gn);
    gn.connect(ctx.destination);
    osc.type      = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gn.gain.setValueAtTime(gain, ctx.currentTime);
    gn.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch (_) {}
}

export const SFX = {
  click   : () => playTone(820, 'sine',     0.08, 0.05),
  hover   : () => playTone(440, 'sine',     0.04, 0.025),
  next    : () => { playTone(660, 'sine', 0.06, 0.05); setTimeout(() => playTone(880, 'sine', 0.08, 0.04), 60); },
  back    : () => playTone(330, 'sine',     0.1, 0.04),
  select  : () => { playTone(700, 'triangle', 0.06, 0.04); setTimeout(() => playTone(1050, 'triangle', 0.1, 0.035), 50); },
  error   : () => { playTone(180, 'sawtooth', 0.15, 0.06); setTimeout(() => playTone(140, 'sawtooth', 0.12, 0.05), 80); },
  toggle  : () => playTone(600, 'square',  0.06, 0.03),
  slider  : () => playTone(520, 'sine',    0.03, 0.02),
  success : () => {
    const notes = [523, 659, 784, 1047];
    notes.forEach((f, i) => setTimeout(() => playTone(f, 'sine', 0.2, 0.06), i * 90));
  },
  type    : () => playTone(900, 'sine',    0.025, 0.015),
};
