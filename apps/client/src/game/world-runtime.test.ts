import type { ProgressFlag } from '@tlh/shared';
import { describe, expect, it } from 'vitest';
import { ALL_INTERACTIONS } from '../content/interactions/index.ts';
import { getLine } from '../content/dialogue/index.ts';
import { ALL_SEQUENCES } from '../content/sequences/index.ts';
import { exteriorColliders } from '../content/world/exterior-layout.ts';
import { createWorldRegistry } from '../content/world/index.ts';
import { PLACEMENTS } from '../content/world/placements.ts';
import { createGameStore } from '../store/game-store.ts';
import { moveAndSlide } from './collision.ts';
import { PLAYER_RADIUS, SIM_DT } from './player.ts';
import { createWorldRuntime, zoneAt } from './world-runtime.ts';
import { validateSequenceDef } from './sequences.ts';
import { activeTPuzzle, tHintLevel } from './t-hints.ts';

/** A headless Elena: real collision, a speed cap, the runtime ticked every step. */
function setup() {
  const store = createGameStore();
  store.getState().startNewGame('classic');
  const rt = createWorldRuntime({ store });
  const order: ProgressFlag[] = [];
  let seen = 0;
  store.subscribe((s) => {
    for (const f of s.progress.flags.slice(seen)) order.push(f);
    seen = s.progress.flags.length;
  });
  const pos = { x: -22, z: 39 }; // spawn.home.start
  const flags = () => store.getState().progress.flags;
  const tick = (seconds: number) => {
    for (let i = 0; i < Math.round(seconds / SIM_DT); i++) rt.tick(SIM_DT, { x: pos.x, z: pos.z });
  };
  const walkStraight = (x: number, z: number) => {
    for (let i = 0; i < 60 * 30; i++) {
      const dx = x - pos.x;
      const dz = z - pos.z;
      const d = Math.hypot(dx, dz);
      if (d < 0.05) break;
      const step = Math.min(d, 4 * SIM_DT);
      const next = moveAndSlide(pos, { x: (dx / d) * step, z: (dz / d) * step }, PLAYER_RADIUS, exteriorColliders(flags()));
      const moved = Math.hypot(next.x - pos.x, next.z - pos.z);
      pos.x = next.x;
      pos.z = next.z;
      rt.tick(SIM_DT, { x: pos.x, z: pos.z });
      if (moved < 1e-6) break; // blocked
    }
    return Math.hypot(x - pos.x, z - pos.z);
  };
  /** Walk at walking speed, colliding with the world, through the room doorways (z 39) between rooms. */
  const walkTo = (x: number, z: number) => {
    if (pos.z > 34.5 && z > 34.5) {
      for (const wall of pos.x < x ? [-23, -17] : [-17, -23]) {
        if ((pos.x - wall) * (x - wall) < 0) {
          const dir = Math.sign(x - pos.x);
          walkStraight(wall - dir, 39);
          walkStraight(wall + dir, 39);
        }
      }
    }
    return walkStraight(x, z);
  };  const press = () => rt.interact({ x: pos.x, z: pos.z });
  return { store, rt, order, pos, flags, tick, walkTo, press };
}

describe('Beat 1 content', () => {
  const registry = createWorldRegistry();

  it('references only existing entities, lines, sequences and placements', () => {
    const ids = [...ALL_INTERACTIONS.interactions.map((i) => i.id), ...ALL_INTERACTIONS.triggers.map((t) => t.id)];
    for (const id of ids) {
      expect(registry.has(id), id).toBe(true);
      expect(PLACEMENTS[id], id).toBeDefined();
    }
    const actions = [
      ...ALL_INTERACTIONS.interactions.flatMap((i) => [...i.actions, ...(i.onRefuse ?? [])]),
      ...ALL_INTERACTIONS.triggers.flatMap((t) => t.actions),
    ];
    for (const a of actions) {
      if (a.do === 'say') expect(getLine(a.line), a.line).toBeDefined();
      if (a.do === 'startSequence') expect(ALL_SEQUENCES.some((s) => s.id === a.sequence), a.sequence).toBe(true);
    }
    for (const s of ALL_SEQUENCES) {
      expect(validateSequenceDef(s), s.id).toEqual([]);
      for (const st of s.steps) if (st.t === 'line') expect(getLine(st.lineId), st.lineId).toBeDefined();
    }
  });
});

