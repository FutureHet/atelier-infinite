import type { WorldTheme } from '../../data/galleryData';

/**
 * Lightweight procedural Web Audio ambient soundscape generator.
 * Produces gentle, non-intrusive atmospheric sound per painting world theme
 * with smooth fade-in / fade-out and zero external audio files.
 */
export class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private nodes: AudioNode[] = [];
  private isPlaying = false;

  start(theme: WorldTheme): void {
    if (this.isPlaying) {
      this.stop();
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 1.2);
    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.nodes = [];
    this.isPlaying = true;

    if (theme === 'beach' || theme === 'monsoon' || theme === 'driftwood') {
      this.createNoiseLayer(ctx, masterGain, theme);
    }

    this.createHarmonicDrone(ctx, masterGain, theme);
  }

  private createNoiseLayer(
    ctx: AudioContext,
    destination: GainNode,
    theme: WorldTheme,
  ): void {
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);

    // Pink-ish noise for natural ocean / rain texture
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      output[i] = (b0 + b1 + b2 + white * 0.02) * 0.6;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = theme === 'monsoon' ? 'bandpass' : 'lowpass';
    filter.frequency.value = theme === 'monsoon' ? 950 : 420;
    filter.Q.value = theme === 'monsoon' ? 0.7 : 0.9;

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = theme === 'monsoon' ? 0.35 : 0.45;

    // Slow LFO wave swell for coastal themes
    if (theme === 'beach' || theme === 'driftwood') {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 180;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      this.nodes.push(lfo, lfoGain);
    }

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(destination);
    noise.start();
    this.nodes.push(noise, filter, noiseGain);
  }

  private createHarmonicDrone(
    ctx: AudioContext,
    destination: GainNode,
    theme: WorldTheme,
  ): void {
    const chords: Record<WorldTheme, number[]> = {
      'autumn-moon': [130.81, 196.0, 246.94], // C3, G3, B3
      dawn: [146.83, 220.0, 293.66], // D3, A3, D4
      beach: [130.81, 196.0], // C3, G3
      monsoon: [110.0, 164.81, 220.0], // A2, E3, A3
      lantern: [123.47, 185.0, 246.94], // B2, F#3, B3
      driftwood: [116.54, 174.61], // Bb2, F3
      abstract: [164.81, 246.94, 329.63], // E3, B3, E4
      modernism: [146.83, 220.0, 329.63], // D3, A3, E4
    };

    const freqs = chords[theme] ?? [130.81, 196.0];

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 520;

      const gain = ctx.createGain();
      gain.gain.value = idx === 0 ? 0.22 : 0.08;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(destination);
      osc.start();
      this.nodes.push(osc, filter, gain);
    });
  }

  stop(): void {
    if (!this.ctx || !this.masterGain) {
      this.isPlaying = false;
      return;
    }

    const ctx = this.ctx;
    const gain = this.masterGain;
    try {
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      window.setTimeout(() => {
        ctx.close().catch(() => undefined);
      }, 400);
    } catch {
      ctx.close().catch(() => undefined);
    }

    this.ctx = null;
    this.masterGain = null;
    this.nodes = [];
    this.isPlaying = false;
  }
}
