# Cinematics: one file per clip, one [T2I] + [I2V] pair per part

Rewritten 2026-11-21 in the MiniMax H3 format. Format rules and source: `FORMAT-minimax-h3.md`. Background (triggers, budget, questions): `../cinematic-prompts.md`. **These files are the copy-paste source for generation.**

## Format rules in short

- Each clip = `cine_NN_<clipId>.md`, numbered in production order.
- Each clip is split into **parts** `cine_NN_MM` (MM = 01, 02, ...). A part is one H3 generation of 4 to 15 s (ours: 5 to 12 s). Parts play in numeric order and are stitched into `<clipId>.mp4`.
- Each part has two prompts:
  - **[T2I]** a still start frame for an image model, using the character reference images by file name.
  - **[I2V]** the H3 image-to-video prompt: alignment line, `integrated_multimodal_description` (style, motion, camera tags, dialogue), `overall_soundscape`, `non_diegetic_music`.
- Spoken lines are inside the [I2V] prompt as `<d>[English] ...</d>` with the voice style. Each part also lists them in a `VOICE` table.
- There is no negative field in H3. Canon limits are written positively into the [I2V] text. A negative list is kept with each [T2I] prompt.
- Music is `N/A` (author decision: no music for now).
- Output: 16:9, 720p, MP4.

## How to make one part

1. Run the **[T2I]** prompt with the listed reference images. Pick the best still. Skip this when the part says "use the last frame of the previous part".
2. Upload the still as `<Picture 1>` in H3 and paste the **[I2V]** block exactly. Set the **Gen** length.
3. Make 3 to 4 takes. Keep the best. Trim to **Use** (the voice line must finish inside Use).
4. For the next part, export the last frame of the kept take as its start frame.
5. Stitch the parts in order into `<clipId>.mp4`.

**Continuity between parts:** each chained part starts from the last frame of the one before, so costume, light and framing carry over. If the voice of a character changes between takes, regenerate the take or use the `VOICE` table for a separate voice pass.

**Gen** is the length to request. **Use** is the length to keep after trimming. Use lengths now include time for the spoken lines (about 2.4 words a second, with pauses).

## Reject a take if

- Elena wears a coat or hard shoes (always the dark navy cardigan and white trainers).
- A face, eyes, mouth or human shape appears in the smoke.
- The Angel looks like a person or has wings (it is only a cluster of lights).
- Felix looks hurt, scared of Elena, or monstrous.
- Gartner looks sinister, or Mr. Briggs and the Watcher look like villains rather than victims.
- There is any blood, wound or gore.
- A voice sounds wrong for its character (see the cast in `FORMAT-minimax-h3.md`) or is not American English.

## Reference image key