describe('Beat 1 headless playthrough: New Game to home_done', () => {
  it('plays the whole beat in order, with no skipping', () => {
    const { store, rt, order, flags, tick, walkTo, press, pos } = setup();
    expect(store.getState().game.checkpointId).toBe('cp_home_start');

    // Nothing to use at the spawn point, and the jar/journal are not offered yet.
    expect(press().status).toBe('none');

    // 1. Bedroom trigger
    expect(walkTo(-25, 39)).toBeLessThan(0.1);
    expect(flags()).toContain('bed_seen');
    expect(rt.spoken).toContain('vo_elena_b1_01');
    tick(3.1);
    // Note 1: the window line does not play just from walking to the chair.
    expect(rt.spoken).not.toContain('vo_elena_b1_02');

    // Note 2: the window shows an E prompt, and the line plays only when it is used.
    walkTo(-25.7, 40.7);
    expect(rt.prompt).toBe('E  Look out the window');
    expect(press()).toMatchObject({ status: 'done', id: 'light.home.felix_window' });
    expect(rt.spoken).toContain('vo_elena_b1_02');
    expect(flags()).toEqual(['bed_seen']); // no new flag
    tick(0.1);
    expect(rt.prompt).not.toBe('E  Look out the window');

    // The drawer is locked (no key): refused, nothing changes. Elena cannot leave through the front door either.
    walkTo(-18.2, 37.8);
    expect(rt.prompt).toBe('E  Drawer (locked)');
    expect(press()).toMatchObject({ status: 'refused', id: 'socket.home.drawer' });
    expect(flags()).not.toContain('locket_taken');
    walkTo(-19.5, 36);
    expect(press()).toMatchObject({ status: 'refused', id: 'door.home.front', reason: 'requires' });
    expect(rt.spoken).toContain('vo_elena_b1_09');
    expect(walkTo(-19.5, 31)).toBeGreaterThan(2); // the shut door stops her
    expect(pos.z).toBeGreaterThan(34.4);
    expect(flags()).not.toContain('home_done');

    // The pumpkin jar is not offered until the drawing has been seen.
    walkTo(-14.5, 37.5);
    expect(press().status).toBe('none');

    // 2. Drawing
    walkTo(-25.5, 38);
    expect(press()).toMatchObject({ status: 'done', id: 'clue.home.drawing' });
    expect(flags()).toContain('drawing_seen');

    // 3. Pumpkin jar -> key
    walkTo(-14.5, 37.5);
    expect(rt.prompt).toBe('E  Look inside the pumpkin jar');
    expect(press()).toMatchObject({ status: 'done', id: 'prop.home.pumpkin_jar' });
    expect(store.getState().progress.carried).toEqual(['drawer_key']);
    expect(flags()).toContain('drawer_key_taken');
    expect(rt.highlights).toEqual([]);
    expect(press().status).toBe('none'); // the jar is empty now

    // 4. Key on the drawer -> locket
    walkTo(-18.2, 37.8);
    expect(rt.prompt).toBe('E  Unlock the drawer');
    expect(press()).toMatchObject({ status: 'done', id: 'socket.home.drawer' });
    expect(store.getState().progress.carried).toEqual([]);
    expect(flags()).toContain('locket_taken');
    expect(flags()).not.toContain('angel_awake');

    // 5. The Angel introduces itself: the clip cin_angel_intro (its first lines are spoken in the video),
    // then two lines in the game. Locket stays closed meanwhile.
    expect(rt.sequences.active).toBe('angel_intro');
    expect(rt.video?.clipId).toBe('cin_angel_intro');
    expect(rt.canOpenLocket()).toBe(false);
    tick(10);
    expect(rt.spoken).not.toContain('vo_angel_b1_01');
    expect(rt.canOpenLocket()).toBe(false);
    // The door is open to walk through, but the interaction refuses until the intro is over.
    walkTo(-19.5, 36);
    expect(press()).toMatchObject({ status: 'refused', id: 'door.home.front' });
    expect(flags()).not.toContain('home_done');
    tick(30);
    expect(rt.sequences.active).toBeNull();
    expect(flags()).toContain('angel_awake');
    // The intro clip carries the Angel's lines now (content/video/clip-lines.ts): the game speaks none of them.
    expect(rt.spoken).not.toContain('vo_angel_b1_03');
    expect(rt.spoken).not.toContain('vo_angel_b1_04');
    // Note 4: nothing of Felix's voice misfires right after the locket opens.
    expect(rt.spoken).not.toContain('vo_felix_b1_01');
    expect(rt.spoken).not.toContain('vo_elena_b1_08');
    expect(rt.canOpenLocket()).toBe(true);

    // Optional journal page
    walkTo(-18.2, 37.8);
    expect(press()).toMatchObject({ status: 'done', id: 'clue.home.journal_1' });
    // It opens as a page on screen (not a video, not a subtitle); Rosalind reads it aloud.
    expect(rt.page).toMatchObject({ id: 'journal_1', title: 'A note in the drawer' });
    expect(rt.page?.text).toContain('If the locket speaks, listen.');
    expect(store.getState().game.phase).toBe('overlay');
    expect(rt.spoken.at(-1)).toBe('vo_rosalind_j1');
    rt.closePage();
    expect(rt.page).toBeNull();
    expect(store.getState().game.phase).toBe('paused');
    store.getState().setPhase('playing');

    // 7. Front door -> the clip cin_home_door_felix (Felix's "Mom?" in the video) -> home_done, cp_street
    walkTo(-19.5, 36);
    expect(press()).toMatchObject({ status: 'done', id: 'door.home.front' });
    expect(rt.video?.clipId).toBe('cin_home_door_felix');
    expect(flags()).not.toContain('home_done');
    tick(10.5);
    expect(rt.video).toBeNull();
    expect(store.getState().game.checkpointId).toBe('cp_street');
    expect(walkTo(-19.5, 31)).toBeLessThan(0.1);

    expect(order).toEqual([
      'bed_seen',
      'drawing_seen',
      'drawer_key_taken',
      'locket_taken',
      'angel_awake',
      'journal_1',
      'home_done',
    ]);
  });

  it('opens the front door gate only with home_done (Q26)', () => {
    const { flags, walkTo, press, store } = setup();
    walkTo(-19.5, 36);
    expect(press().status).toBe('refused');
    expect(store.getState().setFlag('locket_taken').ok).toBe(true);
    // the door interaction would work, but the doorway collider stays until home_done
    expect(walkTo(-19.5, 33)).toBeGreaterThan(0.5);
    expect(flags()).not.toContain('home_done');
    expect(store.getState().setFlag('angel_awake').ok).toBe(true);
    expect(store.getState().setFlag('home_done').ok).toBe(true);
    expect(walkTo(-19.5, 33)).toBeLessThan(0.1);
  });

  it('refuses a full inventory without losing the jar', () => {
    const { store, walkTo, press, flags } = setup();
    store.setState((s) => ({ progress: { ...s.progress, carried: ['fuse', 'fence_key', 'toy_rabbit', 'photo'] } }));
    walkTo(-25.5, 38);
    press();
    walkTo(-14.5, 37.5);
    expect(press()).toMatchObject({ status: 'refused', reason: 'pickup_full' });
    expect(flags()).not.toContain('drawer_key_taken');
  });

  it('only advances while ticked: no ticks, no timers', () => {
    const { rt, walkTo, press } = setup();
    walkTo(-25.5, 38);
    press();
    const elapsed = () => rt.getState().hints.p1_hints!.elapsed;
    expect(elapsed()).toBe(0);
    const t = rt.simTime;
    // The view stops ticking outside the playing phase (locket, overlay, pause): time does not move.
    expect(rt.simTime).toBe(t);
    expect(elapsed()).toBe(0);
    for (let i = 0; i < 60; i++) rt.tick(SIM_DT, { x: -25.5, z: 38 });
    expect(elapsed()).toBeCloseTo(1, 5);
  });
});

