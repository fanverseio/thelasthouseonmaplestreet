/**
 * The Angel's mood for the talkative-Angel remarks (docs/angel-character.md). Pure and deterministic:
 * the same run seed and sim time always give the same mood, so a reload (Continue) keeps the pattern.
 * The mood alternates between `playful` and `mischievous`; each stretch lasts 3 to 5 minutes of sim time,
 * with lengths and the starting mood taken from the seed. No Math.random, no wall clock.
 */
import type { AngelMood } from './angel-remark-types.ts';

export const MOOD_MIN_SECONDS = 180;
export const MOOD_MAX_SECONDS = 300;

/** Small seeded hash to a float in [0, 1) (mulberry32 step over seed + index). */
export function seededUnit(seed: number, index: number): number {
  let t = ((seed >>> 0) + Math.imul(index + 1, 0x6d2b79f5)) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Length in seconds of mood stretch number `index` (0-based): 180..300. */
export function moodStretchSeconds(runSeed: number, index: number): number {
  return Math.round(MOOD_MIN_SECONDS + seededUnit(runSeed, 1000 + index) * (MOOD_MAX_SECONDS - MOOD_MIN_SECONDS));
}

export function angelMood(runSeed: number, simSeconds: number): AngelMood {
  const start = seededUnit(runSeed, 999) < 0.5 ? 0 : 1; // 0 = playful first
  let t = Math.max(0, Number.isFinite(simSeconds) ? simSeconds : 0);
  let index = 0;
  for (;;) {
    const len = moodStretchSeconds(runSeed, index);
    if (t < len) break;
    t -= len;
    index++;
  }
  return (start + index) % 2 === 0 ? 'playful' : 'mischievous';
}
