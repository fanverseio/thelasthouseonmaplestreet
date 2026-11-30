# cine_01: `cin_angel_intro`

Beat 1, P1. Plays when Elena opens the hall drawer and takes the locket (`locket_taken`). The locket wakes the Angel and shows a memory of Rosalind. **4 prompts, 16 s total.** Stitch into `cin_angel_intro.mp4`.

**Format: MiniMax H3, one subject per shot.** Each shot is image-to-video from a start frame. H3 cannot take character reference images in image-to-video, so each character's look comes only from the start frame. You make each start frame first with **MiniMax-H3-Image (image edit)**, uploading that character's reference images. Every shot has one main subject, so each start frame only has to get one character right.

| Prompt     | Main subject  | Shot                                        | Gen | Use | Start frame made from             |
| ---------- | ------------- | ------------------------------------------- | --- | --- | --------------------------------- |
| cine_01_01 | **Elena**     | Elena in the hallway with the closed locket | 5 s | 4 s | ELENA, LOCKET                     |
| cine_01_02 | **The Angel** | Insert: the locket opens, the lights rise   | 5 s | 4 s | LOCKET, ANGEL                     |
| cine_01_03 | **Rosalind**  | The sepia memory                            | 6 s | 5 s | ROSALIND, LOCKET                  |
| cine_01_04 | **Elena**     | Elena looks up at the lights                | 4 s | 3 s | the cine_01_01 start frame, ANGEL |

## Settings for every prompt

| Setting         | Value                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------- |
| Model           | `MiniMax-H3`                                                                                      |
| Mode            | Image-to-video, first frame only                                                                  |
| Resolution      | 768P (2K only for final takes, if budget allows)                                                  |
| Duration        | the Gen value above (any whole number from 4 to 15)                                               |
| Ratio           | follows the start frame, so make every start frame 16:9 (for example 1344x768)                    |
| Audio           | **off** (`generate_audio: false`, or the sound toggle in the app). The game plays the voice lines |
| Negative prompt | H3 has no negative field. The avoid rules are written at the end of each prompt                   |

---

## cine_01_01: Elena and the closed locket (0-4 s)

**Main subject: Elena.** No lights yet; the locket is still closed.

**Step 1. Make the start frame** (MiniMax-H3-Image, image edit, 16:9)

- Upload, in this order:
  1. `i2i\output\tpose_elena.png`
  2. `img\Elena Hart_ Cinematic Character Study.png`
  3. `img\Whispering Locket Prop Sheet.png`
- Prompt:

```
Image 1 and Image 2: Elena, use her exact face, hair and outfit. Image 3: the locket, use its exact design. 16:9 cinematic still, Unreal Engine 5 real-time render, stylized realism. Medium close-up of Elena, a woman in her mid 30s with shoulder-length dark brown hair loosely tied back, tired warm brown eyes and light freckles, in an oversized dark navy blue knit cardigan over a dark green henley, standing in a dim American house hallway at night beside an open drawer in a hall table. She holds the small antique oval silver locket from Image 3, closed, in both hands and looks down at it. Warm orange lamp light from the left, cool blue moonlight from a small window behind her, volumetric haze, shallow depth of field, muted teal and amber grade. No text, no logo.
```

- Save as `asset_creation\video\frames\cine_01_01_start.png`. You will reuse it for cine_01_04.

**Step 2. Make the video** (MiniMax-H3, image-to-video)

- First frame: `cine_01_01_start.png`
- Duration: 5 s, keep 4 s.
- Voice over this part (game audio, not generated): start of `vo_angel_b1_01` "Ahh. Air. Moonlight..."
- Prompt:

```
The woman stays still and holds the closed silver locket in both hands, looking down at it. She hears a soft voice and her breath catches; her eyes widen slightly and her fingers tighten around the locket. The lamp light flickers once very gently. Very slow push-in toward her face, shallow depth of field. Keep her face, hair and dark navy cardigan exactly as in the first frame. Avoid: no lights or glow from the locket yet, no other people, no face changes, no text, no logo, no fast camera.
```

---

## cine_01_02: the locket opens, the Angel rises (4-8 s)

**Main subject: the Angel** (a cluster of lights). Elena is only her hands at the edge of the frame; no face.

**Step 1. Make the start frame** (MiniMax-H3-Image, image edit, 16:9)

- Upload, in this order:
  1. `img\Whispering Locket Prop Sheet.png`
  2. `img\The Angel_ Spirit Locket Design Sheet.png`
  3. `i2i\output\tpose_elena.png` (only for the cardigan sleeve and wedding ring)
- Prompt:

```
Image 1: the locket, use its exact design. Image 2: style of the Angel's light, but do not show any lights yet. Image 3: only the sleeve colour. 16:9 cinematic still, Unreal Engine 5 real-time render. Extreme close-up insert shot of two hands in dark navy blue knit cardigan sleeves, a thin gold wedding ring, cupping the small antique oval silver locket from Image 1, closed, filigree lit by warm lamp light, dark hallway background softly out of focus, cool blue moonlight rim. Shallow depth of field, muted teal and amber grade. No face, no text, no logo.
```