describe('generic runtime: later beats are data only', () => {
  it('runs a video sequence and a new interaction from extra content', () => {
    const store = createGameStore();
    store.getState().startNewGame('classic');
    const rt = createWorldRuntime({
      store,
      content: {
        placements: { ...PLACEMENTS, 'trg.street.seq1': { x: 0, z: 0, r: 2 } },
        sequences: [
          {
            id: 'seq1_empty_street',
            kind: 'horror',
            trigger: { entity: 'trg.street.seq1' },
            requires: [],
            owns: [],
            policy: { locket: 'allowed', angelActions: 'blocked', control: 'full' },
            maxForcedSeconds: 5,
            skippable: true,
            setsOnComplete: [],
            steps: [{ t: 'video', clipId: 'clip_seq1', fallbackSeconds: 2 }],
          },
        ],
        interactions: {
          interactions: [],
          hints: [],
          triggers: [{ id: 'trg.street.seq1', actions: [{ do: 'startSequence', sequence: 'seq1_empty_street' }] }],
        },
      },
    });
    rt.tick(SIM_DT, { x: 0, z: 0 });
    expect(rt.video).toEqual({ clipId: 'clip_seq1', fallbackSeconds: 2 });
    rt.signal({ videoEnded: 'clip_seq1' });
    rt.tick(SIM_DT, { x: 0, z: 0 });
    expect(rt.video).toBeNull();
    expect(rt.sequences.active).toBeNull();
  });
});
describe('game voice is held back while a clip plays', () => {
  const LINE = 'vo_elena_b1_01';
  function setup() {
    const store = createGameStore();
    store.getState().startNewGame('classic');
    const lines: string[] = [];
    let clipStarts = 0;
    const rt = createWorldRuntime({
      store,
      onLine: (l) => lines.push(l.lineId),
      onClipStart: () => clipStarts++,
      content: {
        placements: { ...PLACEMENTS, 'trg.street.seq1': { x: 0, z: 0, r: 2 } },
        sequences: [
          {
            id: 'seq1_empty_street',
            kind: 'horror',
            trigger: { entity: 'trg.street.seq1' },
            requires: [],
            owns: [],
            policy: { locket: 'allowed', angelActions: 'blocked', control: 'full' },
            maxForcedSeconds: 5,
            skippable: true,
            setsOnComplete: [],
            steps: [{ t: 'video', clipId: 'clip_seq1', fallbackSeconds: 2 }],
          },
        ],
        interactions: {
          interactions: [],
          hints: [],
          triggers: [{ id: 'trg.street.seq1', actions: [{ do: 'startSequence', sequence: 'seq1_empty_street' }] }],
        },
      },
    });
    rt.tick(SIM_DT, { x: 0, z: 0 });
    return { rt, lines, starts: () => clipStarts };
  }

  it('says lines while the clip is only loading or missing (fallback keeps voice and subtitles)', () => {
    const { rt, lines } = setup();
    rt.say(LINE);
    expect(lines).toEqual([LINE]);
    expect(rt.subtitle?.lineId).toBe(LINE);
  });

  it('cuts the voice and drops subtitles and new lines once the clip plays', () => {
    const { rt, lines, starts } = setup();
    rt.say(LINE);
    rt.signal({ videoPlaying: 'clip_seq1' });
    expect(starts()).toBe(1);
    expect(rt.clipPlaying).toBe(true);
    expect(rt.subtitle).toBeNull();
    rt.say(LINE);
    expect(lines).toEqual([LINE]);
    expect(rt.subtitle).toBeNull();
  });

  it('restores voice after the clip ends', () => {
    const { rt, lines } = setup();
    rt.signal({ videoPlaying: 'clip_seq1' });
    rt.signal({ videoEnded: 'clip_seq1' });
    rt.tick(SIM_DT, { x: 0, z: 0 });
    expect(rt.clipPlaying).toBe(false);
    rt.say(LINE);
    expect(lines).toEqual([LINE]);
  });

  it('restores voice after a skip (the sequence ends without videoEnded)', () => {
    const { rt, lines } = setup();
    rt.signal({ videoPlaying: 'clip_seq1' });
    rt.sequences.skip();
    expect(rt.video).toBeNull();
    expect(rt.clipPlaying).toBe(false);
    rt.say(LINE);
    expect(lines).toEqual([LINE]);
  });

  it('restores voice after a clip error', () => {
    const { rt, lines } = setup();
    rt.signal({ videoPlaying: 'clip_seq1' });
    rt.signal({ videoFailed: 'clip_seq1' });
    expect(rt.clipPlaying).toBe(false);
    rt.say(LINE);
    expect(lines).toEqual([LINE]);
  });
});

