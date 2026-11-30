# cine_08: `cin_watcher_purified`

Beat 6, P2. Plays when Elena purifies the stunned Watcher (`watcher_purified`), before the fence key drops. Alternative to cine_09; only one plays per run. **2 parts, 11 s total.** Priority P2. Stitch the parts, in order, into `cin_watcher_purified.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_08_01 | Freed | I2V (+T2I) | 5 s | 3 s | none | T2I start frame |
| cine_08_02 | The key | I2V (+T2I) | 10 s | 8 s | 1 | last frame of cine_08_01 |

---

## cine_08_01: Freed (0:00-0:03)

- **Gen** 5 s, **Use** 3 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_corwin_v2.png` (Mr. Corwin, the Watcher)
  - `img\Mr. Corwin Character Concept Board.png` (Mr. Corwin, the Watcher)

### [T2I] cine_08_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Mr. Corwin (a very tall thin man in his 80s with a gaunt face and long white hair combed back, in a long dark charcoal wool overcoat buttoned to the neck, heavy brass binoculars on a leather strap) kneeling on a dark foggy lawn at night, wisps of black smoke rising from his shoulders, pale-gold magic light falling on him from the left, brass binoculars hanging on his chest, medium shot. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, monster, jump scare
```
### [I2V] cine_08_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium shot of the kneeling Mr. Corwin exactly as in <Picture 1>, pale-gold light from the left on his face. The camera pushes in with small amplitude at slow speed. Black smoke, faceless and shapeless, lifts off his shoulders in a long soft ribbon and dissolves into the fog. His gaunt face softens into tired relief and the binoculars slip down on their strap.

overall_soundscape: A warm soft shimmer rises as the smoke thins into a gentle hiss. Dry leaves stir and Corwin lets out a slow shaky exhale.

non_diegetic_music: N/A
```
### VOICE cine_08_01

None. Sound effects and ambience only.

---

## cine_08_02: The key (0:03-0:11)

- **Gen** 10 s, **Use** 8 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_08_01` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_corwin_v2.png` (Mr. Corwin, the Watcher)
  - `img\Mr. Corwin Character Concept Board.png` (Mr. Corwin, the Watcher)
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_08_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Mr. Corwin (a very tall thin man in his 80s with a gaunt face and long white hair combed back, in a long dark charcoal wool overcoat buttoned to the neck, heavy brass binoculars on a leather strap) kneeling on a foggy lawn, freed and exhausted, looking up with gratitude at Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) standing in front of him, a small old brass key glinting in the grass beside his knee, warm pale-gold light on their faces. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, monster, jump scare
```
### [I2V] cine_08_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium shot of the freed Mr. Corwin kneeling before Elena as in <Picture 1>, a small old brass key glinting in the grass beside his knee. The camera pushes in with small amplitude at slow speed. Mr. Corwin (S1), a thin, dry old American man's voice, says slowly and quietly, tired and grateful: <d>[English] I was meant to watch the house. Somewhere along the way I started watching for it. The key. Go.</d> He lifts a trembling hand toward a side gate in the fence, then lowers it.

overall_soundscape: Soft wind moves through the fog and a distant porch bulb hums. The brass key clinks faintly in the grass.

non_diegetic_music: N/A
```
### VOICE cine_08_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Mr. Corwin | `vo_watcher_b6_06` | a thin, dry old American man's voice | "I was meant to watch the house. Somewhere along the way I started watching for it. The key. Go." |

