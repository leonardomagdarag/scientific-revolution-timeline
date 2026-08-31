/**
 * Small Web Audio API synthesizer for era changes and interface sounds.
 */

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public playTransitionChime(toneType: string) {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    let freqs = [220, 277.18, 329.63]; // Default chord.

    if (toneType === 'desert-wind') {
      // Sumeria: low drone.
      freqs = [146.83, 220.00, 293.66];
      osc.type = 'triangle';
    } else if (toneType === 'chimes') {
      // Babylonia: bright chimes.
      freqs = [392.00, 493.88, 587.33, 783.99];
      osc.type = 'sine';
    } else if (toneType === 'nile-water') {
      // Egypt: warm resonance.
      freqs = [196.00, 246.94, 293.66, 392.00];
      osc.type = 'sine';
    } else if (toneType === 'lyre') {
      // Greco-Roman: lyre-like arpeggio.
      freqs = [261.63, 329.63, 392.00, 523.25];
      osc.type = 'triangle';
    } else if (toneType === 'temple-bell') {
      // China: resonant fifths.
      freqs = [220.00, 330.00, 440.00, 660.00];
      osc.type = 'sine';
    } else if (toneType === 'monastery-chant') {
      // Middle Ages: organ-like tone.
      freqs = [130.81, 196.00, 261.63];
      osc.type = 'sawtooth';
    } else if (toneType === 'clockwork') {
      // Modern era: clear harmonic spectrum.
      freqs = [329.63, 440.00, 554.37, 659.25, 880.00];
      osc.type = 'sine';
    }

    // Stagger the notes into a short arpeggio.
    freqs.forEach((freq, idx) => {
      if (!this.ctx) return;
      const subOsc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();

      subOsc.type = osc.type;
      subOsc.frequency.setValueAtTime(freq, now + idx * 0.06);

      subGain.gain.setValueAtTime(0.001, now + idx * 0.06);
      subGain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.06 + 0.04);
      subGain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 1.2);

      subOsc.connect(subGain);
      subGain.connect(this.ctx.destination);

      subOsc.start(now + idx * 0.06);
      subOsc.stop(now + idx * 0.06 + 1.3);
    });
  }

  public playClick(type: 'subtle' | 'open' | 'close' | 'success' | 'tab' = 'subtle') {
    if (this.isMuted) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    if (type === 'subtle') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.04);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'open') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.12);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'close') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.12);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'success') {
      // Play two notes for a completion sound.
      [587.33, 880.00].forEach((freq, idx) => {
        if (!this.ctx) return;
        const sOsc = this.ctx.createOscillator();
        const sGain = this.ctx.createGain();
        sOsc.type = 'sine';
        sOsc.frequency.setValueAtTime(freq, now + idx * 0.09);
        sGain.gain.setValueAtTime(0.07, now + idx * 0.09);
        sGain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 0.35);
        sOsc.connect(sGain);
        sGain.connect(this.ctx.destination);
        sOsc.start(now + idx * 0.09);
        sOsc.stop(now + idx * 0.09 + 0.4);
      });
    } else if (type === 'tab') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(740, now + 0.05);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.07);
    }
  }
}

export const sound = new SoundEngine();
