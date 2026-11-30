/**
 * Shared contract for the talkative Angel (author plan 2026-11-30): unprompted, authored remarks that play
 * while Elena keeps moving, in two moods. Content rows live in content/angel-remarks/; the engine that picks
 * them lives in game/angel-remarks.ts. Plain data and types only: no React, no Three.
 */
import type { KnowledgeLevel, ProgressFlag, PuzzleId, ZoneId } from '@tlh/shared';
import type { VoiceLineId } from '../content/dialogue/types.ts';

/** The two moods from docs/angel-character.md. Chosen by the engine, never by the LLM. */
export const ANGEL_MOODS = ['playful', 'mischievous'] as const;
export type AngelMood = (typeof ANGEL_MOODS)[number];

/** What makes a remark eligible. */
export type RemarkWhen =
  /** Elena enters a trigger zone (an existing `trg.*` id) or a zone. */
  | { kind: 'place'; trigger?: string; zone?: ZoneId }
  /** A progression flag was just set. */
  | { kind: 'flag'; flag: ProgressFlag }
  /** A game event happened. */
  | {
      kind: 'event';
      event:
        | 'enemy_purified'
        | 'enemy_destroyed'
        | 'player_died'
        | 'low_health'
        | 'item_picked'
        | 'first_spell_cast'
        | 'board_wrong_letter'
        | 'journal_read';
    }
  /** Nothing has happened for a while: idle in place, or stuck on a puzzle (seconds since it started). */
  | { kind: 'idle'; seconds: number }
  | { kind: 'stuck'; puzzle: PuzzleId; seconds: number };

export type RemarkPriority = 'low' | 'normal' | 'high';

/** One authored remark group. Each mood has 2-3 variants; the engine picks an unused one. */
export interface RemarkDef {
  /** Stable id, lowercase snake case, e.g. `b4_garden_enter`. */
  id: string;
  /** Beat 1..12 it belongs to (0 = any beat). Used for spoiler checks with `minK`. */
  beat: number;
  when: RemarkWhen;
  requires?: { flags?: readonly ProgressFlag[]; notFlags?: readonly ProgressFlag[] };
  /** Lowest Angel knowledge level that may say it (no spoilers). */
  minK: KnowledgeLevel;
  /** Say at most once per run. */
  once?: boolean;
  priority: RemarkPriority;
  /** Voice line ids per mood; texts live in the dialogue line table. */
  lines: Record<AngelMood, readonly VoiceLineId[]>;
}