Paths are under `D:\Codes\TheLastHouseonMapleStreet\asset_creation\`.

| Key | Use for | Files |
|---|---|---|
| ELENA | Elena Hart | `i2i\output\tpose_elena.png`, `img\Elena Hart_ Cinematic Character Study.png` |
| FELIX | Felix (spirit and solid) | `i2i\output\tpose_felix.png`, `img\Felix Hart_ Ethereal Ghost Boy Character Sheet.png` |
| GARTNER | Gartner | `i2i\output\tpose_gartner.png`, `img\Gartner_ The Courageous Cardboard Knight.png` |
| BRIGGS | Mr. Briggs, normal | `i2i\output\tpose_briggs.png` |
| BRIGGS-C | Mr. Briggs, corrupted | `i2i\output\tpose_briggs_corrupted.png`, `img\Mr Briggs_ Haunted Creature Turnaround.png` |
| WATCHER | Mr. Corwin | `i2i\output\tpose_corwin_v2.png`, `img\Mr. Corwin Character Concept Board.png` |
| ROSALIND | Rosalind Vane | `i2i\output\tpose_rosalind.png`, `img\Rosalind Vane Character Concept Board.png` |
| ANGEL | The Angel (lights only) | `img\The Angel_ Spirit Locket Design Sheet.png` |
| LOCKET | The Whispering Locket | `img\Whispering Locket Prop Sheet.png` |
| SMOKE | The evil (black smoke) | `img\The Evil Beneath_ Smoke Entity Reference Board.png` |
| PAINTING | Rosalind's painting | `..\apps\client\public\assets\textures\painting_rosalind_family.jpg` |

If the image model takes only one or two references, use the T-pose file first.

**Gartner warning:** `tpose_gartner.png` and `Gartner_ The Courageous Cardboard Knight.png` predate the mixed-race decision. If they do not show warm light-brown skin, regenerate them first.

## Clip index (16 files, 43 parts)

| File | Clip id | Modes | Parts | Use total | Priority |
|---|---|---|---|---|---|
| `cine_01_cin_angel_intro.md` | `cin_angel_intro` | T2I + I2V | 3 | 22 s | P1 |
| `cine_02_cin_home_door_felix.md` | `cin_home_door_felix` | T2I + I2V | 2 | 7 s | P1 |
| `cine_03_seq2_felix_streetlight.md` | `seq2_felix_streetlight` | T2I + I2V | 4 | 29 s | P1 |
| `cine_04_cin_briggs_purified.md` | `cin_briggs_purified` | T2I + I2V | 2 | 11 s | P1 |
| `cine_05_cin_briggs_destroyed.md` | `cin_briggs_destroyed` | T2I + I2V | 2 | 7 s | P1 |
| `cine_06_cin_gartner_confession.md` | `cin_gartner_confession` | T2I + I2V | 3 | 24 s | P1 |
| `cine_07_cin_watcher_appear.md` | `cin_watcher_appear` | T2I + I2V | 2 | 10 s | P2 |
| `cine_08_cin_watcher_purified.md` | `cin_watcher_purified` | T2I + I2V | 2 | 11 s | P2 |
| `cine_09_cin_watcher_destroyed.md` | `cin_watcher_destroyed` | T2I + I2V | 2 | 6 s | P2 |
| `cine_10_seq5_felix_mirror.md` | `seq5_felix_mirror` (painting) | T2I + I2V | 4 | 29 s | P2 |
| `cine_11_cin_last_house_enter.md` | `cin_last_house_enter` | T2I + I2V | 2 | 10 s | P2 |
| `cine_12_cin_ritual_enter.md` | `cin_ritual_enter` | T2I + I2V (silent) | 2 | 6 s | P3, cut first |
| `cine_13_seq6_two_keys.md` | `seq6_two_keys` | T2I + I2V | 4 | 32 s | P3 |
| `cine_14_cin_felix_anchor.md` | `cin_felix_anchor` | T2I + I2V | 3 | 15 s | P3 |
| `cine_15_cin_ending_keeper.md` | `cin_ending_keeper` | T2I + I2V | 3 | 23 s | P3 |
| `cine_16_cin_ending_broken.md` | `cin_ending_broken` | T2I + I2V | 3 | 22 s | P3 |

Pairs that never play in the same run: 04/05 (Briggs), 08/09 (Watcher), 15/16 (endings). Make the good-path one of each pair first.

## Forced-control budget (warning)

With dialogue now inside the clips, the parts total **264 s**. One playthrough (04, 08 and 15 instead of their alternates) is **229 s**, against the 180 s forced-control cap. The earlier plan was 168 s because lines were not given room. To get under 180 s: cut P3 clips 12 and 14 (21 s), shorten 13 and the ending (about 20 s), and let the game play more lines over gameplay instead of inside clips. This needs a decision from the author.

## Outputs

- Raw takes (git-ignored): `asset_creation\video\raw\cine_NN_MM_tK.mp4`.
- Chained start frames: `asset_creation\video\frames\cine_NN_MM.png`.
- Final stitched clip: `apps\client\public\assets\video\<clipId>.mp4`.

## Generator (optional)

`_data-lib.mjs`, `_data-clips.mjs` and `_build.mjs` generate all `cine_NN_*.md` files. Edit the data, then run `node _build.mjs` in this folder. It overwrites the cine files. `_index.json` is its output summary. These files are also gitignored.
