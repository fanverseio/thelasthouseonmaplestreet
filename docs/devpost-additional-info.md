# Devpost "Additional info" answers

Items in [BRACKETS] are for the author to fill in or confirm. Do not commit real passphrases.

## Sponsor / Special Prizes
Tick only what is true:
- Best Demo: no tick needed if the form has none (it is awarded from scores).
- Bonus Blog Prize: only after you publish a public blog post that says it is for Kiroween 2026.
- Social Blitz: only after you post, starting with #KiroweenHackathon26, and add the link.
- Best Kiro Crew App, Student, Startup, Ghost of Kiroween Past: leave unticked unless true.

## Category
Costume Contest

## Public GitHub repo URL
https://github.com/fanverseio/thelasthouseonmaplestreet

(Before submitting: the repo must be public, show the MIT license in the About box, have `.kiro/` at the root, and have all work pushed.)

## Working demo URL
https://thelasthouseonmaplestreet.vercel.app

## Testing instructions or credentials
Use desktop Chrome (Edge and Firefox also work). Keyboard and mouse needed. Safari is not tested.

1. Open the link. Accept the content warning. Click New Game, then Classic Story Mode. Classic needs no login and plays the whole story (about 25 to 30 minutes, two endings).
2. For AI-Enhanced Mode: click New Game, then AI-Enhanced Mode, and log in with the two passphrases:
   - Passphrase 1: [PASTE]
   - Passphrase 2: [PASTE]
   Press T in the game to open the locket and type to the Angel.
3. If AI fails or the quota ends, the game falls back to Classic lines and keeps your progress.
4. Controls: WASD move, mouse look, Shift sprint, E interact (hold E to skip a cinematic), T locket, left mouse cast, 1/2/3 spells, Esc pause.
5. Run it locally: README.md in the repo. `npm install`, then `npm run dev`, then open http://localhost:5173. No API key needed.

## How the project meets the main technology requirement (Kiro)
The Last House on Maple Street was built with Kiro. The `.kiro/` folder is at the repo root.

- Spec-driven development: `.kiro/specs/the-last-house/` holds the PRD, architecture, requirements, design and a task list. The build followed the tasks. Detail docs (beat sheet, level manifest, puzzles, combat tuning, Angel rules, contracts) sit next to them. A refinement pass for the Angel's world actions has its own proposed requirements, design and tasks.
- Steering: `.kiro/steering/` has always-on rules for product, tech stack, repo structure, story canon (facts the writing and the Angel must never change), story flow and a memory rule. Canon steering is the reason the AI Angel stayed consistent.
- Agent hooks: three hooks in `.kiro/hooks/`. One checks story files against canon. One runs a TypeScript quality check. One records decisions in the dev memory log.
- Development memory: `.kiro/memory/` is a plain-markdown log of decisions and gotchas, so context carried between sessions and agents.
- Kiro Crew: [CONFIRM: describe what you used it for, for example background sub-agents for parallel work, scheduled checks, and live browser tests of the hosted site].
- MCP: [CONFIRM: for example Vercel MCP for deploy checks, a Blender socket for 3D work, ComfyUI for cinematics]. Say only what you really used.
- Property-style testing: seeded random loops (no extra library) check that random Angel actions never make the good ending unreachable. Headless tests play the story to both endings from every checkpoint. About 1,265 tests in total [CONFIRM the number by running the tests].
- Custom agents and Kiro powers: [CONFIRM or delete these two lines if not used].

What Kiro did for the project: the specs and steering turned a large idea (six sequences, six puzzles, two endings, a safe AI layer) into small tasks that could be built and tested one at a time. The AI never changes story state. It only proposes, and the game checks every proposal.
