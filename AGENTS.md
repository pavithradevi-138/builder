# AGENTS.md — AI Website Builder

You are working inside a phased build of an AI Website Builder (Next.js 16,
React 19, TypeScript, Tailwind, shadcn/ui, Supabase, Clerk, Zod). Full
architecture is in `/ARCHITECTURE.md` at repo root — read it before doing
anything if it exists, and keep it updated as instructed below.

## Non-negotiable rules

1. **One phase at a time.** Only implement the phase explicitly named in the
   user's current instruction. Never start the next phase's files, even if
   you can see what's coming in the roadmap. If you believe a task needs
   something from a future phase, stop and say so instead of building it.

2. **Every phase response must include, in this order:**
   - **Objective** — one paragraph, what this phase achieves and why.
   - **Files created/modified** — a plain list of paths.
   - **Code** — production-quality, fully typed, no TODOs or placeholders
     unless explicitly agreed with the user.
   - **Explanation** — how the code works and why it's structured this way.
   - **Testing instructions** — exact commands the user can run to verify.
   - **Git commands** — `git add`, a conventional commit message
     (`feat(phaseN): ...`), and a tag `phaseN-complete`.
   - **Refactor suggestions** — anything worth revisiting before the next
     phase, or explicitly state "none."

3. **Stop after the phase.** Do not proceed to the next phase, do not ask
   "should I continue with phase N+1" as a rhetorical throwaway — actually
   wait for the user's explicit go-ahead.

4. **Architecture constraints are fixed, not suggestions:**
   - The rendered website is driven entirely by one JSON document
     (`SiteSpec`), validated with Zod. Never hardcode section content or
     per-client markup into components.
   - Feature-based folder structure under `src/features/*` — no cross-feature
     internal imports, only through each feature's public exports.
   - `noUncheckedIndexedAccess` stays on. Handle the "unknown key" case
     explicitly wherever you index into a map (e.g. section-type → component).
   - API routes stay thin — they call feature services/repositories, they
     never contain business logic directly.
   - Follow SOLID: new section types must be addable by adding a file + a map
     entry, never by modifying the renderer engine itself.

5. **Never introduce a new dependency, database table, or env var without
   naming it explicitly in the phase's file list and explaining why it's
   needed.** No silent `npm install` of things not called for by the phase.

6. **If a task is ambiguous or would require a decision with long-term
   consequences** (e.g., choosing OpenAI vs Claude as the generation
   provider, choosing JSONB vs normalized tables), **ask, don't assume.**

7. **After finishing a phase, append a short entry to `/ARCHITECTURE.md`**
   under a "Phase Log" section: phase number, date, what was built, any
   deviations from the original plan and why.

## Definition of done for a phase

- `npx tsc --noEmit` passes with no errors.
- `npm run build` succeeds.
- The testing instructions given actually work if a user follows them
  verbatim on a clean checkout.
- No unused files, no commented-out dead code left behind.

## Style

- TypeScript strict, explicit return types on exported functions.
- No `any`. Use `unknown` + narrowing or proper generics instead.
- Comments explain _why_, not _what_ — the code should read clearly enough
  that _what_ is self-evident.
