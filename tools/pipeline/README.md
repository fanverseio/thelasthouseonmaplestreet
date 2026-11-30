# Cinematics pipeline (reference)

This folder shows how the 16 cinematic clips were made. It is here so judges and readers can see the method. **The game does not need anything in this folder to build or run.** The finished clips are in `apps/client/public/assets/video/`.

Everything here is text: prompts, scripts and ComfyUI workflow JSON. No models, no media, no keys, no accounts.

## What is inside

| Folder | Contents |
|---|---|
| `prompts/` | Character style sheets, per-cinematic prompt files (`cinematics/cine_NN_*.md`), the MiniMax H3 prompt format notes, and the generator that builds them (`_build.mjs`, `_data-*.mjs`) |
| `scripts/` | `build-shot-list.mjs` (prompts to `shots.json`), `run-shots.mjs` (style frames), `run-video.mjs` (image to video), `make-contact-sheets.py` (review sheets), plus `shots.json` and `video-prompts.json` |
| `workflows/` | Three ComfyUI workflow files: Qwen Image Edit (used by `run-shots.mjs`), Flux 2 Klein Image Edit, and a reference-to-video graph (`video_pika_h3_flex_ref2va.json`) |

## How it worked

1. Write a prompt file for each cinematic (`prompts/cinematics/`).
2. `build-shot-list.mjs` turns them into `shots.json`.
3. `run-shots.mjs` sends each shot to a local ComfyUI (`http://127.0.0.1:8000`) with the Qwen Image Edit workflow. It uses character sheets as references and makes style frames.
4. `run-video.mjs` turns the chosen style frame into a clip. The video model was MiniMax H3, run through LibTV and RunningHub.
5. The author reviewed each clip by hand and redid the bad ones.

## Running it

It is not set up to run from a fresh clone. The scripts were written for a separate local workspace named `asset_creation/` (not committed) with this layout:

```
asset_creation/
  prompts/      <- tools/pipeline/prompts
  comfy/workflows/   <- tools/pipeline/workflows
  cinematics/   <- tools/pipeline/scripts
  img/          <- character sheet images (not committed)
```

The reference images, the ComfyUI install, the model files and the video service accounts are not part of this repository. Prompts mention local file paths for reference images. Those paths do not exist in a clone.

All tools and services used are listed in `CREDITS.md`.