- Save as `asset_creation\video\frames\cine_01_02_start.png`.

**Step 2. Make the video** (MiniMax-H3, image-to-video)

- First frame: `cine_01_02_start.png`
- Duration: 5 s, keep 4 s.
- Voice over this part: end of `vo_angel_b1_01` "...And a hand that carries her blood. Good evening, Elena."
- Prompt:

```
The locket clicks open by itself. From inside, a cluster of about ten small floating lights rises slowly, pale violet and silver around one soft bright core, with faint light trails and gentle bloom. The lights circle the hands once in a slow orbit and the glow spreads over the fingers. The hands stay still. Very slow push-in. Avoid: the lights must have no body, no face, no wings and no human shape; no person appears in the light; no fire, no sparks, no text, no logo, no fast camera.
```

---

## cine_01_03: the memory of Rosalind (8-13 s)

**Main subject: Rosalind.** A sepia memory, like old film. No Elena.

**Step 1. Make the start frame** (MiniMax-H3-Image, image edit, 16:9)

- Upload, in this order:
  1. `i2i\output\tpose_rosalind.png`
  2. `img\Rosalind Vane Character Concept Board.png`
  3. `img\Whispering Locket Prop Sheet.png`
- Prompt:

```
Image 1 and Image 2: Rosalind Vane, use her exact face, braid and clothes. Image 3: the locket. 16:9 cinematic still, sepia old-film look with soft grain and vignette. A candle-lit stone room long ago. Rosalind, a tall straight-backed woman with a long silver braid and sharp kind grey eyes, in a deep plum wool dress with a high collar and a dark green knitted shawl, kneels on a stone floor beside a large carved circular seal. A leather journal lies closed beside her and she holds the silver locket from Image 3 against her chest. Warm candlelight, deep shadows. No text, no logo.
```

- Save as `asset_creation\video\frames\cine_01_03_start.png`.

**Step 2. Make the video** (MiniMax-H3, image-to-video)

- First frame: `cine_01_03_start.png`
- Duration: 6 s, keep 5 s.
- Voice over this part: `vo_elena_b1_07` "Who said that?" then `vo_angel_b1_02` "The locket, child. Or the thing that sleeps in it. Your grandmother called me her Angel. I never corrected her."
- Prompt:

```
Old sepia film memory with a soft flicker. The woman presses her palm flat onto the carved stone seal and the carvings glow with warm golden light that spreads outward in a ring. She closes her eyes, calm and solemn, still holding the locket to her chest. The candle flames sway. Slow sideways dolly. Keep her face, silver braid and plum dress as in the first frame. Avoid: no smoke, no other people, no modern objects, no text, no logo, no fast camera.
```

---

## cine_01_04: Elena looks up (13-16 s)

**Main subject: Elena**, the same framing as cine_01_01, now with the lights above the locket.

**Step 1. Make the start frame** (MiniMax-H3-Image, image edit, 16:9)

- Upload, in this order:
  1. `asset_creation\video\frames\cine_01_01_start.png` (the frame you made for cine_01_01)
  2. `img\The Angel_ Spirit Locket Design Sheet.png`
- Prompt:

```
Image 1: keep everything exactly the same: the woman, her face, hair, dark navy cardigan, the hallway and the lighting. Image 2: style of the lights. Change only this: the locket in her hands is now open, and a calm halo of about ten small floating violet and silver lights hovers just above it, softly lighting her face from below. She is looking up at the lights, startled. 16:9 cinematic still. No text, no logo.
```

- Save as `asset_creation\video\frames\cine_01_04_start.png`.

**Step 2. Make the video** (MiniMax-H3, image-to-video)

- First frame: `cine_01_04_start.png`
- Duration: 4 s, keep 3 s.
- Voice over this part: end of `vo_angel_b1_02`. After the clip the game plays `vo_angel_b1_03` and `vo_angel_b1_04` interactively.
- Prompt:

```
The small lights drift slowly in a calm circle above the open locket. The woman looks up at them, startled, and her lips part as if to speak, then close. Her face is lit softly from below by the violet and silver glow. Through the window behind her, fog moves slowly past the dark street. Very slow push-in. Keep her face, hair and dark navy cardigan exactly as in the first frame. Avoid: the lights must have no body, no face and no wings; no person in the lights; no speaking or lip-sync; no text, no logo, no fast camera.
```

---

## After generating

1. Trim each take to its **Use** length.
2. Stitch in order: cine_01_01, 02, 03, 04. Use straight cuts; the shots were built to cut.
3. Export `apps\client\public\assets\video\cin_angel_intro.mp4`: 16:9, 1280x720, 24 fps, H.264, no audio, under about 8 MB.
4. Reject a take if Elena's face changes between 01 and 04, if the lights look like a person or have wings, or if any text appears.
