# cine_13: `seq6_two_keys`

Beat 10, P3. Plays when Elena presses E on the central seal (`seal.ritual.central`, after `board_solved`). The smoke reveals the two Living Keys and Elena sees Felix asleep inside the seal's light. The smoke speaks (voice only, never a mouth). **4 parts, 32 s total.** Priority P3. Stitch the parts, in order, into `seq6_two_keys.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_13_01 | The runes ignite | I2V (+T2I) | 10 s | 8 s | 1 | T2I start frame |
| cine_13_02 | The smoke rises from the seal | I2V (+T2I) | 10 s | 9 s | 1 | last frame of cine_13_01 |
| cine_13_03 | Felix asleep in the light | I2V (+T2I) | 12 s | 11 s | 2 | T2I start frame |
| cine_13_04 | The smoke gathers | I2V (+T2I) | 5 s | 4 s | 1 | last frame of cine_13_03 |

---

## cine_13_01: The runes ignite (0:00-0:08)

- **Gen** 10 s, **Use** 8 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_13_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Wide shot of a circular stone cellar chamber, a great carved seal in the floor with dark runes just beginning to glow cold violet in the cracks, three arched doorways, Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) standing at the edge of the light, frightened but holding her ground. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, chains, cage, child in pain, smoke with limbs, demon, jump scare
```
### [I2V] cine_13_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a wide shot of the circular stone chamber exactly as in <Picture 1>. The camera orbits slowly with large amplitude at slow speed around Elena as ancient runes in the floor and walls ignite one by one with cold violet light, spreading in a ring. She holds her ground, frightened. The smoke (S1), a low, faceless, resonant voice with no visible source, says in an off-screen voiceover, slowly, soft but ominous, with a faint echo: <d>[English] Daughter of her daughter.</d> while the chamber holds only light and shadow, with no mouth or face anywhere.

overall_soundscape: A deep stone hum rises as each rune ignites with a soft crackle of light. Cold air whispers through the arches.

non_diegetic_music: N/A
```
### VOICE cine_13_01 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| The smoke | `vo_smoke_b10_01` | a low, faceless, resonant voice with no visible source | "Daughter of her daughter." |

---

## cine_13_02: The smoke rises from the seal (0:08-0:17)

- **Gen** 10 s, **Use** 9 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_13_01` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `img\The Evil Beneath_ Smoke Entity Reference Board.png` (the smoke (faceless))
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_13_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Wide shot of a circular stone chamber with glowing violet runes in the floor, thick swirling black smoke with ember sparks rising from the carved seal in the center, completely shapeless and faceless, Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) standing at the edge of the light. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, chains, cage, child in pain, smoke with limbs, demon, jump scare
```
### [I2V] cine_13_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a wide shot as in <Picture 1>. The camera pushes in with small amplitude at slow speed toward the seal as thick swirling black smoke with tiny ember sparks rises and coils through the air like slow ink in water. The smoke is completely shapeless and faceless, with no eyes, no mouth and no limbs. It leans toward Elena standing at the edge of the light, then draws back. The smoke (S1), a low, faceless, resonant voice with no visible source, says in an off-screen voiceover, slowly, ominous and calm: <d>[English] Two keys of her blood. The boy opened the door a crack.</d> while the smoke remains featureless, with no mouth.

overall_soundscape: A low rolling hum fills the chamber, with a dry rustle like paper as the smoke coils. Ember sparks tick faintly.

non_diegetic_music: N/A
```
### VOICE cine_13_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| The smoke | `vo_smoke_b10_02` | a low, faceless, resonant voice with no visible source | "Two keys of her blood. The boy opened the door a crack." |

---

## cine_13_03: Felix asleep in the light (0:17-0:28)

- **Gen** 12 s, **Use** 11 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)
  - `img\The Evil Beneath_ Smoke Entity Reference Board.png` (the smoke (faceless))

### [T2I] cine_13_03 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Inside a column of soft pale-gold light rising from a carved stone seal, Felix (an 8-year-old boy with messy light brown hair in a half-finished bedsheet ghost costume and striped pyjama trousers, floating asleep, eyes closed, peaceful and unharmed), surrounded by gentle light. Black smoke swirls slowly around the outside of the light but never touches him. Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) in the foreground, in profile, stepping forward with one hand reaching out. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, chains, cage, child in pain, smoke with limbs, demon, jump scare
```
### [I2V] cine_13_03 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a shot over Elena's shoulder as in <Picture 1>, the sleeping boy in the column of pale-gold light. The camera pushes in with small amplitude at slow speed. Black smoke swirls around the outside of the light but never touches him. Elena (S1), a warm, tired American adult woman's voice, frightened but determined, says breathless, half in relief, half in fear: <d>[English] Felix! He's asleep. He's inside the light.</d> She steps forward with one hand reaching out. The smoke (S2), a low, faceless, resonant voice with no visible source, says in an off-screen voiceover, slowly, calm and almost gentle: <d>[English] I called him with her voice. I called you with his. Every road on this street led here.</d> while the smoke remains featureless, with no mouth.

overall_soundscape: A soft warm hum comes from the golden light under a low rolling hum from the smoke. Elena's sharp breath and the faint scrape of her trainers carry over the stone.

non_diegetic_music: N/A
```
### VOICE cine_13_03 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Elena | `vo_elena_b10_01` | a warm, tired American adult woman's voice, frightened but determined | "Felix! He's asleep. He's inside the light." |
| The smoke | `vo_smoke_b10_03` | a low, faceless, resonant voice with no visible source | "I called him with her voice. I called you with his. Every road on this street led here." |

---

## cine_13_04: The smoke gathers (0:28-0:32)

- **Gen** 5 s, **Use** 4 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_13_03` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `img\The Evil Beneath_ Smoke Entity Reference Board.png` (the smoke (faceless))
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)

### [T2I] cine_13_04 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Low wide angle in a circular stone chamber, thick black smoke gathered into a towering dark mass above the glowing carved seal, leaning down over Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) and the small sleeping boy in pale-gold light, violet runes flaring. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, chains, cage, child in pain, smoke with limbs, demon, jump scare
```
### [I2V] cine_13_04 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a low wide shot exactly as in <Picture 1>. The camera holds a static shot as the thick black smoke, shapeless and faceless, towers above the seal and leans down over Elena and the sleeping boy in the pale-gold light while the violet runes flare brighter. The smoke (S1), a low, faceless, resonant voice with no visible source, says in an off-screen voiceover, low and slow, ominous: <d>[English] You will open it wide.</d> while the smoke remains featureless, with no mouth.

overall_soundscape: The deep hum swells to a peak as the runes flare with a rising shimmer. A rush of cold air moves through the chamber.

non_diegetic_music: N/A
```
### VOICE cine_13_04 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| The smoke | `vo_smoke_b10_04` | a low, faceless, resonant voice with no visible source | "You will open it wide." |

