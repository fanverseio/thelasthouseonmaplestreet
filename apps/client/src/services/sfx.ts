/**
 * Sound effects. The runtime only emits cue ids (amb_*, sfx_*, mus_*). A cue plays its mp3 from
 * /assets/audio/sfx on the sfx bus once loaded; when the file does not exist (or has not loaded in time), the few
 * cues in CUE_TABLE fall back to a short WebAudio synth burst. Never throws, silent without an AudioContext,
 * follows the mixer (master x sfx), and rate-limits each cue.
 */
import { settingsStore } from '../store/index.ts';
import type { SequenceEffect } from '../game/sequences.ts';
import { audioEngine, ensureAudioContext, getBuses, type AudioEngine, type PlayingCue } from './audio-engine.ts';
import { isSfxCue, SFX_CUE_IDS } from './cue-ids.ts';

export { cueForEnemyEvent } from './audio-cues.ts';

export interface CueLayer {
  type: 'tone' | 'noise';
  wave?: OscillatorType;
  /** Start and end frequency (Hz). For noise: the band-pass centre sweep. */
  f0: number;
  f1: number;
  /** Seconds after the cue starts. */
  start: number;
  seconds: number;
  /** 0..1 before volume. */
  gain: number;
}

const thud = (start: number): CueLayer => ({ type: 'tone', wave: 'sine', f0: 90, f1: 40, start, seconds: 0.18, gain: 0.9 });
const buzz = (start: number): CueLayer => ({ type: 'tone', wave: 'square', f0: 110, f1: 100, start, seconds: 0.07, gain: 0.35 });

/** Known cue ids. Anything else is ignored (silent). */
export const CUE_TABLE: Readonly<Record<string, readonly CueLayer[]>> = {
  // footsteps thud: three slow steps
  sfx_footsteps_behind: [thud(0), thud(0.45), thud(0.9)],
  // light flicker buzz: stuttering mains hum
  sfx_light_flicker: [buzz(0), buzz(0.1), buzz(0.17), buzz(0.32), buzz(0.4)],
  // spell cast whooshes: a swept noise band
  sfx_spell_bolt: [{ type: 'noise', f0: 600, f1: 2600, start: 0, seconds: 0.25, gain: 0.8 }],
  sfx_spell_ward: [{ type: 'noise', f0: 300, f1: 1200, start: 0, seconds: 0.5, gain: 0.7 }],
  sfx_spell_purify: [
    { type: 'noise', f0: 1800, f1: 500, start: 0, seconds: 0.6, gain: 0.6 },
    { type: 'tone', wave: 'sine', f0: 440, f1: 660, start: 0, seconds: 0.5, gain: 0.25 },
  ],
  // door open creak: a slow, wavering saw
  sfx_door_open: [{ type: 'tone', wave: 'sawtooth', f0: 140, f1: 210, start: 0, seconds: 0.7, gain: 0.3 }],
  // combat feedback (task 5.11): all synthesised placeholders
  sfx_hit: [
    { type: 'noise', f0: 900, f1: 300, start: 0, seconds: 0.12, gain: 0.7 },
    { type: 'tone', wave: 'sine', f0: 170, f1: 80, start: 0, seconds: 0.12, gain: 0.5 },
  ],
  sfx_hurt: [
    { type: 'tone', wave: 'sawtooth', f0: 210, f1: 90, start: 0, seconds: 0.3, gain: 0.35 },
    { type: 'noise', f0: 500, f1: 200, start: 0, seconds: 0.2, gain: 0.5 },
  ],
  sfx_stun: [{ type: 'tone', wave: 'sine', f0: 520, f1: 240, start: 0, seconds: 0.5, gain: 0.35 }],
  sfx_purify_done: [
    { type: 'tone', wave: 'sine', f0: 523, f1: 784, start: 0, seconds: 0.6, gain: 0.4 },
    { type: 'tone', wave: 'sine', f0: 784, f1: 1046, start: 0.15, seconds: 0.7, gain: 0.3 },
  ],
  sfx_destroy: [
    { type: 'noise', f0: 1200, f1: 200, start: 0, seconds: 0.7, gain: 0.6 },
    { type: 'tone', wave: 'sine', f0: 120, f1: 50, start: 0, seconds: 0.5, gain: 0.5 },
  ],
  sfx_slam: [
    { type: 'tone', wave: 'sine', f0: 70, f1: 30, start: 0, seconds: 0.4, gain: 1 },
    { type: 'noise', f0: 400, f1: 100, start: 0, seconds: 0.3, gain: 0.6 },
  ],
  // The Angel speaking through the locket: short, ends by itself (synth stands in when a file is missing)
  sfx_angel_whisper: [{ type: 'noise', f0: 2500, f1: 1200, start: 0, seconds: 0.6, gain: 0.25 }],
  sfx_angel_chime: [{ type: 'tone', wave: 'sine', f0: 880, f1: 880, start: 0, seconds: 0.9, gain: 0.25 }],
  sfx_angel_fade: [{ type: 'noise', f0: 1800, f1: 600, start: 0, seconds: 0.9, gain: 0.2 }],
  sfx_angel_tease: [
    { type: 'tone', wave: 'sine', f0: 660, f1: 700, start: 0, seconds: 0.3, gain: 0.25 },
    { type: 'tone', wave: 'sine', f0: 990, f1: 1040, start: 0.15, seconds: 0.5, gain: 0.25 },
  ],
  sfx_teleport: [
    { type: 'tone', wave: 'sine', f0: 900, f1: 200, start: 0, seconds: 0.35, gain: 0.3 },
    { type: 'noise', f0: 2000, f1: 400, start: 0, seconds: 0.3, gain: 0.35 },
  ],
};

