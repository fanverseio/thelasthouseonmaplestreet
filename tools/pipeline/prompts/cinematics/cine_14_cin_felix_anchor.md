# cine_14: `cin_felix_anchor`

Beat 11, P3. Plays when Elena restores the first anchor during the final ritual. Felix's third and last spirit appearance: he encourages her and says each anchor loosens the evil's hold on him. **3 parts, 15 s total.** Priority P3. Stitch the parts, in order, into `cin_felix_anchor.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_14_01 | The first anchor | I2V (+T2I) | 5 s | 4 s | none | T2I start frame |
| cine_14_02 | Felix beside the seal | I2V (+T2I) | 8 s | 7 s | 1 | T2I start frame |
| cine_14_03 | Keep going | I2V (+T2I) | 5 s | 4 s | 1 | last frame of cine_14_02 |

---

## cine_14_01: The first anchor (0:00-0:04)

- **Gen** 5 s, **Use** 4 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `img\The Evil Beneath_ Smoke Entity Reference Board.png` (the smoke (faceless))

### [T2I] cine_14_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Inside a dark arched stone alcove, a tall carved anchor stone covered in runes beginning to glow warm gold, black smoke curling around its base, cold blue shadows. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, scary child, hurt child, jump scare
```
### [I2V] cine_14_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a shot of the tall carved anchor stone in the arched alcove exactly as in <Picture 1>. The camera pushes in with small amplitude at slow speed as the runes light up and settle into a steady warm gold glow. Thick swirling black smoke with tiny ember sparks, shapeless and faceless, thins and pulls back from the stone like a tide going out. The mood is hopeful.

overall_soundscape: A warm rising chime-like hum builds as the stone glows. The smoke hisses softly as it retreats.

non_diegetic_music: N/A
```
### VOICE cine_14_01

None. Sound effects and ambience only.

---

## cine_14_02: Felix beside the seal (0:04-0:11)

- **Gen** 8 s, **Use** 7 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_14_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Circular stone chamber, warm gold light against cold blue shadows. Felix (an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume with the hood pushed back, safety pins, striped pyjama trousers and sneakers, softly translucent with a cool blue-white glow, calm and sad, never scary), brighter and calmer than before and smiling with tired hope, stands beside a large carved seal in the floor, Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) kneeling in front of him. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, scary child, hurt child, jump scare
```
### [I2V] cine_14_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium shot as in <Picture 1>, Elena kneeling in front of the translucent boy Felix beside the seal. The camera moves softly with small amplitude at slow speed. Felix (S1), a soft, bright American boy's voice, about 8 years old, says brightly and breathlessly, with tired hope: <d>[English] Mom! It's letting go a bit. Every time you fix one, it holds me less.</d> Elena reaches for his face and her hand passes through gentle light.

overall_soundscape: A warm low hum from the gold light with a faint high shimmer around Felix. Elena draws a trembling breath.

non_diegetic_music: N/A
```
### VOICE cine_14_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Felix | `vo_felix_b11_01` | a soft, bright American boy's voice, about 8 years old | "Mom! It's letting go a bit. Every time you fix one, it holds me less." |

---

## cine_14_03: Keep going (0:11-0:15)

- **Gen** 5 s, **Use** 4 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_14_02` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)

### [T2I] cine_14_03 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Medium close-up of Felix (an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume with the hood pushed back, safety pins, striped pyjama trousers and sneakers, softly translucent with a cool blue-white glow, calm and sad, never scary) grinning in a stone chamber, one small thumb raised, warm gold light against cold blue shadows. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, scary child, hurt child, jump scare
```
### [I2V] cine_14_03 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium close-up of the translucent boy Felix exactly as in <Picture 1>. The camera pushes in with small amplitude at slow speed. Felix (S1), a soft, bright American boy's voice, about 8 years old, says warmly and proudly: <d>[English] You're doing it. You're really doing it. Keep going.</d> He grins and holds up a small thumbs-up, then fades gently into drifting sparks of warm light.

overall_soundscape: A warm shimmer rises as Felix breaks into drifting sparks, then fades into quiet stone-room ambience.

non_diegetic_music: N/A
```
### VOICE cine_14_03 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Felix | `vo_felix_b11_02` | a soft, bright American boy's voice, about 8 years old | "You're doing it. You're really doing it. Keep going." |

