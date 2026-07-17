# Changelog

## Phase 3 - Renderer

### Objective

Create the dynamic SiteSpec renderer that maps validated section types to reusable React components without hardcoded website business content.

### Architecture

- Added the `site-renderer` feature implementation.
- Added a section registry keyed by `section.type`.
- Added a `SiteRenderer` that loops through enabled SiteSpec sections and renders the registered component.
- Kept the renderer independent from business logic and future Theme Engine CSS variable generation.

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
- `ARCHITECTURE.md`
- `CHANGELOG.md`

### Implementation

- Rendered the validated example SiteSpec through the new renderer.
- Added reusable section shell, heading, image, and link helpers.
- Added section components for all Phase 2 section schema types.
- Added navigation rendering from SiteSpec data.
- Used the registry as the only section lookup path; the renderer does not use switch statements.

### Testing

- `npm run validate:sitespec`
- `npm run lint`
- `npm run typecheck`
- `npm run build`

### Git Commands

```bash
git checkout -b phase-3
git add .
git commit -m "Phase 3 renderer"
```

### Refactoring

- Add focused component tests once a test runner is introduced.
- Split renderer layout variants after the Theme Engine defines design tokens.
- Add graceful unknown-section telemetry if future persisted SiteSpecs outlive registry changes.

### Stop

Phase 3 stops before Theme Engine CSS variable generation, section editing, Supabase persistence, authentication, or AI generation.

## Phase 2 - SiteSpec Schema

### Objective

Create the SiteSpec validation contract that future AI generation, persistence, and rendering layers will share.

### Architecture

- Added Zod as the schema validation dependency.
- Added strict SiteSpec schemas for site metadata, SEO, theme, navigation, reusable assets, links, and supported section types.
- Added inferred TypeScript types from the Zod schemas so runtime validation and compile-time types stay aligned.
- Kept the phase scoped to data contracts only; no renderer, registry, theme engine, database, authentication, or AI implementation was added.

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
- `ARCHITECTURE.md`
- `CHANGELOG.md`

### Implementation

- Defined strict Zod objects for SiteSpec root data.
- Defined a discriminated section union for `hero`, `about`, `services`, `gallery`, `testimonials`, `faq`, `cta`, `contact`, and `footer`.
- Added `parseSiteSpec` and `safeParseSiteSpec` helpers.
- Added a runtime validation script for a complete fixture.

### Testing

- `npm run validate:sitespec`
- `npm run lint`
- `npm run typecheck`
- `npm run build`

### Git Commands

```bash
git checkout -b phase-2
git add .
git commit -m "Phase 2 SiteSpec schema"
```

### Refactoring

- Split section schemas into per-section files when the schema grows beyond the initial contract.
- Add schema-level unit tests once a test runner is introduced.
- Add schema version migration utilities before storing SiteSpecs in Supabase.

### Stop

Phase 2 stops before dynamic rendering, theme CSS variable generation, Supabase persistence, authentication, or AI generation.

## Phase 1 - Project Setup

### Objective

Establish the production project foundation for a modular AI Website Builder without implementing future rendering, schema, database, or AI phases.

### Architecture

- Preserved the Next.js 16 App Router scaffold.
- Added feature-based source folders for renderer, builder, generator, theme, and shared layers.
- Added central application configuration for setup-phase UI metadata.
- Kept business website content out of code; this phase only defines the application foundation.

### Files

- `src/shared/config/application.ts`
- `src/shared/components/PhaseBadge.tsx`
- `src/app/page.tsx`
- `src/app/layout.tsx`
- `src/app/globals.css`
- `package.json`
- `ARCHITECTURE.md`
- `CHANGELOG.md`

### Implementation

- Replaced the default starter page with a phase-aware project setup surface.
- Added reusable shared component and config modules.
- Added the `typecheck` script.
- Removed network-dependent Google font loading from the starter layout.

### Testing

- `npm run lint`
- `npm run typecheck`
- `npm run build`

### Git Commands

```bash
git checkout -b phase-1
git add .
git commit -m "Phase 1 project setup"
```

### Refactoring

- Move setup copy behind a richer product configuration once dashboard routing starts.
- Add path-specific barrel exports only after modules need shared public APIs.

### Stop

Phase 1 stops before SiteSpec schema, renderer registry, theme engine, Supabase, authentication, or AI generation.
