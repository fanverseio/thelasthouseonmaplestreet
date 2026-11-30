import { describe, expect, it } from 'vitest';
import { angelMood, seededUnit } from './angel-mood.ts';
import type { AngelMood, RemarkDef } from './angel-remark-types.ts';
import { createRemarkDirector, MAX_REMARKS, REMARK_GAP_S, REMARK_JITTER_S, type RemarkDirector, type RemarkTickInput } from './angel-remarks.ts';

/** Fixture rows (the real ones live in content/angel-remarks/). */
const row = (id: string, over: Partial<RemarkDef> = {}): RemarkDef => ({
  id,
  beat: 1,
  when: { kind: 'flag', flag: 'journal_1' },
  minK: 0,
  priority: 'normal',
  lines: { playful: [`${id}_p1`, `${id}_p2`], mischievous: [`${id}_m1`, `${id}_m2`] },
  ...over,
});

function harness(defs: RemarkDef[], seed = 11) {
  const spoken: string[] = [];
  const cuts: string[] = [];
  let busy = false;
  let refuse = false;
  const places: Record<string, { x: number; z: number; r: number }> = { 'trg.a': { x: 10, z: 10, r: 2 } };
  const d: RemarkDirector = createRemarkDirector(
    defs,
    {
      speak: (id) => {
        if (refuse) return false;
        spoken.push(id);
        busy = true;
        return true;
      },
      cut: (id) => {
        cuts.push(id);
        busy = false;
      },
      voiceBusy: () => busy,
      placeOf: (id) => places[id],
    },
    seed,
  );
  let t = 0;
  let flags: string[] = ['locket_taken', 'angel_awake'];
  const input: RemarkTickInput = {
    dt: 1 / 60,
    simTime: 0,
    phase: 'playing',
    flags: flags as RemarkTickInput['flags'],
    knowledge: 3,
    sequenceActive: false,
    hostileActive: false,
    quiet: false,
    pose: { x: 0, z: 0 },
    zone: 'home',
    puzzle: null,
    carriedCount: 0,
    hp: 100,
    maxHp: 100,
  };
  const h = {
    d,
    spoken,
    cuts,
    input,
    setFlags(f: string[]) {
      flags = f;
      input.flags = f as RemarkTickInput['flags'];
    },
    addFlag(f: string) {
      h.setFlags([...flags, f]);
    },
    setBusy(b: boolean) {
      busy = b;
    },
    refuse(b: boolean) {
      refuse = b;
    },
    /** Advance sim time by seconds (in 1 s steps, finishing any line first). */
    step(seconds = 0.1, over: Partial<RemarkTickInput> = {}) {
      t += seconds;
      Object.assign(input, over);
      d.tick({ ...input, simTime: t, dt: seconds });
    },
    get t() {
      return t;
    },
    /** Let the line "finish" and run a tick. */
    settle() {
      busy = false;
      h.step(0.1);
    },
  };
  // First tick records the world silently.
  h.step(0.1);
  return h;
}

