/**
 * Remark director for the talkative Angel (author plan 2026-11-30). Headless: no React, no Three.
 * The Angel makes short unprompted authored remarks while Elena plays. Nothing here pauses the game,
 * writes a flag, or calls a model. Plot lines are separate and are never muted by this system.
 *
 * Rules (checked in this order each tick):
 *  - never in a cinematic or any sequence, never while a hostile enemy is active, never while another voice line
 *    or subtitle is playing, never when the phase is not `playing`, never in quiet mode;
 *  - at most MAX_REMARKS per run and a global gap of 75 s (+/- 15 s, seeded jitter) between remarks;
 *  - `once` rows once per run; `requires` and `minK` respected; variant from the current mood, skipping used ones;
 *  - when several rows are eligible in one tick: high > normal > low, then list order.
 * A trigger that cannot play right now is dropped (not queued). Idle and stuck rows are states, not moments:
 * they stay eligible until they play (once per idle stretch / puzzle stretch).
 * shortcut: lines are chosen by list order within a priority; add weighting if the content grows large.
 */
import type { KnowledgeLevel, ProgressFlag, PuzzleId, ZoneId } from '@tlh/shared';
import { angelMood, seededUnit } from './angel-mood.ts';
import type { AngelMood, RemarkDef, RemarkPriority } from './angel-remark-types.ts';

export const REMARK_GAP_S = 75;
export const REMARK_JITTER_S = 15;
export const MAX_REMARKS = 12;
/** Elena counts as standing still while she stays within this many metres of where she stopped. */
export const IDLE_RADIUS = 0.5;
/** Health at or below this share of the maximum raises the `low_health` event once. */
export const LOW_HEALTH_SHARE = 0.3;

type RemarkEventName = Extract<RemarkDef['when'], { kind: 'event' }>['event'];

const PRIORITY_RANK: Record<RemarkPriority, number> = { high: 2, normal: 1, low: 0 };

/** What is saved with the run (optional `remarks` field of the saved runtime state). */
export interface RemarkSave {
  seed: number;
  count: number;
  /** Row ids spoken at least once (used for `once`). */
  usedRows: string[];
  /** Line ids already spoken, per row id. */
  usedLines: Record<string, string[]>;
  /** Sim time before which no remark may play. */
  nextAt: number;
}

export interface RemarkTickInput {
  dt: number;
  simTime: number;
  phase: string;
  flags: readonly ProgressFlag[];
  /** Angel knowledge level (null before the locket counts as 0). */
  knowledge: KnowledgeLevel | null;
  /** A sequence or cinematic is running (or a clip is on screen). */
  sequenceActive: boolean;
  hostileActive: boolean;
  quiet: boolean;
  pose: { x: number; z: number };
  zone: ZoneId | null;
  /** The puzzle Elena is working on, if any (drives `stuck`). */
  puzzle: PuzzleId | null;
  carriedCount: number;
  hp: number;
  maxHp: number;
}

export interface RemarkDeps {
  /** Speak a dialogue line now through the normal voice and subtitle path. False when it could not play. */
  speak: (lineId: string) => boolean;
  /** Cut the remark line playing now (voice and subtitle). */
  cut: (lineId: string) => void;
  /** A voice line is playing, waiting, or a subtitle is on screen. */
  voiceBusy: () => boolean;
  /** Placement of a trigger entity in the scene on screen, or undefined. */
  placeOf: (id: string) => { x: number; z: number; r: number } | undefined;
}

export interface RemarkDirector {
  tick(input: RemarkTickInput): void;
  /** A game event happened (it is considered by the next tick, then forgotten). */
  notify(event: RemarkEventName): void;
  /** True while a remark line is still playing. */
  isPlaying(): boolean;
  /** Cut the remark playing now. Returns true when there was one. */
  cutCurrent(): boolean;
  readonly count: number;
  readonly seed: number;
  /** Id of the row that spoke last, or null. */
  readonly lastRowId: string | null;
  getState(): RemarkSave;
  restore(save: unknown): void;
}

/** Fresh, random seed for a new run (outside the sim, so Math.random is fine here). */
export function newRunSeed(): number {
  return Math.floor(Math.random() * 0xffffffff) >>> 0;
}

