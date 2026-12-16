// Tiny WebAudio synth: clockwork chimes with no audio files.
// The context wakes on the first player gesture; every sound is a few
// oscillators shaped by an envelope, pitched up as the streak grows.

export class ChimeSynth {
  constructor() {
    this.context = null;
    this.muted = false;
  }

  wake() {
    if (!this.context) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioCtor) this.context = new AudioCtor();
    }
    if (this.context && this.context.state === 'suspended') this.context.resume();
  }

  tone(freq, start, length, type = 'sine', gain = 0.12) {
    if (!this.context || this.muted) return;
    const ctx = this.context;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(0, start);
    amp.gain.linearRampToValueAtTime(gain, start + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(amp).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + length + 0.05);
  }

  now() {
    return this.context ? this.context.currentTime : 0;
  }

  found(streak) {
    this.wake();
    const base = 523.25 * Math.pow(2, Math.min(streak, 8) / 12);
    this.tone(base, this.now(), 0.35, 'triangle', 0.14);
    this.tone(base * 1.5, this.now() + 0.07, 0.4, 'sine', 0.1);
    this.tone(base * 2, this.now() + 0.14, 0.45, 'sine', 0.06);
  }

  missed() {
    this.wake();
    this.tone(146.83, this.now(), 0.22, 'square', 0.045);
    this.tone(110, this.now() + 0.05, 0.26, 'square', 0.04);
  }

  hint() {
    this.wake();
    this.tone(880, this.now(), 0.5, 'sine', 0.07);
    this.tone(1174.66, this.now() + 0.12, 0.6, 'sine', 0.06);
  }

  click() {
    this.wake();
    this.tone(659.25, this.now(), 0.09, 'triangle', 0.06);
  }

  fanfare() {
    this.wake();
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      this.tone(freq, this.now() + i * 0.13, 0.55, 'triangle', 0.12);
      this.tone(freq / 2, this.now() + i * 0.13, 0.55, 'sine', 0.05);
    });
  }
}
