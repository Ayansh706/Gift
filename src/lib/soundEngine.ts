/**
 * Gentle synthesized music-box melody and interactive foley effects using Web Audio API.
 * Zero external audio assets needed so sound works everywhere seamlessly.
 */

const MELODY_NOTES_HZ = [
  523.25, // C5
  659.25, // E5
  783.99, // G5
  987.77, // B5
  880.0,  // A5
  783.99, // G5
  659.25, // E5
  587.33, // D5
  523.25, // C5
  659.25, // E5
  783.99, // G5
  659.25, // E5
  587.33, // D5
  493.88, // B4
  523.25, // C5
  0,      // gentle pause
];

class StorySoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted = false;
  private bgmTimer: number | null = null;
  private noteIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (muted) {
      this.stopMusic();
    } else {
      this.startMusic();
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public unlockAndStart(): void {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.startMusic();
  }

  public startMusic(): void {
    if (this.isMuted || this.bgmTimer !== null || typeof window === 'undefined') return;
    const playStep = () => {
      if (this.isMuted) return;
      const ctx = this.ctx;
      if (ctx && ctx.state === 'running') {
        const freq = MELODY_NOTES_HZ[this.noteIndex % MELODY_NOTES_HZ.length];
        if (freq > 0) {
          this.playBellTone(freq, 0.045, 1.85);
          // Warm bass pad on downbeats
          if (this.noteIndex % 4 === 0) {
            this.playSoftPad(freq / 4, 0.03, 3.2);
          }
        }
        this.noteIndex += 1;
      }
    };
    playStep();
    this.bgmTimer = window.setInterval(playStep, 760);
  }

  public stopMusic(): void {
    if (this.bgmTimer !== null) {
      window.clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private playBellTone(freq: number, volume = 0.08, duration = 1.4): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    harmGain.gain.setValueAtTime(0.0001, now);
    harmGain.gain.exponentialRampToValueAtTime(volume * 0.25, now + 0.015);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.55);

    osc.connect(gain);
    harmonic.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  private playSoftPad(freq: number, volume = 0.03, duration = 2.6): void {
    const ctx = this.ctx;
    if (!ctx || this.isMuted) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.5);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.1);
  }

  private playSoftNoiseBurst(duration = 0.25, filterFreq = 1200, gainPeak = 0.07): void {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;

    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, ctx.currentTime);
    filter.Q.setValueAtTime(1.2, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(gainPeak, ctx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
    noise.stop(ctx.currentTime + duration + 0.02);
  }

  public playUnlockChime(): void {
    this.unlockAndStart();
    if (this.isMuted) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((hz, i) => {
      window.setTimeout(() => this.playBellTone(hz, 0.08, 1.3), i * 85);
    });
  }

  public playTapeRip(): void {
    this.unlockAndStart();
    this.playSoftNoiseBurst(0.32, 2200, 0.06);
    window.setTimeout(() => this.playBellTone(659.25, 0.055, 0.9), 220);
  }

  public playParathaFlip(): void {
    this.unlockAndStart();
    this.playSoftNoiseBurst(0.18, 950, 0.05);
    window.setTimeout(() => this.playSoftNoiseBurst(0.38, 3200, 0.04), 850);
    window.setTimeout(() => this.playBellTone(783.99, 0.05, 0.9), 920);
  }

  public playWarmChime(): void {
    this.unlockAndStart();
    if (this.isMuted) return;
    this.playBellTone(659.25, 0.065, 1.1);
    window.setTimeout(() => this.playBellTone(880, 0.055, 1.2), 110);
  }

  public playSoftCloth(): void {
    this.unlockAndStart();
    this.playSoftNoiseBurst(0.36, 700, 0.045);
    window.setTimeout(() => this.playBellTone(587.33, 0.05, 1.1), 160);
  }

  public playKeyHookClink(): void {
    this.unlockAndStart();
    this.playBellTone(1318.5, 0.07, 0.8);
    window.setTimeout(() => this.playBellTone(1567.98, 0.06, 1.3), 70);
    window.setTimeout(() => this.playBellTone(1046.5, 0.05, 1.6), 240);
  }

  public playFireworkPop(): void {
    if (this.isMuted || !this.ctx || this.ctx.state !== 'running') return;
    this.playSoftNoiseBurst(0.28, 1600, 0.032);
    window.setTimeout(() => {
      if (this.ctx && this.ctx.state === 'running') {
        this.playBellTone(1174.66, 0.025, 0.85);
      }
    }, 55);
  }

  public playStepClick(): void {
    this.unlockAndStart();
    this.playBellTone(740, 0.045, 0.55);
  }
}

export const soundEngine = new StorySoundEngine();
