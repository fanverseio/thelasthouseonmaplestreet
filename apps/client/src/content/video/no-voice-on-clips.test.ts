/// <reference types="node" />
import { existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import type { SequenceDef, SequenceStep } from '../../game/sequences.ts';
import { fallbackDurationMs } from '../../services/voice.ts';
import { VOICE_GAP_MS } from '../../services/voice-player.ts';
import { getLine } from '../dialogue/index.ts';
import { ENCOUNTER_BINDINGS } from '../encounters/index.ts';
import { ALL_INTERACTIONS, type Action } from '../interactions/index.ts';
import { ALL_SEQUENCES } from '../sequences/index.ts';
import { CLIP_FALLBACK_LINES, clipOfLine } from './clip-lines.ts';
import { VIDEO_CLIPS } from './clips.ts';

/**
 * Author rule (2026-11-28): game voice never overlaps a cinematic clip. The runtime cuts any line still playing when
 * a clip starts and holds back new ones (game/world-runtime.ts); this test keeps the content from queueing voice on
 * a clip in the first place, so nothing is cut mid-word either.
 */
const VO_DIR = fileURLToPath(new URL('../../../public/assets/audio/vo/', import.meta.url));

/** Seconds a line's voice lasts: the mp3 at 128 kbit/s (16 000 bytes a second), else the subtitle-only timing. */
function voiceSeconds(lineId: string): number {
  const file = `${VO_DIR}${lineId}.mp3`;
  if (existsSync(file)) return statSync(file).size / 16000;
  return fallbackDurationMs(getLine(lineId)?.text ?? '') / 1000;
}

const clipSequences = ALL_SEQUENCES.filter((d) => d.steps.some((s) => s.t === 'video'));

/** Every content action list (interaction, refusal, trigger, flag rule, condition rule) with a label. */
const actionLists = (): { where: string; actions: readonly Action[] }[] => [
  ...ALL_INTERACTIONS.interactions.map((i) => ({ where: `interaction ${i.id}`, actions: i.actions })),
  ...ALL_INTERACTIONS.triggers.map((t) => ({ where: `trigger ${t.id}`, actions: t.actions })),
  ...(ALL_INTERACTIONS.onFlag ?? []).map((r) => ({ where: `onFlag ${r.flag}`, actions: r.actions })),
  ...(ALL_INTERACTIONS.onCond ?? []).map((r) => ({ where: `onCond ${r.id}`, actions: r.actions })),
];

/** The action lists that start this clip sequence: they name it, set its trigger flag, or are its trigger entity. */
function triggersOf(def: SequenceDef): { where: string; actions: readonly Action[] }[] {
  return actionLists().filter(({ where, actions }) => {
    if (actions.some((a) => a.do === 'startSequence' && a.sequence === def.id)) return true;
    if ('flag' in def.trigger) {
      const flag = def.trigger.flag;
      return actions.some((a) => a.do === 'setFlag' && a.flag === flag) || where === `onFlag ${flag}`;
    }
    // An entity trigger (trg.*) starts its sequence on entry; interactions start theirs by name (above).
    return where === `trigger ${def.trigger.entity}`;
  });
}

/** Does the sequence open on a clip (nothing spoken or waited on before its first video step)? */
const opensOnClip = (def: SequenceDef): boolean => {
  for (const s of def.steps) {
    if (s.t === 'video') return true;
    if (s.t === 'line' || s.t === 'wait' || s.t === 'prompt' || s.t === 'waitFor' || s.t === 'parallel') return false;
  }
  return false;
};

/** Seconds a clip's place reaches past its end (author: the 10 s around a clip). */
const AFTER_WINDOW_S = 10;
const playerPaced = (s: SequenceStep): boolean => s.t === 'prompt' || s.t === 'waitFor';
const isClip = (s: SequenceStep, clipId: string): boolean => s.t === 'video' && s.clipId === clipId;

/**
 * Every line the game can speak at a clip's place, with where it comes from:
 * - in its sequence: lines since the last player-paced step before the clip, and lines up to the next
 *   player-paced step within 10 s after it;
 * - the action lists that start the sequence (a `say` there is spoken as the clip begins);
 * - flag rules on the flags the clip's sequence sets right after the clip (within 10 s) and on its outcome flags;
 * - the start lines of an encounter the clip introduces (its sequence owns the enemy and the encounter requires
 *   the clip's trigger flag), spoken as Elena walks up right after the clip.
 */
function linesAtPlace(clipId: string): { line: string; where: string }[] {
  const out: { line: string; where: string }[] = [];
  for (const def of clipSequences) {
    const i = def.steps.findIndex((s) => isClip(s, clipId));
    if (i < 0) continue;
    for (let j = i - 1; j >= 0 && !playerPaced(def.steps[j]!); j--) {
      const s = def.steps[j]!;
      if (s.t === 'line') out.push({ line: s.lineId, where: `${def.id} before the clip` });
    }
    let t = 0;
    let reachesEnd = true;
    for (let j = i + 1; j < def.steps.length; j++) {
      const s = def.steps[j]!;
      if (playerPaced(s) || s.t === 'video' || t > AFTER_WINDOW_S) {
        reachesEnd = false;
        break;
      }
      if (s.t === 'line') out.push({ line: s.lineId, where: `${def.id} after the clip` });
      if (s.t === 'wait' && !s.ifNoClip) t += s.seconds;
    }
    for (const { where, actions } of triggersOf(def)) {
      for (const a of actions) if (a.do === 'say') out.push({ line: a.line, where });
    }
    const flags = new Set<string>([
      ...(reachesEnd ? def.setsOnComplete : []),
      ...def.steps.flatMap((s) => (isClip(s, clipId) && s.t === 'video' && s.ifFlag ? [s.ifFlag] : [])),
      ...('flag' in def.trigger && def.steps[0] && isClip(def.steps[0], clipId) ? [def.trigger.flag] : []),
    ]);
    for (const r of ALL_INTERACTIONS.onFlag ?? []) {
      if (!flags.has(r.flag)) continue;
      for (const a of r.actions) if (a.do === 'say' && (a.after ?? 0) <= AFTER_WINDOW_S) out.push({ line: a.line, where: `onFlag ${r.flag}` });
    }
    if ('flag' in def.trigger) {
      const flag = def.trigger.flag;
      for (const b of ENCOUNTER_BINDINGS) {
        if (!def.owns.includes(b.entity as never) || !(b.requires ?? []).includes(flag as never)) continue;
        for (const l of b.startLines ?? []) out.push({ line: l, where: `encounter ${b.id} start` });
      }
    }
  }
  return out;
}

/** Seconds of voice still to play when each video step starts (time is reset at player-paced steps). */
function voiceLeftAtClips(steps: readonly SequenceStep[]): { clipId: string; left: number }[] {
  const out: { clipId: string; left: number }[] = [];
  let now = 0;
  let voiceEnd = 0; // when the last queued line ends
  let free = 0; // when the next line may start (after the gap)
  for (const s of steps) {
    if (s.t === 'line' && clipOfLine(s.lineId)) continue; // dropped while the clip file exists
    if (s.t === 'wait' && s.ifNoClip) continue; // skipped while the clip file exists
    if (s.t === 'line') {
      const start = Math.max(now, free);
      voiceEnd = start + voiceSeconds(s.lineId);
      free = voiceEnd + VOICE_GAP_MS / 1000;
    } else if (s.t === 'wait') now += s.seconds;
    else if (s.t === 'prompt' || s.t === 'waitFor') {
      // The player sets the pace here; anything still playing when a clip starts is cut by the runtime.
      now = Math.max(now, free);
    } else if (s.t === 'video') {
      out.push({ clipId: s.clipId, left: Math.max(0, voiceEnd - now) });
      now = Math.max(now, free); // the clip's own time; game voice is held back meanwhile
    }
  }
  return out;
}

describe('no game voice is queued on a cinematic clip', () => {
  it('finds a trigger for every clip that opens its sequence', () => {
    for (const def of clipSequences.filter(opensOnClip)) {
      // Flag-triggered clips can also start from code (encounter outcomes); entity and named starts are listed.
      if (!('flag' in def.trigger)) expect(triggersOf(def).length, def.id).toBeGreaterThan(0);
    }
  });

  it.each(clipSequences.filter(opensOnClip).map((d) => [d.id, d] as const))('%s: its trigger speaks no line', (_id, def) => {
    for (const { where, actions } of triggersOf(def)) {
      const spoken = actions.filter((a) => (a.do === 'say' && !clipOfLine(a.line)) || a.do === 'readPage');
      expect(spoken, `${where} speaks on the ${def.id} clip`).toEqual([]);
    }
  });

  it('every clip in clips.ts is played by a sequence, and every fallback list names a real clip and real lines', () => {
    const played = new Set(clipSequences.flatMap((d) => d.steps.flatMap((s) => (s.t === 'video' ? [s.clipId] : []))));
    for (const c of VIDEO_CLIPS) expect(played.has(c.id), c.id).toBe(true);
    for (const [clip, lines] of Object.entries(CLIP_FALLBACK_LINES)) {
      expect(played.has(clip), clip).toBe(true);
      for (const l of lines) expect(getLine(l), l).toBeDefined();
    }
  });

  it.each(VIDEO_CLIPS.map((c) => [c.id] as const))('%s: no game voice at its place (only fallback lines)', (clipId) => {
    const free = linesAtPlace(clipId).filter((p) => clipOfLine(p.line) !== clipId);
    expect(free, `game lines at the ${clipId} place`).toEqual([]);
  });

  it.each(clipSequences.map((d) => [d.id, d] as const))('%s: every line before a clip has finished when it starts', (_id, def) => {
    for (const { clipId, left } of voiceLeftAtClips(def.steps)) {
      expect(left, `voice still playing ${left.toFixed(2)} s into ${clipId}`).toBe(0);
    }
  });

  it('encounters whose outcome plays a clip speak no outcome line', () => {
    const outcomeClipFlags = new Set<string>(
      clipSequences.flatMap((d) => [
        ...('flag' in d.trigger ? [d.trigger.flag] : []),
        ...d.steps.flatMap((s) => (s.t === 'video' && s.ifFlag ? [s.ifFlag] : [])),
      ]),
    );
    for (const b of ENCOUNTER_BINDINGS) {
      for (const [choice, lines] of Object.entries(b.outcomeLines ?? {})) {
        const flag = `${b.id}_${choice === 'purify' ? 'purified' : 'destroyed'}`;
        if (outcomeClipFlags.has(flag)) expect(lines, `${b.id} ${choice}`).toEqual([]);
      }
    }
  });
});
