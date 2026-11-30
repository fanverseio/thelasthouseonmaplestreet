# cine_05: `cin_briggs_destroyed`

Beat 4, P1. Plays when Elena destroys the stunned Mr. Briggs with a charged Arcane Bolt (`briggs_destroyed`). Alternative to cine_04; only one plays per run. No pain, no injury: he dissolves into smoke. **2 parts, 7 s total.** Priority P1. Stitch the parts, in order, into `cin_briggs_destroyed.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_05_01 | Into smoke | I2V (+T2I) | 5 s | 3 s | none | T2I start frame |
| cine_05_02 | What is left | I2V (+T2I) | 5 s | 4 s | 1 | T2I start frame |

---

## cine_05_01: Into smoke (0:00-0:03)

- **Gen** 5 s, **Use** 3 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_briggs_corrupted.png` (Mr. Briggs, corrupted)
  - `img\Mr Briggs_ Haunted Creature Turnaround.png` (Mr. Briggs, corrupted)
  - `img\The Evil Beneath_ Smoke Entity Reference Board.png` (the smoke (faceless))

### [T2I] cine_05_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Mr. Briggs corrupted by smoke (a man in his late 60s in a brown cable-knit cardigan with leather elbow patches, elongated arms and legs, pale grey skin, eyes of swirling black smoke, recognisably human and pitiable) standing stunned and still on a dark suburban lawn at night, black smoke around his collar and cuffs, a woman's hand glowing pale gold in the foreground, cool blue moonlight and fog. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, body on the ground, pain, screaming, explosion, fire, monster
```
### [I2V] cine_05_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium shot of the stunned, smoke-corrupted Mr. Briggs on the lawn exactly as in <Picture 1>. A soft bolt of pale-gold light strikes him. The camera tilts up at slow speed as his whole figure comes apart into thick swirling black smoke with tiny ember sparks, shapeless and faceless, which rolls up and away over the rooftops into the fog. There is no pain, no injury and no blood, only smoke dispersing.

overall_soundscape: A low rising whoosh of magic ends in a soft airy release. Wind carries the smoke away over dry leaves, with no scream and no impact.

non_diegetic_music: N/A
```
### VOICE cine_05_01

None. Sound effects and ambience only.

---

## cine_05_02: What is left (0:03-0:07)

- **Gen** 5 s, **Use** 4 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_05_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Low angle on a dark foggy lawn at night with fallen leaves, an empty brown cable-knit cardigan with leather elbow patches lying crumpled on the grass, Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) standing over it, a faint pale-gold glow on her hand. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, body on the ground, pain, screaming, explosion, fire, monster
```
### [I2V] cine_05_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a low-angle shot of the empty brown cardigan crumpled on the lawn exactly as in <Picture 1>, no body, with Elena standing over it. The camera pushes in with small amplitude at slow speed as the last thin wisps of black smoke drift away. Elena slowly lowers her hand, which glows faintly pale gold. Elena (S1), a warm, tired American adult woman's voice, frightened but determined, says in a broken whisper: <d>[English] I'm sorry. I'm so sorry.</d>

overall_soundscape: The night is nearly silent, with a thin wind through dry leaves. Elena's breath shakes once.

non_diegetic_music: N/A
```
### VOICE cine_05_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Elena | `vo_elena_b4_03` | a warm, tired American adult woman's voice, frightened but determined | "I'm sorry. I'm so sorry." |

