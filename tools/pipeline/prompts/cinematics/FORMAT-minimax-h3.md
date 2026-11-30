# MiniMax H3 prompt format (used by every cine_NN file)

**Status: official format found. Nothing here is ASSUMED except the items marked ASSUMED at the bottom.**

## Source

- Official: MiniMax H3 repo, [VIDEO_PROMPT_WRITING_GUIDE_base_en.md](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/docs/VIDEO_PROMPT_WRITING_GUIDE_base_en.md) (T2VA, I2VA, FL2VA, L2VA). Read 2026-11-21.
- Cross-check: [ComfyUI H3 prompt guide](https://docs.comfy.org/tutorials/video/minimax/minimax-h3-prompt-guide) (same rules, plus: write prompts in English, native 1344x768 at 16:9, length 24 fps).
- No MiniMax doc exists in `asset_creation/documentations/` (only i2i and 3D docs).

## Modes

| Tag in our files | H3 name | Use |
|---|---|---|
| `[T2I]` | none (image model, not H3) | Make the start frame from the character reference images by file name. |
| `[I2V]` | I2VA (image to video with audio) | Animate the start frame. This is what we paste into H3. |
| `[T2V]` | T2VA | Not used. No start frame, so characters would drift. |

H3 also has FL2VA (first + last frame), L2VA (last frame) and a reference mode (R2V). We use I2VA only, and chain parts by feeding the last frame of one take as `<Picture 1>` of the next.

## I2VA structure (exact)

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] <style, subjects, action, camera, dialogue ...> [Shot 2] At 00:03.500, the camera cuts to ...

overall_soundscape: <1-4 sentences: ambience, action sounds, non-verbal human sounds>

non_diegetic_music: <1-3 sentences, or N/A>
```

Rules from the guide:

1. The alignment line is the first line, then one blank line, then the three fields.
2. `[Shot 1]` has no timestamp. Later shots: `[Shot 2] At 00:03.500, the camera cuts to ...`, strictly increasing and inside the video length. Prefer camera motion over a cut when only distance or angle changes.
3. Start `[Shot 1]` with the style (we use "Cinematic 3D CG, stylized realism") and the first-frame anchor, then describe action onset, continuous development and result. Keep identity, clothing, colors and props as in the picture.
4. Camera motion = type + amplitude + speed, written as natural action: `The camera pushes in with small amplitude at slow speed toward ...`. Types: Zoom In/Out, Push In, Pull Out, Pan Left/Right, Truck Left/Right, Tilt Up/Down, Pedestal Up/Down, Arc Shot, Tracking Shot, Static Shot, Shake Slightly/Strongly, POV, Roll. Medium amplitude and normal speed can be left out.
5. Speakers get stable IDs `(S1)`, `(S2)`. First time a speaker appears, describe voice: age, gender, pitch, timbre, rate, accent. Format: `The woman with a quiet, breathy voice (S1) says: <d>[English] line</d>`. Inside `<d>` only the language tag and the exact words, verbatim. Several speakers at once: `(S1,S2)`.
6. Off-screen voice: use the exact phrase `says in an off-screen voiceover`, and right after the `<d>` block state that the on-screen character's lips stay closed (we write that no mouth or face exists for the Angel and the smoke).
7. A line that crosses a cut uses `<scenetrans>` at both points. A line cut by the end of the video uses `<cutoff>`. We avoid both: every line sits inside one shot.
8. On-screen text goes in plain double quotes. We use none.
9. `overall_soundscape` holds ambience, foley and non-verbal sounds only. Dialogue and diegetic music stay in the description. `N/A` only for full silence.
10. `non_diegetic_music`: instruments, tempo and dynamics, not mood words. We use `N/A` (the author chose no music for now).
11. Write the prompt in English.

## Dialogue and voice: supported

H3 returns native stereo audio, including speech from `<d>` tags with a described voice. So each [I2V] prompt carries the voice style and the exact line. Each part also has a `VOICE` table (speaker, line id, voice style, text) for a separate voice pass if a take's speech is poor (for example by using the ElevenLabs lines the game already has).

Voice cast written into the prompts (American English):

| Character | Voice description |
|---|---|
| Elena | warm, tired American adult woman, frightened but determined |
| Angel | androgynous, theatrical, curious, American accent, silky and amused (always off-screen, lights only) |
| Felix | soft, bright American boy, about 8 |
| Gartner | thin, scared American boy, about 9 |
| Briggs | gruff, hoarse old American man |
| Watcher (Corwin) | thin, dry old American man |
| Smoke | low, faceless, resonant voice with no source (always off-screen, never a mouth) |
| Rosalind | no spoken lines in any clip |

## Length, size, limits

- Duration: 4 to 15 s per generation ([PicLumen summary](https://www.piclumen.com/blog/minimax-h3-prompt-guide/)), fal.ai says 5 to 15 s. Our longest part requests **12 s**; nothing needs the maximum. Longer scenes are split into numbered parts `cine_NN_MM` with a continuity note (chain the last frame).
- 16:9. Native size is 1344x768 (multiples of 32); the product page lists up to 2K. We ask for **720p**. If the API offers only 1344x768, export and scale to 1280x720 in the stitch.
- Prompt length: the official guide gives **no word limit**. Our I2V prompts are one dense paragraph per shot, about 90 to 180 words each.
- There is **no negative prompt field** in H3. The canon limits (no gore, faceless smoke, Angel only lights) are written as positive statements inside each prompt. The negative text stays with the [T2I] prompts only.

## ASSUMED (not stated by the official guide)

- A 720p output option exists in the API we will call. If not, scale down.
- The "Gen" length can be any whole second from 4 to 15, not only 5 and 10. If the API allows only 5 or 10, round each Gen up (8 and 12 s become 10 s and 15 s) and trim to Use.
- Voice cast descriptors produce the right voices without a reference audio clip. If a voice drifts between takes of the same character, use H3's audio reference mode with one sample per character.
- The sample prompts in the guide use `[English]` for the language tag; we use `[English]` for every line.
