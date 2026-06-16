# Project Rules — Avlo AI

> Business rules, product constraints, and operational boundaries that all agents must respect.

---

## Product Domain

Avlo is an AI-powered platform for creating personalized children's stories. All features and code changes must serve this domain.

---

## Business Rules

### Stories

- Stories are personalized using child profiles (name, age, interests, preferences).
- Story length and complexity must respect constraints defined in `src/config/storyAgeConstraints.ts`.
- Stories support multiple languages, including Indian languages via Sarvam AI.
- Story content must be age-appropriate and safe for children at all times.
- Stories can be interactive (branching) or linear.
- Catalog stories (pre-generated) are separate from custom stories.

### Children Profiles

- Each user can manage multiple child profiles.
- Child profiles contain sensitive data — handle with care and respect privacy.
- Age ranges determine story complexity and vocabulary.

### Voice

- Voice cloning requires a 30-second audio sample.
- Voice previews use ElevenLabs or Sarvam AI depending on language.
- Voice data is stored securely in Supabase storage.

### Subscriptions

- Two tiers: Basic and Premium.
- Feature gating is enforced at both the frontend and edge function level.
- Never bypass subscription checks.

---

## Operational Rules

### API Keys and Secrets

- **Never hardcode** API keys in source code.
- Frontend environment variables use `VITE_` prefix and are public.
- Backend secrets are set in Supabase Dashboard.
- The `.env` file is gitignored and must never be committed.

### Database

- All schema changes go through Supabase migrations in `supabase/migrations/`.
- Never modify the database directly — always create a migration.
- Row-Level Security (RLS) policies must be defined for all user-facing tables.

### Deployment

- Frontend deploys via Lovable platform.
- Edge functions deploy via Supabase CLI.
- No manual deployment steps — everything is automated or CLI-driven.

### Testing

- Edge functions should be tested with manual invocation or integration tests.
- Frontend changes should be verified in development mode before committing.
- AI-generated content must be spot-checked for quality and safety.

---

## AI Agent Operational Rules

### Scope Boundaries

| Agent | May Modify |
|---|---|
| product-engineer | Feature files, own logs, kanban board |
| developer | Source code, feature file (state only), own logs, kanban board |
| qa | Feature file (test results), own logs, kanban board |
| reviewer | Feature file (review notes), own logs, kanban board |
| manager | Feature file (approval), own logs, kanban board, metrics |

### Prohibited Actions

- No agent may delete files outside `ai-system/`.
- No agent may modify `agents.md` without human approval.
- No agent may modify another agent's logs.
- No agent may bypass a HITL approval gate.
- No agent may commit secrets or credentials.
- No agent may introduce dependencies without documenting the rationale.

### Feature File Ownership

- The feature file (`ai-system/features/{featureId}.md`) is the single source of truth for a feature.
- State transitions are recorded in the feature file.
- All agents append to the feature file; they do not overwrite previous sections.

---

## Quality Thresholds

| Metric | Minimum |
|---|---|
| Agent confidence score | 0.75 (escalate if below) |
| Code review approval | Explicit "approved" from reviewer |
| QA pass rate | All critical paths must pass |
| Manager sign-off | Required for every feature |

---

## Risk Boundaries

Changes to the following areas require extra caution and should trigger a lower confidence threshold (0.85):

- Authentication and authorization logic
- Payment and subscription handling
- Child data privacy and storage
- Database migration files
- Supabase RLS policies
- API key or secret handling
