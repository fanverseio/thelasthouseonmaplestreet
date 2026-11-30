# cine_02: `cin_home_door_felix`

Beat 1, P1. Plays when Elena opens the front door (`door.home.front`) after taking the locket. She sees Felix's spirit at the end of the path. **2 parts, 7 s total.** Priority P1. Stitch the parts, in order, into `cin_home_door_felix.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_02_01 | Elena opens the door | I2V (+T2I) | 5 s | 3 s | 1 | T2I start frame |
| cine_02_02 | Felix in the fog | I2V (+T2I) | 5 s | 4 s | 1 | last frame of cine_02_01 |

---

## cine_02_01: Elena opens the door (0:00-0:03)

- **Gen** 5 s, **Use** 3 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_02_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Over the shoulder of Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) seen from behind inside a dim hallway at night, her hand on the handle of a closed wooden front door, fog light leaking under the door, warm orange lamp from the side, cool moonlight. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, scary child, hurt child, jump scare
```
### [I2V] cine_02_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, an over-the-shoulder shot from inside the dim hallway, Elena in the dark navy knit cardigan seen from behind with her hand on the door handle as in <Picture 1>. The camera pushes in with small amplitude at slow speed as she pulls the wooden front door open. Thick low fog drifts in across the threshold, jack-o'-lanterns glow on the porch steps, the porch bulb flickers, and a garden path leads into fog toward an empty dark street. Felix (S1), a soft, bright American boy's voice, about 8 years old, says in an off-screen voiceover, faintly and far away, with a soft echo: <d>[English] Mom?</d>

overall_soundscape: The old door creaks open over a quiet night street. Wind moves through dry leaves, and a porch bulb buzzes and flickers.

non_diegetic_music: N/A
```
### VOICE cine_02_01 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Felix | `vo_felix_b1_01` | a soft, bright American boy's voice, about 8 years old | "Mom?" |

---

## cine_02_02: Felix in the fog (0:03-0:07)

- **Gen** 5 s, **Use** 4 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_02_01` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_02_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Over the shoulder of Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) standing in an open front doorway, looking down a foggy garden path. At the end of the path stands Felix (an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume with the hood pushed back, safety pins, striped pyjama trousers and sneakers, softly translucent with a cool blue-white glow, calm and sad, never scary), facing away. Jack-o'-lantern light on the porch, cool moonlight, thick fog. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, scary child, hurt child, jump scare
```
### [I2V] cine_02_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, an over-the-shoulder shot of Elena standing in the open doorway, looking down the foggy garden path toward the translucent boy Felix in the bedsheet ghost costume as in <Picture 1>. The camera pushes in with small amplitude at slow speed. Elena (S1) steps forward. Elena (S1), a warm, tired American adult woman's voice, frightened but determined, says urgently, loud and breaking: <d>[English] Felix! Stay there, I'm coming!</d> Felix turns his head a little toward her, calm and sad, never scary, then dissolves gently into the fog.

overall_soundscape: Wind moves quietly through the fog. A faint high shimmer follows Felix as he fades.

non_diegetic_music: N/A
```
### VOICE cine_02_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Elena | `vo_elena_b1_08` | a warm, tired American adult woman's voice, frightened but determined | "Felix! Stay there, I'm coming!" |

