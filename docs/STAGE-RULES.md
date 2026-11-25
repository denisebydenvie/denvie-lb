# Stage Rules

This project is built in stages, each in a fresh session. These rules apply to every stage.

## Start of every stage
1. Read `CLAUDE.md` and `PROGRESS.md`.
2. Then read only the sections of `docs/CLIENT-PROMPT.md` that the current stage needs.
   The relevant sections are listed next to each stage in `PROGRESS.md`.

## During a stage
- Do only the requested stage. Never start the next one.
- Read the current docs for a library before using it: Payload, Neon, UploadThing,
  GSAP, Lenis, Next.js, Tailwind, and anything else. Don't rely on memory.
- Follow ponytail's approach: the simplest working solution, reuse existing code and
  libraries, no unnecessary abstractions, small components, flat structure.
- Respect the "Keep it extractable" section of `docs/CLIENT-PROMPT.md`:
  - brand values only in the tokens file / CSS variables
  - client content only in the typed config file or the CMS
  - generic, prop-driven components in `/components/sections` and `/components/motion`
  - brand-specific logic in clearly separated files
- Never commit secrets (tokens, passwords, connection strings). Use `.env` only, and
  list variable names in `.env.example` with no values.
- Ask me before making any major decision the sources can't answer.
- If you are running low on room, stop at a clean point and write the exact next step
  into `PROGRESS.md`.

## End of every stage
1. Run the relevant checks (lint, typecheck, build, tests, or a Playwright screenshot,
   whichever apply).
2. Update `PROGRESS.md` for the stage: what was built, files changed, decisions made,
   known issues, the next step, and anything hardcoded that should become configurable.
3. Commit with a clear message.
4. Stop and wait for my review.