/** Minimum seconds between two plays of the same cue. */
export const CUE_MIN_INTERVAL_S = 0.15;
const MASTER_HEADROOM = 0.5;
/** A cue whose file was still loading plays when it arrives only if it is this fresh (seconds). */
export const LATE_CUE_MAX_AGE_S = 1.2;

/** Linear gain for sfx: master x sfx, clamped 0..1, times headroom. Bad numbers give 0. */
export function sfxGain(volume: { master: number; sfx: number }): number {
  const v = volume.master * volume.sfx;
  if (!Number.isFinite(v)) return 0;
  return Math.min(1, Math.max(0, v)) * MASTER_HEADROOM;
}

const FX_CUES: Readonly<Record<string, string>> = {
  veilRecede: 'sfx_veil_recede',
  mirrorCrack: 'sfx_mirror_crack',
  smoke: 'sfx_smoke_breathing',
};

/** Which cue (if any) a sequence effect should sound. */
export function cueForEffect(e: SequenceEffect): string | null {
  if (e.k === 'audio') return e.bus === 'sfx' && (e.cue in CUE_TABLE || isSfxCue(e.cue)) ? e.cue : null;
  if (e.k === 'light') return e.effect === 'flicker' ? 'sfx_light_flicker' : e.effect === 'burst' ? 'sfx_bulb_burst' : null;
  if (e.k === 'fx') return FX_CUES[e.effect] ?? null;
  return null;
}

/** A sequence audio cue that asks the ambience to sit lower (amb_street_duck) instead of playing a sound. */
export function duckForEffect(e: SequenceEffect): { level: number; seconds: number } | null {
  return e.k === 'audio' && e.bus === 'amb' && e.cue.endsWith('_duck') ? { level: 0.2, seconds: 6 } : null;
}

/** A newly set door-opening flag gives the creak. Wholesale changes (a load, a reset) stay silent. */
export function doorCueForFlags(prev: readonly string[], next: readonly string[], doorFlags: readonly string[], cue = 'sfx_door_open'): string | null {
  if (!prev.every((f) => next.includes(f))) return null;
  const added = next.filter((f) => !prev.includes(f));
  if (added.length === 0 || added.length > 2) return null;
  return added.some((f) => doorFlags.includes(f)) ? cue : null;
}

export interface SfxPlayOptions {
  /** 0..1 on top of the mixer. */
  gain?: number;
  /** Playback rate (pitch variation). */
  rate?: number;
  /** Seconds to wait before the cue starts. */
  delayS?: number;
}

export interface SfxDeps {
  getContext?: () => AudioContext | null;
  getVolume?: () => number;
  /** Seconds, monotonic. */
  now?: () => number;
  /** Cue files (the shared engine by default). Pass null for synth only. With a custom `getContext` the default is null. */
  files?: Pick<AudioEngine, 'cueState' | 'load' | 'playCue' | 'cues'> | null;
  /** Route through the mixer buses (default: yes, unless a custom `getContext` is given). */
  useBuses?: boolean;
}

export interface SfxLoop {
  stop(): void;
}

export interface Sfx {
  /** Play a known cue now. Returns whether anything was started (or is about to, while its file loads). */
  play(cue: string, options?: SfxPlayOptions): boolean;
  /** Start a looping cue (charge, purify channel). Null when there is no file for it. */
  loop(cue: string): SfxLoop | null;
  handleEffect(effect: SequenceEffect): void;
  /** Load every sfx file now (the game calls this once, on entering play). */
  preload(): void;
  /**
   * Fade out every file cue still sounding and every loop (spell hums, the seal, the smoke). Called when a
   * cinematic starts, so no effect runs on under it (author rule 2026-11-30). Short synth blips are left alone.
   */
  stopAll(fadeS?: number): void;
}

function renderLayer(ctx: AudioContext, layer: CueLayer, gain: number, destination: AudioNode, delayS: number): void {
  const t0 = ctx.currentTime + layer.start + delayS;
  const t1 = t0 + layer.seconds;
  const env = ctx.createGain();
  env.gain.setValueAtTime(0.0001, t0);
  env.gain.linearRampToValueAtTime(Math.max(0.0001, layer.gain * gain), t0 + Math.min(0.02, layer.seconds / 4));
  env.gain.exponentialRampToValueAtTime(0.0001, t1);
  env.connect(destination);
  if (layer.type === 'tone') {
    const osc = ctx.createOscillator();
    osc.type = layer.wave ?? 'sine';
    osc.frequency.setValueAtTime(layer.f0, t0);
    osc.frequency.linearRampToValueAtTime(layer.f1, t1);
    osc.connect(env);
    osc.start(t0);
    osc.stop(t1 + 0.02);
  } else {
    const frames = Math.max(1, Math.round(ctx.sampleRate * layer.seconds));
    const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frames; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.2;
    filter.frequency.setValueAtTime(layer.f0, t0);
    filter.frequency.linearRampToValueAtTime(layer.f1, t1);
    src.connect(filter);
    filter.connect(env);
    src.start(t0);
  }
}

