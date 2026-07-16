# AI Website Builder — Project Documentation

**Status:** Living document — updated after every phase
**Last updated:** Phase 0 (Planning)

---

## 1. Product Vision

A SaaS platform where a client enters business information, an AI generates a
complete website as a single structured JSON document, and the frontend
renders that JSON into a live, styled website. Editing the JSON — by AI
regeneration or manual edit — updates the live website instantly. No code
changes, no redeploy.

This mirrors the model used by Elementor AI, 10Web, Lovable, and v0.dev, but
scoped down to a single-JSON-source-of-truth architecture, which is simpler
to reason about, cheaper to run, and easier to keep deterministic.

---

## 2. Core Architectural Principle: JSON as the Single Source of Truth

The website is **never** a set of hand-authored React pages per client. It is
one JSON document (we'll call it `SiteSpec`) that fully describes:

- Site metadata (name, SEO, favicon)
- Theme (colors, fonts, spacing scale)
- Navigation structure
- An ordered list of sections (hero, about, services, testimonials, etc.),
  each with a `type` and a `props` payload
- Footer content

The frontend has a **fixed set of section renderer components** (Hero,
About, Services, ContactForm, etc.). A single dynamic page component reads
the JSON, walks the `sections` array, and renders the matching component for
each `type` with its `props`. This is what makes "edit JSON → site updates"
possible with zero redeploys — the render path is generic, not per-client.

```
AI Generation → Zod Validation → Supabase (JSON storage) → Fetch → Dynamic Renderer → Live Site
```

### Why a validation layer between AI and storage matters
AI output is non-deterministic. We never trust raw AI JSON directly. Every
generation passes through a **Zod schema** that acts as a contract. If the AI
output doesn't match the schema, we reject/retry rather than saving malformed
data that would crash the renderer. This is the same "deterministic compiler
layer separating AI planning from rendering" pattern used in production
website builders — AI proposes, schema disposes.

---

## 3. Tech Stack & Responsibilities

| Layer | Technology | Responsibility |
|---|---|---|
| Framework | Next.js 16 (App Router) | Routing, SSR/ISR, API routes |
| UI | React 19 + TypeScript | Component rendering |
| Styling | Tailwind CSS + shadcn/ui | Design system, editor UI (not the rendered sites — see note below) |
| Auth | Clerk | User accounts, session, org/multi-tenant support |
| Database | Supabase (Postgres) | Store SiteSpec JSON, site metadata, user↔site mapping |
| Storage | Supabase Storage | Uploaded/generated images |
| Validation | Zod | Schema contract for SiteSpec, shared between server and client |
| AI | OpenAI/Claude API | Generates SiteSpec JSON from business input |
| Hosting | Vercel | Deployment, edge functions, ISR |

**Important distinction:** Tailwind/shadcn are used to build the **builder
app itself** (dashboard, editor, forms). The **rendered client websites**
need their own dynamic styling system driven by the JSON's `theme` object
(colors/fonts as CSS variables), since we can't hardcode Tailwind classes
per client at build time. We'll cover this in Phase 3.

---

## 4. End-to-End Workflow

1. Client fills out a business-info form (name, industry, description, goals, contact info, brand preferences).
2. Next.js API route receives and validates the raw input (Zod).
3. API route calls the AI provider with a structured prompt + the `SiteSpec` JSON schema, requesting strict JSON output.
4. AI response is parsed and validated against the same Zod `SiteSpec` schema.
   - If invalid → retry with error feedback to the model (bounded retries), or fail gracefully.
5. Valid `SiteSpec` is persisted to Supabase (`sites` table, JSON/JSONB column) linked to the authenticated user (Clerk).
6. Frontend site route (`/site/[siteId]` or a custom domain resolver) fetches the JSON from Supabase.
7. A single dynamic renderer component maps `sections[].type` → React component and renders the page.
8. Theme (colors/fonts), SEO meta tags, images, nav, and section order are all derived from the JSON — never hardcoded.
9. Any update to the JSON (AI regeneration or manual edit in a future editor UI) is immediately reflected on next page load/revalidation — no redeploy.

---

## 5. Folder Structure (Clean / Feature-Based)

```
src/
├── app/                          # Next.js App Router routes only
│   ├── (marketing)/              # Public marketing pages for the SaaS itself
│   ├── (dashboard)/              # Authenticated builder dashboard
│   │   └── dashboard/
│   ├── site/[siteId]/            # Public dynamic renderer for generated sites
│   ├── api/
│   │   ├── sites/route.ts        # CRUD for SiteSpec
│   │   └── generate/route.ts     # AI generation endpoint
│   └── layout.tsx
│
├── features/                     # Feature-based business logic (the core of clean architecture here)
│   ├── site-generation/
│   │   ├── schema/               # Zod schemas (SiteSpec, sub-schemas)
│   │   ├── services/             # AI prompt builder, AI client wrapper
│   │   ├── repository/           # Supabase read/write for sites
│   │   └── types/
│   ├── site-rendering/
│   │   ├── components/           # Section renderers: Hero, About, Services...
│   │   ├── renderer/             # SectionRenderer.tsx (type -> component map)
│   │   └── theme/                # Theme-to-CSS-variable logic
│   └── auth/
│       └── ...                   # Clerk helpers, guards
│
├── shared/
│   ├── components/ui/            # shadcn/ui primitives
│   ├── lib/                      # supabase client, utils, constants
│   └── types/                    # cross-feature shared types
│
└── config/
    └── env.ts                    # typed environment variable access
```

**Principle applied:** each `features/*` module owns its schema, service,
repository, and components — nothing reaches into another feature's
internals. `app/` stays thin: routes call feature services, they don't
contain business logic. This keeps AI-generation logic, rendering logic, and
auth logic independently testable and replaceable (Dependency Inversion —
API routes depend on feature service *interfaces*, not concrete
implementations).

---

## 6. SOLID Application Notes

- **S**ingle Responsibility: schema validation, AI calling, DB access, and
  rendering are separate modules — never mixed in one file.
- **O**pen/Closed: adding a new section type (e.g., "Pricing") means adding
  one new component + one schema entry + one map entry — no changes to the
  renderer engine itself.
- **L**iskov Substitution: all section components implement the same props
  contract (`SectionProps<T>`), so any section can be swapped without
  breaking the renderer.
- **I**nterface Segregation: AI service interface only exposes
  `generateSiteSpec()`, not internal prompt details, to consumers.
- **D**ependency Inversion: API routes depend on a `SiteRepository`
  interface; the Supabase implementation is injected, so swapping databases
  later doesn't touch route code.

---

## 7. Phase Roadmap

| Phase | Name | Deliverable |
|---|---|---|
| 0 | Planning & Documentation | This document |
| 1 | Project Foundation | Next.js 16 project, TS config, Tailwind, shadcn/ui, folder structure, env setup |
| 2 | SiteSpec Zod Schema | Full schema for theme, SEO, nav, sections, footer |
| 3 | Dynamic Rendering Engine | Section component map + theme-to-CSS-variable system + sample static JSON render |
| 4 | Supabase Integration | DB schema, repository layer, CRUD API routes |
| 5 | Clerk Authentication | Auth guards, user↔site ownership |
| 6 | AI Generation Pipeline | Prompt design, AI client wrapper, generate API route, validation/retry loop |
| 7 | Business Info Intake Form | Client-facing form → API → generation trigger |
| 8 | Live Preview & Public Site Route | `/site/[siteId]` fully dynamic render, SEO metadata injection |
| 9 | Editing & Regeneration | Manual JSON edit / section-level AI regen |
| 10 | Deployment & Hardening | Vercel config, error boundaries, rate limiting, logging |

Each phase will follow this format:
1. Objective
2. Files to create/modify
3. Production-quality code
4. Explanation of how it works
5. Testing instructions
6. Git commit commands
7. Refactor suggestions before moving on

---

## 8. Git Workflow Convention

- Branch per phase: `phase-1-foundation`, `phase-2-schema`, etc., merged to `main` after confirmation.
- Commit message format: `feat(phaseN): short description` / `chore:` / `fix:`
- Each phase ends with a tagged commit: `git tag phase-1-complete`

---

## 9. Environment Variables (introduced progressively per phase)

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
OPENAI_API_KEY=        # or ANTHROPIC_API_KEY=
```

---

*Next: Phase 1 — Project Foundation.*
