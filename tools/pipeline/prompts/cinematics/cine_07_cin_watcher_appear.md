# cine_07: `cin_watcher_appear`

Beat 6, P2. Plays when Elena places the fuse at House 66 and the porch light snaps on (`fuse_placed`), before the Watcher fight. The Watcher is a corrupted lookout, not a monster. **2 parts, 10 s total.** Priority P2. Stitch the parts, in order, into `cin_watcher_appear.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_07_01 | The porch light | I2V (+T2I) | 5 s | 4 s | 1 | T2I start frame |
| cine_07_02 | He turns | I2V (+T2I) | 8 s | 6 s | 1 | last frame of cine_07_01 |

---

## cine_07_01: The porch light (0:00-0:04)

- **Gen** 5 s, **Use** 4 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_corwin_v2.png` (Mr. Corwin, the Watcher)
  - `img\Mr. Corwin Character Concept Board.png` (Mr. Corwin, the Watcher)
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_07_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. A neglected front yard of a tall narrow Victorian house with peeling paint, a porch with a rocking chair, a pale yellow porch bulb just switched on, Mr. Corwin (a very tall thin man in his 80s with a gaunt face and long white hair combed back, in a long dark charcoal wool overcoat buttoned to the neck, heavy brass binoculars on a leather strap) seen from behind standing perfectly still on the foggy lawn facing the house, a thin curl of black smoke around his shoes, dead leaves. Static wide shot. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, monster, fangs, claws, snarling, glowing red eyes, jump scare
```
### [I2V] cine_07_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a static wide shot of the neglected yard exactly as in <Picture 1>. The porch light snaps on with a pale yellow glow and flickers. The tall thin Mr. Corwin stands perfectly still with his back to the camera, facing the house, a thin curl of black smoke wrapped around his shoes. The camera holds a static shot. Elena (S1) is heard off-screen. Elena (S1), a warm, tired American adult woman's voice, frightened but determined, says in an off-screen voiceover, in a low, tense whisper: <d>[English] Let's see you, then.</d>

overall_soundscape: A heavy fuse-box clunk and an electric buzz as the porch bulb snaps on. Dry leaves shift in a cold wind, and the rocking chair creaks once.

non_diegetic_music: N/A
```
### VOICE cine_07_01 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Elena | `vo_elena_b6_02` | a warm, tired American adult woman's voice, frightened but determined | "Let's see you, then." |

---

## cine_07_02: He turns (0:04-0:10)

- **Gen** 8 s, **Use** 6 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_07_01` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_corwin_v2.png` (Mr. Corwin, the Watcher)
  - `img\Mr. Corwin Character Concept Board.png` (Mr. Corwin, the Watcher)

### [T2I] cine_07_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Slow push-in on Mr. Corwin (a very tall thin man in his 80s with a gaunt face and long white hair combed back, in a long dark charcoal wool overcoat buttoned to the neck, heavy brass binoculars on a leather strap) standing on a foggy lawn, a pale yellow porch light behind him, faint black smoke curling at his feet, eerie and frail. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, monster, fangs, claws, snarling, glowing red eyes, jump scare
```
### [I2V] cine_07_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium shot of the tall thin Mr. Corwin on the foggy lawn as in <Picture 1>. The camera pushes in with small amplitude at slow speed. He turns his head first, then his whole body, unnaturally slowly, and looks straight at the lens with pale deep-set eyes, tilting his head. Mr. Corwin (S1), a thin, dry old American man's voice, says dryly and slowly, almost proud: <d>[English] Felix. Felix went by. Little feet, little lantern. I watched.</d> Faint black smoke curls at his feet. He is a corrupted lookout, frail and eerie, not a monster.

overall_soundscape: A cold wind moves dry leaves across the lawn, with the faint buzz of the porch bulb. His long coat rustles and his shoes drag softly on the grass.

non_diegetic_music: N/A
```
### VOICE cine_07_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Mr. Corwin | `vo_watcher_b6_01` | a thin, dry old American man's voice | "Felix. Felix went by. Little feet, little lantern. I watched." |

