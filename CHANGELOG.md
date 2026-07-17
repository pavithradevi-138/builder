# Changelog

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
