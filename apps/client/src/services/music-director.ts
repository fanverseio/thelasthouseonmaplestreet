/**
 * Background music (author 2026-11-30): three suspense tracks while Elena walks, two epic tracks while a fight is
 * on, and a low drone under the walking music. Music fades out for every sequence and cinematic clip and comes
 * back after. It plays on the music bus, which sits low (BUS_TRIM) and ducks under every voice line, so the Angel
 * is always heard over it. Never throws; a missing file simply means no music.
 */
import { audioEngine, type AudioEngine, type PlayingCue } from './audio-engine.ts';
import { MUSIC_DRONE_ID, MUSIC_EXPLORE_IDS, MUSIC_FIGHT_IDS } from './cue-ids.ts';

export type MusicMode = 'off' | 'explore' | 'fight';

/** In-game phases where music may play (the locket, pause and overlays keep it going quietly under the menu). */
const MUSIC_PHASES = new Set(['playing', 'paused', 'locket', 'overlay']);

export interface MusicInputs {
  phase: string;
  /** A cinematic or camera-held moment runs (sequence control is not 'full'). Interactive beats keep the music. */
  sequence: boolean;
  /** A cinematic clip is on screen. */
  video: boolean;
  /** An encounter with a hostile enemy is on. */
  hostile: boolean;
}

/** Which music the moment calls for. Cinematics carry their own sound, so music stops for them. */
export function musicModeFor(s: MusicInputs): MusicMode {
  if (!MUSIC_PHASES.has(s.phase) || s.sequence || s.video || s.phase === 'sequence') return 'off';
  return s.hostile ? 'fight' : 'explore';
}

/** Layer gains before the (already low) music bus. */
export const TRACK_GAIN = 1;
export const DRONE_GAIN = 0.55;
/** Fades in seconds. */
export const MODE_FADE_S = 2;
export const OFF_FADE_S = 1.5;
export const TRACK_CHANGE_FADE_S = 1;

export interface MusicDirector {
  /** Call often (a few times a second); idempotent. */
  update(mode: MusicMode): void;
  readonly mode: MusicMode;
  /** The track playing now (for tests and the debug readout). */
  readonly track: string | null;
  dispose(): void;
}

export function createMusicDirector(engine: Pick<AudioEngine, 'load' | 'playMusic'> = audioEngine): MusicDirector {
  let mode: MusicMode = 'off';
  let token = 0; // bumps on every mode change, so late loads from an old mode start nothing
  let track: { id: string; cue: PlayingCue } | null = null;
  let drone: PlayingCue | null = null;
  const nextIndex: Record<'explore' | 'fight', number> = { explore: 0, fight: 0 };
  const sets = { explore: MUSIC_EXPLORE_IDS, fight: MUSIC_FIGHT_IDS } as const;

  // Start fetching early: the files are small enough, and a fight should not wait for its first track.
  for (const id of [MUSIC_DRONE_ID, ...MUSIC_EXPLORE_IDS, ...MUSIC_FIGHT_IDS]) void engine.load(id).catch(() => null);

  const stopTrack = (fadeS: number) => {
    track?.cue.stop(fadeS);
    track = null;
  };
  const stopDrone = (fadeS: number) => {
    drone?.stop(fadeS);
    drone = null;
  };

  function playNext(set: 'explore' | 'fight', fadeInS: number, mine: number): void {
    const ids = sets[set];
    const id = ids[nextIndex[set] % ids.length]!;
    nextIndex[set]++;
    void engine
      .load(id)
      .then((buffer) => {
        if (mine !== token || !buffer) return;
        const cue = engine.playMusic(id, {
          gain: TRACK_GAIN,
          loop: false,
          fadeInS,
          // One track ends: the next of the same set follows (the set loops as a playlist).
          onEnded: () => {
            if (mine === token && track?.id === id) {
              track = null;
              playNext(set, TRACK_CHANGE_FADE_S, mine);
            }
          },
        });
        if (cue) track = { id, cue };
      })
      .catch(() => undefined);
  }

  function startDrone(mine: number): void {
    void engine
      .load(MUSIC_DRONE_ID)
      .then((buffer) => {
        if (mine !== token || !buffer || drone) return;
        drone = engine.playMusic(MUSIC_DRONE_ID, { gain: DRONE_GAIN, loop: true, fadeInS: MODE_FADE_S * 1.5 });
      })
      .catch(() => undefined);
  }

  return {
    update(next) {
      try {
        if (next === mode) return;
        const prev = mode;
        mode = next;
        const mine = ++token;
        if (next === 'off') {
          stopTrack(OFF_FADE_S);
          stopDrone(OFF_FADE_S);
          return;
        }
        stopTrack(MODE_FADE_S);
        if (next === 'explore') {
          if (prev !== 'explore') startDrone(mine);
        } else stopDrone(MODE_FADE_S);
        playNext(next, MODE_FADE_S, mine);
      } catch {
        // music never breaks the game
      }
    },
    get mode() {
      return mode;
    },
    get track() {
      return track?.id ?? null;
    },
    dispose() {
      token++;
      mode = 'off';
      stopTrack(OFF_FADE_S);
      stopDrone(OFF_FADE_S);
    },
  };
}