describe('remark director', () => {
  it('speaks a flag row when the flag appears', () => {
    const h = harness([row('a')]);
    h.addFlag('journal_1');
    h.step();
    expect(h.spoken).toHaveLength(1);
    expect(h.spoken[0]).toMatch(/^a_[pm]1$/);
  });

  it('never repeats a variant of a row, and takes each one from the mood of the moment', () => {
    const seed = 11;
    const h = harness([row('a', { when: { kind: 'event', event: 'item_picked' } })], seed);
    const seen: string[] = [];
    for (let i = 0; i < 12; i++) {
      h.d.notify('item_picked');
      h.step(91);
      const mood = angelMood(seed, h.t);
      const said = h.spoken.splice(0);
      for (const s of said) expect(s.startsWith(mood === 'playful' ? 'a_p' : 'a_m')).toBe(true);
      seen.push(...said);
      h.settle();
    }
    expect(new Set(seen).size).toBe(seen.length);
    expect(seen.length).toBeGreaterThan(1);
  });

  it('takes the line from the mood at that sim time', () => {
    const seed = 11;
    const h = harness([row('a')], seed);
    h.step(400); // some time into the run, no trigger
    const mood: AngelMood = angelMood(seed, h.t + 0.1);
    h.addFlag('journal_1');
    h.step(0.1);
    expect(h.spoken[0]!.startsWith('a_' + (mood === 'playful' ? 'p' : 'm'))).toBe(true);
  });

  it('respects the global gap (75 s +/- 15 s) and drops what cannot play', () => {
    const h = harness([row('a', { when: { kind: 'event', event: 'item_picked' }, lines: { playful: ['x1', 'x2', 'x3', 'x4'], mischievous: ['y1', 'y2', 'y3', 'y4'] } })]);
    h.d.notify('item_picked');
    h.step();
    expect(h.spoken).toHaveLength(1);
    h.settle();
    h.d.notify('item_picked');
    h.step(10); // 10 s later: inside the gap
    expect(h.spoken).toHaveLength(1);
    h.step(REMARK_GAP_S + REMARK_JITTER_S); // gap over, but the earlier event was dropped, not queued
    expect(h.spoken).toHaveLength(1);
    h.d.notify('item_picked');
    h.step();
    expect(h.spoken).toHaveLength(2);
  });

  it('jitter stays within +/- 15 s and is seeded', () => {
    for (let n = 0; n < 50; n++) {
      const j = (seededUnit(11, 5000 + n) * 2 - 1) * REMARK_JITTER_S;
      expect(Math.abs(j)).toBeLessThanOrEqual(REMARK_JITTER_S);
    }
  });

  it('stops after 12 remarks per run', () => {
    const lines = Array.from({ length: 40 }, (_, i) => `l${i}`);
    const h = harness([row('a', { when: { kind: 'event', event: 'item_picked' }, lines: { playful: lines, mischievous: lines.map((l) => `m${l}`) } })]);
    for (let i = 0; i < 20; i++) {
      h.d.notify('item_picked');
      h.step(REMARK_GAP_S + REMARK_JITTER_S + 1);
      h.settle();
    }
    expect(h.spoken).toHaveLength(MAX_REMARKS);
    expect(h.d.count).toBe(MAX_REMARKS);
  });

  it('plays a `once` row once; a repeating row may play again with a new variant', () => {
    const h = harness([row('o', { once: true, when: { kind: 'event', event: 'item_picked' }, lines: { playful: ['a1', 'a2'], mischievous: ['b1', 'b2'] } })]);
    h.d.notify('item_picked');
    h.step();
    h.settle();
    h.d.notify('item_picked');
    h.step(120);
    expect(h.spoken).toHaveLength(1);

    const r = harness([row('r', { when: { kind: 'event', event: 'item_picked' }, lines: { playful: ['a1', 'a2'], mischievous: ['b1', 'b2'] } })]);
    r.d.notify('item_picked');
    r.step();
    r.settle();
    r.d.notify('item_picked');
    r.step(120);
    expect(r.spoken).toHaveLength(2);
    expect(r.spoken[0]).not.toBe(r.spoken[1]);
  });

  it('prefers high over normal over low when several are eligible in one tick', () => {
    const when = { kind: 'event', event: 'item_picked' } as const;
    const h = harness([row('low', { when, priority: 'low' }), row('norm', { when }), row('high', { when, priority: 'high' })]);
    h.d.notify('item_picked');
    h.step();
    expect(h.spoken).toHaveLength(1);
    expect(h.spoken[0]!.startsWith('high_')).toBe(true);
  });

  it('respects minK, requires and notFlags', () => {
    const when = { kind: 'event', event: 'item_picked' } as const;
    const defs = [
      row('k', { when, minK: 5, priority: 'high' }),
      row('req', { when, requires: { flags: ['seq3_done'] }, priority: 'high' }),
      row('not', { when, requires: { notFlags: ['angel_awake'] }, priority: 'high' }),
      row('ok', { when, priority: 'low' }),
    ];
    const h = harness(defs);
    h.d.notify('item_picked');
    h.step();
    expect(h.spoken[0]!.startsWith('ok_')).toBe(true);

    const h2 = harness(defs);
    h2.setFlags(['locket_taken', 'seq3_done']);
    h2.step();
    h2.d.notify('item_picked');
    h2.step(1, { knowledge: 5 });
    expect(h2.spoken[0]!.startsWith('k_')).toBe(true);
  });

  it('is silent in sequences and cinematics, with a hostile active, outside play, and in quiet mode', () => {
    const when = { kind: 'event', event: 'item_picked' } as const;
    for (const over of [{ sequenceActive: true }, { hostileActive: true }, { phase: 'paused' }, { phase: 'overlay' }, { quiet: true }] as Partial<RemarkTickInput>[]) {
      const h = harness([row('a', { when })]);
      h.d.notify('item_picked');
      h.step(1, over);
      expect(h.spoken, JSON.stringify(over)).toEqual([]);
    }
  });

  it('never speaks while a voice line or subtitle is playing, and drops instead of queueing', () => {
    const when = { kind: 'event', event: 'item_picked' } as const;
    const h = harness([row('a', { when })]);
    h.setBusy(true);
    h.d.notify('item_picked');
    h.step(1);
    h.setBusy(false);
    h.step(1);
    expect(h.spoken).toEqual([]);
  });

  it('does not count a line the game refused', () => {
    const when = { kind: 'event', event: 'item_picked' } as const;
    const h = harness([row('a', { when })]);
    h.refuse(true);
    h.d.notify('item_picked');
    h.step();
    expect(h.d.count).toBe(0);
    h.refuse(false);
    h.d.notify('item_picked');
    h.step();
    expect(h.d.count).toBe(1);
  });

  it('place rows fire on entering a trigger or zone, once per entry', () => {
    const h = harness([
      row('p', { when: { kind: 'place', trigger: 'trg.a' }, lines: { playful: ['p1', 'p2', 'p3', 'p4'], mischievous: ['q1', 'q2', 'q3', 'q4'] } }),
      row('z', { when: { kind: 'place', zone: 'garden' }, priority: 'low' }),
    ]);
    h.step(1, { pose: { x: 10, z: 10 } });
    expect(h.spoken).toHaveLength(1);
    expect(h.spoken[0]).toMatch(/^[pq]\d$/);
    h.settle();
    h.step(100, { pose: { x: 10, z: 10 } }); // still inside: no repeat
    expect(h.spoken).toHaveLength(1);
    h.step(1, { pose: { x: 0, z: 0 } });
    h.step(100, { pose: { x: 10, z: 10 } }); // re-entered after the gap
    expect(h.spoken).toHaveLength(2);
    h.settle();
    h.step(100, { zone: 'garden' });
    expect(h.spoken[2]!.startsWith('z_')).toBe(true);
  });

  it('idle rows fire after standing still and not again in the same stretch; moving resets', () => {
    const h = harness([row('i', { when: { kind: 'idle', seconds: 30 }, lines: { playful: ['a1', 'a2', 'a3', 'a4'], mischievous: ['b1', 'b2', 'b3', 'b4'] } })]);
    h.step(20);
    expect(h.spoken).toHaveLength(0);
    h.step(15);
    expect(h.spoken).toHaveLength(1);
    h.settle();
    h.step(200);
    expect(h.spoken).toHaveLength(1); // same stretch
    h.step(1, { pose: { x: 5, z: 0 } }); // walked away
    h.step(35, { pose: { x: 5, z: 0 } });
    expect(h.spoken).toHaveLength(2);
  });

  it('stuck rows fire after the puzzle has been active long enough', () => {
    const h = harness([row('s', { when: { kind: 'stuck', puzzle: 'p3_padlock', seconds: 60 } })]);
    h.step(30, { puzzle: 'p3_padlock' });
    expect(h.spoken).toHaveLength(0);
    h.step(65);
    expect(h.spoken).toHaveLength(1);
    const other = harness([row('s', { when: { kind: 'stuck', puzzle: 'p3_padlock', seconds: 60 } })]);
    other.step(90, { puzzle: 'p5_board' });
    expect(other.spoken).toHaveLength(0);
  });

  it('cutCurrent cuts a playing remark once, and reports false when nothing plays', () => {
    const h = harness([row('a')]);
    expect(h.d.cutCurrent()).toBe(false);
    h.addFlag('journal_1');
    h.step();
    expect(h.d.isPlaying()).toBe(true);
    expect(h.d.cutCurrent()).toBe(true);
    expect(h.cuts).toEqual([h.spoken[0]]);
    expect(h.d.cutCurrent()).toBe(false);
    expect(h.d.isPlaying()).toBe(false);
  });

  it('saves and restores used rows, used lines, count, gap and seed (a reload does not repeat)', () => {
    const when = { kind: 'event', event: 'item_picked' } as const;
    const defs = [row('o', { when, once: true }), row('r', { when, priority: 'low' })];
    const a = harness(defs, 77);
    a.d.notify('item_picked');
    a.step();
    const saved = JSON.parse(JSON.stringify(a.d.getState()));
    expect(saved).toMatchObject({ seed: 77, count: 1, usedRows: ['o'] });

    const b = harness(defs, 5);
    b.d.restore(saved);
    expect(b.d.seed).toBe(77);
    expect(b.d.count).toBe(1);
    b.step(1); // silent snapshot after restore
    b.d.notify('item_picked');
    b.step(200); // gap long over
    expect(b.spoken).toHaveLength(1);
    expect(b.spoken[0]!.startsWith('r_')).toBe(true); // `o` was once-only and is already used
    expect(b.d.getState().usedLines.o).toEqual(saved.usedLines.o);
  });

  it('after a restore, flags that are already set do not count as new', () => {
    const h = harness([row('a')]);
    h.d.restore(undefined);
    h.addFlag('journal_1');
    h.step(1);
    expect(h.spoken).toEqual([]);
  });

  it('restore tolerates missing or broken data', () => {
    const h = harness([row('a')], 9);
    h.d.restore(undefined);
    expect(h.d.count).toBe(0);
    expect(h.d.seed).toBe(9);
    h.d.restore({ seed: 'x', count: -4, usedRows: [1, 'a'], usedLines: { a: 'no' } });
    expect(h.d.getState()).toMatchObject({ count: 0, usedRows: ['a'], usedLines: { a: [] } });
  });
});
