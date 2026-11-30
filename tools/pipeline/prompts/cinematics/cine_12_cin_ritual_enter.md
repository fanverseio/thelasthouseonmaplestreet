# cine_12: `cin_ritual_enter`

Beat 9 to 10, P3. **First clip to cut if time or the forced-control budget runs short.** Plays when Elena opens the cellar door to the ritual chamber (`door.interior.ritual`, after `board_solved`). Silent: no dialogue. **2 parts, 6 s total.** Priority P3, cut first. Stitch the parts, in order, into `cin_ritual_enter.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_12_01 | The stair | I2V (+T2I) | 5 s | 3 s | none | T2I start frame |
| cine_12_02 | The chamber | I2V (+T2I) | 5 s | 3 s | none | last frame of cine_12_01 |

---

## cine_12_01: The stair (0:00-0:03)

- **Gen** 5 s, **Use** 3 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_12_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Low wide shot of an old cellar door open onto a long narrow stone stair going down into darkness, cold violet light pulsing from below, Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) seen from behind at the top step. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, smoke creature, demon, jump scare
```
### [I2V] cine_12_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a low wide shot exactly as in <Picture 1>. The camera pushes in with small amplitude at slow speed as the cellar door swings fully open and Elena begins to walk down the long stone stair, seen from behind. Cold violet light pulses slowly from below, calm and quiet, awe and dread.

overall_soundscape: Old hinges groan as the door swings, then slow footsteps echo down stone steps. A low deep hum pulses from below.

non_diegetic_music: N/A
```
### VOICE cine_12_01

None. Sound effects and ambience only.

---

## cine_12_02: The chamber (0:03-0:06)

- **Gen** 5 s, **Use** 3 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_12_01` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)
  - `img\The Evil Beneath_ Smoke Entity Reference Board.png` (the smoke (faceless))

### [T2I] cine_12_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Wide low angle on a circular stone ritual chamber: a great carved seal in the floor with faint runes glowing violet, three arched stone doorways around the walls, thin swirling black smoke curling above the seal, Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) small on the last step of the stair. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, smoke creature, demon, jump scare
```
### [I2V] cine_12_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a wide low-angle shot of the circular stone chamber exactly as in <Picture 1>. The camera pushes in with small amplitude at slow speed. Thin swirling black smoke with tiny ember sparks, shapeless and faceless, curls slowly in the air above the carved seal. Elena stops on the last step, small in the frame. The scene is calm and not violent.

overall_soundscape: A deep low hum swells under a hollow stone-room echo. Small stone grit trickles down a wall as the smoke curls.

non_diegetic_music: N/A
```
### VOICE cine_12_02

None. Sound effects and ambience only.

