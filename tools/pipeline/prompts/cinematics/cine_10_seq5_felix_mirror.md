# cine_10: `seq5_felix_mirror` (now the painting)

Beat 8, P2. Plays when Elena presses E on Rosalind's painting in the outbuilding (`clue.grounds.painting`, after `padlock_open`). Felix's second appearance: he warns her about the cracked seal. The clip id stays `seq5_felix_mirror`. Upload the painting file with every T2I prompt so the canvas matches the one in the game. **4 parts, 29 s total.** Priority P2. Stitch the parts, in order, into `seq5_felix_mirror.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

**Line note:** The beat 8 lines in the game still say "mirror" (`vo_felix_b8_01`, `vo_elena_b8_01`). The two lines marked PROPOSED are painting rewrites written for this prompt; update the game text and re-voice them if you approve.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_10_01 | Elena walks up to the painting | I2V (+T2I) | 10 s | 6 s | 1 | T2I start frame |
| cine_10_02 | Felix steps out beside the frame | I2V (+T2I) | 8 s | 6 s | 1 | last frame of cine_10_01 |
| cine_10_03 | Felix explains | I2V (+T2I) | 12 s | 10 s | 1 | last frame of cine_10_02 |
| cine_10_04 | The painting cracks, Felix fades | I2V (+T2I) | 10 s | 7 s | 2 | last frame of cine_10_03 |

---

## cine_10_01: Elena walks up to the painting (0:00-0:06)

- **Gen** 10 s, **Use** 6 s, 16:9, 720p. **PROPOSED line text.**
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `..\apps\client\public\assets\textures\painting_rosalind_family.jpg` (the painting canvas (must match the game))
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)
  - `i2i\output\tpose_rosalind.png` (Rosalind Vane)
  - `img\Rosalind Vane Character Concept Board.png` (Rosalind Vane)

### [T2I] cine_10_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Wide shot from the doorway of a dim old stone outbuilding at night, covered furniture, faint carved runes on the walls, cold blue moonlight through a high window with dust floating in it. On the far wall hangs the large ornate gilded painting from the reference image. Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) seen from behind in the foreground, small in the frame. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, mirror, reflection, scary child, hurt child, jump scare
```
### [I2V] cine_10_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a wide shot from the doorway of the dim stone outbuilding exactly as in <Picture 1>, the large gilded painting on the far wall. The camera pushes in with small amplitude at slow speed as Elena in the dark navy knit cardigan walks slowly up to the painting and stops. Dust drifts in the cold moonlight and the painted colors seem to breathe. Elena (S1), a warm, tired American adult woman's voice, frightened but determined, says under her breath, uneasy: <d>[English] That's not right. The painting... it's moving.</d>

overall_soundscape: Cold stone-room ambience with a faint wind through the high window. Elena's trainers scuff softly on stone and dust settles with a faint hiss.

non_diegetic_music: N/A
```
### VOICE cine_10_01 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Elena | `vo_elena_b8_01` | a warm, tired American adult woman's voice, frightened but determined | "That's not right. The painting... it's moving." |

---

## cine_10_02: Felix steps out beside the frame (0:06-0:12)

- **Gen** 8 s, **Use** 6 s, 16:9, 720p. **PROPOSED line text.**
- **Start frame:** use the last frame of `cine_10_01` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)
  - `..\apps\client\public\assets\textures\painting_rosalind_family.jpg` (the painting canvas (must match the game))
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_10_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Medium shot over the shoulder of Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) facing the large gilded oil painting of a woman with a silver braid holding a baby. Beside the frame, from the shadow, steps Felix (an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume with the hood pushed back, safety pins, striped pyjama trousers and sneakers, softly translucent with a cool blue-white glow, calm and sad, never scary), looking up at her worried and ashamed. Cold blue moonlight, dust in the air. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, mirror, reflection, scary child, hurt child, jump scare
```
### [I2V] cine_10_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium shot over Elena's shoulder facing the gilded painting as in <Picture 1>, with the translucent boy Felix standing beside the frame. The camera pushes in with small amplitude at slow speed as he looks up at her, worried and ashamed, calm and sad, never scary. Felix (S1), a soft, bright American boy's voice, about 8 years old, says in a small, careful whisper: <d>[English] Mom. Don't be scared. I'm only in here with them.</d>

