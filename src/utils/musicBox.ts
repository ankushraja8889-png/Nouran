/**
 * Gentle Web Audio API music-box melody engine.
 * Plays strictly after a user gesture (never autoplays) so the Music button
 * creates a warm romantic atmosphere even before a custom MP3 is provided.
 */

const MELODY_SEQUENCE: ReadonlyArray<{ freq: number; beat: number; dur: number }> = [
  // Gentle Fmaj7 - Em7 - Dm7 - Cmaj7 lullaby waltz
  { freq: 349.23, beat: 0, dur: 1.8 }, // F4
  { freq: 440.0, beat: 1, dur: 1.6 }, // A4
  { freq: 523.25, beat: 2, dur: 1.9 }, // C5
  { freq: 659.25, beat: 3, dur: 2.2 }, // E5

  { freq: 329.63, beat: 4, dur: 1.8 }, // E4
  { freq: 392.0, beat: 5, dur: 1.6 }, // G4
  { freq: 493.88, beat: 6, dur: 1.9 }, // B4
  { freq: 587.33, beat: 7, dur: 2.2 }, // D5

  { freq: 293.66, beat: 8, dur: 1.8 }, // D4
  { freq: 349.23, beat: 9, dur: 1.6 }, // F4
  { freq: 440.0, beat: 10, dur: 1.9 }, // A4
  { freq: 523.25, beat: 11, dur: 2.1 }, // C5

  { freq: 261.63, beat: 12, dur: 2.0 }, // C4
  { freq: 392.0, beat: 13, dur: 1.8 }, // G4
  { freq: 523.25, beat: 14, dur: 2.2 }, // C5
  { freq: 659.25, beat: 15, dur: 2.6 }, // E5

  // Second phrase (tender lift)
  { freq: 349.23, beat: 16, dur: 1.8 },
  { freq: 523.25, beat: 17, dur: 1.6 },
  { freq: 659.25, beat: 18, dur: 1.8 },
  { freq: 783.99, beat: 19, dur: 2.5 }, // G5

  { freq: 329.63, beat: 20, dur: 1.8 },
  { freq: 493.88, beat: 21, dur: 1.6 },
  { freq: 659.25, beat: 22, dur: 1.8 },
  { freq: 587.33, beat: 23, dur: 2.4 }, // D5

  { freq: 293.66, beat: 24, dur: 1.8 },
  { freq: 440.0, beat: 25, dur: 1.6 },
  { freq: 523.25, beat: 26, dur: 1.8 },
  { freq: 440.0, beat: 27, dur: 2.2 },

  { freq: 261.63, beat: 28, dur: 2.4 },
  { freq: 329.63, beat: 29, dur: 2.0 },
  { freq: 392.0, beat: 30, dur: 2.4 },
  { freq: 523.25, beat: 31, dur: 3.0 },
];

const BEAT_MS = 680;
const LOOP_BEATS = 32;

export class RomanticMusicBox {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private beatIndex = 0;
  private volume = 0.28;
  private playing = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') {
      return null;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      return null;
    }
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playChime(freq: number, durationSec: number): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) {
      return;
    }
    const now = ctx.currentTime;

    // Warm sine fundamental
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle glassy overtone for music-box shimmer
    const overtone = ctx.createOscillator();
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.18, now + 0.035);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.linearRampToValueAtTime(0.032, now + 0.02);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0005, now + durationSec * 0.65);

    osc.connect(noteGain);
    overtone.connect(overtoneGain);
    noteGain.connect(master);
    overtoneGain.connect(master);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec + 0.08);
    overtone.stop(now + durationSec + 0.08);
  }

  private tick(): void {
    if (!this.playing) {
      return;
    }
    const currentBeat = this.beatIndex % LOOP_BEATS;
    const matches = MELODY_SEQUENCE.filter((n) => n.beat === currentBeat);
    for (const note of matches) {
      this.playChime(note.freq, note.dur);
    }
    this.beatIndex += 1;
  }

  async start(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }
    if (this.playing) {
      return;
    }
    this.playing = true;
    this.tick();
    this.timerId = window.setInterval(() => this.tick(), BEAT_MS);
  }

  stop(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  setVolume(value: number): void {
    const clamped = Math.min(1, Math.max(0, value));
    this.volume = clamped;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.06);
    }
  }

  dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
