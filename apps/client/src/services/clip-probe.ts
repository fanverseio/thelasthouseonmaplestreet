/**
 * Which cinematic clip files are missing. Asked once per game (a HEAD request per clip); a clip counts as
 * missing only once the server says so (not found, or not a video). Until then, and on a network error, it counts
 * as present, so the game stays quiet at a clip's place (author rule: the clip carries the moment). Never throws.
 */
import { VIDEO_CLIPS } from '../content/video/clips.ts';
import { clipUrl } from '../ui/video-playback.ts';

export interface ClipProbe {
  missing(clipId: string): boolean;
}

export function probeClips(fetcher: typeof fetch = fetch): ClipProbe {
  const missing = new Set<string>();
  for (const { id } of VIDEO_CLIPS) {
    void fetcher(clipUrl(id), { method: 'HEAD' }).then(
      (r) => {
        const type = r.headers.get('content-type') ?? '';
        if (!r.ok || !type.startsWith('video/')) missing.add(id);
      },
      () => {
        // offline or blocked: keep treating it as present; a load failure in the player still marks it missing
      },
    );
  }
  return { missing: (clipId) => missing.has(clipId) };
}
