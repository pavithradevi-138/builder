# AI Website Builder - Architecture

Version: 1.0

Author: Pavithra Devi

---

# 1. Project Vision

## Goal

Build an AI-powered Website Builder that can create and manage websites for any business using a single JSON document.

The website should never contain hardcoded content.

Instead, every piece of information should come from a JSON file (called SiteSpec).

Examples:

- Car Garage
- Restaurant
- Hospital
- Real Estate
- Gym
- Salon
- Portfolio
- Corporate Company

All should use the same rendering engine.

---

# 2. Main Concept

Traditional Website

Content
↓

HTML
↓

Website

Whenever content changes,
developer edits HTML.

---

Our AI Website Builder

Business Details
↓

AI
↓

SiteSpec JSON
↓

Database
↓

Renderer
↓

Website

Whenever content changes,

only JSON changes.

No code changes.

No redeployment.

---

# 3. Core Principles

The application follows these principles.

### 1. JSON First

Everything comes from JSON.

No hardcoded text.

No hardcoded images.

No hardcoded colors.

No hardcoded fonts.

---

### 2. Component Based

Every website is built using reusable components.

Example

Hero

About

Services

Gallery

FAQ

Contact

Footer

Each component is independent.

---

### 3. Theme Driven

The same content should work with multiple themes.

Example

Modern Theme

Luxury Theme

Corporate Theme

Minimal Theme

Only the design changes.

Content stays the same.

---

### 4. AI Generates Data

AI never generates HTML.

AI generates JSON only.

JSON is validated.

Then rendered.

---

# 4. High Level Architecture

Business Owner

↓

Business Form

↓

AI

↓

SiteSpec JSON

↓

Validate JSON

↓

Save in Database

↓

Website Renderer

↓

Theme

↓

Live Website

---

# 5. Technology Stack

Frontend

- Next.js 16
- React 19
- TypeScript

Styling

- Tailwind CSS
- CSS Variables

UI Components

- shadcn/ui

Validation

- Zod

Authentication

- Clerk

Database

- Supabase

Storage

- Supabase Storage

AI

- Claude
- OpenAI

Deployment

- Vercel

---

# 6. Project Structure

src/

app/

features/

shared/

config/

hooks/

schemas/

types/

public/

Every feature should be independent.

Example

features/

site-renderer/

theme/

builder/

auth/

---

# 7. SiteSpec JSON

Every website is represented by one JSON document.

Example

Site

SEO

Theme

Navigation

Sections

Footer

Everything is stored here.

---

Example

{
"theme": {},
"navigation": {},
"sections": [],
"footer": {}
}

---

# 8. Sections

Every section is a reusable block.

Example

{
"id":"hero",
"type":"hero",
"enabled":true,
"props":{}
}

The renderer reads this block.

Then loads the Hero component.

---

# 9. Section Renderer

Renderer Flow

Read SiteSpec

↓

Loop through sections

↓

Find component

↓

Pass props

↓

Render

Pseudo code

sections.map(section){

Component = Registry[section.type]

<Component {...section.props} />

}

The renderer never knows business details.

It only renders components.

---

# 10. Section Registry

Every section type has a React component.

Example

hero

↓

Hero.tsx

about

↓

About.tsx

services

↓

Services.tsx

gallery

↓

Gallery.tsx

faq

↓

FAQ.tsx

contact

↓

Contact.tsx

footer

↓

Footer.tsx

Adding a new section only requires

1.

Create component

2.

Register component

Done.

---

# 11. Theme Engine

Theme controls only design.

Example

Theme

↓

Colors

Fonts

Spacing

Radius

Buttons

Cards

Shadows

Nothing else.

Business content never belongs here.

---

# 12. Database

Supabase stores

Users

↓

Websites

↓

SiteSpec JSON

↓

Images

↓

Domains

Each website has one SiteSpec.

---

# 13. AI Flow

Business Details

↓

Prompt Builder

↓

Claude

