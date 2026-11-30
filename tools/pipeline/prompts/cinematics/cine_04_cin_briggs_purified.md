# cine_04: `cin_briggs_purified`

Beat 4, P1. Plays when Elena purifies the stunned Mr. Briggs (`briggs_purified`), before the walkie-talkie drops. Alternative to cine_05; only one plays per run. Briggs is a victim, not a villain. **2 parts, 11 s total.** Priority P1. Stitch the parts, in order, into `cin_briggs_purified.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_04_01 | The smoke lifts | I2V (+T2I) | 5 s | 4 s | 1 | T2I start frame |
| cine_04_02 | Harold again | I2V (+T2I) | 10 s | 7 s | 1 | last frame of cine_04_01 |

---

## cine_04_01: The smoke lifts (0:00-0:04)

- **Gen** 5 s, **Use** 4 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_briggs_corrupted.png` (Mr. Briggs, corrupted)
  - `img\Mr Briggs_ Haunted Creature Turnaround.png` (Mr. Briggs, corrupted)
  - `i2i\output\tpose_briggs.png` (Mr. Briggs, normal)
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_04_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Mr. Briggs corrupted by smoke (a man in his late 60s in a brown cable-knit cardigan with leather elbow patches, elongated arms and legs, pale grey skin, eyes of swirling black smoke, recognisably human and pitiable) kneeling on the dead-leaf lawn of a suburban front garden at night, wisps of black smoke leaking from his cuffs and collar, pale-gold magic light falling on him from the right edge of the frame, medium shot, cool blue moonlight and fog. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, monster, villain, snarling, jump scare
```
### [I2V] cine_04_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium shot of the smoke-corrupted Mr. Briggs kneeling on the lawn exactly as in <Picture 1>, pale-gold light from the right edge falling across him. The camera pushes in with small amplitude at slow speed. Thin ribbons of black smoke, faceless and shapeless, lift off his cuffs and collar and dissolve into the fog. His elongated arms and legs slowly shrink back to normal length and his eyes clear. Elena (S1), a warm, tired American adult woman's voice, frightened but determined, says in an off-screen voiceover, gently and softly, like talking to a frightened animal: <d>[English] Come back, Harold. Come back.</d>

overall_soundscape: A soft warm shimmer rises with the gold light while a quiet hiss of dissolving smoke fades away. Dead leaves rustle, and a long exhale comes from Briggs.

non_diegetic_music: N/A
```
### VOICE cine_04_01 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Elena | `vo_elena_b4_02` | a warm, tired American adult woman's voice, frightened but determined | "Come back, Harold. Come back." |

---

## cine_04_02: Harold again (0:04-0:11)

- **Gen** 10 s, **Use** 7 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_04_01` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_briggs.png` (Mr. Briggs, normal)
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_04_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Close-up of Mr. Briggs (a soft broad man in his late 60s with thinning grey hair and grey stubble, in a brown cable-knit cardigan with leather elbow patches and a checked flannel shirt, reading glasses on a cord, fully human) sitting dazed on the front step of his porch, his face kind, tired and confused, Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) kneeling beside him with a hand on his shoulder, the last pale-gold glow fading from her fingers, warm porch light against cool blue shadows. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, monster, villain, snarling, jump scare
```
### [I2V] cine_04_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a close-up of Mr. Briggs sitting dazed on his porch step as in <Picture 1>, fully human again, with Elena kneeling beside him. The camera pushes in with small amplitude at slow speed. Mr. Briggs (S1), a gruff, hoarse old American man's voice, says haltingly and hoarse, as if waking up, ashamed: <d>[English] The boy... Gartner's boy came running past. Crying. I think I frightened him.</d> Elena squeezes his shoulder and the last gold glow fades from her fingers.

overall_soundscape: Night fog ambience with a soft porch bulb hum and a faint owl hoot. Briggs breathes unsteadily and fabric rustles as Elena settles beside him.

non_diegetic_music: N/A
```
### VOICE cine_04_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Mr. Briggs | `vo_briggs_b4_04` | a gruff, hoarse old American man's voice | "The boy... Gartner's boy came running past. Crying. I think I frightened him." |

