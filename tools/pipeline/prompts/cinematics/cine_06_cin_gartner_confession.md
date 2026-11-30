# cine_06: `cin_gartner_confession`

Beat 5, P1. Plays when Gartner opens the shed door at No. 40, before the Comfort / Press choice. A flashback of what happened, then Gartner now. Gartner is innocent: scared and guilty-feeling, never sinister. **3 parts, 24 s total.** Priority P1. Stitch the parts, in order, into `cin_gartner_confession.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

**Before you start:** The Gartner reference images may predate the mixed-race decision. Check they show warm light-brown skin; if not, regenerate them first.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_06_01 | Flashback: down the back lane | I2V (+T2I) | 12 s | 11 s | 1 | T2I start frame |
| cine_06_02 | Flashback: the door shuts | I2V (+T2I) | 12 s | 10 s | 1 | T2I start frame |
| cine_06_03 | Gartner now | I2V (+T2I) | 5 s | 3 s | none | T2I start frame |

---

## cine_06_01: Flashback: down the back lane (0:00-0:11)

- **Gen** 12 s, **Use** 11 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_gartner.png` (Gartner identity (skin tone!))
  - `img\Gartner_ The Courageous Cardboard Knight.png` (Gartner identity (skin tone!))
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)

### [T2I] cine_06_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Flashback look, slightly desaturated with a soft vignette. A narrow foggy back lane behind old suburban houses at night, wooden fences and nettles, Gartner (a 9-year-old mixed-race boy with warm light-brown skin and short curly dark hair, in an oversized faded red hoodie, cargo shorts and muddy sneakers, a homemade cardboard sword wrapped in silver tape, a walkie-talkie in his pocket) and Felix (an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume, striped pyjama trousers and sneakers, solid, warm and real, not translucent, unharmed) walking side by side away from the camera, Felix carrying a small lantern, a tall dark old house at the far end of the lane. Small warm lantern glow. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, evil child, sinister smile, villain, jump scare
```
### [I2V] cine_06_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a flashback look, slightly desaturated, soft vignette and film grain. The two boys walk side by side away from the camera down the foggy back lane exactly as in <Picture 1>, excited like a small adventure. The camera follows behind them in a slow tracking shot. A faint shimmer hangs in the air near the walkie-talkie in Gartner's pocket. Gartner (S1), a thin, scared American boy's voice, about 9 years old, says in an off-screen voiceover, haltingly, as a sad memory: <d>[English] It said I could help, 'cause I know the way. We go down the back lane behind sixty-six. Nobody sees you there.</d> while his lips remain completely closed as the two boys keep walking.

overall_soundscape: Soft footsteps on damp ground and the rustle of nettles and a fence. A distant dog barks once, and the lantern chain creaks gently.

non_diegetic_music: N/A
```
### VOICE cine_06_01 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Gartner | `vo_gartner_b5_03` | a thin, scared American boy's voice, about 9 years old | "It said I could help, 'cause I know the way. We go down the back lane behind sixty-six. Nobody sees you there." |

---

## cine_06_02: Flashback: the door shuts (0:11-0:21)

- **Gen** 12 s, **Use** 10 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_gartner.png` (Gartner identity (skin tone!))
  - `img\Gartner_ The Courageous Cardboard Knight.png` (Gartner identity (skin tone!))
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)

### [T2I] cine_06_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Flashback look, slightly desaturated. The tall dark open front door of an old Gothic house at night in fog, faint light inside, Felix (an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume, striped pyjama trousers and sneakers, solid, warm and real, not translucent, unharmed) stepping toward the doorway with a lantern, Gartner (a 9-year-old mixed-race boy with warm light-brown skin and short curly dark hair, in an oversized faded red hoodie, cargo shorts and muddy sneakers, a homemade cardboard sword wrapped in silver tape, a walkie-talkie in his pocket) watching from the path. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, evil child, sinister smile, villain, jump scare
```
### [I2V] cine_06_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a flashback look, slightly desaturated. The tall open front door of the old Gothic house exactly as in <Picture 1>, the boy in the ghost costume stepping through the doorway and disappearing inside. The camera pushes in with small amplitude at slow speed. The heavy door swings shut by itself. Gartner runs up and bangs on it with both small fists, then backs away, frightened and crying, clutching his cardboard sword. Gartner (S1), a thin, scared American boy's voice, about 9 years old, says in an off-screen voiceover, in a shaking voice, close to tears: <d>[English] The door of the old house was open, and Felix went in, and it shut. And the voice laughed. It wasn't nice anymore.</d> while his lips remain completely closed as he backs away from the door.

overall_soundscape: The old door groans and shuts with a heavy thud, then small fists knock on wood. A faint low echo of a laugh fades into wind.

non_diegetic_music: N/A
```
### VOICE cine_06_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Gartner | `vo_gartner_b5_04` | a thin, scared American boy's voice, about 9 years old | "The door of the old house was open, and Felix went in, and it shut. And the voice laughed. It wasn't nice anymore." |

---

## cine_06_03: Gartner now (0:21-0:24)

- **Gen** 5 s, **Use** 3 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Note:** Silent on purpose: the game plays `vo_gartner_b5_05` right after this clip.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_gartner.png` (Gartner identity (skin tone!))
  - `img\Gartner_ The Courageous Cardboard Knight.png` (Gartner identity (skin tone!))

### [T2I] cine_06_03 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Full color, present day. Close-up of Gartner (a 9-year-old mixed-race boy with warm light-brown skin and short curly dark hair, in an oversized faded red hoodie, cargo shorts and muddy sneakers, a homemade cardboard sword wrapped in silver tape, a walkie-talkie in his pocket) with red puffy eyes from crying, the hood half up, holding a walkie-talkie to his chest, inside a cramped wooden garden shed lit by one weak hanging bulb, garden tools and cobwebs behind him, cool moonlight through the open door. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, evil child, sinister smile, villain, jump scare
```
### [I2V] cine_06_03 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a close-up of Gartner in the cramped shed exactly as in <Picture 1>, full color, present day. The camera pushes in with small amplitude at slow speed as he looks up toward the lens, guilty, scared and hoping to be forgiven. He sniffs and holds the walkie-talkie tighter. He does not speak.

overall_soundscape: The weak bulb buzzes in the quiet shed, with a faint wind at the door. Gartner sniffs and a small hiccup of breath follows.

non_diegetic_music: N/A
```
### VOICE cine_06_03

None. Sound effects and ambience only.

