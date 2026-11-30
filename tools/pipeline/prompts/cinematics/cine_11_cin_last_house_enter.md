# cine_11: `cin_last_house_enter`

Beat 9, P2. Plays when Elena opens the front door of the Last House (`door.grounds.last_house_front`, after `runes_done`). Leads into the interior scene. **2 parts, 10 s total.** Priority P2. Stitch the parts, in order, into `cin_last_house_enter.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_11_01 | The door | I2V (+T2I) | 5 s | 3 s | none | T2I start frame |
| cine_11_02 | The hall | I2V (+T2I) | 8 s | 7 s | 1 | last frame of cine_11_01 |

---

## cine_11_01: The door (0:00-0:03)

- **Gen** 5 s, **Use** 3 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_11_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. From behind, Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) stands on the decayed porch of a large abandoned Gothic house at night, dead leaves at her feet, the tall old wooden front door slightly ajar with warm gold light spilling through the crack across the porch boards. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, ghost figures, floating lights, jump scare
```
### [I2V] cine_11_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a shot from behind Elena on the decayed porch exactly as in <Picture 1>. The camera pushes in with small amplitude at slow speed as she pushes the tall wooden door slowly open and warm gold light spills across her and the porch boards.

overall_soundscape: A long creak of old hinges and a cold wind moving dead leaves on the porch. Elena's trainers shift on warped boards.

non_diegetic_music: N/A
```
### VOICE cine_11_01

None. Sound effects and ambience only.

---

## cine_11_02: The hall (0:03-0:10)

- **Gen** 8 s, **Use** 7 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_11_01` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)
  - `i2i\output\tpose_rosalind.png` (Rosalind Vane)
  - `img\Rosalind Vane Character Concept Board.png` (Rosalind Vane)

### [T2I] cine_11_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. A grand dusty entrance hall of a house abandoned for many years: sweeping dark wooden staircase, furniture under white dust sheets, cobwebs, old family portraits on the walls including a stern tall woman with a long silver braid in a plum dress, shafts of gold light with floating dust. Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) stepping inside, looking up. No ghosts, no lights. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, ghost figures, floating lights, jump scare
```
### [I2V] cine_11_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a wide shot of the dusty entrance hall exactly as in <Picture 1>. The camera pushes in with small amplitude at slow speed as Elena steps inside and looks up at the staircase and the family portraits, awestruck and uneasy. Elena (S1), a warm, tired American adult woman's voice, frightened but determined, says quietly, as if afraid to wake the house: <d>[English] Grandma's house. I was here once, when I was little. I don't remember this hall.</d> Only dust floats in the shafts of gold light.

overall_soundscape: Echoing silence in a large empty house, with the faint settling creak of old wood. Elena's footsteps carry softly on dusty boards.

non_diegetic_music: N/A
```
### VOICE cine_11_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Elena | `vo_elena_b9_01` | a warm, tired American adult woman's voice, frightened but determined | "Grandma's house. I was here once, when I was little. I don't remember this hall." |