export function createSfx(deps: SfxDeps = {}): Sfx {
  const custom = deps.getContext !== undefined;
  const getContext = deps.getContext ?? ensureAudioContext;
  const useBuses = deps.useBuses ?? !custom;
  const files = deps.files === undefined ? (custom ? null : audioEngine) : deps.files;
  const getVolume =
    deps.getVolume ??
    (() => {
      const v = settingsStore.getState().volume;
      return sfxGain({ master: v.master, sfx: v.sfx });
    });
  const now = deps.now ?? (() => (typeof performance === 'undefined' ? Date.now() : performance.now()) / 1000);
  const last = new Map<string, number>();
  // File cues still sounding (pruned by their length) and live loops, so stopAll can silence them.
  let sounding: { cue: PlayingCue; until: number }[] = [];
  const loops = new Set<SfxLoop>();
  const track = (cue: string, started: PlayingCue | null): PlayingCue | null => {
    if (!started || !files) return started;
    const t = now();
    let len = 30;
    try {
      len = files.cues.peek(cue)?.duration ?? 30;
    } catch {
      // no buffer info: assume a long cue
    }
    sounding = sounding.filter((s) => s.until > t);
    sounding.push({ cue: started, until: t + len + 0.5 });
    return started;
  };

  function synth(ctx: AudioContext, cue: string, options: SfxPlayOptions): boolean {
    const layers = CUE_TABLE[cue];
    if (!layers) return false;
    const buses = useBuses ? getBuses(ctx) : null;
    const gain = (buses ? MASTER_HEADROOM : getVolume()) * (options.gain ?? 1);
    for (const layer of layers) renderLayer(ctx, layer, gain, buses?.sfx ?? ctx.destination, options.delayS ?? 0);
    return true;
  }

  function play(cue: string, options: SfxPlayOptions = {}): boolean {
    try {
      const hasSynth = cue in CUE_TABLE;
      const hasFile = files !== null && isSfxCue(cue);
      if (!hasSynth && !hasFile) return false;
      const t = now();
      const prev = last.get(cue);
      if (prev !== undefined && t - prev < CUE_MIN_INTERVAL_S) return false;
      if (getVolume() <= 0) return false;
      const ctx = getContext();
      if (!ctx) return false;
      last.set(cue, t);
      if (hasFile) {
        const state = files.cueState(cue);
        if (state === 'ready') {
          const started = track(cue, files.playCue(cue, { ...(options.gain !== undefined && { gain: options.gain }), ...(options.rate !== undefined && { rate: options.rate }) }));
          if (started) return true;
        } else if (state !== 'missing') {
          // Not loaded yet: play it when it arrives, if that is soon enough; the synth stands in when there is no file.
          void files.load(cue).then((buffer) => {
            try {
              if (now() - t > LATE_CUE_MAX_AGE_S) return;
              if (buffer && track(cue, files.playCue(cue, { ...(options.gain !== undefined && { gain: options.gain }), ...(options.rate !== undefined && { rate: options.rate }) }))) return;
              if (!buffer && hasSynth) synth(ctx, cue, options);
            } catch {
              // never throws
            }
          });
          return true;
        }
      }
      return hasSynth ? synth(ctx, cue, options) : false;
    } catch {
      return false;
    }
  }

  return {
    play(cue, options = {}) {
      if (options.delayS && options.delayS > 0) {
        const { delayS, ...rest } = options;
        setTimeout(() => void play(cue, rest), delayS * 1000);
        return true;
      }
      return play(cue, options);
    },
    loop(cue) {
      try {
        if (!files || !isSfxCue(cue)) return null;
        let stopped = false;
        let playing: PlayingCue | null = null;
        const start = () => {
          if (stopped || playing) return;
          playing = files.playCue(cue, { loop: true });
        };
        if (files.cueState(cue) === 'ready') start();
        else void files.load(cue).then(start);
        const handle: SfxLoop = {
          stop() {
            stopped = true;
            playing?.stop(0.15);
            playing = null;
            loops.delete(handle);
          },
        };
        loops.add(handle);
        return handle;
      } catch {
        return null;
      }
    },
    handleEffect(effect) {
      const cue = cueForEffect(effect);
      if (cue) play(cue);
    },
    preload() {
      void files?.cues.preload(SFX_CUE_IDS);
    },
    stopAll(fadeS = 0.4) {
      for (const l of [...loops]) l.stop();
      for (const s of sounding) {
        try {
          s.cue.stop(fadeS);
        } catch {
          // already stopped
        }
      }
      sounding = [];
    },
  };
}

/** Shared instance for the view and the encounter panel. */
export const sfx: Sfx = createSfx();