↓

SiteSpec JSON

↓

Validate

↓

Store

↓

Render

The AI never creates React components.

The AI never creates HTML.

The AI only creates JSON.

---

# 14. Development Roadmap

Phase 1

Project Setup

Phase 2

SiteSpec Schema

Phase 3

Renderer

Phase 4

Theme Engine

Phase 5

Section Editor

Phase 6

Supabase

Phase 7

AI Generation

Phase 8

Multi Tenant

Phase 9

Publishing

Complete one phase before starting the next.

---

# 15. Git Workflow

main

↓

phase-1

↓

Merge

↓

phase-2

↓

Merge

↓

phase-3

Every phase has its own branch.

---

# 16. Coding Standards

Always use

TypeScript

Strict Mode

Reusable Components

Feature Based Architecture

SOLID

DRY

KISS

Never duplicate code.

---

# 17. Future Goals

The final application should support

Multiple Themes

Multiple Businesses

Unlimited Pages

Blog

eCommerce

AI Editing

Theme Marketplace

Plugin System

Version History

White Label

Export Website

Import Website

---

# 18. Final Goal

Build a reusable Website Rendering Engine.

The renderer should work for any business.

The only thing that changes is the SiteSpec JSON.

Everything else remains the same.

---

# 19. Phase Log

## Phase 1 - Project Setup

### Objective

Set up the production foundation for the AI Website Builder while staying inside the first roadmap phase.

### Architecture

The application keeps the Next.js App Router at `src/app` and introduces feature-based folders under `src/features`. Shared cross-cutting code lives under `src/shared`.

No SiteSpec schema, renderer registry, theme engine, database layer, authentication, storage, or AI generation has been implemented in this phase.

### Files

- `src/features/site-renderer/.gitkeep`
- `src/features/site-builder/.gitkeep`
- `src/features/site-generator/.gitkeep`
- `src/features/theme/.gitkeep`
- `src/shared/components/PhaseBadge.tsx`
- `src/shared/config/application.ts`
- `src/shared/hooks/.gitkeep`
- `src/shared/types/.gitkeep`
- `src/shared/schemas/.gitkeep`
- `src/shared/services/.gitkeep`
- `src/shared/repositories/.gitkeep`
- `CHANGELOG.md`

### Implementation

- Established the source folder boundaries required by the architecture.
- Replaced default starter UI with a setup-phase application page.
- Added central application metadata config.
- Added a reusable phase badge component.
- Added `npm run typecheck`.
- Removed external font fetching from the root layout so builds are deterministic in restricted environments.

### Testing

Run these checks before completing the phase:

```bash
npm run lint
npm run typecheck
npm run build
```

### Git Commands

```bash
git checkout -b phase-1
git add .
git commit -m "Phase 1 project setup"
```

### Refactoring

- Add feature public APIs when each feature receives real implementation.
- Introduce schema modules only in Phase 2.
- Introduce renderer registry only in Phase 3.

### Stop

Stop after Phase 1. Wait for confirmation before starting Phase 2.

---

## Phase 2 - SiteSpec Schema

### Objective

Create the SiteSpec schema contract that validates every generated or edited website JSON document before it reaches storage or the renderer.

### Architecture

The schema layer lives in `src/shared/schemas` because it is a cross-cutting contract used by future generation, storage, builder, and renderer features. TypeScript types are inferred from Zod and exported from `src/shared/types`, keeping runtime validation and compile-time contracts synchronized.

This phase intentionally does not render any sections. The renderer registry begins in Phase 3.

### Files

- `src/shared/schemas/site-spec.ts`
- `src/shared/schemas/site-spec.example.ts`
- `src/shared/schemas/site-spec.validation.ts`
- `src/shared/schemas/index.ts`
- `src/shared/types/site-spec.ts`
- `src/shared/types/index.ts`
- `package.json`
- `package-lock.json`
- `tsconfig.json`
- `src/shared/config/application.ts`
- `CHANGELOG.md`

