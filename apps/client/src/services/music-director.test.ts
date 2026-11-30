/// <reference types="node" />
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { busLevel, BUS_TRIM } from './audio-engine.ts';
import { cueUrl, MUSIC_CUE_IDS, MUSIC_DRONE_ID } from './cue-ids.ts';
import { createMusicDirector, DRONE_GAIN, musicModeFor } from './music-director.ts';
import { defaultSettings, MUSIC_DEFAULT } from '../store/settings-store.ts';

const PUBLIC = fileURLToPath(new URL('../../public', import.meta.url));
const base = { phase: 'playing', sequence: false, video: false, hostile: false };

describe('musicModeFor', () => {
  it('walking plays the suspense set, a hostile encounter the fight set', () => {
    expect(musicModeFor(base)).toBe('explore');
    expect(musicModeFor({ ...base, hostile: true })).toBe('fight');
  });
  it('cinematics, camera-held moments and menus are silent', () => {
    expect(musicModeFor({ ...base, video: true })).toBe('off');
    expect(musicModeFor({ ...base, sequence: true, hostile: true })).toBe('off');
    expect(musicModeFor({ ...base, phase: 'sequence' })).toBe('off');
    expect(musicModeFor({ ...base, phase: 'menu' })).toBe('off');
  });
  it('keeps playing under the pause screen and the locket', () => {
    expect(musicModeFor({ ...base, phase: 'paused' })).toBe('explore');
    expect(musicModeFor({ ...base, phase: 'locket' })).toBe('explore');
  });
});

describe('music files and mix', () => {
  it('every music cue has a file under /assets/audio/mus', () => {
    for (const id of MUSIC_CUE_IDS) {
      expect(cueUrl(id)).toBe(`/assets/audio/mus/${id}.mp3`);
      expect(existsSync(`${PUBLIC}${cueUrl(id)}`), id).toBe(true);
    }
  });
  it('at the default settings (music slider 30%) the music sits under the ambience and well under the voice', () => {
    const v = defaultSettings().volume;
    expect(v.music).toBe(MUSIC_DEFAULT);
    expect(busLevel('music', v)).toBeCloseTo(MUSIC_DEFAULT * BUS_TRIM.music);
    expect(busLevel('music', v)).toBeLessThan(busLevel('ambience', v));
    expect(busLevel('music', v)).toBeLessThan(busLevel('voice', v) / 2);
  });
});

function fakeEngine() {
  const started: { id: string; gain: number; loop: boolean; stopped: number | null; end: () => void }[] = [];
  const engine = {
    load: async () => ({}) as AudioBuffer,
    playMusic: (id: string, o: { gain: number; loop: boolean; fadeInS: number; onEnded?: () => void }) => {
      const s = { id, gain: o.gain, loop: o.loop, stopped: null as number | null, end: () => o.onEnded?.() };
      started.push(s);
      return { stop: (f = 0) => void (s.stopped = f) };
    },
  };
  return { engine, started };
}
const flush = () => new Promise((r) => setTimeout(r, 0));

describe('createMusicDirector', () => {
  it('explore starts a track and the drone; fight swaps to a fight track and drops the drone; off stops all', async () => {
    const { engine, started } = fakeEngine();
    const m = createMusicDirector(engine);
    m.update('explore');
    await flush();
    expect(started.map((s) => s.id).sort()).toEqual([MUSIC_DRONE_ID, 'mus_explore_01'].sort());
    expect(started.find((s) => s.id === MUSIC_DRONE_ID)).toMatchObject({ loop: true, gain: DRONE_GAIN });
    m.update('fight');
    await flush();
    expect(m.track).toBe('mus_fight_01');
    expect(started.filter((s) => s.id !== 'mus_fight_01').every((s) => s.stopped !== null)).toBe(true);
    m.update('off');
    expect(started.every((s) => s.stopped !== null)).toBe(true);
    expect(m.track).toBeNull();
  });

  it('a finished track is followed by the next of its set, cycling', async () => {
    const { engine, started } = fakeEngine();
    const m = createMusicDirector(engine);
    m.update('explore');
    await flush();
    for (const want of ['mus_explore_02', 'mus_explore_03', 'mus_explore_01']) {
      started.find((s) => s.id === m.track)!.end();
      await flush();
      expect(m.track).toBe(want);
    }
  });

  it('a track from an old mode that loads late starts nothing', async () => {
    let release: () => void = () => undefined;
    const { engine, started } = fakeEngine();
    const slow = { ...engine, load: () => new Promise<AudioBuffer>((r) => (release = () => r({} as AudioBuffer))) };
    const m = createMusicDirector(slow);
    m.update('fight');
    m.update('off');
    release();
    await flush();
    expect(started).toHaveLength(0);
  });
});
