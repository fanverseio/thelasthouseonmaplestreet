# cine_03: `seq2_felix_streetlight`

> Current revision: parts 02 and 03 below have a newer visual direction in [cine_03 style-frame revision plan](../../cinematics/cine_03_styleframes/revision-plan.md). Part 02 is Felix visibly floating as a spirit, viewed over Elena's shoulder/from behind her. Part 03 replaces the pointing two-shot with an extreme close-up of Elena's eyes looking toward an unseen distant disturbance. For future voice generation, Felix is voiced as a 10-year-old American boy and Elena as an adult American woman. The earlier prompts below are retained as production history; use the revision plan and new style frames for these two shots.

Beat 3, P1. Plays at the intersection streetlight (`trg.street.streetlight`, after `seq1_done`). Felix's first appearance: he points to Mr. Briggs' yard and vanishes, and Elena's magic wakes. **4 parts, 29 s total.** Priority P1. Stitch the parts, in order, into `seq2_felix_streetlight.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_03_01 | The empty street | I2V (+T2I) | 5 s | 5 s | none | T2I start frame |
| cine_03_02 | Felix beneath the light | I2V (+T2I) | 8 s | 7 s | 2 | last frame of cine_03_01 |
| cine_03_03 | Felix points the way | I2V (+T2I) | 12 s | 11 s | 2 | last frame of cine_03_02 |
| cine_03_04 | The bulb bursts, the magic wakes | I2V (+T2I) | 10 s | 6 s | none | last frame of cine_03_03 |

---

## cine_03_01: The empty street (0:00-0:05)

- **Gen** 5 s, **Use** 5 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_03_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Wide shot of an empty suburban street intersection at night in thick low fog, dark houses with distant jack-o'-lanterns on porches, one old cast-iron streetlight with a weak flickering bulb, Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) seen from behind running toward the light. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, scary child, hurt child, jump scare
```
### [I2V] cine_03_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a static wide shot of the foggy empty intersection exactly as in <Picture 1>. The camera pushes in with small amplitude at very slow speed. The old streetlight flickers, then steadies to a pale warm glow. Elena runs on into the edge of the light and stops short, breathing hard, her hands at her sides.

overall_soundscape: Quiet night fog ambience with distant dry leaves. The streetlight buzzes and ticks as it steadies, and Elena's trainers slap the road before she stops, breathing hard.

non_diegetic_music: N/A
```
### VOICE cine_03_01

None. Sound effects and ambience only.

---

## cine_03_02: Felix beneath the light (0:05-0:12)

- **Gen** 8 s, **Use** 7 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_03_01` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_03_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Medium two-shot under an old streetlight in thick fog. Felix (an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume with the hood pushed back, safety pins, striped pyjama trousers and sneakers, softly translucent with a cool blue-white glow, calm and sad, never scary), feet not quite touching the ground, stands in the pale light. Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) stands a few steps away facing him, arms half raised. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, scary child, hurt child, jump scare
```
### [I2V] cine_03_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium two-shot under the old streetlight in thick fog. The translucent boy Felix stands in the pale light as in <Picture 1>, with Elena in the dark navy knit cardigan facing him. The camera pushes in with small amplitude at slow speed. Felix (S1), a soft, bright American boy's voice, about 8 years old, says softly, with a small smile: <d>[English] Mom. You came.</d> Elena reaches out toward him with both arms. Elena (S2), a warm, tired American adult woman's voice, frightened but determined, says in a trembling whisper, then stops short: <d>[English] Felix! Baby, come here, come here...</d>

overall_soundscape: Fog hushes the street and the streetlight hums softly. A faint high shimmer follows Felix, and Elena's breath shakes.

non_diegetic_music: N/A
```
### VOICE cine_03_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Felix | `vo_felix_b3_01` | a soft, bright American boy's voice, about 8 years old | "Mom. You came." |
| Elena | `vo_elena_b3_01` | a warm, tired American adult woman's voice, frightened but determined | "Felix! Baby, come here, come here..." |

---

## cine_03_03: Felix points the way (0:12-0:23)

- **Gen** 12 s, **Use** 11 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_03_02` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_03_03 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Medium two-shot under an old streetlight in thick fog, Felix (an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume with the hood pushed back, safety pins, striped pyjama trousers and sneakers, softly translucent with a cool blue-white glow, calm and sad, never scary) lifting one small hand to point down the street toward a darkened house, Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) stopped with her arms lowered, watching him. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, scary child, hurt child, jump scare
```
### [I2V] cine_03_03 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium two-shot under the streetlight as in <Picture 1>, the translucent boy Felix looking up gently at Elena. The camera pushes in with small amplitude at slow speed. Felix (S1), a soft, bright American boy's voice, about 8 years old, says sadly and softly: <d>[English] I can't. I'm not really here. It's counting, Mom. Don't let it count to two.</d> He glances behind him. Felix (S1) says quietly, pleading: <d>[English] Mr. Briggs' yard. It's inside him now. Please be careful.</d> While he speaks the last words, he lifts one small hand and points down the street toward a darkened house with a front yard. Elena follows his finger with her eyes, then looks back at him.

overall_soundscape: Fog hushes the street and the streetlight hums under the voices. A faint high shimmer follows Felix as he lifts his hand, and a dry leaf skitters across the road.

non_diegetic_music: N/A
```
### VOICE cine_03_03 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Felix | `vo_felix_b3_02` | a soft, bright American boy's voice, about 8 years old | "I can't. I'm not really here. It's counting, Mom. Don't let it count to two." |
| Felix | `vo_felix_b3_03` | a soft, bright American boy's voice, about 8 years old | "Mr. Briggs' yard. It's inside him now. Please be careful." |

---

## cine_03_04: The bulb bursts, the magic wakes (0:23-0:29)

- **Gen** 10 s, **Use** 6 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_03_03` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Note:** Silent on purpose: the game plays `vo_elena_b3_02` right after this clip.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_03_04 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Close-up on Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) looking down at her own open hands, soft pale-gold light glowing from her palms and the veins of her wrists and lighting her astonished face from below, an old streetlight that has just gone dark behind her, thick fog. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, scary child, hurt child, jump scare
```
### [I2V] cine_03_04 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a wide shot under the old streetlight as in <Picture 1>, where the small translucent boy has just faded into the fog. The streetlight bulb bursts into a shower of harmless sparks and the light goes out. The shot changes to a close-up on Elena looking down at her open hands. The camera pushes in with small amplitude at slow speed as soft pale-gold light glows from her palms and the veins of her wrists, lighting her astonished face from below.

overall_soundscape: The streetlight buzz ends with a sharp pop and a patter of tiny sparks. A soft rising shimmer builds as the gold light glows in Elena's hands, with her shallow breath.

non_diegetic_music: N/A
```
### VOICE cine_03_04

None. Sound effects and ambience only.

