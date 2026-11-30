# The Last House on Maple Street

*A first-person horror game about a mother, a locket and a seal under the house at the end of the street. Plays in your browser.*

[![CI](https://github.com/fanverseio/thelasthouseonmaplestreet/actions/workflows/ci.yml/badge.svg)](https://github.com/fanverseio/thelasthouseonmaplestreet/actions/workflows/ci.yml)

![The locket wakes](docs/screenshots/cin-angel-intro.jpg)

**Play it: https://thelasthouseonmaplestreet.vercel.app**

Made for **Kiroween 2026**, category **Costume Contest**. Classic Mode needs no login. AI-Enhanced Mode needs two passphrases. Judges get them through the private Devpost form. They are not in this repository.

## Screenshots

| | | |
| --- | --- | --- |
| ![Elena's home](docs/screenshots/home.jpg) Elena's home | ![Maple Street at night](docs/screenshots/street.jpg) Maple Street at night | ![Mr Briggs by the lamp outside No. 31](docs/screenshots/briggs-garden.jpg) Mr Briggs outside No. 31 |
| ![House 66 yard](docs/screenshots/house66-yard.jpg) House 66, from the yard | ![House 66 front door](docs/screenshots/house66-door.jpg) House 66, front door | ![Rosalind's painting in the outbuilding](docs/screenshots/outbuilding-painting.jpg) Rosalind's painting, outbuilding |
| ![The Last House entrance hall](docs/screenshots/last-house-interior.jpg) The Last House, entrance hall | ![The seal in the ritual chamber](docs/screenshots/ritual-seal.jpg) The seal, ritual chamber | ![The Angel answering in AI-Enhanced Mode](docs/screenshots/ai-locket.jpg) The Angel in AI-Enhanced Mode |

Cinematics (frames from the 16 video clips):

| | | |
| --- | --- | --- |
| ![The locket wakes](docs/screenshots/cin-angel-intro.jpg) The locket wakes | ![Felix under the streetlight](docs/screenshots/cin-felix-streetlight.jpg) Felix under the streetlight | ![Gartner's confession](docs/screenshots/cin-gartner-confession.jpg) Gartner's confession |
| ![The Watcher appears](docs/screenshots/cin-watcher-appear.jpg) The Watcher appears | ![Entering the Last House](docs/screenshots/cin-last-house-enter.jpg) Entering the Last House | ![Elena at the seal](docs/screenshots/cin-ending-keeper.jpg) The Bloodline Keeper ending |

Mobile, landscape (Chrome phone emulation, 667x375):

![Mobile landscape view with touch controls](docs/screenshots/mobile-landscape.png)

The gameplay shots come from the dev build. Some art is still greybox (the ritual chamber, for example).

## Features at a glance

- **Classic Mode**: the full story, authored and deterministic, no AI and no network.
- **AI-Enhanced Mode**: free-text chat with the Angel, which can propose small world changes. The game checks every one before it happens. The story and endings never change.
- Six horror sequences, six puzzles, two mini-bosses and a final ritual.
- 16 video cinematics, full voice acting and subtitles.
- Exactly two endings, decided only by your last choice.
- Mobile browser mode (Chrome on Android, landscape).

## Tech stack

| Part | What |
| --- | --- |
| Client | React, Vite, TypeScript (strict), Three.js with React Three Fiber, Zustand, plain WebAudio |
| Game logic | Plain TypeScript in `apps/client/src/game/`, no React or Three imports, run headless in tests |
| Server | TypeScript handlers shared by Vercel Functions (hosted) and a Node server (local) |
| AI | Generic OpenAI-format and Anthropic-format adapters, plus a `mock` provider |
| Hosted limits | Upstash Redis for quotas and a spend ceiling |
| Checks | Vitest, Playwright, ESLint, GitHub Actions |

Licensed under the [MIT License](LICENSE). Credits and third-party assets: [CREDITS.md](CREDITS.md).


> **Project status (2026-11-28).** Classic Mode plays the whole story to both endings (headless tests cover every checkpoint) with 16 video cinematics; art is partly greybox. **AI-Enhanced Mode works**: free-text Angel chat (`/api/angel/chat`), a two-passphrase login (`/api/access/redeem`), a top-left credit bar, three validated world actions (flicker lights, reveal a clue, restore magic), and a fall back to authored Classic lines on any AI failure. A **mobile mode** (Chrome on Android, landscape) exists. Not built yet: side quests, glitches, live TTS and the in-game provider form. Features marked **Planned, not yet available** do not exist yet. Coding agents: read [For AI Coding Agents](#for-ai-coding-agents) before running anything.
>

A first-person 3D psychological horror game for desktop browsers, built for the **Kiroween 2026** hackathon (category: Costume Contest).

It is Halloween night. Elena Hart's eight-year-old son Felix has vanished, and Maple Street is wrong: empty, silent, the streetlights failing one by one. Elena finds her grandmother's Whispering Locket and wakes the Angel inside it. Following Felix's trail round the street, she learns her family's magic is real, that an ancient smoke is sealed beneath the Last House, and that she and Felix are the two keys it needs.

## Overview

### Features

- First-person exploration of one compact neighbourhood laid out as a loop, with fog and moonlight. Cinematics are 16 pre-made video clips (see [Assets and credits](#assets-and-credits)).
- About 25-30 minutes for a first playthrough. Everyone starts at Elena's home and follows the same story.
- Six authored horror sequences. Felix's spirit appears three times.
- Three spells: **Arcane Bolt**, **Purify** and **Ward**. Weakened enemies kneel and wait: save them with Purify, or destroy them with a charged bolt. Your choices quietly shape the Angel.
- Two mini-bosses (the cursed neighbour and the Watcher of House 66) and a final ritual instead of a health-bar boss.
- Six puzzles: a hidden key, a fetch-and-place fuse, a number lock, mirror runes, a hangman-style talking board and three ritual anchors.
- Full voice acting and subtitles.
- Exactly two endings, decided only by your final choice: **The Bloodline Keeper** or **The Broken Seal**.

### Two modes, one story

|                                    | Classic Story Mode                             | AI-Enhanced Mode                                                               |
| ---------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------ |
| Needs an AI key or login           | No                                             | Yes (your own key locally; two passphrases on the hosted demo)                 |
| Story, sequences, puzzles, endings | Fully authored                                 | Identical                                                                      |
| The Angel                          | Speaks authored lines when you open the locket, and makes a few short unprompted remarks (**M** silences them) | Free-text conversation with memory and a personality that follows your choices |
| Extras                             | None                                           | Validated world actions, up to two optional side quests, rare "glitches"       |

If AI fails mid-game (bad key, quota, network), the game falls back to Classic behaviour without losing progress.

### Safety by design

The Angel's LLM can only _propose_ structured actions. The game engine checks every proposal against the world (does the target exist, is it allowed, is it nearby, is it off the critical path) before anything happens. The Angel can never set story flags, force an ending or block the good ending.

### Technology

React, Vite, TypeScript, Three.js with React Three Fiber, Zustand, zod, Node.js, Vitest, Playwright. Hosted on Vercel (static client plus Vercel Functions) with Upstash Redis for AI quotas. LLM access through generic OpenAI-compatible and Anthropic-compatible adapters. Voice, sound and music by ElevenLabs (pre-generated). Models made in Blender. Full list: [CREDITS.md](CREDITS.md).

## Prerequisites

| Tool    | Version                                      | Notes                                   |
| ------- | -------------------------------------------- | --------------------------------------- |
| Node.js | 24 LTS recommended, 22.18 minimum            | Check with `node -v` (`.nvmrc` says 24) |
| npm     | 10 or newer (ships with Node)                | Check with `npm -v`                     |
| Git     | any recent version                           |                                         |
| Browser | Desktop Chrome, Edge or Firefox with WebGL 2; Chrome on Android phones and tablets (landscape) | Desktop needs a keyboard and mouse. Mobile uses touch controls (see [Mobile browsers](#mobile-browsers)). Safari is not tested |
| OS      | Windows 10/11, macOS, Linux                  |                                         |

No other global tools are needed. Blender, ElevenLabs and image generation are only needed to _create_ assets, not to run the game.

## Quick start

```bash
git clone https://github.com/fanverseio/thelasthouseonmaplestreet.git
cd thelasthouseonmaplestreet
npm install
npm run dev
```

- `npm run dev` starts both services with one command:
  - the game client (Vite) on **http://localhost:5173**
  - the local API server on **http://127.0.0.1:3000** (the client proxies `/api` to it)
- Open **http://localhost:5173** in a desktop browser.
- **Verify it is running**:
  - The terminal shows `[client] ... Local: http://localhost:5173/` and `[api] Listening on http://127.0.0.1:3000`.
  - `http://localhost:5173` shows the content warning. Continue opens the main menu. `http://localhost:5173/?bootcheck` shows the developer check page with **API: ok**, the AI provider status, WebGL 2 status and a small foggy test scene.
  - `http://127.0.0.1:3000/api/health` returns `{"ok":true,"version":"0.1.0","mode":"local",...}`.
  - Developer shortcuts (dev server only, never in a built game): open one of these URLs before choosing New Game, then Classic Story Mode: `?start=street`, `?start=garden`, `?start=house66`, `?start=lane`, `?start=grounds`, `?start=interior`, `?start=ritual-door`, `?start=ritual`, `?start=ritual-choice` or `?start=training` (all three spells unlocked and a practice hound about 6 m from the spawn, to try Purify and Ward; it changes no progress). Each lands at the matching checkpoint of the story (see `.kiro/specs/the-last-house/docs/playtest-plan.md` for what each one sets). In the dev server, F9 sets Elena's health to 0 so death and respawn can be tested by hand (it does nothing in a built game).
  - Playtest notes (dev server only): open `http://localhost:5173/?notes=1` once (it stays on after a reload; `?notes=0` turns it off). During play press N to freeze the game and write a note: pick a tag (bug, visual, audio, pacing, idea) and a severity, type, then Enter to save or Esc to cancel. Each note records the scene, zone, position, objective, flags and fps, leaves a numbered pin where you stood, and saves a screenshot to `test-image/` (git-ignored) with its absolute path in the note. Shift+N lists the notes (edit, delete, **Save JSON file**, Clear all). Notes stay in the browser under their own key (`tlh.playtest.notes`), never in the game save.
- In the game, click the screen to capture the mouse (WASD, Shift, mouse look, Esc to pause).
- **Stop**: press `Ctrl+C` in the terminal running `npm run dev`. Both services stop. If one service crashes, the runner stops the other.
- **No `.env` is needed.** Without one, the game runs with default ports and Classic Mode only.

## Environment configuration

Copy the example file only if you want AI mode, custom ports or asset tools:

```bash
cp .env.example .env            # macOS / Linux
Copy-Item .env.example .env     # Windows PowerShell
```

Never commit `.env` (it is git-ignored). Never paste real keys into issues, logs or chat transcripts.

| Variable                                                                                                                                       | Needed for                                             | Required?                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------------- |
| `APP_MODE`                                                                                                                                     | `local` (default) or `hosted`                          | Optional locally                             |
| `PORT`, `CLIENT_PORT`                                                                                                                          | API and client ports (3000, 5173)                      | Optional                                     |
| `LLM_PROTOCOL`                                                                                                                                 | `openai`, `anthropic` or `mock`                        | Optional locally                             |
| `LLM_BASE_URL`, `LLM_MODEL`, `LLM_API_KEY`                                                                                                     | Your AI provider                                       | Optional locally; required for hosted AI     |
| `LLM_PRICE_INPUT_PER_MTOK`, `LLM_PRICE_OUTPUT_PER_MTOK`                                                                                        | Spend ceiling and the AI credit bar                    | Optional (cautious defaults when 0)          |
| `PASSPHRASE_01`, `PASSPHRASE_02`                                                                                                               | The two-passphrase AI login (one plain pair)           | Optional locally; hosted needs these or hashes |
| `ACCESS_CODE_HASHES`, `SESSION_SECRET`, `SESSION_TTL_MINUTES`                                                                                  | Hashed login pairs and signed sessions                 | Hosted (secret optional locally)             |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`                                                                                           | Hosted quota storage (`KV_REST_API_*` also read)       | Hosted only                                  |
| `AI_SPEND_CEILING_USD`, `QUOTA_CHAT_PER_CODE`, `QUOTA_CHAT_PER_SESSION`, `RATE_LIMIT_PER_MINUTE`, `CONCURRENCY_PER_CODE`, `CONCURRENCY_GLOBAL` | AI limits                                              | Optional (defaults apply locally and hosted) |
| `ELEVENLABS_API_KEY`, `ELEVENLABS_MODEL_ID`, `ELEVENLABS_VOICE_ID_*`                                                                           | Generating voice lines; optional live Angel voice      | Asset tools (and optional live voice)        |
| `FEATURE_LIVE_TTS`, `QUOTA_TTS_CHARS_PER_CODE`                                                                                                 | Optional live Angel voice                              | Optional                                     |
| `IMAGE_GEN_API_KEY`, `IMAGE_GEN_BASE_URL`, `IMAGE_GEN_MODEL`                                                                                   | Generating images                                      | Asset tools only                             |
| `RAW_ASSET_DIR`                                                                                                                                | Where raw generated files go (`./assets/raw`, ignored) | Asset tools only                             |

`.env.example` documents every variable with safe placeholder values.

## For AI Coding Agents

This section is for any coding agent with terminal and file access (Kiro, Claude Code, Cursor, Copilot, Codex, Aider or similar). Nothing here requires Kiro.

**Check the current state first.** Read the project status at the top of this file and the checkboxes in `.kiro/specs/the-last-house/tasks.md`. Only features that exist can be run; anything marked **Planned, not yet available** cannot. Do not scaffold missing parts or invent commands to fill the gap; report what is missing instead.

Follow these steps in order:

1. **Read** this `README.md`, then `.kiro/specs/the-last-house/PRD.md`, `.kiro/specs/the-last-house/ARCHITECTURE.md`, `.kiro/specs/the-last-house/tasks.md`, and the relevant files in `.kiro/steering/` (`product.md`, `tech.md`, `structure.md`).
2. **Inspect before acting**: read the `package.json` scripts, `.env.example`, the workspace folders and the lockfile. Only use scripts that actually exist.
3. **Check the tools**: `node -v` (22.18 or newer, 24 recommended; the server runs TypeScript directly, which needs 22.18+) and `npm -v` (10 or newer). If Node is too old, tell the user how to upgrade; do not change project files to work around it.
4. **Install only if needed**: if `node_modules` is missing or `package-lock.json` changed, run `npm install` (or `npm ci` for a clean, exact install). Do not delete `node_modules` or the lockfile unless an install error requires it, and say so.
5. **Environment**: if `.env` does not exist and the user wants AI mode, copy `.env.example` to `.env`. **Never overwrite an existing `.env`.** Never print, log or commit its values.
6. **Credentials**: Classic Mode needs none; start it without asking. For AI mode, ask the user for their provider protocol, base URL, model and API key. Never invent credentials, and never use keys found elsewhere on the machine. `LLM_PROTOCOL=mock` lets you test AI mode with no key.
7. **Run** `npm run dev`. It is long-running: start it as a background process if your environment supports that, or ask the user to run it in their own terminal.
8. **Diagnose ordinary setup errors** (port in use, missing dependency, wrong Node version, proxy errors) using [Troubleshooting](#troubleshooting). Do not change the approved architecture, gameplay, specs or steering to make setup pass.
9. **Verify**: `http://127.0.0.1:3000/api/health` returns `ok: true`, and `http://localhost:5173/?bootcheck` shows the check page with **API: ok**. Optionally run `npm run typecheck`, `npm run lint`, `npm test` and `npm run check`; all should pass.
10. **Report** to the user: the local game URL, which services are running and on which ports, whether AI mode is configured, and anything still missing.
11. **Never** deploy, publish, commit or push as part of setup.

## Local AI configuration (bring your own key)

BYOK works only in the local build. The hosted demo uses one fixed server-side provider and a two-passphrase login.

Configure a provider locally in `.env`: set `LLM_PROTOCOL`, `LLM_BASE_URL`, `LLM_MODEL`, `LLM_API_KEY`, then restart `npm run dev`. (An in-game provider form is **planned, not yet available**.)

Supported protocols (any provider that speaks them):

| Protocol    | API format                   | Example base URLs (check your provider's current docs)                         |
| ----------- | ---------------------------- | ------------------------------------------------------------------------------ |
| `openai`    | OpenAI Chat Completions      | `https://api.deepseek.com`, `https://api.x.ai/v1`, `https://api.minimax.io/v1` |
| `anthropic` | Anthropic Messages           | `https://api.deepseek.com/anthropic`                                           |
| `mock`      | No network; scripted replies | (none)                                                                         |

The server tries tool calling first, then JSON mode (openai only), then plain JSON in the text, and remembers which one worked. Replies are checked against a schema with one repair retry; the total time limit is 8 s.

**Login (optional locally)**: if `PASSPHRASE_01` and `PASSPHRASE_02` are set, AI-Enhanced Mode asks for both before the Angel speaks (the same login judges use on the hosted demo). Leave them empty for no login.

**Where your key goes**: only into your local `.env` file and the local server's memory. It is never sent to the browser, written to game saves, browser localStorage, logs or git.

**Credits**: in AI mode a small bar at the top left shows `AI credits NN%` of the spend ceiling (`AI_SPEND_CEILING_USD`, priced with `LLM_PRICE_*`). At 0 it reads "Angel is resting" and the Angel speaks authored Classic lines.

**Test the Angel**: New Game -> AI-Enhanced Mode, leave the house, press **T** and type, then Enter. Near the street lamps, try "Can you make the lamps flicker?": the lamp flickers after you close the locket (Esc) and resume. Ask it to "end the game": it answers in character and nothing happens. If the provider fails, the locket dims and the Angel speaks an authored line; progress is never lost. `LLM_PROTOCOL=mock` gives scripted replies with no key.

**Classic Mode without AI**: choose Classic Story Mode at New Game. No key, no network AI, no login.

## Controls

| Key               | Action                                                                 |
| ----------------- | ---------------------------------------------------------------------- |
| W A S D           | Move                                                                   |
| Mouse             | Look                                                                   |
| Shift             | Sprint                                                                 |
| E                 | Interact (hold to skip a cinematic)                                    |
| T                 | Open or close the Whispering Locket                                    |
| M                 | Quiet Angel: cut the remark playing now, otherwise switch unprompted remarks off / on |
| Left mouse button | Cast the selected spell (hold to charge Arcane Bolt or channel Purify) |
| 1 / 2 / 3         | Arcane Bolt / Purify / Ward                                            |
| Esc               | Pause or close an overlay                                              |

On desktop, gameplay needs a keyboard and mouse (pointer lock).

### Mobile browsers

Supported: Chrome on Android phones and tablets, **landscape only**. The game switches to mobile mode by itself on a touch screen with no mouse. A touch laptop stays in desktop mode.

| Touch control             | Does                                                     |
| ------------------------- | -------------------------------------------------------- |
| Left thumb (left side)    | Move stick; push further to walk faster. Always shown bottom-left (faint at rest, brighter while held) |
| Right thumb (right side)  | Drag to look                                             |
| **E**                     | Interact; hold to skip a cinematic                       |
| **T**                     | The Whispering Locket                                    |
| **Quiet Angel** (locket with a slash, above **Cast**) | Cut the remark playing now, otherwise switch unprompted remarks off / on |
| **Run**                   | Sprint on / off                                          |
| Spell icons               | Pick Arcane Bolt, Purify or Ward (once learned)          |
| **Cast**                  | Tap to cast; hold to charge Arcane Bolt or channel Purify |
| ❚❚                        | Pause (tap the pause screen to resume)                   |

- The first tap asks for full screen and a landscape lock. The browser may refuse either; the game still works.
- Holding the phone upright shows "Rotate your phone" and pauses the game. Cinematics: hold the **E / Hold to skip** button (bottom right) for about 1 s; a ring fills while you hold. A short tap does not skip.
- The game fills the whole visible screen (no side bars, no page scroll or bounce, safe-area insets respected). On a phone the camera caps the horizontal view at about 96 degrees (vertical view lowers on 19.5:9 and 20:9 screens, never below 52 degrees), so wide screens do not squash the scene. The HUD text and touch buttons are larger (44 px or more). Clips show whole (16:9, centred). Desktop is unchanged.
- Settings: **Touch controls** (Auto / On / Off) and **Touch look speed**. These live in `tlh.settings`, never in the save. On a developer machine, `?mobile=1` forces mobile mode and `?mobile=0` forces desktop for one page load.
- Mobile mode picks the Low graphics preset once (you can change it), caps the pixel ratio at 1.5, turns off anti-aliasing and uses a smaller moonlight shadow map. Desktop settings are unchanged.
- In AI-Enhanced Mode the locket's text box stays above the on-screen keyboard; a **Close the locket** button replaces Esc.
- Limits: tested only in Chrome's phone emulation (Playwright), not on a real phone. Frame rate on a real phone is unknown. iOS Safari is not tested and has no full-screen API for pages. "Add to home screen" is not supported.

## Project structure

```
apps/client/                Game client (Vite + React + R3F)
  src/ui/                   Screens, HUD and boot check; locket later
  src/scene/                3D view components (test scene now)
  src/store/                Zustand stores (game state, settings)
  src/services/             API client
  src/game/                 Headless game systems (no React/Three imports)          
  src/content/              Authored data: world, flags, beats, dialogue            
  public/assets/            Final game assets (committed): models, textures, audio, video (cinematic clips)
  e2e/                      Playwright browser tests                                
apps/server/src/            Local API server and shared request handlers
  handlers/                 health, config/status, access/redeem, angel/chat (tts later)
  llm/  limits/  store/     Provider adapters (openai, anthropic, mock); quotas and spend ceiling; usage store (Upstash or memory)
  local.ts                  Local server entry point (port 3000)
packages/shared/src/        zod schemas and types shared by client, server and saves
scripts/                    dev.mjs (runs both services), check-secrets.mjs, check-readme-sync.mjs
api/                        Vercel Function entry points (hosted): health, config/status, access/redeem, angel/chat. `vercel.json` sets build, output and headers. GitHub Actions (`.github/workflows/ci.yml`) checks every push; Vercel deploys from Git.
tools/                      Asset tools: gen-voice.mjs (ElevenLabs: `all` makes every voice line), gen-sound.mjs (ElevenLabs: `all` makes every sound effect and ambience loop from sound-cues.mjs; `dry-run` shows the credit estimate), hash-access-code.mjs (makes the hashed AI login line)
assets/src/  assets/raw/    Blender sources; raw generator output (ignored)
.github/workflows/ci.yml    CI: typecheck, lint, test, check, build
.kiro/steering/             Always-on project rules (product, tech, structure, canon, story flow, memory)
.kiro/specs/the-last-house/ PRD, architecture, requirements, design, tasks, docs/
.kiro/hooks/                Kiro agent hooks
.kiro/memory/               Development memory (decisions, gotchas, handoffs)
```

Unit tests live next to the code they test (`*.test.ts`, `*.test.mjs`). Playwright tests live in `apps/client/e2e/`.

## Testing and troubleshooting

### Scripts

These match `package.json` exactly (`npm run check` fails if they drift).

| Command             | What it does                                                                            |
| ------------------- | --------------------------------------------------------------------------------------- |
| `npm run dev`       | Client on 5173 and API on 3000, with `[client]`/`[api]` log prefixes; Ctrl+C stops both |
| `npm run build`     | Production build of the client into `apps/client/dist`                                  |
| `npm run preview`   | Serve the production client build locally (static files only, no API)                   |
| `npm test`          | Unit tests for shared, server, client stores and scripts (`vitest --run`)               |
| `npm run test:e2e`  | Playwright browser smoke test (starts the client itself; run `npx playwright install chromium` once first)        |
| `npm run typecheck` | TypeScript checks for the root configs and every workspace                              |
| `npm run lint`      | ESLint for the whole repository                                                         |
| `npm run check`     | Secret scan of tracked and staged files, asset file-name case check (Linux), plus the README/`.env.example` sync check |

To scan only staged files before a commit: `node scripts/check-secrets.mjs --staged`.

### Deploying to Vercel

For the repository owner only; setup and local runs never deploy. Live site: https://thelasthouseonmaplestreet.vercel.app. In Vercel, import the repo (preset Other; `vercel.json` sets build, output, headers and the SPA rewrite). Set the Production Branch to `feat/phase1-foundations` (Settings, Environments, Production, Branch Tracking) and Node.js to 24.x.

- **Classic only**: add `APP_MODE=hosted`. With no provider and no Redis, `/api/config/status` reports `aiAvailable: false` and the game plays Classic.
- **Hosted AI** needs all of these (names only; values go in Vercel by hand, secrets as Sensitive): `APP_MODE`, `LLM_PROTOCOL`, `LLM_BASE_URL`, `LLM_MODEL`, `LLM_API_KEY`, `SESSION_SECRET` (16+ characters, 32+ advised), `ACCESS_CODE_HASHES` (or `PASSPHRASE_01` and `PASSPHRASE_02`), and the Upstash Redis pair (`UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`, or the `KV_REST_API_URL` and `KV_REST_API_TOKEN` that the Vercel Upstash integration adds). If any is missing, AI stays off on purpose (fail closed). `AI_SPEND_CEILING_USD` defaults to 25.
- Make the login hash line with `node tools/hash-access-code.mjs` (reads the pair from `.env`, writes a git-ignored file).
- To lock the site to your own IP, add a Vercel Firewall rule that denies all other IPs, and delete it before judging.

Full steps: `.kiro/specs/the-last-house/docs/hosting-ops.md` sections 9 and 10.

### Troubleshooting

| Problem                                              | Fix                                                                                                         |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `EADDRINUSE` on 3000 or 5173                         | Another process uses the port. Stop it, or set `PORT` / `CLIENT_PORT` in `.env`.                            |
| `node: command not found`, or syntax errors on start | Install Node 24 LTS (22.18 minimum). `[dev] Node ... is too old` means the same.                            |
| `[dev] Dependencies are missing`                     | Run `npm install` in the repository root.                                                                   |
| `[api] Configuration error: ...`                     | A value in `.env` is invalid (for example `APP_MODE` or `PORT`); the message names it.                      |
| `npm install` fails with `ERESOLVE`                  | Use the pinned versions in `package.json` and `npm ci`; do not add `--force` or `--legacy-peer-deps`.       |
| Black screen                                         | Your browser or GPU lacks WebGL 2. Use desktop Chrome, Edge or Firefox and update graphics drivers.         |
| No sound                                             | Click once on the warning screen; browsers block audio until you interact.                                  |
| Mouse look stops after Esc                           | Expected: click the game to resume. Browsers block re-locking the mouse for about a second.                 |
| AI mode says the locket is cold                      | Check the `LLM_*` values or re-enter them in the game; try `LLM_PROTOCOL=mock`; check `/api/config/status`. |
| `/api` requests fail in dev                          | Make sure the API started (`[api]` lines in the terminal) and nothing else uses port 3000.                  |

This list will grow with real errors met during development.

### Reset local game progress

Settings -> Reset progress. Or, in the browser devtools console on the game page: `localStorage.removeItem('tlh.save')`. Settings are stored separately under `tlh.settings`.

### Smoke-test checklist

Works now:

- [ ] `npm run dev` starts both services with no errors.
- [ ] `/api/health` returns `ok: true`, directly on port 3000 and through the client at `http://localhost:5173/api/health`.
- [ ] `/?bootcheck` shows **API: ok** and **WebGL 2: available**, and the foggy test scene renders.
- [ ] `npm run typecheck`, `npm run lint`, `npm test` and `npm run check` all pass.
- [ ] Mobile (emulated): Chrome devtools device mode, a phone in landscape, reload. The pause screen says "Tap to resume" and the touch buttons show after a tap. `npm run test:e2e` runs the same in `apps/client/e2e/mobile.spec.ts`.

- [ ] The warning screen and main menu appear; audio starts after the first click.
- [ ] New Game -> Classic starts at Elena's home; WASD, mouse look and E work.
- [ ] The locket can be found and opened with T.
- [ ] Quitting to the menu shows Continue; Continue resumes at the last checkpoint.
- [ ] AI mode with `LLM_PROTOCOL=mock` answers in the locket.

## Built with Kiro

- **Specs**: `.kiro/specs/the-last-house/` holds the PRD, architecture, requirements, design and tasks that the game was built from.
- **Steering**: `.kiro/steering/` holds the always-on rules (product, tech, structure, story canon).
- **Memory**: `.kiro/memory/` is a plain-markdown log of decisions and gotchas that carries context between sessions.

- **Steering** (`.kiro/steering/`): product rules, tech conventions, structure and story canon (always loaded), and a story-flow summary (loaded for content files).
- **Specs** (`.kiro/specs/the-last-house/`): `requirements.md`, `design.md` and `tasks.md` (Kiro-native, with traceability), plus the PRD, architecture and detailed docs (beat sheet, level manifest, contracts, puzzles, tuning, cinematics, Angel, hosting, assets, scripts).
- **Hooks** (`.kiro/hooks/`): a canon consistency review on story files and a TypeScript quality check on save.
- **Refinement workflow** (`.kiro/steering/spec-implementation-refiner.md`): reviews a feature spec before coding.

## Assets and credits

Final game assets are committed under `apps/client/public/assets/` so a fresh clone runs. Raw generator output in `assets/raw/` is git-ignored. Third-party and AI-generated assets are listed in [CREDITS.md](CREDITS.md).

Cinematics are 16 MP4 clips (H.264 + AAC, 1280x720, about 84 MB) in `apps/client/public/assets/video/`, one per clip id in `apps/client/src/content/video/clips.ts`, named `<clipId>.mp4`. The voices are inside the clips. The game plays them full screen; if a file is missing or fails to load, a black placeholder runs for the clip's length so the story never stops. A test checks that every clip id has a file. To replace a clip, keep the name, then remux for fast start without re-encoding: `ffmpeg -i in.mp4 -c copy -movflags +faststart <clipId>.mp4`.

## License

MIT. See [LICENSE](LICENSE).
