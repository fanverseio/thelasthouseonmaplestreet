import { describe, expect, it } from 'vitest';
import { angelMood, MOOD_MAX_SECONDS, MOOD_MIN_SECONDS, moodStretchSeconds } from './angel-mood.ts';

describe('angelMood', () => {
  it('is deterministic for a seed and time', () => {
    for (const seed of [1, 42, 123456789, 4294967295]) {
      for (let t = 0; t < 3000; t += 37) expect(angelMood(seed, t)).toBe(angelMood(seed, t));
    }
  });

  it('keeps each mood for 3 to 5 minutes, then switches', () => {
    for (const seed of [7, 99, 2026, 31337]) {
      let edge = 0;
      let mood = angelMood(seed, 0);
      for (let i = 0; i < 12; i++) {
        const len = moodStretchSeconds(seed, i);
        expect(len).toBeGreaterThanOrEqual(MOOD_MIN_SECONDS);
        expect(len).toBeLessThanOrEqual(MOOD_MAX_SECONDS);
        expect(angelMood(seed, edge + len - 0.5)).toBe(mood);
        const next = angelMood(seed, edge + len);
        expect(next).not.toBe(mood);
        mood = next;
        edge += len;
      }
    }
  });

  it('uses both moods across seeds at the start, and varies the lengths', () => {
    const starts = new Set<string>();
    const lengths = new Set<number>();
    for (let seed = 1; seed <= 40; seed++) {
      starts.add(angelMood(seed, 0));
      lengths.add(moodStretchSeconds(seed, 0));
    }
    expect(starts.size).toBe(2);
    expect(lengths.size).toBeGreaterThan(5);
  });

  it('survives odd times', () => {
    expect(angelMood(5, -10)).toBe(angelMood(5, 0));
    expect(angelMood(5, Number.NaN)).toBe(angelMood(5, 0));
  });
});