describe('lines a clip carries play only when its file is missing', () => {
  it('skips an ifNoClip pause while the clip file exists, and keeps it when it is missing', () => {
    const run = (missing: boolean) => {
      const store = createGameStore();
      store.getState().startNewGame('classic');
      const rt = createWorldRuntime({
        store,
        clipMissing: () => missing,
        content: {
          placements: { ...PLACEMENTS, 'trg.street.seq1': { x: 0, z: 0, r: 2 } },
          sequences: [
            {
              id: 'seq1_empty_street',
              kind: 'horror',
              trigger: { entity: 'trg.street.seq1' },
              requires: [],
              owns: [],
              policy: { locket: 'allowed', angelActions: 'blocked', control: 'full' },
              maxForcedSeconds: 5,
              skippable: true,
              setsOnComplete: [],
              steps: [
                { t: 'video', clipId: 'clip_seq1', fallbackSeconds: 2 },
                { t: 'wait', seconds: 5, ifNoClip: 'clip_seq1' },
              ],
            },
          ],
          interactions: {
            interactions: [],
            hints: [],
            triggers: [{ id: 'trg.street.seq1', actions: [{ do: 'startSequence', sequence: 'seq1_empty_street' }] }],
          },
        },
      });
      rt.tick(SIM_DT, { x: 0, z: 0 });
      rt.signal({ videoEnded: 'clip_seq1' });
      rt.tick(SIM_DT, { x: 0, z: 0 });
      return rt.sequences.active;
    };
    expect(run(false)).toBeNull();
    expect(run(true)).toBe('seq1_empty_street');
  });

  const CARRIED = 'vo_elena_b1_06'; // cin_angel_intro (content/video/clip-lines.ts)
  const make = (clipMissing?: (id: string) => boolean) => {
    const store = createGameStore();
    store.getState().startNewGame('classic');
    const lines: string[] = [];
    const rt = createWorldRuntime({ store, onLine: (l) => lines.push(l.lineId), ...(clipMissing && { clipMissing }) });
    return { rt, lines };
  };

  it('drops the line while the clip file exists', () => {
    const { rt, lines } = make();
    rt.say(CARRIED);
    expect(lines).toEqual([]);
    expect(rt.subtitle).toBeNull();
  });

  it('plays it when the view reports the file missing', () => {
    const { rt, lines } = make((id) => id === 'cin_angel_intro');
    rt.say(CARRIED);
    expect(lines).toEqual([CARRIED]);
  });

  it('plays it after the clip failed to load (videoFailed)', () => {
    const { rt, lines } = make();
    rt.signal({ videoFailed: 'cin_angel_intro' });
    rt.say(CARRIED);
    expect(lines).toEqual([CARRIED]);
  });
});

