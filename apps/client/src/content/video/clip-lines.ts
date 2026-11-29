/**
 * Author rule (2026-11-28): where a cinematic clip plays for a place or story moment, the game speaks no line of
 * its own for that moment; the clip carries the scene alone. These are the in-game lines that used to play at each
 * clip's place (its trigger, the steps just before it, and up to 10 s after it). The world runtime drops them while
 * the clip's file exists and plays them only when the file is missing (the placeholder fallback).
 * content/video/no-voice-on-clips.test.ts checks that no other line plays at a clip's place.
 */
export const CLIP_FALLBACK_LINES: Readonly<Record<string, readonly string[]>> = {
  // The drawer opens (Elena's reaction) and the two Angel lines that followed the clip in the intro.
  cin_angel_intro: ['vo_elena_b1_06', 'vo_angel_b1_03', 'vo_angel_b1_04'],
  // Right after Felix vanishes: Elena's hands glow and the Angel names the magic.
  seq2_felix_streetlight: ['vo_elena_b3_02', 'vo_angel_b3_01', 'vo_angel_b3_02'],
  // The shed door scene up to the flashback, and Gartner's line right after it.
  cin_gartner_confession: ['vo_elena_b5_01', 'vo_gartner_b5_01', 'vo_elena_b5_02', 'vo_gartner_b5_02', 'vo_gartner_b5_05'],
  // The Watcher's first line as Elena walks up to him, right after he turns in the clip.
  cin_watcher_appear: ['vo_watcher_b6_02'],
};

const CLIP_OF_LINE: ReadonlyMap<string, string> = new Map(
  Object.entries(CLIP_FALLBACK_LINES).flatMap(([clip, lines]) => lines.map((l) => [l, clip] as const)),
);

/** The clip that carries this line's moment, or undefined for a line the game always speaks. */
export function clipOfLine(lineId: string): string | undefined {
  return CLIP_OF_LINE.get(lineId);
}
