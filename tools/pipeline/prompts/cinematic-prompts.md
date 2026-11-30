# Cinematic Prompt Pack (text-to-video and image-to-video)
> **Copy-paste prompts now live in `cinematics/`**: one file per clip, and per part (`cine_NN_MM`) one **[T2I]** start-frame prompt plus one **[I2V]** prompt in the **MiniMax H3 format** (`cinematics/FORMAT-minimax-h3.md`, `cinematics/README.md`). This file keeps the background only: triggers, budget and open questions.
>
> **Superseded by the H3 rewrite (2026-11-21):** the "[STYLE]" and "[NEGATIVE]" paste blocks, the per-clip text-to-video prompts in section 3, the "no audio, no speech" rule and the Use lengths below. H3 has no negative field and generates speech, so the voice lines are now inside each I2V prompt and the Use lengths grew (all parts now total 264 s, one playthrough 229 s, against the 180 s cap; see `cinematics/README.md`, "Forced-control budget"). Where this file and `cinematics/` disagree, `cinematics/` wins.

The Last House on Maple Street. 16 clips. Written 2026-11-21 for the video API session on 2026-11-22.
Sources: `apps/client/src/content/video/clips.ts` (6 existing clips), `apps/client/src/content/sequences/*.ts`, `.kiro/specs/the-last-house/docs/` (beat-sheet, cinematic-controller, script/act1.md, act2-3.md, playtest-plan), `.kiro/steering/canon.md`, `asset_creation/prompts/character-style-sheets.md`, and the playtest notes (first file notes 4, 7, 9, 10, 12, 13, 16, 20, 22; 1804 file notes 9, 12, 13, 16, 20, 22, 24).

How to use: for each clip, paste **[STYLE]** then the clip's **Prompt** into the prompt field, and **[NEGATIVE]** into the negative field. If the API has no negative field, add "Avoid: ..." at the end. For image-to-video, upload the clip's start frame (made with its **Start-frame prompt**) plus the reference images listed.

---

## 1. Shared header

### Format

| Setting | Value |
|---|---|
| Aspect | 16:9 |
| Resolution | 720p (1280x720) |
| Frame rate | 24 fps |
| Container | MP4 (H.264). Silent audio track is fine: the game plays voice lines itself |
| Look | Unreal Engine 5 real-time cinematic, night, moonlight, fog |

### [STYLE] (paste first in every prompt)

```
Unreal Engine 5 real-time cinematic, stylized realism, Lumen global illumination, volumetric fog, soft ray-traced shadows, filmic tonemapping, subtle film grain, shallow depth of field, anamorphic 16:9 framing. Halloween night in a quiet American suburb. Cool blue moonlight as key light, warm orange practical light from jack-o'-lanterns and porch bulbs as accents. Muted teal and amber color grade, deep shadows, slow deliberate camera. Atmosphere, suspense and unease, no gore.
```

### [NEGATIVE] (paste in every prompt)

```
gore, blood, wounds, injury, corpse, violence against a child, jump scare, a face in the smoke, eyes in the smoke, mouth in the smoke, human shape in the smoke, winged angel, angel with a body, glowing person in the locket, text, subtitles, captions, logo, watermark, cartoon, anime, cel shading, low poly, extra fingers, deformed hands, morphing faces, flicker artifacts, fast shaky camera, bright daylight (except the Keeper ending dawn)
```

### Character lock lines (copy into any prompt that shows the character)

| Character | Lock line |
|---|---|
| Elena | `Elena, a woman in her mid 30s, shoulder-length dark brown hair loosely tied back, tired warm brown eyes, light freckles, oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans, worn white trainers, thin gold wedding ring, a small silver oval locket on a fine chain` |
| Felix (spirit) | `Felix, an 8-year-old boy, messy light brown hair, gentle face, half-finished homemade bedsheet ghost costume with the hood pushed back, safety pins, striped pyjama trousers, sneakers, softly translucent with a cool blue-white glow, calm and safe, never scary` |
| Gartner | `Gartner, a 9-year-old mixed-race boy with warm light-brown skin, short curly dark hair, red puffy eyes, oversized faded red hoodie, cargo shorts, muddy sneakers, a homemade cardboard sword wrapped in silver tape, a walkie-talkie in his hoodie pocket` |
| Mr. Briggs | `Mr. Briggs, a soft broad man in his late 60s, thinning grey hair, grey stubble, brown cable-knit cardigan with leather elbow patches, checked flannel shirt, reading glasses on a cord` |
| Briggs, corrupted | `the same Mr. Briggs, elongated arms and legs, pale grey skin, eyes of swirling black smoke, thin black smoke leaking from his cuffs and collar, still recognisably human and pitiable` |
| The Watcher (Mr. Corwin) | `Mr. Corwin, a very tall thin man in his 80s, gaunt face, long white hair combed back, long dark charcoal wool overcoat buttoned to the neck, heavy brass binoculars on a leather strap, faint black smoke at his feet` |
| Rosalind | `Rosalind Vane, a tall straight-backed woman, long silver braid, sharp kind grey eyes, deep plum wool dress with a high collar, dark green knitted shawl, silver locket at her chest` |
| The Angel | `a cluster of 7 to 12 small floating lights orbiting a soft bright core, with faint light trails and gentle bloom. No body, no face, no wings, no human shape` |
| The Smoke | `thick swirling black smoke, shapeless and faceless, with tiny ember sparks deep inside, no eyes, no mouth, no limbs, never a human shape` |

### Canon safety rules (every clip)

1. No gore, no blood, no visible injury, ever.
2. Felix is never harmed on screen. As a spirit he is soft and sad. In the endings he is solid, awake, unharmed.
3. The Smoke is faceless and shapeless at all times. Its voice is audio only.
4. The Angel is only lights (a cluster in the locket). Never a person, never winged.
5. Gartner is innocent: scared and guilty-feeling, never sinister. Mr. Briggs and the Watcher are victims, not villains.
6. Elena always wears the dark navy cardigan and white trainers (not a coat, not hard shoes).
7. Elena's magic is pale-gold light from her own hands and veins (her bloodline), never from the Angel.
8. American English in any spoken line.

> Note: `clips.ts` prompts say Elena wears "a dark coat". Canon says a dark navy cardigan. The prompts below use the cardigan. `clips.ts` is not edited by this task; update it later if you want it to match.

---

## 2. Production order

Lengths: **Gen** = what to generate (trim later). **Rec** = recommended final length that fits the 180 s cap (section 4). Priority P1 = demo-critical (beats 1-5), P2 = main path, P3 = late game.