describe('P1 hints through the runtime', () => {
  it('speaks at 45 s, highlights the jar at 90 s, and stops once the key is taken', () => {
    const { rt, tick, walkTo, press, flags } = setup();
    walkTo(-25.5, 38);
    press();
    expect(flags()).toContain('drawing_seen');
    tick(44);
    expect(rt.spoken).not.toContain('vo_elena_b1_h1');
    tick(1.5);
    expect(rt.spoken).toContain('vo_elena_b1_h1');
    expect(rt.highlights).toEqual([]);
    tick(44);
    expect(rt.highlights).toEqual([]);
    tick(1);
    expect(rt.highlights).toEqual(['prop.home.pumpkin_jar']);
    expect(rt.visibleEntities().find((e) => e.id === 'prop.home.pumpkin_jar')?.highlighted).toBe(true);
    walkTo(-14.5, 37.5);
    press();
    expect(rt.highlights).toEqual([]);
    expect(rt.visibleEntities().some((e) => e.id === 'prop.home.pumpkin_jar')).toBe(false);
  });

  it('serialises: state survives a JSON round trip', () => {
    const a = setup();
    a.walkTo(-25.5, 38);
    a.press();
    a.tick(44);
    const saved = JSON.parse(JSON.stringify(a.rt.getState())) as ReturnType<typeof a.rt.getState>;
    const b = createWorldRuntime({ store: a.store });
    b.restore(saved);
    for (let i = 0; i < 90; i++) b.tick(SIM_DT, { x: a.pos.x, z: a.pos.z });
    expect(b.spoken).toContain('vo_elena_b1_h1');
  });
});

describe('Classic locket', () => {
  it('stays shut until angel_awake, then plays authored lines', () => {
    const { store, rt } = setup();
    expect(rt.canOpenLocket()).toBe(false);
    store.getState().setFlag('locket_taken');
    store.getState().setFlag('angel_awake');
    expect(rt.canOpenLocket()).toBe(true);
    const first = rt.locketLine();
    expect(first?.line.speaker).toBe('Angel');
    expect(first?.line.lineId).toBe('vo_angel_b1_c1');
  });
});

