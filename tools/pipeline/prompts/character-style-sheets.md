# Character Style Sheet Prompts

The Last House on Maple Street. Unreal Engine 5 cinematic look. These sheets lock the look of each character before the 16:9, 720p cinematics are made.

## How to use

1. Paste the **Style preamble**, then one **character prompt**, then the **Sheet layout**.
2. Paste the **Negative prompt** into the negative field (or add "Avoid: ..." at the end if the tool has none).
3. Sheet images: 16:9, 1280x720 or larger (1920x1080 if the tool allows, then scale down).
4. Make 4 to 8 tries per character. Keep the best one as the reference for all cinematics.
5. Name the kept file `sheet_<id>.png`, for example `sheet_elena.png`.

Canon rules (never break): no gore; Felix is never shown hurt; the Smoke has no face; the Angel is only lights, never a person or a winged figure; Gartner, Mr. Briggs and the Watcher are victims, not villains.

---

## Style preamble (use in every prompt)

```
Unreal Engine 5 cinematic character style sheet, stylized realism, real-time render look, Lumen global illumination, soft ray-traced shadows, subsurface scattering on skin, detailed fabric weave, filmic tonemapping, subtle film grain. Halloween night mood in a quiet American suburb. Cool moonlight blue key light with warm orange practical rim light from jack-o'-lanterns. Grounded proportions, believable faces, slightly painterly textures like a AAA narrative game. Neutral dark grey studio background with a soft gradient, clean presentation, consistent lighting across all views.
```

## Sheet layout (use in every character prompt)

```
Layout: one wide 16:9 sheet. Full-body turnaround in a row: front, three-quarter front, side profile, back, all same scale, same height line, neutral A-pose or relaxed stand. On the right: 4 head close-ups with expressions (listed below). Bottom strip: colour palette swatches and 3 detail callouts (listed below). Small clean label text only for the name. Orthographic-like camera, 50mm look, no perspective distortion.
```

## Negative prompt (use in every prompt)

```
gore, blood, wounds, injury, horror body distortion, nudity, weapons other than toys, extra limbs, extra fingers, fused fingers, deformed hands, asymmetric eyes, cartoon, anime, chibi, cel shading, low poly, plastic skin, oversaturated colours, busy background, cropped body, cut-off feet, multiple different characters, inconsistent outfit between views, text blocks, watermark, logo, signature, frame border
```

---

## 1. Elena Hart (player, mother)

ID `elena`. Seen in cinematics and mirror shots. First-person hands must match.

```
Character: Elena Hart, American mother in her mid 30s, slim average build, shoulder-length dark brown hair loosely tied back with loose strands, tired warm brown eyes, light freckles, no heavy makeup. Wears an oversized dark navy blue knit cardigan over a dark green henley, dark blue jeans, worn white trainers, a thin gold wedding ring. Posture: frightened but determined, shoulders slightly forward, ready to move.
Expressions: worried, calling out a name, determined jaw set, quiet tearful relief.
Detail callouts: wedding ring hand, cardigan cuff and knit texture, trainers.
Magic variant (small inset): same pose, faint glowing pale-gold veins on the forearms and hands, inherited bloodline magic, soft light, no burns or marks.
Palette: dark navy blue, forest green, denim blue, warm skin, gold.
```

## 2. Elena's hands (first person)

ID `hands`. Match the existing `hands.glb`.

```
Character: first-person view reference of a woman's forearms and hands, dark navy blue knit cardigan sleeves pushed to mid forearm, gold wedding ring on the left hand, short natural nails, light freckles. Show 4 poses in a row: relaxed, holding a small silver locket, casting with palm forward and pale-gold glowing veins, both hands raised for a shield.
Detail callouts: ring, sleeve knit, glowing vein pattern close-up.
Palette: dark navy blue, warm skin, pale gold glow.
```

## 3. Felix Hart (spirit)

ID `felix`. Appears three times: streetlight, mirror, beside the seal. Never shown hurt.

```
Character: Felix Hart, an 8-year-old American boy, small, messy light brown hair, big curious eyes, gentle face. Wears a half-finished homemade ghost costume: a white bedsheet with cut-out eye holes pushed back over his head like a hood, safety pins, uneven hem, striped pyjama trousers and sneakers underneath. He is a spirit: softly translucent, cool blue-white inner glow, faint edge light, slight wisps at the hem, calm and safe, not scary.
Expressions: pointing with wonder, whispering a secret, brave encouraging smile, sleepy and peaceful.
Detail callouts: sheet hood with eye holes, safety pins, translucent glow edge.
Palette: sheet white, pale blue glow, soft stripes, warm skin under the glow.
Extra rule: child-friendly, no fear, no injury, no darkness on him.
```

