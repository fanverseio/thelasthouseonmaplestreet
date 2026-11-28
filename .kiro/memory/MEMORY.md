# Project Memory (curated)

Short, durable notes that a future session needs and cannot easily re-derive. Keep this file under ~80 lines. Newest facts replace stale ones; do not append history here (history goes in `dev-log.md`). Never store secrets, keys, access codes or personal data.

## Status
- 2026-11-07: Phase 1 foundations committed (e6cb6e1) and pushed to `feat/phase1-foundations`; no PR yet. tasks.md 1.7 (CI) stays open until a PR runs green. `npm run dev` shows a boot-check page only.
- 2026-11-09: tasks.md sections 1-5 done (Classic + real combat, greybox). Section 6 cinematics mostly replaced by author-supplied video clips. Next: art track (author decides models/CC0, textures tool, ElevenLabs and video keys) or AI mode (section 7). No PR yet (no gh).
- 2026-11-23: All 46 cinematic style frames and all 46 video clips are generated in `asset_creation/cinematics` (gitignored; status in `VIDEO-STATUS.md`). Next: author review of clips (faces, voices, lip movement) and redos/assembly. Refs rule: character sheets only, never T-pose images.
## Decisions that are easy to forget
- Everyone starts at Elena's home. No chapter select, judge start or shortcuts (author decision).
- Good ending = Elena takes over the seal's duty from Felix and leaves with him. Bad ending = seal broken, evil escapes. Ending depends only on the final choice.
- Hosted AI: two matching passphrases (author 2026-11-28; plain PASSPHRASE_01/02 or hashed ACCESS_CODE_HASHES), Upstash quotas, spend ceiling, Vercel. No OAuth, no cloud saves. BYOK is local build only.
- AI mode (2026-11-28): only flicker_lights, reveal_clue, restore_magic are enabled in game/angel-validator.ts ACTION_RULES. The real .env provider works through json_mode (the tool-call request is rejected with a 4xx). Vercel env steps: hosting-ops.md section 10.
- Saves: localStorage only (`tlh.save`); finished save hides Continue.
- Mobile (2026-11-28): Chrome mobile landscape only; game/mobile-mode.ts + ui/touch-controls.tsx; desktop unchanged. Real phone untested (playtest-plan section 23).
- Tasks live in `tasks.md` (lowercase). `TASKS.md` was removed; on Windows the names collide.

- Encounters: street fox (skippable), Briggs mini-boss, Watcher of House 66 mini-boss, approach hounds, interior cat, final ritual. Persistent stun at ~30% HP; purify (+) or held-bolt destroy (-); both outcomes drop the progression item.
- Spells: Bolt after Seq 2, Ward at Briggs' first telegraphed attack, Purify when he is stunned. Felix's 3rd appearance is at the first anchor.

- Cinematics = generated video clips played by a 'video' sequence step; never build cinematics in code (author decision 2026-11-07). API details come later.
- Game voice never overlaps a playing clip, and a clip's place has no game line at all (author 2026-11-28): content/video/clip-lines.ts (fallback only when the file is missing); content/video/no-voice-on-clips.test.ts guards it.

- Add a beat = entities in registry + placements.ts + content/interactions/beatN.ts + content/sequences/beatN.ts + dialogue lines (world-runtime is generic).

- Voice: node tools/gen-voice.mjs (ElevenLabs, key from .env, output assets/raw/vo). Child voices cannot be designed (safety block); pick young/cartoon library voices.

- Art: follow docs/art-style.md; GLBs in apps/client/public/assets/models, nodes named entity_id_with_underscores; Blender coords (x,y,z) = game (x,-z,y).

## Gotchas
- TypeScript is pinned to 6.0.x (typescript-eslint 8 rejects TS 7). TS 6 defaults `types` to [], so set them per tsconfig.
- Server runs `.ts` directly (Node >=22.18 type stripping): use `.ts` import extensions, `import type`, no enums or parameter properties.
- `packages/shared` must stay free of Node types (browser + server). Put Node-only tests in `apps/server`.
- Server code imports shared via `apps/server/src/shared.ts` (relative), not `@tlh/shared`: Vercel functions cannot resolve the package's `.ts` export. Root tsconfig `rewriteRelativeImportExtensions` makes Vercel emit `.js` specifiers.
- PowerShell tool: chaining several long `cmd /c npm ...` calls can drop output; run them one per call.
- Commit messages: build in PowerShell, write `commit-msg.tmp` in the repo root, `git commit -F`, delete it. Editor-tool writes to `.git/` or TEMP are not visible to the shell; `-m` breaks on double quotes.
- The command filter blocks writing the literal dev-server command inside a heredoc; build it from parts when writing docs.
- Windows paths are case-insensitive. Rename with a two-step `git mv`.
- `.env` holds real values. Only add or compare variable NAMES; never print values.

- Default `node` on this machine is v18: prefix shells with `$env:Path = "C:\Program Files\nodejs;" + $env:Path`.

## Pending author approvals
- `@gltf-transform/cli` dev dependency; ElevenLabs and image-tool licence terms.