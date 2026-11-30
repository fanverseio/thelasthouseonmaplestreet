import { PROGRESS_FLAGS, PUZZLE_IDS, ZONE_IDS } from '@tlh/shared';
import { describe, expect, it } from 'vitest';
import { ANGEL_MOODS } from '../../game/angel-remark-types.ts';
import { PLACEMENTS } from '../world/placements.ts';
import { getLine, VOICE_LINE_ID_PATTERN } from '../dialogue/index.ts';
import { ANGEL_REMARKS, ANGEL_REMARK_LINES } from './index.ts';

/** Highest knowledge level the Angel has by the END of each beat (angel-persona.md section 3). */
const MAX_K_AT_BEAT: Record<number, number> = { 0: 0, 1: 0, 2: 0, 3: 1, 4: 2, 5: 3, 6: 3, 7: 3, 8: 4, 9: 4, 10: 5, 11: 6, 12: 6 };
const flags = new Set<string>(PROGRESS_FLAGS);
const BEAT_RANGE = Array.from({ length: 13 }, (_, i) => i);

describe('angel remarks', () => {
  it('has unique row ids and unique line ids that match the voice id pattern', () => {
    expect(new Set(ANGEL_REMARKS.map((r) => r.id)).size).toBe(ANGEL_REMARKS.length);
    const ids = ANGEL_REMARK_LINES.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(VOICE_LINE_ID_PATTERN);
    for (const l of ANGEL_REMARK_LINES) expect(l.id.startsWith('vo_angel_rm_') && l.speaker === 'Angel', l.id).toBe(true);
  });

  it('every line id resolves to text through getLine, and each mood has at least 2 variants', () => {
    for (const r of ANGEL_REMARKS) {
      for (const mood of ANGEL_MOODS) {
        expect(r.lines[mood].length, `${r.id} ${mood}`).toBeGreaterThanOrEqual(2);
        for (const id of r.lines[mood]) expect(getLine(id)?.text.trim().length, id).toBeGreaterThan(0);
      }
    }
    expect(ANGEL_REMARKS.length).toBeGreaterThanOrEqual(25);
  });

  it('keeps every line to 140 characters or fewer', () => {
    for (const l of ANGEL_REMARK_LINES) expect(l.text.length, l.id).toBeLessThanOrEqual(140);
  });

  it('keeps minK consistent with the beat (no spoilers)', () => {
    for (const r of ANGEL_REMARKS) {
      expect(BEAT_RANGE, r.id).toContain(r.beat);
      expect(r.minK, r.id).toBeLessThanOrEqual(MAX_K_AT_BEAT[r.beat]!);
    }
  });

  it('refers only to real triggers, zones, flags and puzzles', () => {
    for (const r of ANGEL_REMARKS) {
      const w = r.when;
      if (w.kind === 'place') {
        expect(w.trigger !== undefined || w.zone !== undefined, r.id).toBe(true);
        if (w.trigger) expect(PLACEMENTS[w.trigger as keyof typeof PLACEMENTS], `${r.id}: ${w.trigger}`).toBeDefined();
        if (w.zone) expect(ZONE_IDS, r.id).toContain(w.zone);
      }
      if (w.kind === 'flag') expect(flags.has(w.flag), `${r.id}: ${w.flag}`).toBe(true);
      if (w.kind === 'stuck') expect(PUZZLE_IDS, r.id).toContain(w.puzzle);
      if (w.kind === 'idle' || w.kind === 'stuck') expect(w.seconds, r.id).toBeGreaterThan(0);
      for (const f of [...(r.requires?.flags ?? []), ...(r.requires?.notFlags ?? [])]) expect(flags.has(f), `${r.id}: ${f}`).toBe(true);
    }
  });

  it('obeys canon: no gore, no harm to Felix, Gartner is never guilty', () => {
    const gore = /\b(gore|gory|guts|entrails|corpse|bleed(s|ing)?|blood-?soaked|mutilat\w*)\b/i;
    const harm = /felix[^.!?]{0,40}\b(hurt|dies?|dead|killed|suffer\w*|screams?|bleed\w*|harmed|tortured)\b/i;
    const guilt = /gartner[^.!?]{0,40}\b(guilty|culprit|traitor|evil|helped the smoke|works? for|to blame|his fault)\b/i;
    const notSmoke = /\bI am the (smoke|evil)\b/i;
    const aiTalk = /\b(AI|prompt|keyboard|player|game)\b/;
    for (const l of ANGEL_REMARK_LINES) {
      expect(l.text, l.id).not.toMatch(gore);
      expect(l.text, l.id).not.toMatch(harm);
      expect(l.text, l.id).not.toMatch(guilt);
      expect(l.text, l.id).not.toMatch(notSmoke);
      expect(l.text, l.id).not.toMatch(aiTalk);
    }
  });
});
