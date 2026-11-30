# cine_15: `cin_ending_keeper`

Beat 12, ending A (The Bloodline Keeper), P3. Plays after Elena confirms "Restore the seal and take Felix's place as its keeper". Alternative to cine_16; only one plays per run. Felix wakes solid and unharmed; the last shot is the only daylight scene. **3 parts, 23 s total.** Priority P3. Stitch the parts, in order, into `cin_ending_keeper.mp4`.

Format: MiniMax H3, see `FORMAT-minimax-h3.md`. Each part is one **[T2I]** start-frame prompt (image model) plus one **[I2V]** prompt (H3, image-to-video with audio). Paste the [I2V] block as is. It has no negative field: the canon limits are written into it as positive statements. Reject takes per `README.md`.

| Part | Shot | Mode | Gen | Use | Lines | Start frame |
|---|---|---|---|---|---|---|
| cine_15_01 | The transfer | I2V (+T2I) | 10 s | 7 s | 1 | T2I start frame |
| cine_15_02 | He wakes | I2V (+T2I) | 10 s | 8 s | 2 | last frame of cine_15_01 |
| cine_15_03 | Out of the house at dawn | I2V (+T2I) | 10 s | 8 s | 1 | T2I start frame |

---

## cine_15_01: The transfer (0:00-0:07)

- **Gen** 10 s, **Use** 7 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)
  - `img\The Evil Beneath_ Smoke Entity Reference Board.png` (the smoke (faceless))

### [T2I] cine_15_01 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. A circular stone chamber, warm gold light rising against cold violet shadows. Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain) kneels with both hands flat on a large glowing carved seal in the floor, gold light in the veins of her hands. Above the seal, Felix (an 8-year-old boy with messy light brown hair in a half-finished bedsheet ghost costume and striped pyjama trousers, floating asleep, eyes closed, peaceful and unharmed) in a column of soft light. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, translucent boy, ghost boy, child in pain, jump scare
```
### [I2V] cine_15_01 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium shot exactly as in <Picture 1>, Elena kneeling with both hands on the glowing seal. The camera pushes in with small amplitude at slow speed. A river of soft golden light flows from the sleeping boy down into her hands and arms. Thick black smoke, shapeless and faceless, is pressed back down into the seal and the violet runes calm to a steady glow. Elena (S1), a warm, tired American adult woman's voice, frightened but determined, says gently but strained, through tears: <d>[English] Felix. Let go of it, baby. I've got it now.</d>

overall_soundscape: A deep warm hum builds as the gold light flows, a soft rushing sound like wind through grass. The smoke hiss is pressed down into silence.

non_diegetic_music: N/A
```
### VOICE cine_15_01 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Elena | `vo_elena_end_k1` | a warm, tired American adult woman's voice, frightened but determined | "Felix. Let go of it, baby. I've got it now." |

---

## cine_15_02: He wakes (0:07-0:15)

- **Gen** 10 s, **Use** 8 s, 16:9, 720p.
- **Start frame:** use the last frame of `cine_15_01` (best take) as `<Picture 1>`. The [T2I] prompt below is the fallback if you cannot chain.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)

### [T2I] cine_15_02 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, muted teal and amber color grade, atmosphere and unease, no gore. Circular stone chamber, calm warm gold light. Felix (an 8-year-old boy with messy light brown hair and a gentle face, in a half-finished homemade bedsheet ghost costume, striped pyjama trousers and sneakers, solid, warm and real, not translucent, unharmed) resting sleepily in the arms of Elena (a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans and worn white trainers, a small silver locket on a fine chain), her eyes wet, a faint gold glow lingering in her hands. Medium close-up. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, bright daylight, coat, hard shoes, translucent boy, ghost boy, child in pain, jump scare
```
### [I2V] cine_15_02 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a medium close-up as in <Picture 1>. The golden light fades and Felix settles down out of the air, now solid and warm, fully real, unharmed. The camera pushes in with small amplitude at slow speed as he opens his eyes, sleepy and confused. Felix (S1), a soft, bright American boy's voice, about 8 years old, says sleepily, small and worried: <d>[English] Mom? It's gone heavy. Are you okay?</d> Elena lifts him into her arms and holds him tight. Elena (S2), a warm, tired American adult woman's voice, frightened but determined, says softly, smiling through tears: <d>[English] I'm okay. It's mine to hold now. Let's go home.</d>

overall_soundscape: The golden hum melts into quiet stone-room air. A slow breath and the soft rustle of cloth as she holds him.

non_diegetic_music: N/A
```
### VOICE cine_15_02 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| Felix | `vo_felix_end_k1` | a soft, bright American boy's voice, about 8 years old | "Mom? It's gone heavy. Are you okay?" |
| Elena | `vo_elena_end_k2` | a warm, tired American adult woman's voice, frightened but determined | "I'm okay. It's mine to hold now. Let's go home." |

---

## cine_15_03: Out of the house at dawn (0:15-0:23)

- **Gen** 10 s, **Use** 8 s, 16:9, 720p.
- **Start frame:** make it with the [T2I] prompt, then use it as `<Picture 1>`.
- **Reference images for the T2I** (all paths under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`):
  - `i2i\output\tpose_elena.png` (Elena identity and outfit)
  - `img\Elena Hart_ Cinematic Character Study.png` (Elena identity and outfit)
  - `i2i\output\tpose_felix.png` (Felix identity and costume)
  - `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` (Felix identity and costume)
  - `img\The Angel_ Spirit Locket Design Sheet.png` (the Angel (lights only))

### [T2I] cine_15_03 start frame

```
Unreal Engine 5 real-time cinematic still, stylized realism, Lumen global illumination, volumetric fog, soft shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing, warm sunrise color grade, bittersweet and hopeful, atmosphere and unease, no gore. Early dawn on a quiet American suburban street, pale orange and pink sunrise sky, thin low mist, old jack-o'-lanterns burnt out on porches. The tall wooden front door of a large old Gothic house stands slightly open. Single still frame, 16:9, 1280x720, no text.
```
Negative (if the image model has a field; otherwise add `Avoid:` and this text):

```
gore, blood, wounds, injury, corpse, violence against a child, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, hard shoes, translucent boy, ghost boy, child in pain, jump scare
```
### [I2V] cine_15_03 animate

```
For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.

integrated_multimodal_description: [Shot 1] Cinematic 3D CG, stylized realism, a wide shot at early dawn exactly as in <Picture 1>, pale orange sky and thin mist. The tall front door opens and Elena in the dark navy knit cardigan walks out holding the hand of Felix in the bedsheet ghost costume and striped pyjama trousers, solid and real, not translucent. They walk down the path together and the door closes behind them by itself. The camera cranes up with small amplitude at slow speed to a final wide shot of the old house, its windows dark and quiet. The Angel (S1), an androgynous, theatrical, curious American-accented voice, silky and amused, says in an off-screen voiceover, warmly, proud and a little wistful: <d>[English] The keeper walks out of her own house. Rosalind never managed that. Well done, Elena.</d> while only a few small violet and silver lights glimmer once in an upper window, with no mouth or face.

overall_soundscape: Soft birdsong at dawn and a light breeze. Two sets of footsteps on a stone path, and the old door closing softly.

non_diegetic_music: N/A
```
### VOICE cine_15_03 (also in the prompt above; kept for a separate voice pass)

| Speaker | Line id | Voice style | Text |
|---|---|---|---|
| The Angel | `vo_angel_end_k1` | an androgynous, theatrical, curious American-accented voice, silky and amused | "The keeper walks out of her own house. Rosalind never managed that. Well done, Elena." |

