## Inspiration

Halloween night. A mother's son is gone, the street is empty, and the one thing she owns that talks back is her grandmother's locket. We wanted a horror game built on unease more than jump scares, where the monsters are victims and the scary part is what the family left behind. The "costume" is the locket: the Angel inside it wears whatever mood your choices give it.

## What it does

**The Last House on Maple Street** is a first-person horror game that runs in a desktop browser. You play Elena Hart, searching Maple Street for her eight-year-old son Felix. About 25 to 30 minutes, start to finish.

- Six horror sequences, six puzzles, two mini-bosses, a final ritual and exactly two endings. Only your last choice decides the ending.
- Three spells: Arcane Bolt, Purify and Ward. Weakened enemies kneel. You can save them with Purify or destroy them with a charged bolt. A hidden morality score shapes the Angel's tone and the locket's look.
- 16 video cinematics, full voice acting and subtitles.
- Mobile browser mode (Chrome on Android, landscape).

Two modes share one story and one save format:

- **Classic Mode**: fully authored. No AI, no network, no login.
- **AI-Enhanced Mode**: you type to the Angel in the locket. It remembers the conversation and can propose small world changes (flicker the lamps, reveal a clue, restore magic). The game checks every proposal before anything happens. If the AI fails, the game falls back to Classic lines with no lost progress.

## How we built it

- **Client**: React, Vite, TypeScript (strict), Three.js with React Three Fiber, Zustand, plain WebAudio.
- **Game logic**: plain TypeScript with no React or Three imports, so it runs headless. Tests play the story to both endings from every checkpoint.
- **Server**: TypeScript handlers shared by Vercel Functions (hosted) and a small Node server (local). AI goes through generic OpenAI-format and Anthropic-format adapters, plus a `mock` provider that needs no key.
- **Hosted limits**: Upstash Redis for quotas, rate limits and a global spend ceiling. If Redis is down, AI turns off and the game plays Classic.
- **Assets**: models made in Blender, voice from ElevenLabs, cinematics made as AI-generated video clips. AI-generated assets are marked in CREDITS.md.

**How we used Kiro.** The project is spec-driven:

- `.kiro/specs/the-last-house/` holds the PRD, architecture, requirements, design and a task list that the build followed.
- `.kiro/steering/` holds always-on rules: product, tech, structure and story canon (facts the Angel and the writing must never change).
- `.kiro/hooks/` runs a canon check on story files and a TypeScript check on save.
- `.kiro/memory/` is a plain-markdown log of decisions and gotchas, so context carried between sessions.

## Challenges we ran into

- **Keeping an LLM from breaking a horror story.** The model can only propose. The engine checks that the target exists, is allowed, is nearby and is off the critical path. The Angel can never set story flags, force an ending or block the good ending. We tested this with hostile input.
- **Cost and abuse on a public demo.** A private two-passphrase login, quotas per login, and a spend ceiling. Keys stay on the server and never reach the browser.
- **Providers differ.** Structured output works differently across vendors, so the adapters try tool calling, then JSON mode, then plain JSON, with one repair retry.
- **Browser limits.** Large video clips, fog and shadows on weak GPUs, and a touch layout that fits real phone screens.
- **Time.** Six sequences, six puzzles and full voice in a few weeks meant a strict cut list.

## Accomplishments that we're proud of

- A story that is complete and has two real endings, in a browser tab.
- AI mode that changes the game without ever being able to break it, with fallback that loses nothing.
- 1,265 automated tests, including headless playthroughs to both endings.
- A README that lets a person or a coding agent clone, install and run the game with no `.env`.

## What we learned

- Write the rules (canon, flags, what the AI may touch) before the code. Steering and specs made later changes cheap.
- Treat model output as untrusted input, like any other user input.
- Test the failure path first. Most of AI mode's value is that it fails safely.

## What's next for The Last House on Maple Street

- Side quests and rare "glitches" in AI mode (designed, not built).
- Live voice for the Angel.
- An in-game form for your own AI provider in the local build.
- Real-phone testing and performance work, then replacing the remaining greybox art.
