# Project Map — Avlo AI

> Auto-generated context file. Update when the repository structure changes significantly.

---

## Project Identity

- **Name:** Avlo
- **Version:** 2.1.0
- **Purpose:** AI-powered personalized children's story platform
- **Repository Root:** `/`

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | React | 18.3.1 |
| Language | TypeScript | 5.x |
| Build Tool | Vite | 5.4.19 |
| Styling | Tailwind CSS | 3.4.17 |
| UI Components | shadcn-ui (Radix UI) | latest |
| Routing | React Router DOM | 6.30.1 |
| State/Data | TanStack React Query | 5.83.0 |
| Animation | Framer Motion | 12.26.2 |
| Forms | React Hook Form + Zod | latest |
| Analytics | Mixpanel | latest |
| Backend | Supabase (PostgreSQL, Auth, Edge Functions) | latest |
| AI — Text | Google Gemini | latest |
| AI — Voice | ElevenLabs, Sarvam AI | latest |
| AI — Image | Lovable AI Gateway | latest |
| Email | Resend | latest |

---

## Directory Structure

```
/
├── src/                          # Frontend source code
│   ├── components/               # React components (Atomic Design)
│   │   ├── ui/                   # Atoms — shadcn-ui base components
│   │   ├── molecules/            # Small composed components
│   │   │   ├── gdpr/             # Cookie consent, privacy
│   │   │   ├── help/             # Floating help button
│   │   │   └── ...               # Additional molecule directories
│   │   ├── organisms/            # Feature-level components
│   │   │   ├── auth/             # ProtectedRoute, auth forms
│   │   │   ├── characters/       # Character creation
│   │   │   ├── dashboard/        # Dashboard widgets, SmartSearchBar
│   │   │   ├── onboarding/       # Onboarding flows
│   │   │   ├── story/            # Story player, creation
│   │   │   ├── voice/            # Voice selection, cloning
│   │   │   └── ...               # Additional organism directories
│   │   ├── templates/            # Page-level layout templates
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
│   │   ├── ContactSales/         # Contact sales page
│   │   ├── Demo/                 # Demo page
│   │   ├── FAQ/                  # FAQ page
│   │   ├── ForgotPassword/       # Password recovery
│   │   ├── ResetPassword/        # Password reset
│   │   ├── NotFound/             # 404 page
│   │   ├── Pricing/              # Pricing page
│   │   ├── PrivacyPolicy/        # Privacy policy
│   │   ├── TermsOfService/       # Terms of service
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
│   │   │   ├── catalogAgeConstraints.ts # Age-based story filtering
│   │   │   ├── storyDirective.ts # Directive validation for story generation
│   │   │   ├── characterAppearanceExtractor.ts # Character Bible
│   │   │   ├── storyDirectorService.ts # AI narrative planning
│   │   │   ├── storybookHelpers.ts # Storybook utilities
│   │   │   ├── voiceCatalog.ts   # Voice catalog
│   │   │   └── ...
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

## Key Architectural Patterns

### Frontend

- **Component composition:** Atomic Design: atoms in `ui/`, molecules in `molecules/`, feature components in `organisms/`, page layouts in `templates/`.
- **Route-based code splitting:** Pages map 1:1 to routes via React Router with lazy loading.
- **Server state:** All API data flows through TanStack React Query with Supabase client.
- **Path aliases:** `@/*` resolves to `./src/*` via TypeScript and Vite config.

### Backend (Supabase Edge Functions)

- **Function-per-endpoint:** Each Edge Function is a standalone Deno module in `supabase/functions/`.
- **Shared utilities:** Common code in `supabase/functions/_shared/` — CORS via `_shared/core/response.ts` (`CORS_HEADERS`, `withCors`) and `_shared/core/middleware.ts` (`corsMiddleware`).
- **Middleware pipeline:** Functions should use `compose()` from `_shared/core/middleware.ts` with `corsMiddleware`, `authMiddleware`, and `validateJsonBody`.
- **Environment secrets:** API keys are configured in Supabase Dashboard, not committed to repo.

### AI Services

- **Google Gemini:** Story text generation, catalog batch processing, hero series planning.
- **ElevenLabs:** Voice cloning (30s sample), text-to-speech preview.
- **Sarvam AI:** Indian language TTS (Bulbul v3) and translation (Mayura v2).
- **Lovable AI Gateway:** Image generation for story illustrations.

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
| **Learning System** | `generate-learning-plan`, `generate-assessment`, `adapt-learning-path` | Curriculum progression, milestones, skill tracking |
| **GDPR/Cookie** | `components/molecules/gdpr/`, `export-user-data`, `delete-account` | Cookie consent, data export, account deletion |
| **Email System** | `send-transactional-email`, `send-welcome-emails` | Resend integration for transactional emails |
| **Help Assistant** | `help-assistant` edge function, `FloatingHelpButton` | In-app AI help chat |
| **Storybook System** | `generate-storybook-*`, `components/storybook/` | Multi-page illustrated storybooks with ambient music |

---

## Critical Files

| File | Purpose |
|---|---|
| `src/integrations/supabase/client.ts` | Supabase client initialization (auto-generated, never edit) |
| `src/services/edgeFunctions.ts` | Edge function API call layer |
| `src/config/storyAgeConstraints.ts` | Story generation age-based rules and limits |
| `src/config/languageConfig.ts` | Supported languages configuration |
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
| `supabase/functions/_shared/catalogAgeConstraints.ts` | Age-based story filtering for catalog |
| `supabase/functions/_shared/storyDirective.ts` | Directive validation for story generation |
| `supabase/functions/_shared/storyDirectorService.ts` | AI narrative planning |
| `supabase/functions/_shared/characterAppearanceExtractor.ts` | Character visual consistency |
| `supabase/functions/_shared/storybookHelpers.ts` | Storybook generation utilities |
| `supabase/functions/_shared/voiceCatalog.ts` | Voice catalog data |
| `supabase/config.toml` | Supabase project config (auto-generated, never edit) |

---

## External Dependencies

- **Supabase:** Database, authentication, storage, edge function hosting.
- **Google Cloud:** Gemini AI API.
- **ElevenLabs:** Voice cloning and TTS API.
- **Sarvam AI:** Indian language AI services.
- **Lovable Platform:** AI gateway, deployment, hosting.
- **Resend:** Transactional email delivery.