| Order | Clip id | Plays where | Beat | Gen s | Rec s | Pri | Reference images |
|---|---|---|---|---|---|---|---|
| 1 | `cin_angel_intro` | After the drawer opens, locket wakes the Angel | 1 | 16 | 16 | P1 | `img/Whispering Locket Prop Sheet.png`, `img/The Angel_ Spirit Locket Design Sheet.png`, `i2i/output/tpose_elena.png`, `i2i/output/tpose_rosalind.png` |
| 2 | `cin_home_door_felix` | Front door of the house, after `locket_taken` (note 4) | 1 | 8 | 6 | P1 | `tpose_elena.png`, `tpose_felix.png` |
| 3 | `seq2_felix_streetlight` | Intersection streetlight | 3 | 20 | 20 | P1 | `tpose_elena.png`, `tpose_felix.png` |
| 4 | `cin_briggs_purified` | Right after Briggs is purified (notes 7, 24) | 4 | 8 | 6 | P1 | `tpose_briggs.png`, `tpose_briggs_corrupted.png`, `tpose_elena.png` |
| 5 | `cin_briggs_destroyed` | Right after Briggs is destroyed (notes 7, 24) | 4 | 8 | 6 | P1 | `tpose_briggs_corrupted.png`, `tpose_elena.png`, `img/The Evil Beneath_ Smoke Entity Reference Board.png` |
| 6 | `cin_gartner_confession` | Shed door opens, before the dialogue choice (note 9) | 5 | 16 | 14 | P1 | `tpose_gartner.png`, `tpose_felix.png`, `tpose_elena.png` |
| 7 | `cin_watcher_appear` | Fuse placed, porch light on, the Watcher appears (note 12) | 6 | 8 | 6 | P2 | `tpose_corwin_v2.png`, `tpose_elena.png` |
| 8 | `cin_watcher_purified` | Watcher purified, before he drops the key (note 13) | 6 | 8 | 6 | P2 | `tpose_corwin_v2.png`, `tpose_elena.png` |
| 9 | `cin_watcher_destroyed` | Watcher destroyed, before the key drops (note 13) | 6 | 8 | 6 | P2 | `tpose_corwin_v2.png`, `tpose_elena.png` |
| 10 | `seq5_felix_mirror` (now the painting) | E on Rosalind's painting in the outbuilding (notes 16, 18) | 8 | 25 | 20 | P2 | `textures/painting_rosalind_family.jpg`, `tpose_rosalind.png`, `tpose_felix.png`, `tpose_elena.png` |
| 11 | `cin_last_house_enter` | Door of the Last House opens, first step in (note 20) | 9 | 10 | 6 | P2 | `tpose_elena.png`, `tpose_rosalind.png` |
| 12 | `cin_ritual_enter` | Opening the ritual chamber door (note 22) | 9-10 | 10 | 6 | P3 (cut first) | `tpose_elena.png`, `img/The Evil Beneath_ Smoke Entity Reference Board.png` |
| 13 | `seq6_two_keys` | E on the central seal | 10 | 40 | 30 | P3 | `tpose_elena.png`, `tpose_felix.png`, smoke board |
| 14 | `cin_felix_anchor` | First anchor restored | 11 | 15 | 12 | P3 | `tpose_elena.png`, `tpose_felix.png`, smoke board |
| 15 | `cin_ending_keeper` | Ending A | 12 | 25 | 20 | P3 | `tpose_elena.png`, `tpose_felix.png`, smoke board |
| 16 | `cin_ending_broken` | Ending B | 12 | 25 | 20 | P3 | `tpose_elena.png`, `tpose_felix.png`, smoke board |