function sanitize(save: unknown, fallbackSeed: number): RemarkSave {
  const s = (typeof save === 'object' && save !== null ? save : {}) as Record<string, unknown>;
  const strings = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
  const usedLines: Record<string, string[]> = {};
  if (typeof s.usedLines === 'object' && s.usedLines !== null) {
    for (const [k, v] of Object.entries(s.usedLines)) usedLines[k] = strings(v);
  }
  const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
  return {
    seed: num(s.seed, fallbackSeed) >>> 0,
    count: Math.max(0, Math.floor(num(s.count, 0))),
    usedRows: strings(s.usedRows),
    usedLines,
    nextAt: num(s.nextAt, 0),
  };
}

export function createRemarkDirector(defs: readonly RemarkDef[], deps: RemarkDeps, seed: number = newRunSeed()): RemarkDirector {
  let state: RemarkSave = { seed: seed >>> 0, count: 0, usedRows: [], usedLines: {}, nextAt: 0 };
  let pending: string[] = [];
  let current: string | null = null; // line id of the remark that may still be playing
  let lastRowId: string | null = null;

  // Edge detection (memory only). `null` means "take a silent snapshot on the next tick".
  let prevFlags: Set<string> | null = null;
  let prevZone: ZoneId | null | undefined;
  let insideTriggers: Set<string> | null = null;
  let prevCarried: number | null = null;
  let prevHp: number | null = null;
  let spellSeen = false;

  // State conditions: idle and stuck stretches.
  let idleAnchor: { x: number; z: number } | null = null;
  let idleS = 0;
  let idleDone = new Set<string>();
  let puzzleNow: PuzzleId | null = null;
  let puzzleS = 0;
  let stuckDone = new Set<string>();

  const usedRows = () => new Set(state.usedRows);

  function eligibleLine(def: RemarkDef, mood: AngelMood): string | null {
    const used = new Set(state.usedLines[def.id] ?? []);
    return def.lines[mood].find((id) => !used.has(id)) ?? null;
  }

  function matches(def: RemarkDef, keys: Set<string>): boolean {
    const w = def.when;
    switch (w.kind) {
      case 'place':
        return (w.trigger !== undefined && keys.has(`place:${w.trigger}`)) || (w.zone !== undefined && keys.has(`zone:${w.zone}`));
      case 'flag':
        return keys.has(`flag:${w.flag}`);
      case 'event':
        return keys.has(`event:${w.event}`);
      case 'idle':
        return idleS >= w.seconds && !idleDone.has(def.id);
      case 'stuck':
        return puzzleNow === w.puzzle && puzzleS >= w.seconds && !stuckDone.has(def.id);
    }
  }

  function tick(input: RemarkTickInput): void {
    const events = pending;
    pending = [];
    if (current !== null && !deps.voiceBusy()) current = null;
    if (input.phase !== 'playing') return;

    const flagSet = new Set<string>(input.flags);
    const keys = new Set<string>(events);

    // First tick after start or restore: remember the world as it is, so nothing "just happened".
    const firstTick = prevFlags === null;
    if (firstTick) {
      prevFlags = flagSet;
      prevZone = input.zone;
      prevCarried = input.carriedCount;
      prevHp = input.hp;
      insideTriggers = new Set();
      idleAnchor = { ...input.pose };
    }

    // Derived events (always tracked, even when a remark cannot play, so edges are never replayed late).
    if (!firstTick) {
      for (const f of flagSet) if (!prevFlags!.has(f)) keys.add(`flag:${f}`);
      prevFlags = flagSet;
      if (input.zone !== prevZone) {
        if (input.zone) keys.add(`zone:${input.zone}`);
        prevZone = input.zone;
      }
      if (prevCarried !== null && input.carriedCount > prevCarried) keys.add('event:item_picked');
      prevCarried = input.carriedCount;
      if (prevHp !== null) {
        if (prevHp > 0 && input.hp <= 0) keys.add('event:player_died');
        else if (input.maxHp > 0 && prevHp / input.maxHp > LOW_HEALTH_SHARE && input.hp > 0 && input.hp / input.maxHp <= LOW_HEALTH_SHARE) keys.add('event:low_health');
      }
      prevHp = input.hp;
    }
    if (keys.has('event:first_spell_cast')) {
      if (spellSeen) keys.delete('event:first_spell_cast');
      spellSeen = true;
    }
    // Trigger volumes named by place rows: fire on entering.
    const nowInside = new Set<string>();
    for (const def of defs) {
      const trg = def.when.kind === 'place' ? def.when.trigger : undefined;
      if (trg === undefined || nowInside.has(trg)) continue;
      const p = deps.placeOf(trg);
      if (p && Math.hypot(input.pose.x - p.x, input.pose.z - p.z) <= p.r) nowInside.add(trg);
    }
    if (!firstTick) for (const t of nowInside) if (!insideTriggers!.has(t)) keys.add(`place:${t}`);
    insideTriggers = nowInside;

    // Idle and stuck clocks only run while Elena is in control.
    const inControl = !input.sequenceActive;
    if (inControl) {
      if (idleAnchor === null || Math.hypot(input.pose.x - idleAnchor.x, input.pose.z - idleAnchor.z) > IDLE_RADIUS) {
        idleAnchor = { ...input.pose };
        idleS = 0;
        idleDone = new Set();
      } else idleS += input.dt;
      if (input.puzzle !== puzzleNow) {
        puzzleNow = input.puzzle;
        puzzleS = 0;
        stuckDone = new Set();
      } else if (puzzleNow !== null) puzzleS += input.dt;
    }

    // Gates.
    if (input.quiet || input.sequenceActive || input.hostileActive) return;
    if (state.count >= MAX_REMARKS || input.simTime < state.nextAt) return;
    if (current !== null || deps.voiceBusy()) return;

    const mood = angelMood(state.seed, input.simTime);
    const flagsHave = (f: ProgressFlag) => flagSet.has(f);
    const once = usedRows();
    const knowledge = input.knowledge ?? 0;
    let best: { def: RemarkDef; line: string } | null = null;
    for (const def of defs) {
      if (def.once && once.has(def.id)) continue;
      if (def.minK > knowledge) continue;
      if (def.requires?.flags && !def.requires.flags.every(flagsHave)) continue;
      if (def.requires?.notFlags && def.requires.notFlags.some(flagsHave)) continue;
      if (!matches(def, keys)) continue;
      const line = eligibleLine(def, mood);
      if (line === null) continue;
      if (best === null || PRIORITY_RANK[def.priority] > PRIORITY_RANK[best.def.priority]) best = { def, line };
    }
    if (best === null) return;
    if (!deps.speak(best.line)) return;

    const { def, line } = best;
    current = line;
    lastRowId = def.id;
    if (def.when.kind === 'idle') idleDone.add(def.id);
    if (def.when.kind === 'stuck') stuckDone.add(def.id);
    const jitter = (seededUnit(state.seed, 5000 + state.count) * 2 - 1) * REMARK_JITTER_S;
    state = {
      ...state,
      count: state.count + 1,
      usedRows: state.usedRows.includes(def.id) ? state.usedRows : [...state.usedRows, def.id],
      usedLines: { ...state.usedLines, [def.id]: [...(state.usedLines[def.id] ?? []), line] },
      nextAt: input.simTime + REMARK_GAP_S + jitter,
    };
  }

  return {
    tick,
    notify(event) {
      pending.push(`event:${event}`);
    },
    isPlaying: () => current !== null && deps.voiceBusy(),
    cutCurrent() {
      if (current === null || !deps.voiceBusy()) {
        current = null;
        return false;
      }
      const id = current;
      current = null;
      deps.cut(id);
      return true;
    },
    get count() {
      return state.count;
    },
    get seed() {
      return state.seed;
    },
    get lastRowId() {
      return lastRowId;
    },
    getState: () => structuredClone(state),
    restore(save) {
      state = sanitize(save, state.seed);
      pending = [];
      current = null;
      prevFlags = null; // silent snapshot on the next tick
      idleS = 0;
      idleDone = new Set();
      puzzleS = 0;
      stuckDone = new Set();
    },
  };
}
