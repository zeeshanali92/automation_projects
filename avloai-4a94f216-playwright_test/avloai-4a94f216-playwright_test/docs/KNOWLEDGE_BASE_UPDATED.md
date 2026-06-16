# Avlo — Lovable Knowledge Base

> Use this document as the single source of truth for project structure, tech stack, coding standards, and conventions when building or modifying the Avlo app in Lovable.

---

## Project Identity

- **Name:** Avlo
- **Version:** 2.3.0
- **Purpose:** AI-powered personalized children's story platform
- **Domain:** All features must serve personalized children's stories (child profiles, stories, voice, subscriptions).

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | React 18.3.1 |
| Language | TypeScript 5.x (strict mode) |
| Build | Vite 5.4.19 |
| Styling | Tailwind CSS 3.4.17 |
| UI | shadcn-ui (Radix UI) |
| Routing | React Router DOM 6.30.1 |
| Server state | TanStack React Query 5.83.0 |
| Animation | Framer Motion 12.26.2 |
| Forms | React Hook Form + Zod |
| Analytics | Mixpanel (must be gated by cookie consent) |
| Backend | Supabase (PostgreSQL, Auth, Edge Functions) |
| AI — Text | Google Gemini |
| AI — Voice | ElevenLabs, Sarvam AI |
| AI — Image | Lovable AI Gateway |
| Email | Resend |

---

## Directory Structure

The project follows an **Atomic Design** pattern for components:

```
/
├── src/
│   ├── components/               # React components (Atomic Design)
│   │   ├── ErrorBoundary.tsx      # Shared error boundary
│   │   ├── NavLink.tsx             # Router NavLink wrapper
│   │   ├── ui/                   # Atoms — shadcn-ui base components
│   │   ├── molecules/            # Small composed components
│   │   │   ├── gdpr/             # Cookie consent, privacy
│   │   │   ├── help/             # Floating help button
│   │   │   └── ...               # 13 subdirectories
│   │   ├── organisms/            # Feature-level components
│   │   │   ├── auth/             # ProtectedRoute, auth forms
│   │   │   ├── characters/       # Character creation
│   │   │   ├── dashboard/        # Dashboard widgets, SmartSearchBar
│   │   │   ├── onboarding/       # Onboarding flows
│   │   │   ├── story/            # Story player, creation
│   │   │   ├── voice/            # Voice selection, cloning
│   │   │   └── ...               # 14+ subdirectories
│   │   ├── templates/            # Page-level layout templates
│   │   │   └── DashboardTemplate.tsx
│   │   ├── catalog/              # Catalog-specific components
│   │   ├── story/                # Story components (shared)
│   │   ├── storybook/            # Storybook components
│   │   ├── landing/              # Landing page sections
│   │   ├── settings/             # Settings components
│   │   ├── subscription/         # Subscription/pricing
│   │   ├── social/               # Social sharing
│   │   ├── help/                 # Help components
│   │   ├── language/             # Language selection
│   │   ├── layout/               # Layout wrappers
│   │   ├── mobile/               # Mobile-specific components
│   │   └── queue/                # Story generation queue
│   ├── pages/                    # Route page components (subdirectory pattern)
│   │   ├── Index/Index.tsx       # Landing
│   │   ├── SignIn/SignIn.tsx      # Auth
│   │   ├── SignUp/SignUp.tsx      # Registration
│   │   ├── Onboarding/           # Onboarding flow
│   │   ├── NotFound/             # 404 page
│   │   ├── Pricing/              # Pricing page
│   │   ├── PrivacyPolicy/        # Privacy policy
│   │   ├── TermsOfService/       # Terms of service
│   │   ├── ContactSales/         # Contact sales page
│   │   ├── Demo/                 # Demo page
│   │   ├── FAQ/                  # FAQ page
│   │   ├── ForgotPassword/       # Password recovery
│   │   ├── ResetPassword/        # Password reset
│   │   ├── ShareStory/           # Public story sharing
│   │   ├── StorybookShare/       # Public storybook sharing
│   │   ├── signup/               # Plan-based signup flow
│   │   ├── dashboard/
│   │   │   ├── DashboardHome/DashboardHome.tsx
│   │   │   ├── CreateStory/CreateStory.tsx
│   │   │   ├── StoryPlayer/StoryPlayer.tsx
│   │   │   ├── Children/Children.tsx
│   │   │   ├── ChildWizard/ChildWizard.tsx
│   │   │   ├── Settings/Settings.tsx
│   │   │   ├── Voices/Voices.tsx
│   │   │   ├── AIPersonalized/AIPersonalized.tsx
│   │   │   ├── AIStoryCatalog/AIStoryCatalog.tsx
│   │   │   ├── AdventuresBrowse/AdventuresBrowse.tsx
│   │   │   ├── BedtimeBrowse/BedtimeBrowse.tsx
│   │   │   ├── BedtimeCatalog/BedtimeCatalog.tsx
│   │   │   ├── CatalogAdmin/CatalogAdmin.tsx
│   │   │   ├── CatalogPlayer/CatalogPlayer.tsx
│   │   │   ├── CharacterCreationHub/CharacterCreationHub.tsx
│   │   │   ├── CharactersBrowse/CharactersBrowse.tsx
│   │   │   ├── HeroSeriesBrowse/HeroSeriesBrowse.tsx
│   │   │   ├── HeroSeriesDetail/HeroSeriesDetail.tsx
│   │   │   ├── LanguagesBrowse/LanguagesBrowse.tsx
│   │   │   ├── LearningBrowse/LearningBrowse.tsx
│   │   │   ├── Library/Library.tsx
│   │   │   ├── SeeAllPage/SeeAllPage.tsx
│   │   │   ├── SeriesBrowse/SeriesBrowse.tsx
│   │   │   ├── SeriesDetail/SeriesDetail.tsx
│   │   │   ├── StoryEndCatalog/StoryEndCatalog.tsx
│   │   │   ├── StorybookLibrary/StorybookLibrary.tsx
│   │   │   ├── StorybookViewer/StorybookViewer.tsx
│   │   │   ├── CreateSong/CreateSong.tsx
│   │   │   ├── SongViewer/SongViewer.tsx
│   │   │   ├── DeveloperSettings/DeveloperSettings.tsx
│   │   │   └── PreviewYourMagicPage/PreviewYourMagicPage.tsx
│   │   └── ...
│   ├── hooks/                    # Custom React hooks
│   ├── contexts/                 # React context providers
│   ├── services/                 # API / edge function call layer
│   ├── lib/                      # Utilities (e.g. cn())
│   ├── utils/                    # Additional utilities
│   ├── config/                   # App config (languages, constraints)
│   ├── integrations/             # Supabase client (auto-generated)
│   ├── types/                    # TypeScript types
│   ├── data/                     # Static data
│   ├── assets/                   # Images, fonts, media
│   └── test/                     # Test utilities
├── supabase/
│   ├── functions/                # 65+ Edge Functions (Deno/TypeScript)
│   │   ├── _shared/              # Shared utils (core/, auth, services)
│   │   │   ├── core/             # Request/response/middleware pattern
│   │   │   │   ├── request.ts    # RequestContext, EnvConfig, readEnvConfig
│   │   │   │   ├── response.ts   # success, error, CORS_HEADERS, withCors
│   │   │   │   └── middleware.ts # corsMiddleware, authMiddleware, compose
│   │   │   ├── auth.ts           # Auth helpers
│   │   │   ├── googleAiService.ts # Gemini AI service (used by hero-series, catalog, avatars)
│   │   │   ├── ageConstraints.ts  # Unified age constraints (canonical)
│   │   │   ├── catalogAgeConstraints.ts # DEPRECATED — re-exports ageConstraints.ts
│   │   │   ├── geminiUsageLogger.ts # Gemini API usage/cost tracking
│   │   │   ├── googleBatchService.ts # Batch API calls to Google
│   │   │   ├── seriesArchetypes.ts # Age-tiered series blueprint templates
│   │   │   ├── storyDirective.ts # Directive validation for story generation
│   │   │   ├── characterAppearanceExtractor.ts  # Character Bible
│   │   │   ├── storyDirectorService.ts          # AI narrative planning
│   │   │   ├── storybookHelpers.ts              # Storybook utilities
│   │   │   ├── voiceCatalog.ts                  # Voice catalog
│   │   │   ├── ageIllustrationStyles.ts         # Age-specific illustration styles
│   │   │   ├── ambianceStyles.ts                # Story ambiance configuration
│   │   │   ├── antiPatternDirectives.ts         # AI anti-pattern guardrails
│   │   │   ├── catalogCategoryMapper.ts         # Category mapping for catalog
│   │   │   ├── languageConfig.ts                # Language configuration
│   │   │   ├── pcmToWav.ts                      # PCM to WAV audio conversion
│   │   │   ├── storyContextModifiers.ts         # Context modifiers for stories
│   │   │   ├── storyEngagementConfig.ts         # Engagement configuration
│   │   │   └── storyValidator.ts                # Story validation logic
│   │   ├── generate-story/
│   │   ├── generate-hq-image/
│   │   ├── clone-voice/
│   │   ├── generate-audio/
│   │   ├── story-director/
│   │   ├── generate-hero-series/
│   │   ├── generate-hero-episode/
│   │   ├── tonights-pick/
│   │   ├── help-assistant/
│   │   ├── send-transactional-email/
│   │   └── ...                   # See supabase/functions/ for full list
│   └── migrations/               # Database migrations
├── public/                       # Static assets
├── ai-system/                    # AI workflow system
└── docs/                         # Documentation
```

