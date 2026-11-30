import { Canvas } from '@react-three/fiber';
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { notesEnabled } from '../dev/notes/notes-enabled.ts';
import { InputController } from '../game/input.ts';
import { devKillPlayer } from '../game/dev-start.ts';
import { attachRuntime } from '../game/save.ts';
import { TUTORIAL_TEXT, TUTORIAL_TEXT_TOUCH } from '../content/interactions/beat2.ts';
import { ALL_SEQUENCES } from '../content/sequences/index.ts';
import { createEncounterWorld } from '../game/encounter-runtime.ts';
import { shouldSpawnTraining, spawnTrainingEnemy, trainingSpawnFor } from '../game/dev-training.ts';
import { EnemySystem } from '../game/enemies.ts';
import type { Collider } from '../game/collision.ts';
import { exteriorColliders } from '../content/world/exterior-layout.ts';
import { interiorColliders } from '../content/world/interior-layout.ts';
import { createSkipHold, isHoldSkippable } from '../game/skip-hold.ts';
import { createRemarkDirector, type RemarkTickInput } from '../game/angel-remarks.ts';
import { angelMood } from '../game/angel-mood.ts';
import { activeTPuzzle } from '../game/t-hints.ts';
import { knowledgeLevel } from '../game/progression.ts';
import { MAX_HP } from '../game/health.ts';
import { getLine } from '../content/dialogue/index.ts';
import { sceneOfEntity } from '../content/world/scene-of.ts';
import { ANGEL_REMARKS } from '../content/angel-remarks/index.ts';
import { SpellSystem, type SpellContext } from '../game/spells.ts';
import { CombatFeedback, FEEDBACK_TUNING } from '../game/combat-feedback.ts';
import { CombatFx } from '../scene/combat-fx.tsx';
import { EncounterEnemies } from '../scene/encounter-enemies.tsx';
import { FsmEnemies } from '../scene/fsm-enemies.tsx';
import { Npcs } from '../scene/characters.tsx';
import { Interactables } from '../scene/interactables.tsx';
import { PointGlow } from '../scene/glow.tsx';
import { Hands } from '../scene/hands.tsx';
import { RitualFx } from '../scene/ritual-fx.tsx';
import { SpellFx } from '../scene/spell-fx.tsx';
import { ExteriorScene } from '../scene/exterior-scene.tsx';
import { PlayerRig } from '../scene/player-rig.tsx';
import { loadedLastHouse, loadSceneHook, preloadLastHouse } from '../services/scene-loader.ts';
import { bindInput } from '../services/input-bindings.ts';
import { cuesForEnemyEvent, cuesForRitualEvent, cuesForSpellEvent, cueForAngelLine, endsPurifyLoop } from '../services/audio-cues.ts';
import { duckForEffect, sfx } from '../services/sfx.ts';
import { duckAmbienceFor, startSoundDirector, type SoundDirector } from '../services/sound-director.ts';
import { createVoicePlayer } from '../services/voice-player.ts';
import { createMusicDirector, musicModeFor } from '../services/music-director.ts';
import { probeClips } from '../services/clip-probe.ts';
import { zoneAt } from '../game/world-runtime.ts';
import { GATES } from '../content/world/gates.ts';
import { gameStore, saveStorage, settingsStore, useGame } from '../store/index.ts';
import { DialogueChoicePanel } from './dialogue-choice.tsx';
import { EndingChoicePanel } from './ending-choice.tsx';
import { EncounterPanel } from './encounter-stub.tsx';
import { CombatOverlays } from './combat-overlays.tsx';
import { routeLine } from '../game/speech-target.ts';
import { AngelPanel } from './angel-panel.tsx';
import { Hud } from './hud.tsx';
import { PositionReadout } from './position-readout.tsx';
import { JournalPage } from './journal-page.tsx';
import { Locket } from './locket.tsx';
import { AiLocket, CreditBadge } from './ai-locket.tsx';
import { createAngelDirector } from '../game/angel-director.ts';
import { buildSnapshot } from '../game/angel-memory.ts';
import { createAngelEffectApi } from '../game/world-effects.ts';
import { MAX_MAGIC } from '../game/spells.ts';
import { createWorldRegistry } from '../content/world/index.ts';
import { PLACEMENTS } from '../content/world/placements.ts';
import { fetchConfigStatus, sendAngelChat } from '../services/api-client.ts';
import { PuzzleOverlay } from './puzzle-overlay.tsx';
import { AnchorHud, HoldBar, SmokeStrike } from './ritual-hud.tsx';
import { SettingsScreen } from './screens.tsx';
import { SkipRing } from './skip-ring.tsx';
import { SmokePuffOverlay } from './smoke-puff.tsx';
import { SpellHud } from './spell-hud.tsx';
import { Subtitles, type SubtitleLine } from './subtitles.tsx';
import { VideoPlayer } from './video-player.tsx';
import { TouchControls } from './touch-controls.tsx';
import { useMobile, usePortrait } from './use-mobile.ts';

