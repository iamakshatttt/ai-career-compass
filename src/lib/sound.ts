// Lightweight, zero-asset Web Audio API synthesizer for subtle Apple-grade UI sounds.
// Automatically unlocks AudioContext on the first user gesture and persists mute preference.

const STORAGE_KEY = 'ai_career_compass_sound_enabled';

let audioCtx: AudioContext | null = null;
const listeners = new Set<(enabled: boolean) => void>();

export function isSoundEnabled(): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(enabled));
  } catch {
    // ignore storage errors
  }
  listeners.forEach((fn) => fn(enabled));
  if (enabled) {
    playClickSound();
  }
}

export function subscribeSoundEnabled(cb: (enabled: boolean) => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Browser may block until a direct user gesture
    });
  }
  return audioCtx;
}

// Soft glass-tap micro click for buttons, links, switches & controls
export function playClickSound(): void {
  if (!isSoundEnabled()) return;
  const ctx = getContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime;

  // Primary crisp sine tap
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(620, now);
  osc.frequency.exponentialRampToValueAtTime(340, now + 0.055);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.075, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.075);

  // Subtle airy top harmonic
  const shimmer = ctx.createOscillator();
  const sGain = ctx.createGain();
  shimmer.type = 'triangle';
  shimmer.frequency.setValueAtTime(1480, now);
  shimmer.frequency.exponentialRampToValueAtTime(1120, now + 0.035);

  sGain.gain.setValueAtTime(0.0001, now);
  sGain.gain.linearRampToValueAtTime(0.02, now + 0.004);
  sGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

  shimmer.connect(sGain);
  sGain.connect(ctx.destination);
  shimmer.start(now);
  shimmer.stop(now + 0.045);
}

// Soft ascending two-note cosmic shimmer when switching pages / tabs
export function playNavigateSound(): void {
  if (!isSoundEnabled()) return;
  const ctx = getContext();
  if (!ctx || ctx.state !== 'running') return;

  const now = ctx.currentTime;
  const notes = [
    { freq: 440, start: 0, dur: 0.19, vol: 0.042 },      // A4
    { freq: 659.25, start: 0.055, dur: 0.24, vol: 0.036 }, // E5
  ];

  notes.forEach(({ freq, start, dur, vol }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + start);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + start + dur);

    gain.gain.setValueAtTime(0.0001, now + start);
    gain.gain.linearRampToValueAtTime(vol, now + start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + start);
    osc.stop(now + start + dur + 0.02);
  });
}