**Path alias:** `@/*` → `./src/*` (use in all imports).

**Pages pattern:** Each page lives in its own subdirectory: `pages/{Name}/{Name}.tsx`. Co-located components go in `pages/{Name}/components/`.

---

## Architecture Patterns

- **Components:** Atomic Design: atoms in `ui/`, molecules in `molecules/`, feature components in `organisms/`, page layouts in `templates/`. Feature-specific components also exist at `components/{feature}/` (e.g. `catalog/`, `story/`).
- **Server state:** All API data via TanStack React Query + Supabase client. **No fetch-in-useEffect.**
- **Forms:** React Hook Form + Zod schemas for validation.
- **Backend:** One Edge Function per directory under `supabase/functions/`; shared code in `_shared/`. CORS via `_shared/core/response.ts` (`CORS_HEADERS`, `withCors`) and `_shared/core/middleware.ts` (`corsMiddleware`); secrets via `Deno.env.get()`. Follow the `help-assistant` function as the reference pattern (index + request + response + use-case + repository).

---

## Major Subsystems

| Subsystem | Key Files | Description |
|-----------|-----------|-------------|
| **Story Queue** | `src/contexts/StoryQueueContext.tsx`, `components/queue/` | Background story generation queue with progress tracking |
| **Theme System** | `src/contexts/ThemeContext.tsx` | Dark/light mode toggle |
| **Country Pricing** | `src/contexts/CountryPricingContext.tsx` | Geo-based pricing display |
| **Character Bible** | `_shared/characterAppearanceExtractor.ts` | Visual consistency for characters across story illustrations |
| **Story Director** | `_shared/storyDirectorService.ts` | AI-powered narrative arc planning and segment generation |
| **Catalog Scoring** | `on-child-created`, `daily-refresh`, `rescore-all-children` | Recommendation engine: scores catalog stories per child profile |
| **Tonight's Pick** | `tonights-pick` edge function | Daily personalized story recommendation |
| **Hero Series** | `generate-hero-series`, `generate-hero-episode`, `HeroSeriesBrowse`, `HeroSeriesDetail` | Personalized series (bedtime, adventure, learning) starring the child as hero |
| **Learning System** | `generate-learning-plan` | Curriculum progression, milestones, skill tracking |
| **GDPR/Cookie** | `components/molecules/gdpr/`, `export-user-data`, `delete-account` | Cookie consent, data export, account deletion |
| **Email System** | `send-transactional-email`, `send-welcome-emails` | Resend integration for transactional emails |
| **Help Assistant** | `help-assistant` edge function, `FloatingHelpButton` | In-app AI help chat |
| **Storybook System** | `generate-storybook`, `generate-storybook-images`, `generate-storybook-ambient-music`, `components/storybook/` | Multi-page illustrated storybooks with ambient music |
| **Song System** | `generate-song`, `CreateSong`, `SongViewer` | AI-generated personalized songs for children |

---

## Coding Standards

### TypeScript

- Strict mode. Prefer `const`; no `var`.
- Explicit return types on exported functions.
- `interface` for object shapes, `type` for unions/intersections.
- Avoid `any`; use `unknown` and narrow.
- Optional chaining (`?.`) and nullish coalescing (`??`).

### Naming

