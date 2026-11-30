# cine_16: `cin_ending_broken`

Beat 12, ending B (The Broken Seal), P3. Plays after Elena confirms "Break the seal and pull Felix free". Felix is saved, but the evil escapes over Maple Street. Alternative to cine_15; only one plays per run. Elena breaks the seal with her glowing hands, not a weapon (the old `clips.ts` prompt used an iron rod; still waiting for your OK). **3 parts, 22 s total.** Priority P3. Stitch the parts, in order, into `cin_ending_broken.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_16_01 | The seal breaks | I2V (+T2I) | 12 s | 10 s | 3 | T2I start frame |
| cine_16_02 | Run | I2V (+T2I) | 10 s | 7 s | 1 | T2I start frame |
| cine_16_03 | Beyond Maple Street | I2V (+T2I) | 5 s | 5 s | none | T2I start frame |

---

## cine_16_01: The seal breaks (0:00-0:10)

- **Gen** 12 s, **Use** 10 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)
  - `img\The Evil Beneath_ Smoke Entity Reference Board.png` (the smoke (faceless))

### [T2I] cine_16_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. A circular stone chamber, cold desaturated colors with violet and white flashes. Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) with both hands raised and glowing white-gold above a cracked, glowing carved seal in the floor, black smoke beginning to seep from the cracks. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, weapon, rod, hammer, explosion, fire, smoke with limbs, demon, translucent boy, ghost boy, child in pain, jump scare
```
### [I2V] cine_16_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium shot exactly as in <Picture 1>, urgent and ominous, no violence. Elena (S1), a warm, tired American adult woman's voice, frightened but determined, says fiercely, shaking: <d>[English] I don't care what it costs. Give me my son.</d> Elena slams both glowing white-gold hands down onto the seal and it splits with a flash of white light. The camera shakes slightly at fast speed. The boy Felix in the bedsheet ghost costume drops safely out of the light into her arms, awake, solid and unharmed. Felix (S2), a soft, bright American boy's voice, about 8 years old, says in a rush, then small and scared: <d>[English] Mom! I'm out! ...Mom? What's that noise?</d> Thick swirling black smoke, shapeless and faceless, pours out of the cracks, past them and up the stairs. The smoke (S3), a low, faceless, resonant voice with no visible source, says in an off-screen voiceover, softly, almost sweetly: <d>[English] Thank you.</d> while the smoke remains featureless, with no mouth.

overall_soundscape: A sharp crack of stone and a rushing roar as the seal splits. Dry rumbling continues as smoke pours out and up the stairs.

non_diegetic_music: N/A
```
### VOICE cine_16_01 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Elena | `vo_elena_end_b1` | a warm, tired American adult woman's voice, frightened but determined | "I don't care what it costs. Give me my son." |
| Felix | `vo_felix_end_b1` | a soft, bright American boy's voice, about 8 years old | "Mom! I'm out! ...Mom? What's that noise?" |
| The smoke | `vo_smoke_end_b1` | a low, faceless, resonant voice with no visible source | "Thank you." |

---

## cine_16_02: Run (0:10-0:17)

- **Gen** 10 s, **Use** 7 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)
  - `img\The Evil Beneath_ Smoke Entity Reference Board.png` (the smoke (faceless))

### [T2I] cine_16_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Night on Maple Street, an empty suburban road with old streetlights, cold desaturated blue colors. Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) and Felix (an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume, striped pyjama trousers and sneakers, solid, warm and real, not translucent, unharmed) running hand in hand toward the camera down the middle of the road, a dark wall of black smoke far behind them. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, weapon, rod, hammer, explosion, fire, smoke with limbs, demon, translucent boy, ghost boy, child in pain, jump scare
```
### [I2V] cine_16_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a wide shot exactly as in <Picture 1>. The camera tracks backward at fast speed in front of Elena and Felix as they run hand in hand down the empty road. Behind them a wall of thick black smoke, shapeless and faceless, rolls over the road and the houses, and the streetlights go out one by one as it passes. Elena (S1), a warm, tired American adult woman's voice, frightened but determined, says breathless, fierce, shouting over the wind: <d>[English] Run, Felix. Don't look back.</d>

overall_soundscape: Pounding running footsteps and ragged breathing over a rising rolling wind. Streetlights go out with soft electric pops.

non_diegetic_music: N/A
```
### VOICE cine_16_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Elena | `vo_elena_end_b2` | a warm, tired American adult woman's voice, frightened but determined | "Run, Felix. Don't look back." |

---

## cine_16_03: Beyond Maple Street (0:17-0:22)

- **Gen** 5 s, **Use** 5 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Note:** Silent: credits follow.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `img\The Evil Beneath_ Smoke Entity Reference Board.png` (the smoke (faceless))

### [T2I] cine_16_03 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. High wide night view over a foggy suburban neighborhood, a mass of black smoke spreading over the rooftops, streetlights going dark below, the lights of a distant town on the horizon. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, weapon, rod, hammer, explosion, fire, smoke with limbs, demon, translucent boy, ghost boy, child in pain, jump scare
```
### [I2V] cine_16_03 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a high wide shot exactly as in <Picture 1>. The camera cranes up and pulls out with small amplitude at slow speed as thick swirling black smoke with tiny ember sparks, shapeless and faceless, spreads over the rooftops and pours down the streets beyond Maple Street toward the lights of the next town, while the streetlights below go dark one block at a time.

overall_soundscape: A deep low rolling wind swells over a silent town as electric buzzes snap off one by one. The sound thins to a hollow rumble.

non_diegetic_music: N/A
```
### VOICE cine_16_03

None. Sound effects and ambience only.