Reference image paths are under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\` (`i2i/output/` for T-poses, `img/` for sheets) except the painting, which is `apps/client/public/assets/textures/painting_rosalind_family.jpg`. Also available: `i2i/output/tpose_briggs_corrupted.png`, `tpose_corwin.png`, `pose_fox.png`, `pose_hound.png`, `pose_cat.png`, and the clue art in `clues/` (for example `clue_drawing_felix.png`).

Pairs that never both play in one run: Briggs (purified or destroyed), Watcher (purified or destroyed), Ending (keeper or broken). If you are short on time, make the "purified" and "keeper" variants first (the good path).

---

## 3. Clip sections

Every clip: voice lines are added by the game, not drawn. Do not ask the API for speech or lip-sync. Characters may move their mouths softly at most; keep mouths closed or turned away when possible.

---

### 3.1 `cin_angel_intro` (NEW, beat 1, P1)

- **Trigger:** `locket_taken` (Elena opens the hall drawer and the locket comes out). Replaces the lines-only `angel_intro` sequence (`beat1.ts`, `kind: cinematic`). Covers note 10 (who Rosalind is).
- **Length:** generate 16 s (author's earlier plan was about 25 s; see budget).
- **Shot list:**
  1. 0-5 s. Close on Elena's hands in the dim hallway holding the silver locket. It opens itself. Soft light cluster rises out and orbits her hand. Slow push-in.
  2. 5-12 s. The lights spread across the wall and become a sepia memory: Rosalind, silver braid, plum dress, in a candle-lit room closing a leather journal and holding the locket, then pressing her palm to a glowing floor seal. Slow dolly, film-flicker look.
  3. 12-16 s. Back to the hallway. The lights settle into a calm halo above the locket and Elena looks up, startled. Through the window behind her, the street is dark and foggy.
- **Prompt:**

```
[STYLE] A dim American house hallway at night, warm orange lamp from the side, cool moonlight through a small window. Close on the hands of Elena, a woman in a dark navy blue knit cardigan with a thin gold wedding ring, holding a small antique oval silver locket with Art Nouveau filigree. The locket clicks open by itself. A cluster of about ten small floating lights with soft bloom rises out and orbits her hand, pale violet and silver, no body, no face, no wings. The lights spread over the wall and turn into a sepia, flickering memory like an old film: Rosalind, a tall woman with a long silver braid, plum wool dress and green shawl, closes a leather journal, holds the same locket, and presses her palm to a glowing seal in a stone floor, warm candlelight. The memory fades back to the hallway. The lights settle into a calm halo above the locket. Elena looks up, startled, her face lit from below. Slow push-in, then slow dolly sideways, shallow depth of field.
```

- **Reference images:** `img/Whispering Locket Prop Sheet.png`, `img/The Angel_ Spirit Locket Design Sheet.png` (neutral violet variant), `i2i/output/tpose_rosalind.png`, `i2i/output/tpose_elena.png`.
- **Voice over it:** `vo_angel_b1_01` "Ahh. Air. Moonlight. And a hand that carries her blood. Good evening, Elena." / `vo_elena_b1_07` "Who said that?" / `vo_angel_b1_02` "The locket, child. Or the thing that sleeps in it. Your grandmother called me her Angel. I never corrected her." Suggest the memory (shot 2) plays under `vo_angel_b1_02`. Keep `vo_angel_b1_03` and `vo_angel_b1_04` in the game as the interactive part after the clip (they run about 11 s).
- **After the clip:** sets `angel_awake` (as `angel_intro` does today). The hint text for T appears. Needs `control` changed from `full` to `locked` and a `video` step in code (not done here).
- **Start-frame prompt (image-to-video):**

```
[STYLE] Close-up of a woman's hands in a dark navy blue knit cardigan sleeve, holding a small antique silver oval locket, closed, in a dim hallway at night, warm lamp light from the left, blue moonlight from a window, shallow depth of field, 16:9.
```

---

### 3.2 `cin_home_door_felix` (NEW, beat 1, P1, note 4)

- **Trigger:** interacting with `door.home.front` when `locket_taken` is set, before leaving. Moves "Felix's Mom?" (removed from `angel_intro`, see the `TODO(cine)` in `beat1.ts`) to the front door.
- **Length:** generate 8 s, use 6 s.
- **Shot list:**
  1. 0-3 s. Elena opens the front door. Fog drifts in. Over her shoulder, the street, porch light flickering.
  2. 3-6 s. At the end of the path under the fog, a small translucent figure in a bedsheet ghost costume stands facing away from her, faint blue glow. He turns his head slightly and then fades into the fog.
  3. 6-8 s. Close on Elena, breath visible, determined. (Cut at 6 s.)
- **Prompt:**

```
[STYLE] The front door of a suburban house on Halloween night. A woman in a dark navy blue knit cardigan and white trainers opens the door; thick low fog drifts in, jack-o'-lanterns glow on the porch, the porch bulb flickers. Over her shoulder: at the end of the garden path stands a small translucent boy of eight in a half-finished bedsheet ghost costume with the hood pushed back, softly glowing blue-white, calm and sad, facing away. He turns his head a little toward her, then dissolves gently into the fog. Close on the woman's worried, determined face. Slow handheld push, shallow depth of field.
```

- **Reference images:** `tpose_elena.png`, `tpose_felix.png`.
- **Voice over it:** `vo_felix_b1_01` "Mom?" (distant, from the street) / `vo_elena_b1_08` "Felix! Stay there, I'm coming!"
- **After the clip:** sets `home_done` (the door opens, `cp_street`). Note: `vo_elena_b1_08` already exists in the script; it was removed from `angel_intro`.
- **Start-frame prompt:**

```
[STYLE] A closed wooden front door seen from inside a dim hallway, a woman in a dark navy blue cardigan from behind with her hand on the handle, fog light leaking under the door, 16:9.
```

---

### 3.3 `seq2_felix_streetlight` (EXISTING, beat 3, P1)

- **Trigger:** enter `trg.street.streetlight`. Requires `seq1_done`.
- **Length:** 20 s (declared max 25 s).
- **Shot list:**
  1. 0-5 s. Wide: empty foggy street, one old streetlight flickering, then steadying to a pale warm glow. Elena runs into frame from the left and stops short.
  2. 5-14 s. Medium two-shot, slow push-in: translucent Felix beneath the light, soft and sad, feet not touching the ground. Elena reaches out. He lifts one small hand and points down the street toward a dark house with a yard (No. 31).
  3. 14-20 s. He fades into the fog. The bulb bursts into harmless sparks. Close on Elena looking at her hands, which glow with soft pale-gold light.
- **Prompt:** (replaces the `clips.ts` text: coat changed to cardigan, hands light made gold per character sheet)

```
[STYLE] An empty suburban street on Halloween night, thick low fog, one old streetlight flickering and then steadying to a pale warm glow. Beneath it stands the translucent spirit of an eight-year-old boy in a half-finished homemade bedsheet ghost costume, hood pushed back, soft and sad, faintly glowing blue-white, feet not touching the ground. A woman in a dark navy blue knit cardigan and white trainers, a silver locket on a chain, runs toward him with her arms out and stops short. The boy looks at her gently, lifts one small hand and points down the street toward a darkened house with a yard. He fades into the fog. The streetlight bulb bursts into harmless sparks. The woman looks down at her hands, which glow with soft pale-gold light. Slow handheld camera, shallow depth of field.
```

- **Reference images:** `tpose_elena.png`, `tpose_felix.png`.
- **Voice over it:** `vo_felix_b3_01` "Mom. You came." / `vo_elena_b3_01` "Felix! Baby, come here, come here..." / `vo_felix_b3_02` "I can't. I'm not really here. It's counting, Mom. Don't let it count to two." / `vo_felix_b3_03` "Mr. Briggs' yard. It's inside him now. Please be careful."
- **After the clip:** sets `seq2_done`, `spell_bolt`. Opens `gate.street.veil_garden`. CP `cp_intersection`. Then `vo_elena_b3_02` "My hands... what's happening to my hands?" plays in the game.
- **Start-frame prompt:**

```
[STYLE] A foggy empty suburban street at night, one old streetlight with a weak flickering bulb, a woman in a dark navy blue cardigan seen from behind running toward it, jack-o'-lanterns far back on porches, 16:9 wide shot.
```

---

### 3.4 `cin_briggs_purified` (NEW, beat 4, P1, notes 7 and 24)

- **Trigger:** `briggs_purified` set (after the Purify channel). Plays before the walkie drops.
- **Length:** generate 8 s, use 6 s.
- **Shot list:**
  1. 0-3 s. Medium: the smoke lifts off the kneeling, stunned Briggs in slow ribbons, drifting upward into the fog. His limbs return to normal. Pale-gold light from Elena's hand.
  2. 3-6 s. Close: Briggs's real, kind, confused face, sitting dazed on his porch step. Elena kneels beside him.
- **Prompt:**

```
[STYLE] A garden at night in front of a suburban house. A broad older man in a brown cable-knit cardigan with elbow patches kneels, his arms and legs slowly shrinking back to normal length. Thin ribbons of black smoke lift off him and rise into the fog, faceless and shapeless, dissolving. Pale-gold light from a woman's glowing hand, out of frame, falls across him. He sits down dazed on his porch step, a kind, tired, confused face with reading glasses on a cord. A woman in a dark navy blue cardigan kneels beside him. Gentle slow push-in, warm gold light against cool blue shadows, mercy and relief.
```

- **Reference images:** `tpose_briggs.png`, `tpose_briggs_corrupted.png`, `tpose_elena.png`.
- **Voice over it:** `vo_elena_b4_02` "Come back, Harold. Come back." (during the light) / `vo_briggs_b4_04` "The boy... Gartner's boy came running past. Crying. I think I frightened him."
- **After the clip:** game continues; `walkie_found` is set when she takes the walkie (`seq3_done`).
- **Start-frame prompt:**

```
[STYLE] A tall thin figure of a man in a brown cardigan kneeling in a foggy suburban garden at night, wisps of black smoke leaking from his cuffs, pale-gold light from the right edge, 16:9 medium shot.
```

---

### 3.5 `cin_briggs_destroyed` (NEW, beat 4, P1, notes 7 and 24)

- **Trigger:** `briggs_destroyed` set (after the charged Bolt). Alternative to 3.4.
- **Length:** generate 8 s, use 6 s.
- **Shot list:**
  1. 0-3 s. A bright bolt of pale-gold light hits the stunned figure. His shape comes apart into black smoke that rolls up and away over the roofs.
  2. 3-6 s. Low shot: only his brown cardigan, empty, lies on the grass. Elena stands over it, shaken, lowering her glowing hand.
- **Prompt:**

```
[STYLE] A garden at night in front of a suburban house. A tall thin smoke-corrupted figure in a brown cardigan is struck by a soft bolt of pale-gold light. He comes apart into thick black smoke, faceless and shapeless, which rolls up and away over the rooftops into the fog. No pain, no injury, no blood, only smoke dispersing. Low angle: a brown cable-knit cardigan with elbow patches lies empty and crumpled on the grass. A woman in a dark navy blue cardigan stands over it, shaken and sorry, slowly lowering her hand that still glows pale gold. Slow camera, cold blue light, quiet sadness.
```

- **Reference images:** `tpose_briggs_corrupted.png`, `tpose_elena.png`, smoke board.
- **Voice over it:** `vo_elena_b4_03` "I'm sorry. I'm so sorry."
- **After the clip:** as 3.4 (the walkie drops from the smoke).
- **Start-frame prompt:**

```
[STYLE] A tall thin figure in a brown cardigan standing stunned in a foggy garden at night, black smoke around its collar and cuffs, a woman in a dark navy cardigan with a glowing pale-gold hand in the foreground, 16:9.
```

---

### 3.6 `cin_gartner_confession` (NEW, beat 5, P1, note 9)

- **Trigger:** interacting with `door.hideout.shed` (after the knock and `vo_gartner_b5_01`, `vo_elena_b5_02` in game). Plays before the Comfort / Press choice.
- **Length:** generate 16 s, use 14 s.
- **Shot list:**
  1. 0-6 s. Flashback look (slightly desaturated, soft vignette): two small figures, Gartner in a red hoodie with a cardboard sword and Felix in a bedsheet ghost costume, walk down a narrow foggy back lane with a small lantern, giggling silently. A faint voice-like shimmer in the air from a walkie-talkie (no visible source).
  2. 6-12 s. They reach the old Last House gate. Felix steps through the open door. The door swings shut by itself. Gartner bangs on it with both small fists, no sound, then backs away.
  3. 12-16 s. Cut back to the present: close on Gartner in the shed, red-eyed, holding the walkie, ashamed.
- **Prompt:**

```
[STYLE] Flashback look, slightly desaturated with a soft vignette. A narrow foggy back lane behind old houses at night. Two small boys walk side by side: one is nine, mixed-race, in an oversized faded red hoodie holding a homemade cardboard sword wrapped in silver tape and a walkie-talkie; the other is eight, in a half-finished bedsheet ghost costume carrying a small lantern. They reach the open front door of a tall dark old house. The smaller boy walks in. The heavy door swings shut by itself. The nine-year-old runs up and bangs on it with both fists, then backs away, frightened and crying. Cut to the present: close on the same boy in a cramped garden shed lit by one weak bulb, red puffy eyes, holding the walkie-talkie to his chest, guilty and scared. Slow dolly in, soft handheld.
```

- **Reference images:** `tpose_gartner.png`, `tpose_felix.png`, `img/Gartner_ The Courageous Cardboard Knight.png`.
- **Voice over it:** `vo_gartner_b5_03` "It said I could help, 'cause I know the way. We go down the back lane behind sixty-six. Nobody sees you there." / `vo_gartner_b5_04` "The door of the old house was open, and Felix went in, and it shut. And the voice laughed. It wasn't nice anymore." Keep `vo_gartner_b5_02` before and `vo_gartner_b5_05` after (in game).
- **After the clip:** the game shows the Comfort / Press prompt (`gartner_choice`), then `seq4_done` as today. Gartner is shown as innocent: never smiling at the door, never a villain.
- **Start-frame prompt:**

```
[STYLE] Flashback, a narrow foggy back lane at night, two small boys from behind, one in a faded red hoodie holding a cardboard sword, one in a bedsheet ghost costume holding a small lantern, tall dark old house at the end of the lane, 16:9 wide.
```

---

### 3.7 `cin_watcher_appear` (NEW, beat 6, P2, note 12)

- **Trigger:** `fuse_placed` (porch light snaps on). Before `watcher_started` and the fight.
- **Length:** generate 8 s, use 6 s.
- **Shot list:**
  1. 0-3 s. House 66 porch light snaps on. Wide: a tall thin man in a long charcoal coat stands in the yard facing the house, his back to us, brass binoculars round his neck.
  2. 3-6 s. Slow push-in. He turns his head first, then his body, to face the viewer. Smoke curls at his shoes. His pale deep-set eyes find Elena. He is still, eerie and frail, not monstrous.
- **Prompt:**

```
[STYLE] A neglected suburban front yard at night. A porch light snaps on with a buzz and a pale yellow glow. In the yard stands a very tall, thin old man with long white hair, a gaunt face, a long dark charcoal wool overcoat buttoned to the neck and heavy brass binoculars on a leather strap, standing still with his back to us, facing the house. A thin curl of black smoke wraps his shoes. Slow push-in. He turns his head first, then his whole body, and looks straight toward the camera with pale deep-set eyes, tilting his head. Eerie, frail, a corrupted lookout, not a monster. Cold light, deep shadows, dead leaves on the lawn.
```

- **Reference images:** `tpose_corwin_v2.png`, `img/Mr. Corwin Character Concept Board.png`.
- **Voice over it:** `vo_elena_b6_02` "Let's see you, then." (at the start, when she places the fuse) / `vo_watcher_b6_01` "Felix. Felix went by. Little feet, little lantern. I watched."
- **After the clip:** sets `watcher_started`; encounter `enc_watcher` begins. CP `cp_watcher` (already written at `fuse_placed`).
- **Start-frame prompt:**

```
[STYLE] A suburban front yard at night, a very tall thin man in a long charcoal overcoat seen from behind facing a dark house, the porch light just turned on, fog on the lawn, brass binoculars on a strap at his chest, 16:9 wide.
```

---

### 3.8 `cin_watcher_purified` (NEW, beat 6, P2, note 13)

- **Trigger:** `watcher_purified` set. Plays before `pickup.house66.fence_key` drops.
- **Length:** generate 8 s, use 6 s.
- **Shot list:**
  1. 0-3 s. Kneeling Watcher. The smoke leaves his coat in a long soft ribbon. His face softens; the binoculars slip down on their strap.
  2. 3-6 s. He looks at Elena, tired and freed, lifts one hand toward the gate, then lowers it. A small brass key glints in the grass beside him.
- **Prompt:**

```
[STYLE] A neglected suburban front yard at night. A very tall thin old man in a long charcoal coat with long white hair kneels on the lawn, brass binoculars hanging from his neck. Black smoke lifts off him in a long soft ribbon and dissolves into the fog. His gaunt face softens into tired relief and gratitude. He looks up at a woman in a dark navy cardigan standing in front of him, lifts a trembling hand toward a side gate, then lowers it. A small old brass key glints in the grass beside him. Warm pale-gold light on his face, cool blue shadows around. Gentle slow push-in, mercy.
```

- **Reference images:** `tpose_corwin_v2.png`, `tpose_elena.png`.
- **Voice over it:** `vo_watcher_b6_06` "I was meant to watch the house. Somewhere along the way I started watching for it. The key. Go." (lore line still pending the author's approval, see Questions).
- **After the clip:** `pickup.house66.fence_key` appears; player takes it (`fence_key_taken`), then `lane_open`.
- **Start-frame prompt:**

```
[STYLE] A very tall thin old man in a long charcoal coat kneeling on a dark lawn at night, wisps of black smoke rising from his shoulders, pale-gold light from the left, 16:9 medium shot.
```

---

### 3.9 `cin_watcher_destroyed` (NEW, beat 6, P2, note 13)

- **Trigger:** `watcher_destroyed` set. Alternative to 3.8.
- **Length:** generate 8 s, use 6 s.
- **Shot list:**
  1. 0-3 s. Bright pale-gold bolt. The Watcher's figure gives way to smoke which streams away across the yard and up into the sky, leaving his empty coat folded on the grass.
  2. 3-6 s. Low: the brass binoculars and a small brass key lie on the coat. Elena's shadow falls over them.
- **Prompt:**

```
[STYLE] A neglected suburban front yard at night. A very tall thin old man in a long charcoal coat is struck by a soft bolt of pale-gold light and gives way to black smoke, faceless and shapeless, which streams across the yard and up into the night sky. No pain, no injury, no blood. Low angle: his empty charcoal overcoat lies folded on the grass with the heavy brass binoculars and a small old brass key on top. The shadow of a woman falls across them. Cold blue light, quiet and sorrowful, slow camera.
```

- **Reference images:** `tpose_corwin_v2.png`, `tpose_elena.png`.
- **Voice over it:** `vo_elena_b6_03` "Rest now."
- **After the clip:** same as 3.8.
- **Start-frame prompt:**

```
[STYLE] A very tall thin old man in a long charcoal coat standing stunned and still on a dark lawn at night, black smoke around his shoes, a woman's glowing pale-gold hand entering the frame from the right, 16:9.
```

---

### 3.10 `seq5_felix_mirror` (EXISTING id, REWRITTEN for the painting, beat 8, P2, notes 16 and 18)

- **Trigger:** E on `clue.grounds.painting` (the mirror was removed; the painting hangs where it was). Requires `padlock_open`. The id stays `seq5_felix_mirror`.
- **Length:** generate 25 s, use 20 s (declared max 30 s).
- **Shot list:**
  1. 0-6 s. Wide from the doorway: the dusty outbuilding, rune-marked walls faintly visible, a large gilded painting of Rosalind holding a baby on the far wall. Elena walks up to it and stops, small in frame.
  2. 6-16 s. Medium over her shoulder, slow push-in: the painted baby's colors seem to move; the painted background shifts to this same room. Felix, translucent, steps out of the painting's shadow beside the frame, worried, whispering. Rosalind's painted face turns very slightly sad.
  3. 16-25 s. Close on the canvas: a hairline crack of cold light runs across the painting. Felix fades. Pale smoke wisps drift once across the glass. Elena reaches out and her hand stops short of the frame.
- **Prompt:**

```
[STYLE] A dim old stone outbuilding at night, dust in the air, faint carved runes barely visible on the walls, cold blue light from a high window. A large ornate gilded frame holds an oil painting of a tall woman with a long silver braid in a plum wool dress holding a baby, the same room painted behind them with glowing sigils on the walls. A woman in a dark navy blue knit cardigan and white trainers, a silver locket on a chain, walks up to the painting and stops, seen from behind her shoulder. Slow push-in. The painted colors seem to breathe. A translucent eight-year-old boy in a half-finished bedsheet ghost costume steps softly out of the shadow beside the frame, faintly glowing blue-white, worried and ashamed, whispering to her. The painted woman's face turns very slightly sad. A hairline crack of cold light runs across the painting. Faceless, shapeless pale wisps of smoke drift once across the frame. The boy fades. The woman's hand reaches out and stops short. Restrained, quiet, cold blue and old gold.
```

- **Reference images:** `apps/client/public/assets/textures/painting_rosalind_family.jpg` (use it as the painting), `tpose_rosalind.png`, `tpose_felix.png`, `tpose_elena.png`.
- **Voice over it:** `vo_elena_b8_01` "That's not right. My reflection's slow." (needs a rewrite for the painting, see Questions) / `vo_felix_b8_01` "Mom. Behind you. No, don't turn around. I'm only in here." (needs a rewrite, same reason) / `vo_felix_b8_02` "It's cracked. Great-grandma's lock. I made it crack. I didn't mean to, I was only playing with the light." / `vo_felix_b8_03` "It wants you too. It needs you too. Don't let it..." / `vo_elena_b8_02` "Felix! ...Felix."
- **After the clip:** sets `seq5_done`. The hidden runes can then be woken with Purify (`runes_done` opens `door.grounds.last_house_front`).
- **Start-frame prompt:**

```
[STYLE] The interior of a dim old stone outbuilding at night, a large gilded framed oil painting of a woman with a silver braid holding a baby on the far wall, a woman in a dark navy cardigan seen from behind in the foreground, dust in cold blue window light, 16:9 wide.
```

---

### 3.11 `cin_last_house_enter` (NEW, beat 9, P2, note 20)

- **Trigger:** interacting with `door.grounds.last_house_front` after `runes_done` (the door is ajar and glowing). Replaces `vo_elena_b9_01` playing as a plain line. Loads the `last_house` scene.
- **Length:** generate 10 s, use 6 s.
- **Shot list:**
  1. 0-3 s. From behind Elena: the tall front door, ajar, warm gold light spilling through the crack across her face and the porch. She pushes it open.
  2. 3-6 s. Reveal of a grand, dusty entrance hall: a cracked staircase, covered furniture, family portraits in sheets. The light cluster is not here: only dust floating in the gold light. She steps inside, looking up.
- **Prompt:**

```
[STYLE] A tall old wooden front door of a large abandoned house at night, slightly ajar, warm gold light spilling through the crack across a woman's face and a decayed porch with dead leaves. The woman, in a dark navy blue knit cardigan and white trainers, a silver locket on a chain, pushes the door open slowly. Reveal: a grand dusty entrance hall with a sweeping dark wooden staircase, furniture under white sheets, old family portraits, dust floating in shafts of gold light, cobwebs, a strong sense of an old family home abandoned for many years. She steps inside and looks up, awestruck and uneasy. Slow dolly-in from behind, warm gold against cold blue, mystery.
```

- **Reference images:** `tpose_elena.png`, `tpose_rosalind.png` (for the portraits).
- **Voice over it:** `vo_elena_b9_01` "Grandma's house. I was here once, when I was little. I don't remember this hall."
- **After the clip:** scene `last_house` loads, spawn `spawn.interior.entry`, CP `cp_interior`.
- **Start-frame prompt:**

```
[STYLE] A woman in a dark navy blue cardigan seen from behind standing at the porch of a large abandoned old house at night, the tall front door ajar with warm gold light spilling out, dead leaves on the porch, 16:9.
```

---

### 3.12 `cin_ritual_enter` (NEW, beat 9 to 10, P3 and the first to cut, note 22)

- **Trigger:** opening `door.interior.ritual` (after `board_solved`), or entering the ritual chamber. Before `seal.ritual.central` can be used.
- **Length:** generate 10 s, use 6 s.
- **Shot list:**
  1. 0-3 s. Low, wide: the cellar door opens onto a long stone stair. Cold violet light pulses from below.
  2. 3-6 s. Reveal of the ritual chamber: a circular stone room, a great carved seal in the floor with three arched anchor doorways, thin black smoke curling slowly in the air above the seal. Elena stops at the bottom step.
- **Prompt:**

```
[STYLE] A cellar door opens onto a long narrow stone stair going down, cold violet light pulsing from below. A woman in a dark navy blue knit cardigan and white trainers walks slowly down, seen from behind. Reveal of a circular stone ritual chamber with a great carved seal in the floor, faint runes glowing violet, three arched doorways around the walls, thin black smoke, shapeless and faceless, curling slowly in the air above the seal. She stops on the last step. Wide low angle, slow dolly forward, dark palette with violet accents, awe and dread, calm not violent.
```

- **Reference images:** `tpose_elena.png`, `img/The Evil Beneath_ Smoke Entity Reference Board.png`.
- **Voice over it:** none. The Angel is blocked here. Optional ambience only. (If wanted: Elena breath only, no line.)
- **After the clip:** player may interact with the seal (`seq6_two_keys`).
- **Start-frame prompt:**

```
[STYLE] A long narrow stone stairway going down into darkness, cold violet light at the bottom, a woman in a dark navy cardigan seen from behind at the top step, 16:9.
```

---

### 3.13 `seq6_two_keys` (EXISTING, beat 10, P3)

- **Trigger:** E on `seal.ritual.central` (state: reveal). Requires `board_solved`.
- **Length:** generate 40 s, use 30 s (declared max 45 s).
- **Shot list:**
  1. 0-10 s. Wide, slow orbit: runes in the floor and walls ignite one by one in cold violet light. Elena stands at the edge of the light.
  2. 10-22 s. Slow push-in on the seal: thick black smoke, shapeless and faceless, rises and coils through the air. It leans toward Elena, then toward the center.
  3. 22-34 s. Inside the glowing light above the seal: Felix floats asleep, peaceful, unharmed, surrounded by gentle light. Elena sees him and steps forward, one hand out.
  4. 34-40 s. The smoke gathers above the seal and leans down toward both of them. Cut at the peak.
- **Prompt:** (same as `clips.ts`, with the cardigan fix)

```
[STYLE] A circular stone cellar chamber with a carved seal in the floor. Ancient runes in the floor and walls ignite one by one with cold violet light. Thick black smoke, faceless and shapeless, with no eyes and no mouth, rises slowly from the seal in the center and coils through the air like slow ink in water. A woman in a dark navy blue knit cardigan and white trainers, a silver locket on a chain, stands at the edge of the light, frightened but holding her ground. Inside the glowing light above the seal, a boy of eight in a half-finished bedsheet ghost costume floats asleep, peaceful, unharmed, surrounded by gentle light. The smoke leans toward the woman, then toward the boy, then gathers above the seal. Slow orbiting camera, dark palette with violet and pale gold accents, ominous but calm.
```

- **Reference images:** `tpose_elena.png`, `tpose_felix.png`, smoke board.
- **Voice over it:** `vo_smoke_b10_01` "Daughter of her daughter." / `vo_smoke_b10_02` "Two keys of her blood. The boy opened the door a crack." / `vo_elena_b10_01` "Felix! He's asleep. He's inside the light." / `vo_smoke_b10_03` "I called him with her voice. I called you with his. Every road on this street led here." / `vo_smoke_b10_04` "You will open it wide." (The Smoke's lines are audio only: never show a mouth.)
- **After the clip:** sets `seq6_done`; opens `door.ritual.north`, `.east`, `.west`. The Angel then reacts through T (`vo_angel_b10_kind`, `_neutral`, `_dark`).
- **Start-frame prompt:**

```
[STYLE] A circular stone cellar chamber, a carved seal in the center of the floor with dark runes, a woman in a dark navy blue cardigan standing at the edge, cold violet light beginning to glow in the cracks of the floor, 16:9 wide.
```

---

### 3.14 `cin_felix_anchor` (EXISTING, beat 11, P3)

- **Trigger:** first anchor restored (`npc.ritual.felix` appears). Requires `ritual_active`.
- **Length:** generate 15 s, use 12 s (declared max 20 s).
- **Shot list:**
  1. 0-5 s. One carved anchor stone glows steady warm gold. The smoke thins and pulls back from it.
  2. 5-12 s. Felix's translucent spirit stands beside the central seal, brighter and calmer, smiling with tired hope. Elena kneels and reaches for him; her hand passes through gentle light.
  3. 12-15 s. He gives her a small thumbs-up and fades into sparks of warm light.
- **Prompt:** (cardigan fix; thumbs-up kept)

```
[STYLE] The same circular stone chamber, one carved anchor stone now glowing a steady warm gold while black smoke, faceless and shapeless, thins and pulls back from it. Beside the central seal stands the translucent spirit of an eight-year-old boy in a half-finished bedsheet ghost costume, brighter and calmer than before, smiling with tired hope and nodding to the woman in a dark navy blue knit cardigan with a silver locket. She kneels and reaches for him and her hand passes through gentle light. He holds up a small thumbs-up and fades into sparks of warm light. Soft slow camera, warm gold against cold blue shadows, hopeful and tender.
```

- **Reference images:** `tpose_elena.png`, `tpose_felix.png`, smoke board.
- **Voice over it:** `vo_felix_b11_01` "Mom! It's letting go a bit. Every time you fix one, it holds me less." / `vo_felix_b11_02` "You're doing it. You're really doing it. Keep going."
- **After the clip:** sets `felix3_done`. Then `vo_angel_b11_01` "North wants force. East wants patience. West wants mercy. Go."
- **Start-frame prompt:**

```
[STYLE] A circular stone chamber, a carved stone pillar glowing warm gold at the left, black smoke pulling back from it, a woman in a dark navy blue cardigan kneeling at the center, a faint blue-white glow of a small figure beside the seal, 16:9.
```

---

### 3.15 `cin_ending_keeper` (EXISTING, beat 12, ending A, P3)

- **Trigger:** `ending_keeper` (choice: "Restore the seal and take Felix's place as its keeper", confirmed).
- **Length:** generate 25 s, use 20 s (declared max 30 s).
- **Shot list:**
  1. 0-8 s. Chamber. Elena places both hands on the glowing seal; a river of soft golden light flows from sleeping Felix into her arms. The smoke is pressed back down into the seal; the runes calm.
  2. 8-14 s. Felix wakes, solid, warm, unharmed, and she lifts him into her arms.
  3. 14-25 s. Cut: the old front door opens on a quiet dawn street, pale orange sky, thin mist. Mother and son walk out hand in hand; the door closes behind them. Final wide: the house at dawn, its windows dark.
- **Prompt:**

```
[STYLE] The stone chamber. A woman in a dark navy blue knit cardigan places both hands on the glowing carved seal and a river of soft golden light flows from a sleeping eight-year-old boy in a half-finished bedsheet ghost costume into her arms. The black smoke, faceless and shapeless, is pressed back down into the seal and the runes go calm. The boy wakes, solid and warm, unharmed, and she lifts him into her arms. Cut to the old front door of the house opening onto a quiet dawn street, pale orange sky, thin mist; the mother and son walk out together, his small hand in hers, and the door closes behind them. Wide final shot of the house in dawn light. Gentle camera, bittersweet and hopeful, warm sunrise color grade for the exterior.
```

- **Reference images:** `tpose_elena.png`, `tpose_felix.png`, smoke board.
- **Voice over it:** `vo_elena_end_k1` "Felix. Let go of it, baby. I've got it now." / `vo_felix_end_k1` "Mom? It's gone heavy. Are you okay?" / `vo_elena_end_k2` "I'm okay. It's mine to hold now. Let's go home." / `vo_angel_end_k1` "The keeper walks out of her own house. Rosalind never managed that. Well done, Elena."
- **After the clip:** sets `game_finished`; credits; the save is marked finished.
- **Start-frame prompt:**

```
[STYLE] A circular stone chamber, a woman in a dark navy blue cardigan with both hands pressed on a glowing carved seal in the floor, a small sleeping boy in a bedsheet ghost costume floating in golden light above it, 16:9.
```

---

### 3.16 `cin_ending_broken` (EXISTING, beat 12, ending B, P3)

- **Trigger:** `ending_broken` (choice: "Break the seal and pull Felix free", confirmed).
- **Length:** generate 25 s, use 20 s (declared max 30 s).
- **Shot list:**
  1. 0-8 s. Chamber. Elena slams both glowing hands on the seal; it splits in a flash of white light and Felix drops into her arms, awake, unharmed, clinging to her. Black smoke pours out of the broken seal past them and up through the house.
  2. 8-25 s. Cut: Maple Street at night. Mother and son run hand in hand down the middle of the road. The smoke rolls out behind them, the streetlights go out one by one. Fast tracking shot, then a wide of the smoke spreading over the rooftops.
- **Prompt:** (the `clips.ts` version has Elena hit the seal with an iron rod; replaced by her glowing hands to avoid a weapon, per the no-violence rule)

```
[STYLE] The stone chamber. A woman in a dark navy blue knit cardigan slams both glowing hands onto the carved seal; the seal splits in a flash of white light and a sleeping eight-year-old boy in a half-finished bedsheet ghost costume drops safely into her arms, awake, unharmed and clinging to her. Black smoke, faceless and shapeless, pours out of the broken seal past them and up through the house. Cut to Maple Street at night: the mother and son run hand in hand down the middle of the road while the smoke rolls out behind them over the rooftops and the streetlights go out one by one. Fast tracking camera, cold desaturated colors, urgent and ominous, no violence.
```

- **Reference images:** `tpose_elena.png`, `tpose_felix.png`, smoke board.
- **Voice over it:** `vo_elena_end_b1` "I don't care what it costs. Give me my son." / `vo_felix_end_b1` "Mom! I'm out! ...Mom? What's that noise?" / `vo_smoke_end_b1` "Thank you." (audio only, no mouth) / `vo_elena_end_b2` "Run, Felix. Don't look back."
- **After the clip:** sets `game_finished`; credits; the save is marked finished.
- **Start-frame prompt:**

```
[STYLE] A circular stone chamber, a woman in a dark navy blue cardigan with both hands raised and glowing white-gold above a cracked glowing carved seal in the floor, black smoke beginning to seep from the cracks, 16:9.
```

---

## 4. Forced-control budget

Cap: **180 s** across one playthrough (one ending, one Briggs outcome, one Watcher outcome). Counted: every clip that takes control (`video` step). Interactive dialogue is excluded (Seq 4 dialogue, capped separately at 120 s).

| Clip | Original plan (s) | Recommended (s) | Counts once per run? |
|---|---|---|---|
| `cin_angel_intro` | 25 | 16 | yes |
| `cin_home_door_felix` | 8 | 6 | yes |
| `seq2_felix_streetlight` | 20 (max 25) | 20 | yes |
| `cin_briggs_purified` or `_destroyed` | 8 | 6 | one of the two |
| `cin_gartner_confession` | 15 | 14 | yes |
| `cin_watcher_appear` | 8 | 6 | yes |
| `cin_watcher_purified` or `_destroyed` | 8 | 6 | one of the two |
| `seq5_felix_mirror` (painting) | 25 (max 30) | 20 | yes |
| `cin_last_house_enter` | 10 | 6 | yes |
| `cin_ritual_enter` | 10 | 6 | yes (cut first) |
| `seq6_two_keys` | 40 (max 45) | 30 | yes |
| `cin_felix_anchor` | 15 (max 20) | 12 | yes |
| `cin_ending_keeper` or `cin_ending_broken` | 25 (max 30) | 20 | one of the two |
| **Total** | **217 s at plan lengths** (242 s using today's declared maxes for the six existing clips) | **168 s** | |

- Today's declared total (six existing clips, max values) is 150 s. The ten new clips add 92 s at plan length. **Overflow: 37 s at plan lengths (62 s with the old maxes).**
- The recommended column fits with 12 s of headroom (168 of 180).
- If more headroom is needed, in this order: cut `cin_ritual_enter` (6 s), make `cin_last_house_enter` and `cin_home_door_felix` optional or in-game (6 s each), drop `cin_watcher_appear` (6 s). That frees 24 s.
- The content test sums each sequence's `maxForcedSeconds`. When the clips are wired, set each `maxForcedSeconds` to the Rec value (or the real length of the file), not the old max, or the test fails above 180.
- Clips that are short but valuable are fine: the budget is spent mostly by `seq6_two_keys` (30), `seq5` (20), `seq2` (20) and the ending (20).

---

## 5. Checklist for tomorrow

**Generate in this order** (P1 first; the good-path variant first for pairs):

1. `cin_angel_intro`
2. `cin_home_door_felix`
3. `seq2_felix_streetlight`
4. `cin_briggs_purified`, then `cin_briggs_destroyed`
5. `cin_gartner_confession`
6. `cin_watcher_appear`, `cin_watcher_purified`, `cin_watcher_destroyed`
7. `seq5_felix_mirror`
8. `cin_last_house_enter`
9. `seq6_two_keys`, `cin_felix_anchor`
10. `cin_ending_keeper`, `cin_ending_broken`
11. `cin_ritual_enter` (last, optional)

**Steps per clip:**

- Make the start frame first (image model, "Start-frame prompt"). Reject any frame where Elena wears a coat, a face shows in smoke, or Felix looks hurt.
- Generate 3 to 4 takes. Keep the best. Trim to the Rec length.
- Check: 16:9, 1280x720, 24 fps, no text or watermark, no face in smoke, Felix unharmed, Angel only lights.
- Strip or ignore any audio the API adds (voice is played by the game).

**File names and place:**

- Name each file exactly the clip id: `<clipId>.mp4`, for example `seq2_felix_streetlight.mp4`.
- Drop in `D:\Codes\TheLastHouseonMapleStreet\apps\client\public\assets\video\` (proposed; this folder does not exist yet, and `clips.ts` and `ui/video-placeholder.tsx` do not load any file yet, they only run a timer). When the player is wired, it should load `/assets/video/<clipId>.mp4`.
- Keep raw takes outside the repo: `asset_creation\video\raw\<clipId>_tN.mp4` (git-ignored).
- File size: keep each under about 8 MB (the whole game has a ~40 MB download target). Re-encode with a lower bitrate if needed.

**After generation (needs code work, not done here):** add the 10 new clips to `content/video/clips.ts` and new `video` sequences (`cin_angel_intro`, `cin_home_door_felix`, `cin_briggs_*`, `cin_gartner_confession`, `cin_watcher_*`, `cin_last_house_enter`, `cin_ritual_enter`); wire a real `<video>` player; subtitle the voice lines inside clips; update the content test for the new budget.

---

## 6. Questions for the author (none block the generation)

1. **Which video API?** Does it take image-to-video, reference images (more than one), a negative prompt, and a fixed length (5 or 10 s)? If clips come in 5 or 10 s blocks, `cin_gartner_confession`, `seq5_felix_mirror` and `seq6_two_keys` need 2 to 4 stitched clips. Does it add its own audio?
2. **Budget:** accept the Rec lengths (168 s), or keep longer clips and raise the 180 s cap? A longer opening Angel clip (25 s) costs 9 s more.
3. **`cin_angel_intro`:** make it a locked-control clip (about 16 s) and keep `vo_angel_b1_03` and `vo_angel_b1_04` interactive afterwards? Today `angel_intro` is full control.
4. **Painting clip (3.10):** `vo_elena_b8_01` ("My reflection's slow") and `vo_felix_b8_01` ("I'm only in here", about the mirror) no longer fit the painting. Reword and re-voice them? Suggested: "That's not right. The painting... it's moving." and "Mom. Don't be scared. I'm only in here with them."
5. **Painting and the timeline:** note 18 says Rosalind holds baby Felix. Rosalind sealed the house in 1966 and the style sheet shows her in her 70s. Is the painting a magical or later picture, or should the baby be Elena's mother? (The prompt just says "a baby".)
6. **Watcher lore line:** `vo_watcher_b6_06` is "pending author approval". Use it in `cin_watcher_purified`, or keep the clip silent?
7. **Broken ending:** OK to replace Elena's iron rod with her glowing hands (no weapon)? The `clips.ts` prompt used a rod.
8. **Gartner clip:** the confession lines `vo_gartner_b5_02` to `_05` are 26 s of voice. I cut the clip to 14 s with `_03` and `_04` only. Fine, or make it longer and shorten something else?
9. **Should Felix's door appearance (3.2) also come with an Angel line?** None is written; the Angel is blocked there.
10. **Clip `cin_ritual_enter`:** cut it? It is the weakest value for its 6 s.