| Element | Convention | Example |
|---------|------------|---------|
| Variables, functions | camelCase | `getUserStories` |
| Components | PascalCase | `StoryPlayer` |
| Types, interfaces | PascalCase | `StoryConfig` |
| Constants | UPPER_SNAKE_CASE | `MAX_STORY_LENGTH` |
| Component files | PascalCase.tsx | `StoryPlayer.tsx` |
| Utility files | camelCase.ts | `storyAgeConstraints.ts` |
| Directories | kebab-case | `story-player/` |

### Exports

- **Named exports** for reusable components and utilities.
- **Default exports** for page-level route components (required by `React.lazy`).

### Imports

- Use path aliases: `@/components/...`, `@/hooks/...`, `@/lib/...`.
- Order: external libs → internal modules → relative. No circular imports.

### React

- Functional components only.
- Keep components under ~200 lines; extract subcomponents if larger.
- React Query for server state; Zod + React Hook Form for forms.
- `useMemo` for expensive computations; `useCallback` only when passing to children.

### Styling

- Tailwind utility classes only. Use shadcn-ui for standard UI (buttons, inputs, dialogs).
- Use `cn()` from `@/lib/utils` for conditional classes.
- Theme tokens from `tailwind.config.ts`. Mobile-first breakpoints: `sm:`, `md:`, `lg:`.

### Edge Functions (Supabase)

- One function per directory. Import shared code from `../_shared/`.
- CORS headers via `../_shared/core/response.ts` (`CORS_HEADERS`, `withCors`). Middleware via `../_shared/core/middleware.ts` (`corsMiddleware`, `authMiddleware`, `compose`).
- Use the `compose()` pipeline: `compose([corsMiddleware, authMiddleware, validateJsonBody(parse)], handler)`.
- Validate inputs at the boundary; return structured JSON and correct HTTP status.
- Handle errors; never expose internal details. Verify auth where required.
- Follow the `help-assistant` pattern: `index.ts` + `request.ts` + `response.ts` + `use-case.ts` + `repository.ts`.

### Error handling

- try/catch at service boundaries. Log with context (function, input summary, message).
- User-facing errors: human-readable and actionable. Use Zod for validating external input.

### Git