overall_soundscape: Cold stone-room ambience with a faint high shimmer around Felix. A soft intake of breath comes from Elena.

non_diegetic_music: N/A
```
### VOICE cine_10_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Felix | `vo_felix_b8_01` | a soft, bright American boy's voice, about 8 years old | "Mom. Don't be scared. I'm only in here with them." |

---

## cine_10_03: Felix explains (0:12-0:22)

- **Gen** 12 s, **Use** 10 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_10_02` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)
  - `..\apps\client\public\assets\textures\painting_rosalind_family.jpg` (the painting canvas (must match the game))
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_10_03 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Medium two-shot in a dim old stone outbuilding, Felix (an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume with the hood pushed back, safety pins, striped pyjama trousers and sneakers, softly translucent with a cool blue-white glow, calm and sad, never scary) standing beside a large gilded oil painting looking up at Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) who kneels toward him, cold blue moonlight, dust in the air. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, mirror, reflection, scary child, hurt child, jump scare
```
### [I2V] cine_10_03 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium shot as in <Picture 1>, the translucent boy Felix beside the gilded painting looking up at Elena. The camera pushes in with small amplitude at slow speed. Felix (S1), a soft, bright American boy's voice, about 8 years old, says in a small, guilty voice, near tears: <d>[English] It's cracked. Great-grandma's lock. I made it crack. I didn't mean to, I was only playing with the light.</d> Elena kneels toward him, listening, one hand half raised.

overall_soundscape: Cold stone-room ambience with a faint high shimmer around Felix. A soft intake of breath comes from Elena.

non_diegetic_music: N/A
```
### VOICE cine_10_03 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Felix | `vo_felix_b8_02` | a soft, bright American boy's voice, about 8 years old | "It's cracked. Great-grandma's lock. I made it crack. I didn't mean to, I was only playing with the light." |

---

## cine_10_04: The painting cracks, Felix fades (0:22-0:29)

- **Gen** 10 s, **Use** 7 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_10_03` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `..\apps\client\public\assets\textures\painting_rosalind_family.jpg` (the painting canvas (must match the game))
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_10_04 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Close on the large ornate gilded oil painting of a woman with a long silver braid holding a baby, a hairline crack of cold white light across the canvas, a small translucent blue-white boy figure beside it, a woman's hand in a dark navy knit cardigan sleeve reaching toward it. Cold blue moonlight. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, mirror, reflection, scary child, hurt child, jump scare
```
### [I2V] cine_10_04 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a close shot on the gilded painting as in <Picture 1>, the translucent boy Felix beside it. Felix (S1), a soft, bright American boy's voice, about 8 years old, says urgently, his voice fading: <d>[English] It wants you too. It needs you too. Don't let it...</d> A hairline crack of cold white light runs across the canvas and faceless, shapeless pale wisps of smoke drift once across the frame. Felix fades away. The camera pushes in with small amplitude at slow speed as Elena's hand in the navy cardigan sleeve reaches toward the painting and stops just short. Elena (S2), a warm, tired American adult woman's voice, frightened but determined, says hoarsely, calling after him, then softly: <d>[English] Felix! ...Felix.</d>

overall_soundscape: A thin glassy crack runs through the room as the light splits the canvas, then a faint low wind. A high shimmer fades out with Felix.

non_diegetic_music: N/A
```
### VOICE cine_10_04 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Felix | `vo_felix_b8_03` | a soft, bright American boy's voice, about 8 years old | "It wants you too. It needs you too. Don't let it..." |
| Elena | `vo_elena_b8_02` | a warm, tired American adult woman's voice, frightened but determined | "Felix! ...Felix." |

