# cine_09: `cin_watcher_destroyed`

Beat 6, P2. Plays when Elena destroys the stunned Watcher with a charged Arcane Bolt (`watcher_destroyed`). Alternative to cine_08; only one plays per run. No pain, no injury: he dissolves into smoke and leaves his coat. **2 parts, 6 s total.** Priority P2. Stitch the parts, in order, into `cin_watcher_destroyed.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_09_01 | Into smoke | I2V (+T2I) | 5 s | 3 s | none | T2I start frame |
| cine_09_02 | What is left | I2V (+T2I) | 5 s | 3 s | 1 | T2I start frame |

---

## cine_09_01: Into smoke (0:00-0:03)

- **Gen** 5 s, **Use** 3 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_corwin_v2.png` (Mr. Corwin, the Watcher)
  - `img\Mr. Corwin Character Concept Board.png` (Mr. Corwin, the Watcher)
  - `img\The Evil Beneath_ Smoke Entity Reference Board.png` (the smoke (faceless))

### [T2I] cine_09_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Mr. Corwin (a very tall thin man in his 80s with a gaunt face and long white hair combed back, in a long dark charcoal wool overcoat buttoned to the neck, heavy brass binoculars on a leather strap) standing stunned and still on a dark foggy lawn at night, black smoke around his shoes, a woman's hand glowing pale gold entering the frame from the right. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, body on the ground, pain, screaming, explosion, fire, monster
```
### [I2V] cine_09_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium shot of the stunned Mr. Corwin on the lawn exactly as in <Picture 1>. A soft bolt of pale-gold light strikes him. The camera tilts up at slow speed as his figure gives way to thick swirling black smoke with tiny ember sparks, shapeless and faceless, which streams across the yard and up into the night sky. There is no pain, no injury and no blood, only smoke.

overall_soundscape: A low rising whoosh of magic ends in a soft airy release. Wind carries the smoke away through dry leaves, with no scream.

non_diegetic_music: N/A
```
### VOICE cine_09_01

None. Sound effects and ambience only.

---

## cine_09_02: What is left (0:03-0:06)

- **Gen** 5 s, **Use** 3 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_corwin_v2.png` (Mr. Corwin, the Watcher)
  - `img\Mr. Corwin Character Concept Board.png` (Mr. Corwin, the Watcher)

### [T2I] cine_09_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Low angle on a dark foggy lawn at night with dead leaves, an empty long dark charcoal wool overcoat folded on the grass with heavy brass binoculars on a leather strap and a small old brass key resting on top, a woman's long shadow beginning to fall across it. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, body on the ground, pain, screaming, explosion, fire, monster
```
### [I2V] cine_09_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a low-angle shot of the empty charcoal overcoat folded on the grass exactly as in <Picture 1>, no body, the binoculars and brass key on top. The camera pushes in with small amplitude at very slow speed as the long shadow of a woman falls across them and the last wisps of black smoke drift away. Elena (S1), a warm, tired American adult woman's voice, frightened but determined, says in an off-screen voiceover, in a quiet, sorrowful whisper: <d>[English] Rest now.</d>

overall_soundscape: The yard is nearly silent, with a thin wind through dry leaves. A small clink comes from the key as the shadow passes.

non_diegetic_music: N/A
```
### VOICE cine_09_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Elena | `vo_elena_b6_03` | a warm, tired American adult woman's voice, frightened but determined | "Rest now." |