- Commits: `type(scope): description` (e.g. `feat(story): add branching`).
- Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`.
- No secrets or large binaries in Git.

### Security

- No API keys or secrets in code. Frontend: `VITE_*` env vars; backend: Supabase Dashboard.
- Validate/sanitize user input. Use RLS and least privilege. Auth checks in edge functions.

### Performance

- Lazy-load routes and heavy components. Rely on React Query caching.
- Optimize images (WebP, sensible dimensions). Avoid pulling whole libraries for one util.

---

## Business Rules

### Stories

- Personalized via child profiles (name, age, interests). Length/complexity from app config.
- Age-appropriate and safe. Can be interactive (branching) or linear. Catalog vs custom are separate.

### Child profiles

- Multiple per user. Sensitive — handle with care. Age drives story complexity/vocabulary.
- Child Wizard is 4 steps: Who's Watching?, Interests, Avatar, and Consent.

### Voice

- Cloning needs ~30s sample. Previews: ElevenLabs or Sarvam by language. Stored in Supabase storage.

### Subscriptions

- Basic and Premium. Gating on frontend and edge functions; never bypass.

---

## Critical Files

| File | Purpose |
|------|---------|
| `src/integrations/supabase/client.ts` | Supabase client (auto-generated, never edit) |
| `src/services/edgeFunctions.ts` | Edge function API layer |
| `src/config/storyAgeConstraints.ts` | Story generation age-based rules and limits |
| `src/config/languageConfig.ts` | Supported languages |
| `src/contexts/StoryQueueContext.tsx` | Story generation queue |
| `src/contexts/ThemeContext.tsx` | Theme/dark mode provider |
| `src/contexts/CountryPricingContext.tsx` | Geo-based pricing |
| `src/hooks/useAuth.ts` | Authentication hook |
| `src/hooks/useSubscription.ts` | Subscription state hook |
| `supabase/functions/_shared/core/response.ts` | CORS headers and response helpers for edge functions |
| `supabase/functions/_shared/core/middleware.ts` | corsMiddleware, authMiddleware, compose pipeline |
| `supabase/functions/_shared/core/request.ts` | RequestContext, EnvConfig |
| `supabase/functions/_shared/auth.ts` | Auth helpers for edge functions |
| `supabase/functions/_shared/googleAiService.ts` | Gemini AI service shared across functions |
| `supabase/functions/_shared/ageConstraints.ts` | Unified age constraints (canonical version) |
| `supabase/functions/_shared/catalogAgeConstraints.ts` | DEPRECATED — re-exports ageConstraints.ts |
| `supabase/functions/_shared/geminiUsageLogger.ts` | Gemini API usage and cost tracking |
| `supabase/functions/_shared/seriesArchetypes.ts` | Age-tiered series blueprint templates |
| `supabase/functions/_shared/storyDirective.ts` | Directive validation for story generation |
| `supabase/functions/_shared/storyDirectorService.ts` | AI narrative planning |
| `supabase/functions/_shared/characterAppearanceExtractor.ts` | Character visual consistency |
| `supabase/functions/_shared/storybookHelpers.ts` | Storybook generation utilities |
| `supabase/functions/_shared/voiceCatalog.ts` | Voice catalog data |
| `supabase/config.toml` | Supabase project config (auto-generated, never edit) |

---

## Operational Rules

- **Database:** All schema changes via migrations in `supabase/migrations/`. Never edit DB by hand. RLS on user-facing tables.
- **Secrets:** `.env` is gitignored and auto-generated. Backend secrets in Supabase Dashboard only.
- **Deployment:** Frontend via Lovable; edge functions deploy automatically.

---

## Quality and Risk

- High-risk areas (auth, payments, child data, RLS, migrations, secrets): extra care; consider higher confidence bar (e.g. 0.85) before changes.
- Content must remain age-appropriate and safe for children at all times.

---

## Purged Features (Do Not Re-implement)

The following features have been intentionally removed. Do not recreate them:
- Magic Edit / Magic Lab Animation
- Guided Tour onboarding / Parent Companion paths
- Referral System (referral-codes)
- Explicit Learning Hub UI (mastery analytics, wheels)
- Redundant story creation flows (QuickStory, StoryWizard, NewStory, StorybookNew)
- Stale pages: ChildForm, Downloads, BetaAgreement
- Legacy route redirects for `/stories/new*`, `/dashboard/stories/quick`, `/dashboard/library`
- Stale layout stubs: `DashboardLayout.tsx`

---

# Supabase Edge Functions — Pattern & Knowledge Base

> **Purpose:** Single source of truth for how to add or change Supabase Edge Functions in Avlo.

---

## 1. Directory Structure

- **One function per directory** under `supabase/functions/`.
- **Folder name:** `kebab-case` (e.g. `help-assistant`, `generate-story`).

---

## 2. File Roles (Preferred Pattern)

| File | Responsibility | Required? |
|------|----------------|-----------|
| **index.ts** | HTTP entry: `serve`, build pipeline with `compose(middlewares, handler)`, call use-case, return response. Keep thin. | Yes |
| **request.ts** | Request body types and parse function that throws on invalid input. | Yes (for JSON body) |
| **response.ts** | Thin wrappers around `_shared/core/response.ts`. | Yes |
| **use-case.ts** | Business logic: takes parsed request + repository, returns payload (no HTTP). | Yes |
| **repository.ts** | External calls (Supabase client, third-party APIs). | When needed |

---

## 3. Shared Core Usage

- **Request context:** Use `RequestContext<TParsed>` from `_shared/core/request.ts`.
- **Responses:** Use `success()` and `error()` from `_shared/core/response.ts`.
- **Middleware:** `corsMiddleware`, `authMiddleware`, `validateJsonBody(parse)` from `_shared/core/middleware.ts`.
- **Pipeline:** `compose(middlewares, handler)` → CORS → Auth → Validate → Handler.

---

## 4. Reference Implementations

| Function | Notes |
|----------|--------|
| **help-assistant** | Full pattern: index + request + response + use-case + repository. Best template. |
| **send-transactional-email** | request / use-case / repository pattern; good for external API calls. |

---

## 5. Checklist for New Functions

- [ ] Function folder is `kebab-case` under `supabase/functions/`.
- [ ] `index.ts` uses `compose` + shared middleware.
- [ ] Request validation lives in `request.ts`.
- [ ] Use-case is in `use-case.ts`; no HTTP types.
- [ ] External access behind repository in `repository.ts`.
- [ ] Responses go through `response.ts`.
- [ ] Secrets via `Deno.env.get(...)`.
- [ ] Errors are logged with context; user-facing messages are safe.

---

*Updated from codebase audit on 2026-03-05.*