## 4. Gartner (Felix's friend)

ID `gartner`. Innocent, scared, guilty-feeling.

```
Character: Gartner, a 9-year-old mixed-race American boy, warm light-brown skin, slightly chubby cheeks, short curly dark hair, red puffy eyes from crying. Wears an oversized faded red hoodie with the hood half up, cargo shorts over leggings, muddy sneakers, holds a homemade cardboard sword wrapped in silver tape. Posture: hunched, holding the sword close like a comfort toy.
Expressions: scared, crying with guilt, trying to be brave, small relieved nod.
Detail callouts: cardboard sword with tape, walkie-talkie clipped to the hoodie pocket, hoodie cuffs pulled over hands.
Palette: faded red, khaki, silver tape, cardboard brown.
Extra rule: sympathetic and innocent, never sinister.
```

## 5. Mr. Briggs, normal (No. 31)

ID `briggs`.

```
Character: Mr. Briggs, American neighbour in his late 60s, broad but soft build, thinning grey hair, grey stubble, kind tired eyes, reading glasses on a cord. Wears a brown cable-knit cardigan with leather elbow patches, checked flannel shirt, corduroy trousers, garden boots, holds a leaf rake.
Expressions: friendly wave, confused, dazed after being saved, sad apology.
Detail callouts: elbow patches, reading glasses cord, rake.
Palette: brown, mustard, plaid red, corduroy olive.
```

## 6. Mr. Briggs, corrupted (mini-boss)

ID `briggs_corrupted`. Same man, same clothes. A victim, not a monster.

```
Character: the same Mr. Briggs, corrupted by living black smoke. Same cardigan and clothes, now torn at the seams only from stretching. Arms and legs are unnaturally long and thin, fingers elongated, hunched tall posture. Eyes replaced by swirling black smoke with a faint ember glow. Thin black smoke ribbons leak from the collar and cuffs. Skin pale grey, no wounds, no blood, no exposed flesh.
Expressions: blank smoke stare, roaring with smoke, stunned on one knee, the smoke lifting with his own face showing through.
Detail callouts: smoke eyes, elongated hand, smoke leaking from cuffs.
Palette: same brown cardigan, ash grey skin, black smoke, faint ember orange.
Extra rule: unsettling silhouette, but the face stays recognisably human and pitiable.
```

## 7. The Watcher of House 66 (Mr. Corwin)

ID `watcher`. Also used for his shadow decoys.

```
Character: Mr. Corwin, an American man in his 80s, very tall and thin, gaunt face, long white hair combed back, deep-set pale eyes. Wears a long dark charcoal wool overcoat buttoned to the neck, old brown suit underneath, polished worn shoes. Heavy brass binoculars hang on a leather strap round his neck. Faint black smoke at his feet. Posture: stiff, still, head tilted, watching.
Expressions: still staring, a thin knowing whisper, startled flinch, tired and freed.
Detail callouts: brass binoculars, coat collar, smoke curling at the shoes.
Decoy inset: the same figure as a flat black shadow silhouette with soft smoky edges, no face details.
Palette: charcoal, faded brown, brass, cold white.
Extra rule: eerie but frail, a corrupted lookout, not a villain.
```

## 8. Rosalind Vane (grandmother, witch)

ID `rosalind`. Seen in journal and memory shots.

```
Character: Rosalind Vane, Elena's grandmother, a witch in her 70s shown in a memory from decades ago. Tall, straight-backed, long silver hair in a braid, sharp kind grey eyes, fine wrinkles. Wears a deep plum wool dress with a high collar, a dark green knitted shawl, practical laced boots. The silver Whispering Locket hangs at her chest. Holds a leather journal. Subtle warm candlelight on her.
Expressions: calm and wise, stern while sealing, loving smile, sorrowful.
Detail callouts: the locket on her chest, the journal cover, the braid.
Memory variant (small inset): sepia-toned, soft film flicker, like an old photograph.
Palette: plum, moss green, silver, candle amber.
Extra rule: protective guardian, not a wicked witch, no pointed hat.
```

## 9. The Angel (in the locket)

ID `angel`. Only lights. Three moods.

```
Character: the Angel, a living cluster of small floating lights, about 7 to 12 glowing motes of different sizes orbiting a soft bright core, with faint light trails and gentle bloom. No body, no face, no wings, no human shape. Show three mood variants side by side, same shape: kind (cool sky blue and white), neutral (pale violet and silver), dark (deep red and ember). Bottom row: the cluster rising out of an open silver locket in a woman's palm.
Expressions (for this character, as states): calm, curious leaning motes, theatrical flare, glitching with a few motes snapping out of place.
Detail callouts: the core glow, the light trails, the locket window glow.
Palette: sky blue, pale violet, deep red, white core.
```