### Implementation

- Added Zod dependency for schema validation.
- Added strict schemas for SEO, theme, navigation, links, image assets, and SiteSpec root metadata.
- Added section schemas for `hero`, `about`, `services`, `gallery`, `testimonials`, `faq`, `cta`, `contact`, and `footer`.
- Added a discriminated union on `section.type`, so each section type owns its own validated `props` shape.
- Added `parseSiteSpec` and `safeParseSiteSpec` helpers.
- Added a runtime SiteSpec validation script.

### Testing

Run these checks before completing the phase:

```bash
npm run validate:sitespec
npm run lint
npm run typecheck
npm run build
```

### Git Commands

```bash
git checkout -b phase-2
git add .
git commit -m "Phase 2 SiteSpec schema"
```

### Refactoring

- Extract each section schema to its own file as section count grows.
- Introduce schema migration helpers before database persistence.
- Add formal unit tests when a test framework is introduced.

### Stop

Stop after Phase 2. Wait for confirmation before starting Phase 3.

---

## Phase 3 - Renderer

### Objective

Build the dynamic rendering engine that turns a validated SiteSpec into React output by mapping section types to registered components.

### Architecture

The renderer lives in `src/features/site-renderer`. The feature owns its registry, reusable renderer helpers, and section components. `SiteRenderer` receives a validated `SiteSpec`, renders SiteSpec navigation, filters disabled sections, looks up each enabled section by `section.type`, and renders the registered component.

The renderer contains no business-specific copy or industry-specific logic. Section components only display values supplied by SiteSpec props. The Theme Engine remains a future phase, so Phase 3 uses stable base styling rather than generated CSS variables.

### Files

- `src/features/site-renderer/SiteRenderer.tsx`
- `src/features/site-renderer/index.ts`
- `src/features/site-renderer/types.ts`
- `src/features/site-renderer/registry/sectionRegistry.ts`
- `src/features/site-renderer/components/SiteNavigation.tsx`
- `src/features/site-renderer/components/shared/SiteLink.tsx`
- `src/features/site-renderer/components/shared/SectionHeading.tsx`
- `src/features/site-renderer/components/shared/SectionImage.tsx`
- `src/features/site-renderer/components/shared/SectionShell.tsx`
- `src/features/site-renderer/components/sections/AboutSection.tsx`
- `src/features/site-renderer/components/sections/ContactSection.tsx`
- `src/features/site-renderer/components/sections/CtaSection.tsx`
- `src/features/site-renderer/components/sections/FaqSection.tsx`
- `src/features/site-renderer/components/sections/FooterSection.tsx`
- `src/features/site-renderer/components/sections/GallerySection.tsx`
- `src/features/site-renderer/components/sections/HeroSection.tsx`
- `src/features/site-renderer/components/sections/ServicesSection.tsx`
- `src/features/site-renderer/components/sections/TestimonialsSection.tsx`
- `src/app/page.tsx`
- `src/shared/schemas/site-spec.example.ts`
- `src/shared/config/application.ts`
- `CHANGELOG.md`

### Implementation

- Added `sectionRegistry`, keyed by SiteSpec section type.
- Added `SiteRenderer`, which loops through enabled sections and renders registry components.
- Added reusable renderer helpers for links, images, headings, and section spacing.
- Added generic components for all section types defined in Phase 2.
- Wired the home page to render the validated example SiteSpec.

### Testing

Run these checks before completing the phase:

```bash
npm run validate:sitespec
npm run lint
npm run typecheck
npm run build
```

### Git Commands

```bash
git checkout -b phase-3
git add .
git commit -m "Phase 3 renderer"
```

### Refactoring

- Add renderer component tests when a test framework is introduced.
- Move base visual styling behind the Theme Engine in Phase 4.
- Add persisted SiteSpec compatibility checks before Supabase integration.

### Stop

Stop after Phase 3. Wait for confirmation before starting Phase 4.
