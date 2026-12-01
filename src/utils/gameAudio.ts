// Synthesized gentle UI sound effects using Web Audio API (zero external audio files)
export function playGameTone(type: 'snap' | 'success' | 'error' | 'unlock', muted = false): void {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playNote = (freq: number, startOffset: number, duration: number, wave: OscillatorType = 'sine', gainVal = 0.08) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(gainVal, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration);
    };

    if (type === 'snap') {
      playNote(523.25, 0, 0.09, 'triangle', 0.09);
    } else if (type === 'error') {
      playNote(220, 0, 0.14, 'sawtooth', 0.05);
      playNote(185, 0.12, 0.18, 'sawtooth', 0.05);
    } else if (type === 'unlock') {
      playNote(523.25, 0, 0.12, 'triangle', 0.08);
      playNote(659.25, 0.1, 0.12, 'triangle', 0.08);
      playNote(783.99, 0.2, 0.22, 'triangle', 0.09);
    } else if (type === 'success') {
      playNote(523.25, 0, 0.11, 'sine', 0.09);
      playNote(659.25, 0.09, 0.11, 'sine', 0.09);
      playNote(783.99, 0.18, 0.11, 'sine', 0.09);
      playNote(1046.5, 0.27, 0.28, 'sine', 0.1);
    }
  } catch {
    // Ignore audio context restrictions
  }
}