/**
 * Playtest notes (dev server only, `?notes=1`; see src/dev/notes/). In a built game `import.meta.env.DEV` is false,
 * so these stay null and the notes code is never loaded.
 */
const NotesPanel = import.meta.env.DEV ? lazy(() => import('../dev/notes/notes-panel.tsx')) : null;
const NotePins = import.meta.env.DEV ? lazy(() => import('../dev/notes/note-pins.tsx')) : null;
const notesOn = (): boolean => {
  if (!import.meta.env.DEV) return false;
  let storage: Storage | null;
  try {
    storage = window.localStorage;
  } catch {
    storage = null;
  }
  return notesEnabled(true, window.location.search, storage);
};

/**
 * The playable view: canvas, input wiring and the "Click to resume" overlay.
 * Pointer lock is requested only from a click. Losing it pauses the game.
 */
export function GameView() {
  const container = useRef<HTMLDivElement>(null);
  const notes = useMemo(notesOn, []);
  const input = useMemo(() => new InputController(), []);
  // Spells: one headless system per game view. Enemies (5.3) register with it as targets and read its hit events.
  const spells = useMemo(() => new SpellSystem({ store: gameStore }), []);
  // Enemy FSM system (5.3): bindings with mode: 'fsm' and the dev training hound run on it. Colliders are cached per scene and flags.
  const enemies = useMemo(() => {
    let key: unknown = null;
    let sceneKey = '';
    let cached: readonly Collider[] = [];
    return new EnemySystem({
      store: gameStore,
      spells,
      colliders: () => {
        const { scene } = gameStore.getState().game;
        const flags = gameStore.getState().progress.flags;
        if (flags !== key || scene !== sceneKey) {
          key = flags;
          sceneKey = scene;
          cached = scene === 'last_house' ? interiorColliders(flags) : exteriorColliders(flags);
        }
        return cached;
      },
    });
  }, [spells]);
  // Combat feedback (5.11): hit flashes and knockback, the hurt vignette, sparks / motes / dissolve. Headless state, stepped in sim time.
  const feedback = useMemo(
    () => new CombatFeedback({ enemies, spells, player: () => ({ x: gameStore.getState().player.pos[0], z: gameStore.getState().player.pos[2] }), reduceFlashing: () => settingsStore.getState().reduceFlashing }),
    [enemies, spells],
  );
  // Voice-over: one line at a time, started by the runtime's onLine with the subtitle.
  const voice = useMemo(() => createVoicePlayer(), []);
  const clipProbe = useMemo(() => probeClips(), []);
  // Set while T asks for a locket line: that line cuts the one playing instead of waiting (author: T skips).
  const locketSkip = useRef(false);
  const lastTPress = useRef(-Infinity);
  // Set after the remark director exists; the world runtime's tick calls it (fixed 60 Hz, Angel Director slot).
  const remarkStep = useRef<((dt: number, pose: { x: number; z: number }) => void) | null>(null);
  // One world runtime per game view: New Game mounts a fresh view, so timers and fired triggers start clean.
  const { world: runtime, encounters, choices, ritual, ending } = useMemo(
    () =>
      createEncounterWorld({
        store: gameStore,
        storage: saveStorage,
        enemies,
        spells,
        deathFadeS: FEEDBACK_TUNING.deathFadeS, // 1.5 s fade to black, then the respawn
        onRespawn: () => feedback.noteRespawn(),
        onTick: (dt, pose) => {
          feedback.step(dt);
          remarkStep.current?.(dt, pose); // Angel Director slot: unprompted remarks (game/angel-remarks.ts)
        },
        loadScene: loadSceneHook,
        onClipStart: () => {
          voice.stop(); // a cinematic clip carries its own voice
          sfx.stopAll(); // and its own sound: no spell hum, seal or smoke effect runs on under it (author rule)
        },
        clipMissing: (clipId) => clipProbe.missing(clipId), // lines a clip carries play only without its file
        // Voice-over plays with every subtitle and locket line. A T press skips straight to its line.
        onLine: (line) => (locketSkip.current ? voice.interrupt(line) : voice.speak(line)),
        onEffect: (e) => {
          sfx.handleEffect(e);
          const duck = duckForEffect(e);
          if (duck) duckAmbienceFor(duck.level, duck.seconds);
        },
      }),
    [enemies, spells, feedback, voice, clipProbe],
  );
  useEffect(() => () => voice.stop(), [voice]); // leaving the game stops any line still playing
  // Talkative Angel: authored unprompted remarks (Classic and AI mode alike). Saved with the runtime state.
  const remarks = useMemo(
    () =>
      createRemarkDirector(ANGEL_REMARKS, {
        speak: (lineId) => {
          if (!getLine(lineId)) return false;
          runtime.say(lineId);
          return runtime.subtitle?.lineId === lineId; // false when a clip or the line table refused it
        },
        cut: (lineId) => {
          voice.stop();
          runtime.dismissSubtitle(lineId);
        },
        voiceBusy: () => voice.busy || runtime.subtitle !== null,
        placeOf: (id) => (sceneOfEntity(id) === gameStore.getState().game.scene ? PLACEMENTS[id] : undefined),
      }),
    [runtime, voice],
  );
  useEffect(() => {
    remarkStep.current = (dt, pose) => {
      const s = gameStore.getState();
      const input: RemarkTickInput = {
        dt,
        simTime: runtime.simTime,
        phase: s.game.phase,
        flags: s.progress.flags,
        knowledge: knowledgeLevel(s.progress.flags),
        sequenceActive: runtime.sequences.active !== null || runtime.video !== null,
        hostileActive: encounters.hostileActive(),
        quiet: settingsStore.getState().quietAngel,
        pose,
        zone: zoneAt(pose.x, pose.z, s.game.scene, s.progress.flags),
        puzzle: activeTPuzzle(s.progress.flags)?.id ?? null,
        carriedCount: s.progress.carried.length,
        hp: s.player.hp,
        maxHp: MAX_HP,
      };
      remarks.tick(input);
    };
    return () => {
      remarkStep.current = null;
    };
  }, [remarks, runtime, encounters]);
  useEffect(
    () =>
      enemies.on((e) => {
        if (e.type === 'resolved') remarks.notify(e.outcome === 'purify' ? 'enemy_purified' : 'enemy_destroyed');
      }),
    [enemies, remarks],
  );
  useEffect(() => spells.on((e) => e.type === 'cast' && remarks.notify('first_spell_cast')), [spells, remarks]);
  const pageId = runtime.page?.id;
  useEffect(() => {
    if (pageId) remarks.notify('journal_read');
  }, [pageId, remarks]);
  // M: cut the remark playing now, otherwise toggle quiet mode (the setting is saved in settings, never in the save).
  const quietPress = useCallback(() => {
    if (remarks.cutCurrent()) return;
    settingsStore.getState().updateSettings({ quietAngel: !settingsStore.getState().quietAngel });
  }, [remarks]);
  // Sound: ambience by zone, footsteps, flag cues (the director), and the event streams below.
  const director = useRef<SoundDirector | null>(null);
  const playAll = useCallback((requests: Parameters<SoundDirector['playAll']>[0]) => director.current?.playAll(requests), []);
  useEffect(() => {
    sfx.preload();
    const doorFlags = GATES.filter((g) => g.id.startsWith('door.') && g.opensOn).map((g) => g.opensOn as string);
    director.current = startSoundDirector({ store: gameStore, zoneAt, doorFlags });
    return () => {
      director.current?.dispose();
      director.current = null;
    };
  }, []);
  useEffect(() => enemies.on((e) => playAll(cuesForEnemyEvent(e))), [enemies, playAll]);
  // Background music: suspense while walking, epic while a fight is on, silent for sequences and clips.
  useEffect(() => {
    const music = createMusicDirector();
    const poll = () => {
      const s = gameStore.getState();
      music.update(
        musicModeFor({
          phase: s.game.phase,
          sequence: runtime.sequences.policy.control !== 'full', // a cinematic or a camera-held moment
          video: runtime.video !== null,
          hostile: encounters.hostileActive(),
        }),
      );
    };
    poll();
    const id = window.setInterval(poll, 250);
    return () => {
      window.clearInterval(id);
      music.dispose();
    };
  }, [runtime, encounters]);
  useEffect(() => ritual.on((e) => playAll(cuesForRitualEvent(e))), [ritual, playAll]);
  useSyncExternalStore(runtime.subscribe, () => runtime.version);
  const speech = routeLine(runtime.subtitle); // Angel lines go to the Angel panel, everyone else to the subtitles
  const skipHold = useMemo(
    () =>
      createSkipHold(runtime.sequences, ALL_SEQUENCES, {
        current: () => runtime.video?.clipId ?? null,
        end: (clipId) => runtime.signal({ videoEnded: clipId }),
      }),
    [runtime],
  );
  const spellContext = useCallback((): SpellContext => {
    const f = gameStore.getState().progress.flags;
    return { hostileActive: encounters.hostileActive(), ritualActive: f.includes('ritual_active') && !f.includes('anchors_all') };
  }, [encounters]);
  // Spell sounds: the cast / block cues, plus two loops (the bolt charge and the Purify channel).
  useEffect(() => {
    let purifyLoop: { stop(): void } | null = null;
    const stopPurify = () => {
      purifyLoop?.stop();
      purifyLoop = null;
    };
    const off = spells.on((e) => {
      playAll(cuesForSpellEvent(e));
      if (e.type === 'cast' && e.spell === 'ward') {
        encounters.castWard({ free: true }); // the telegraphed first attack counts a real Ward (magic already paid)
      } else if (e.type === 'purify_started') {
        stopPurify();
        purifyLoop = sfx.loop('sfx_spell_purify_loop');
      } else if (endsPurifyLoop(e)) stopPurify();
    });
    const offEnemies = enemies.on((e) => {
      if (e.type === 'resolved') stopPurify();
    });
    return () => {
      off();
      offEnemies();
      stopPurify();
    };
  }, [spells, enemies, encounters, playAll]);
  // The bolt charge hums while LMB is held (a loop, stopped on release).
  useEffect(() => {
    let loop: { stop(): void } | null = null;
    const timer = setInterval(() => {
      const charging = gameStore.getState().game.phase === 'playing' && spells.view(input.state).charging;
      if (charging && !loop) loop = sfx.loop('sfx_spell_charge');
      else if (!charging && loop) {
        loop.stop();
        loop = null;
      }
    }, 100);
    return () => {
      clearInterval(timer);
      loop?.stop();
    };
  }, [spells, input]);
  // Dev only: a practice hound off the route near the garden start (?start=garden, or ?start=training for all spells and a closer hound). It changes no progress.
  useEffect(() => {
    if (shouldSpawnTraining(import.meta.env.DEV, window.location.search)) spawnTrainingEnemy(enemies, trainingSpawnFor(window.location.search));
  }, [enemies]);
  // Autosave reads / Continue restores the runtime state, plus the talkative Angel's saved state (optional `remarks`).
  useEffect(
    () =>
      attachRuntime({
        getState: () => ({ ...runtime.getState(), remarks: remarks.getState() }),
        restore: (s) => {
          runtime.restore(s);
          remarks.restore(s.remarks);
        },
      }),
    [runtime, remarks],
  );
  // AI-Enhanced Mode: the Angel director (chat, fallback, validated world actions). Unused in Classic.
  const registry = useMemo(() => createWorldRegistry(), []);
  const angel = useMemo(() => {
    const zoneNow = () => {
      const s = gameStore.getState();
      return zoneAt(s.player.pos[0], s.player.pos[2], s.game.scene, s.progress.flags);
    };
    const owner = () => runtime.sequences.active ?? (encounters.hostileActive() ? 'encounter' : null);
    return createAngelDirector({
      store: gameStore,
      effects: createAngelEffectApi(gameStore, runtime),
      transport: sendAngelChat,
      context: () => {
        const s = gameStore.getState();
        return { registry, placements: PLACEMENTS, zone: zoneNow(), pos: { x: s.player.pos[0], z: s.player.pos[2] }, simTime: runtime.simTime, activeOwner: owner(), maxMagic: MAX_MAGIC };
      },
      snapshot: () => {
        const zone = zoneNow();
        const nearby = registry.inZone(zone).filter((e) => e.capabilities.some((c) => c.startsWith('angel'))).map((e) => e.id);
        return buildSnapshot({ state: gameStore.getState(), zone, registry, nearby, inEncounter: encounters.hostileActive() });
      },
      classicLine: () => runtime.locketLine()?.line.text ?? null,
      mood: () => angelMood(remarks.seed, runtime.simTime), // same mood as the unprompted remarks
    });
  }, [registry, runtime, encounters, remarks]);
  const activeMode = useGame((s) => s.game.activeMode);
  const [aiLocketOpen, setAiLocketOpen] = useState(false);
  const refreshAiStatus = useCallback(async () => {
    try {
      const st = await fetchConfigStatus();
      angel.setCredits(st.credits);
      if (!st.aiAvailable) angel.setStatus('unavailable');
      else if (st.loginRequired && !st.session.active) {
        angel.setStatus('unavailable');
        angel.setNeedsLogin(true);
      } else if (st.credits?.remainingPct === 0) angel.setStatus('budget_exhausted');
      else angel.setStatus('ready');
    } catch {
      angel.setStatus('degraded');
    }
  }, [angel]);
  useEffect(() => {
    if (activeMode === 'ai') void refreshAiStatus();
  }, [activeMode, refreshAiStatus]);
  const phase = useGame((s) => s.game.phase);
  const mobile = useMobile();
  const portrait = usePortrait();
  const flags = useGame((s) => s.progress.flags);
  const scene = useGame((s) => s.game.scene);
  const [showSettings, setShowSettings] = useState(false);
  const [, setLoadTick] = useState(0);
  const [locket, setLocket] = useState<{ line: SubtitleLine; hasNext: boolean } | null>(null);
  const Interior = loadedLastHouse();
  const loadingHouse = scene === 'last_house' && !Interior;

  // Entering the Last House waits for the (usually already preloaded) scene module.
  useEffect(() => {
    if (scene === 'last_house' && !loadedLastHouse()) void preloadLastHouse().then(() => setLoadTick((n) => n + 1));
  }, [scene]);

  // Developer shortcut: ?scene=last_house jumps to the interior greybox in dev builds only.
  useEffect(() => {
    if (import.meta.env.DEV && new URLSearchParams(window.location.search).get('scene') === 'last_house') {
      gameStore.getState().setScene('last_house');
    }
  }, []);

  // Developer shortcut (dev builds only): F9 sets health to 0 to test death and respawn.
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'F9' && gameStore.getState().game.phase === 'playing') {
        e.preventDefault();
        devKillPlayer(gameStore);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    return bindInput({
      element: el,
      input,
      pointerLock: !mobile,
      isActive: () => gameStore.getState().game.phase === 'playing',
      onLockChange: (state, pause) => {
        const s = gameStore.getState();
        if (state === 'locked') {
          if (s.game.phase !== 'locket' && s.game.phase !== 'overlay') s.setPhase('playing'); // a click inside the locket must not resume play
        } else if (pause && s.game.phase === 'playing') s.setPhase('paused');
      },
    });
  }, [input, mobile]);

  // Mobile: upright phone pauses the game (the rotate screen covers it); a tap on the pause screen resumes.
  const rotateBlock = mobile && portrait;
  useEffect(() => {
    if (rotateBlock && phase === 'playing') {
      input.releaseAll();
      gameStore.getState().setPhase('paused');
    }
  }, [rotateBlock, phase, input]);
  // The click that ends the Pause tap lands on the pause screen; it carries the same pointer id, so skip it.
  const pauseTap = useRef<number | null>(null);
  const pauseTouch = useCallback(
    (pointerId: number) => {
      input.releaseAll();
      pauseTap.current = pointerId;
      gameStore.getState().setPhase('paused');
    },
    [input],
  );
  const resumeTouch = useCallback(
    (e: React.MouseEvent) => {
      if (!mobile || rotateBlock || (e.target instanceof Element && e.target.closest('button'))) return;
      const id = (e.nativeEvent as PointerEvent).pointerId;
      if (id !== undefined && id === pauseTap.current) {
        pauseTap.current = null;
        return;
      }
      if (gameStore.getState().game.phase === 'paused') gameStore.getState().setPhase('playing');
    },
    [mobile, rotateBlock],
  );

  const openLocket = useCallback(() => {
    // Classic: T plays one line in the Angel panel; it fades by itself. Pressing T again skips to the next
    // line at once (the current voice fades out). Play never pauses, pointer lock stays.
    if (gameStore.getState().game.activeMode !== 'ai') {
      locketSkip.current = true;
      try {
        const res = runtime.locketLine();
        if (res) {
          const t = performance.now();
          sfx.play(cueForAngelLine(res.line.lineId, t - lastTPress.current < 6000));
          lastTPress.current = t;
        }
      } finally {
        locketSkip.current = false;
      }
      return;
    }
    // AI mode: the full locket overlay with a text box. It pauses the game and releases pointer lock.
    // A dim locket re-checks the server first, so a recovered connection re-primes on the next open.
    if (angel.status === 'degraded' || angel.status === 'unavailable') void refreshAiStatus();
    setAiLocketOpen(true);
    sfx.play('sfx_locket_open');
    gameStore.getState().setPhase('locket'); // freezes the sim; the rig only ticks while playing
    if (document.pointerLockElement) document.exitPointerLock();
  }, [runtime, angel, refreshAiStatus]);
  const closeAiLocket = useCallback(() => {
    sfx.play('sfx_locket_close');
    setAiLocketOpen(false);
    gameStore.getState().setPhase('paused'); // shows "Click to resume"
    angel.closeLocket(); // queued Angel actions are re-validated and applied now
  }, [angel]);
  const closeLocket = useCallback(() => {
    sfx.play('sfx_locket_close');
    setLocket(null);
    gameStore.getState().setPhase('paused'); // shows "Click to resume"
  }, []);
  const nextLocket = useCallback(() => {
    const next = runtime.locketLine();
    if (next) setLocket(next);
  }, [runtime]);
  // An overlay puzzle freezes the sim and releases pointer lock (Esc/close then shows "Click to resume").
  useEffect(() => {
    if (phase === 'overlay' && document.pointerLockElement) document.exitPointerLock();
  }, [phase]);
  const closeOverlay = useCallback(() => runtime.closeOverlay(), [runtime]);
  // Putting a journal page away also ends Rosalind's reading (it fades out).
  const closePage = useCallback(() => {
    voice.stop();
    runtime.closePage();
  }, [runtime, voice]);
  const sayLine = useCallback((id: string) => runtime.say(id), [runtime]);
  const videoEnded = useCallback((clipId: string) => runtime.signal({ videoEnded: clipId }), [runtime]);
  const videoFailed = useCallback((clipId: string) => runtime.signal({ videoFailed: clipId }), [runtime]);
  const videoPlaying = useCallback((clipId: string) => runtime.signal({ videoPlaying: clipId }), [runtime]);
  // Touch skip: the same rule as hold E (a skippable sequence skips whole; otherwise only the clip ends).
  const videoSkip = useCallback(() => {
    const id = runtime.sequences.active;
    const def = id ? ALL_SEQUENCES.find((d) => d.id === id) : undefined;
    if (isHoldSkippable(def)) runtime.sequences.skip();
    else if (runtime.video) runtime.signal({ videoEnded: runtime.video.clipId });
  }, [runtime]);

  return (
    <div ref={container} className="game-view" data-testid="game-view" data-phase={phase} data-ai={activeMode === 'ai' ? 'true' : 'false'} data-mobile={mobile ? 'true' : 'false'}>
      <Canvas
        shadows
        camera={{ fov: 80, near: 0.1, far: 200, position: [0, 1.65, 0] }}
        // Mobile: pixel ratio capped at 1.5 and no MSAA (the biggest GPU costs on a phone). Desktop unchanged.
        dpr={mobile ? [1, 1.5] : [1, 2]}
        // Note screenshots read the last frame, so keep it (dev notes only; costs a little speed).
        gl={{ antialias: !mobile, ...(notes ? { preserveDrawingBuffer: true } : {}) }}
      >
        {scene === 'last_house' && Interior ? <Interior flags={flags} /> : <ExteriorScene flags={flags} runtime={runtime} />}
        <Interactables runtime={runtime} flags={flags} />
        <EncounterEnemies encounters={encounters} />
        <FsmEnemies enemies={enemies} feedback={feedback} />
        <Npcs runtime={runtime} />
        <CombatFx feedback={feedback} />
        <RitualFx ritual={ritual} />
        <PointGlow runtime={runtime} />
        <PlayerRig input={input} runtime={runtime} onOpenLocket={openLocket} onQuietPress={quietPress} skipHold={skipHold} spells={spells} spellContext={spellContext} />
        <SpellFx spells={spells} input={input} />
        <Hands spells={spells} input={input} />
        {notes && NotePins && (
          <Suspense fallback={null}>
            <NotePins />
          </Suspense>
        )}
      </Canvas>
      {notes && NotesPanel && (
        <Suspense fallback={null}>
          <NotesPanel host={container} activeSequence={() => runtime.sequences.active} />
        </Suspense>
      )}
      {phase === 'playing' && <CombatOverlays feedback={feedback} encounters={encounters} />}
      {phase === 'playing' && <Hud actions={runtime.actions} tutorial={runtime.tutorial ? ((mobile ? TUTORIAL_TEXT_TOUCH[runtime.tutorial] : undefined) ?? TUTORIAL_TEXT[runtime.tutorial] ?? null) : null} />}
      {phase === 'playing' && <div className="crosshair" aria-hidden="true" />}
      {phase === 'playing' && <SpellHud spells={spells} input={input} />}
      {phase === 'playing' && <PositionReadout />}
      {phase === 'playing' && <AngelPanel line={speech.angel} />}
      {phase === 'playing' && <Subtitles line={speech.subtitle} />}
      {phase === 'playing' && <EncounterPanel encounters={encounters} />}
      {phase === 'playing' && <SmokePuffOverlay enemies={enemies} />}
      {phase === 'playing' && <DialogueChoicePanel choices={choices} />}
      {phase === 'playing' && <HoldBar runtime={runtime} />}
      {phase === 'playing' && <SmokeStrike ritual={ritual} />}
      {phase === 'playing' && <AnchorHud ritual={ritual} />}
      {phase === 'overlay' && <EndingChoicePanel ending={ending} />}
      {/* Phones use their own touch skip buttons (video-skip, touch-skip), so this keyboard hint stays off. */}
      {phase === 'playing' && !mobile && <SkipRing skip={skipHold} />}
      {mobile && (
        // Stays mounted while hidden: a touch that pauses or opens an overlay still ends on these controls,
        // so its touchstart is cancelled and no stray click lands on the screen that replaced them.
        <TouchControls input={input} hidden={phase !== 'playing' || !!runtime.video} cinematic={runtime.sequences.policy.control === 'limited'} onPause={pauseTouch} />
      )}
      {runtime.video && (
        <VideoPlayer
          key={runtime.video.clipId}
          clipId={runtime.video.clipId}
          fallbackSeconds={runtime.video.fallbackSeconds}
          onPlaying={videoPlaying}
          onFailed={videoFailed}
          onEnded={videoEnded}
          onSkip={videoSkip}
          paused={phase !== 'playing'}
        />
      )}
      {phase === 'locket' && locket && (
        <Locket line={locket.line} hasNext={locket.hasNext} onNext={nextLocket} onClose={closeLocket} />
      )}
      {phase === 'locket' && aiLocketOpen && <AiLocket director={angel} onClose={closeAiLocket} onLogin={() => void refreshAiStatus()} touch={mobile} />}
      {activeMode === 'ai' && (phase === 'playing' || phase === 'locket') && <CreditBadge director={angel} />}
      {phase === 'overlay' && runtime.page && <JournalPage key={runtime.page.id} title={runtime.page.title} text={runtime.page.text} onClose={closePage} />}
      {phase === 'overlay' && runtime.overlay && <PuzzleOverlay puzzle={runtime.overlay.puzzle} say={sayLine} onClose={closeOverlay} />}
      {(loadingHouse || runtime.sceneLoading) && (
        <div className="loading-screen" role="status">
          <p>Opening the Last House…</p>
        </div>
      )}
      {phase !== 'playing' && phase !== 'locket' && phase !== 'overlay' && !showSettings && (
        <div className="resume-overlay" role="dialog" aria-label="Paused" onClick={resumeTouch} data-testid="resume-overlay">
          <p>{mobile ? 'Tap to resume' : 'Click to resume'}</p>
          <small>{mobile ? 'Left thumb move · right thumb look · E use · T locket' : 'WASD move · Shift sprint · mouse look · Esc pause'}</small>
          <div className="menu-list">
            <button type="button" onClick={(e) => { e.stopPropagation(); setShowSettings(true); }}>
              Settings
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); gameStore.getState().setPhase('menu'); }}>
              Quit to menu
            </button>
          </div>
        </div>
      )}
      {showSettings && (
        <div className="resume-overlay" onClick={(e) => e.stopPropagation()}>
          <SettingsScreen onBack={() => setShowSettings(false)} />
        </div>
      )}
    </div>
  );
}