## 10. The Smoke (the evil)

ID `smoke`.

```
Character: the evil beneath the Last House, a shapeless mass of thick swirling black smoke with inky tendrils, darker than the night, tiny ember sparks deep inside. No face, no eyes, no mouth, no limbs, no human shape at any angle. Show it as: a low ground-hugging mass, a rising column, a thin veil across a street, and tendrils wrapped around an old stone seal.
Detail callouts: smoke edge texture, ember sparks, tendril curl.
Palette: true black, smoke grey, faint ember red.
Extra rule: faceless at all times, volumetric, real-time Niagara smoke look.
```

## 11. Smoke wraith

ID `wraith`. Can only be destroyed.

```
Character: a smoke wraith, a small hovering shape of black smoke about the height of a child, a rough hood-like top and trailing tail, no face, two faint ember points where light catches. Drifts above the ground. Turnaround plus a dissolving state breaking into smoke and sparks.
Detail callouts: trailing tail, ember points, dissolve break-up.
Palette: black, smoke grey, ember red.
Extra rule: no face, no teeth, no claws.
```

## 12. Cursed fox

ID `fox`.

```
Character: a red fox corrupted by black smoke, lean and wary, normal fox anatomy, fur slightly dulled and ragged, eyes glowing with swirling smoke, thin smoke wisps from the fur along the spine and tail. Three states: prowling, stunned lying on its side, purified (clean bright fur, normal amber eyes, calm).
Detail callouts: smoke eyes, tail wisps, purified clean face.
Palette: rust orange, white chest, black smoke, ember.
Extra rule: a victim animal, no wounds, no bared bloody teeth.
```

## 13. Cursed hound

ID `hound`.

```
Character: a lean grey hound, like a greyhound or lurcher, corrupted by black smoke, ribs not visible, healthy anatomy, fur dark and wet-looking, smoke eyes, smoke wisps along the back. Three states: stalking low, stunned lying down, purified (soft grey coat, gentle brown eyes).
Detail callouts: smoke eyes, collar tag, purified face.
Palette: slate grey, black smoke, ember, leather brown collar.
Extra rule: a victim animal, no wounds.
```

## 14. Cursed cat

ID `cat`.

```
Character: a black house cat inside the Last House, corrupted by smoke, arched back, fur bristled, smoke eyes, wisps from the tail tip, a small worn velvet collar. Three states: hissing arched, stunned curled, purified (sleek fur, green eyes, calm).
Detail callouts: collar, smoke eyes, purified eyes.
Palette: black, dusty velvet red, smoke grey, green.
```

## 15. The Whispering Locket (hero prop)

ID `locket`. Use the same layout, but swap the turnaround for the prop views below.

```
Prop sheet: the Whispering Locket, an antique oval silver locket about 4 cm tall on a fine chain, Art Nouveau filigree vines, a small round glass window on the front with soft inner light. Show: front closed, front open with the light cluster inside, side profile, back with an engraved letter R. Three wear variants in a row: smooth polished (kind), lightly tarnished (neutral), cracked glass with dark tarnish (dark). Inner light colour per variant: sky blue, pale violet, deep red.
Detail callouts: filigree close-up, glass window, R engraving.
Palette: silver, tarnish grey, inner glow colours.
```

---

## Line-up sheet (after all are approved)

Use this once to check scale and style together.

```
Unreal Engine 5 cinematic character line-up, stylized realism, same lighting for all. Left to right, true relative height: Elena Hart, Felix as a translucent spirit, Gartner with his cardboard sword, Mr. Briggs normal, Mr. Briggs corrupted, the Watcher with binoculars, Rosalind Vane. Small floating Angel light cluster above Elena's palm. The faceless black Smoke as a low mass behind them. Fox, hound and cat at the front. Dark grey studio background, height lines, 16:9.
```

## Order to make them

| # | Sheet | Why first |
|---|---|---|
| 1 | Elena, hands | In most shots |
| 2 | Felix, Angel, locket | Beats 1 to 3, demo critical |
| 3 | Briggs (both), Gartner | Beats 4 and 5, demo critical |
| 4 | Fox, Smoke, wraith | Encounters and veils |
| 5 | Watcher, Rosalind | Beats 6 and journals |
| 6 | Hound, cat | Late beats |
| 7 | Line-up | Final check |