/** The critical path in a valid order (every prerequisite before its flag). */
const PATH: ProgressFlag[] = [
  'bed_seen', 'drawing_seen', 'drawer_key_taken', 'locket_taken', 'angel_awake', 'home_done', 'seq1_done', 'seq2_done',
  'spell_bolt', 'seq3_started', 'spell_ward', 'spell_purify', 'briggs_purified', 'walkie_found', 'seq3_done', 'seq4_done',
  'fuse_taken', 'fuse_placed', 'watcher_started', 'watcher_purified', 'fence_key_taken', 'lane_open',
  'enc_approach_resolved', 'padlock_open', 'seq5_done', 'runes_done', 'enc_interior_resolved', 'board_solved', 'seq6_done',
  'ritual_active',
];

describe('Classic locket in later beats', () => {
  it('zoneAt reads the nearest placement of the loaded scene', () => {
    expect(zoneAt(-57, 20, 'exterior', [])).toBe('grounds');
    expect(zoneAt(-22, 39, 'exterior', [])).toBe('home');
  });

  it('beat 7 in the grounds plays the hounds line, then band lines at the right knowledge', () => {
    const { store, rt } = setup();
    for (const f of PATH.slice(0, PATH.indexOf('lane_open') + 1)) expect(store.getState().setFlag(f).ok, f).toBe(true);
    rt.tick(SIM_DT, { x: -57, z: 20 });
    expect(rt.locketLine()?.line.lineId).toBe('vo_angel_b7_02');
    expect(rt.locketLine()?.line.lineId).toBe('vo_angel_b7_neutral_c1');
  });

  it('the ritual hint names the first unrestored anchor', () => {
    const { store, rt } = setup();
    for (const f of PATH) expect(store.getState().setFlag(f).ok, f).toBe(true);
    expect(rt.locketLine()?.line.lineId).toBe('vo_angel_p6_h_north');
  });
});

describe('T hints for the padlock and the talking board', () => {
  const upTo = (flag: ProgressFlag) => PATH.slice(0, PATH.indexOf(flag) + 1);

  const ladder = (flags: ProgressFlag[], solved: ProgressFlag) => {
    const { store, rt } = setup();
    for (const f of flags) expect(store.getState().setFlag(f).ok, f).toBe(true);
    const before = [...store.getState().progress.flags];
    const ids = [1, 2, 3, 4].map(() => rt.locketLine()?.line.lineId);
    // Playing hints never changes a flag or the puzzle itself.
    expect(store.getState().progress.flags).toEqual(before);
    // Solving the puzzle ends the ladder: T is back to ordinary Angel lines, never stuck.
    expect(store.getState().setFlag(solved).ok).toBe(true);
    return { ids, after: rt.locketLine()?.line.lineId };
  };

  it('padlock: press 1 is the indirect hint, press 2 and later give the exact answer', () => {
    const { ids, after } = ladder(upTo('enc_approach_resolved'), 'padlock_open');
    expect(ids).toEqual(['vo_angel_p3_h1', 'vo_angel_p3_t2', 'vo_angel_p3_t2', 'vo_angel_p3_t2']);
    expect(getLine('vo_angel_p3_t2')?.text).toContain('Nineteen sixty-six');
    expect(after).toBeTruthy();
    expect(after).not.toMatch(/_p3_/);
  });

  it('talking board: press 1 indirect, press 2 spells KEEPER', () => {
    const { ids, after } = ladder(upTo('enc_interior_resolved'), 'board_solved');
    expect(ids).toEqual(['vo_angel_p5_h1', 'vo_angel_p5_t2', 'vo_angel_p5_t2', 'vo_angel_p5_t2']);
    expect(getLine('vo_angel_p5_t2')?.text).toContain('K, E, E, P, E, R');
    expect(after).not.toMatch(/_p5_/);
  });

  it('the ladder is off before the puzzle can be solved', () => {
    expect(activeTPuzzle(upTo('lane_open'))).toBeNull();
    expect(activeTPuzzle(upTo('padlock_open'))).toBeNull();
    expect(activeTPuzzle(upTo('enc_approach_resolved'))?.id).toBe('p3_padlock');
    expect(tHintLevel(1)).toBe(1);
    expect(tHintLevel(2)).toBe(2);
  });
});
