import { createStore } from 'zustand/vanilla';
import type { MobilePref } from '../game/mobile-mode.ts';

/**
 * Player settings (docs/input-ux.md section 8). Stored separately from saves under `tlh.settings`
 * (see services/settings-storage.ts; Reset progress never touches them).
 */
export const GRAPHICS_PRESETS = ['low', 'medium', 'high'] as const;
export type GraphicsPreset = (typeof GRAPHICS_PRESETS)[number];

/** Testing aid: glow on interactive things. The final game may keep it subtle or off. */
export const INTERACT_GLOWS = ['off', 'subtle', 'bright'] as const;
export type InteractGlow = (typeof INTERACT_GLOWS)[number];

/** Testing aid: how dark the scenes are. The mood setting is 
ormal. */
export const TEST_BRIGHTNESS = ['normal', 'bright'] as const;
export type TestBrightness = (typeof TEST_BRIGHTNESS)[number];

export interface SettingsData {
  volume: { master: number; music: number; sfx: number; ambience: number; voice: number };
  mouseSensitivity: number;
  invertY: boolean;
  fieldOfView: number;
  graphicsPreset: GraphicsPreset;
  reduceFlashing: boolean;
  headBob: boolean;
  interactGlow: InteractGlow;
  testBrightness: TestBrightness;
  /** Testing aid: show x, z and facing on screen. */
  showPosition: boolean;
  subtitleSize: 'normal' | 'large';
  warningAcknowledged: boolean;
  /** Touch controls: auto-detect a phone or tablet, or force on / off. */
  mobileMode: MobilePref;
  /** Touch look speed (0.2..3). */
  touchSensitivity: number;
  /** Set once mobile mode first ran and picked the Low preset, so a later choice of the player sticks. */
  mobileDefaultsApplied: boolean;
  /** Quiet Angel: no unprompted remarks. T chat, story lines and cinematics are unaffected. */
  quietAngel: boolean;
  /**
   * Set once the music slider took its 30% default (author 2026-11-30). Older settings files carry a music value
   * from before music existed; the first load after this change resets it to the default once.
   */
  musicDefaultApplied: boolean;
}

/** The music slider starts at 30%; players can raise it. */
export const MUSIC_DEFAULT = 0.3;

export const FOV_MIN = 70;
export const FOV_MAX = 100;

export function defaultSettings(): SettingsData {
  return {
    volume: { master: 0.8, music: MUSIC_DEFAULT, sfx: 0.8, ambience: 0.8, voice: 1 },
    mouseSensitivity: 1,
    invertY: false,
    fieldOfView: 80,
    graphicsPreset: 'medium',
    // On by default once the photosensitivity warning is confirmed (docs/input-ux.md section 10).
    reduceFlashing: true,
    headBob: true,
    interactGlow: 'bright',
    testBrightness: 'bright',
    showPosition: true,
    subtitleSize: 'normal',
    warningAcknowledged: false,
    mobileMode: 'auto',
    touchSensitivity: 1,
    mobileDefaultsApplied: false,
    quietAngel: false,
    musicDefaultApplied: true,
  };
}

export interface SettingsState extends SettingsData {
  setFieldOfView: (fov: number) => void;
  /** Patch simple settings (sensitivity, toggles, preset). Volumes are clamped to 0..1. */
  updateSettings: (patch: Partial<Omit<SettingsData, 'volume'>> & { volume?: Partial<SettingsData['volume']> }) => void;
  resetSettings: () => void;
}

export function createSettingsStore(initial: SettingsData = defaultSettings()) {
  return createStore<SettingsState>()((set) => ({
    ...initial,
    setFieldOfView: (fov) => set({ fieldOfView: Math.min(FOV_MAX, Math.max(FOV_MIN, Math.round(fov))) }),
    updateSettings: (patch) =>
      set((s) => {
        const volume = { ...s.volume };
        for (const [k, v] of Object.entries(patch.volume ?? {})) {
          volume[k as keyof typeof volume] = Math.min(1, Math.max(0, v));
        }
        const next = { ...patch, volume };
        if (patch.mouseSensitivity !== undefined) next.mouseSensitivity = Math.min(3, Math.max(0.2, patch.mouseSensitivity));
        if (patch.touchSensitivity !== undefined) next.touchSensitivity = Math.min(3, Math.max(0.2, patch.touchSensitivity));
        if (patch.fieldOfView !== undefined) next.fieldOfView = Math.min(FOV_MAX, Math.max(FOV_MIN, Math.round(patch.fieldOfView)));
        return next;
      }),
    resetSettings: () => set(defaultSettings()),
  }));
}
