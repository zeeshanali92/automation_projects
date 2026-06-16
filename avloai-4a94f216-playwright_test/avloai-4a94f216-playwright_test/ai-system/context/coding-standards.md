# Coding Standards — Avlo AI

> All agents MUST follow these standards when reading, writing, or reviewing code.

---

## Language and Runtime

- **Frontend:** TypeScript (strict mode) targeting ES2020+.
- **Backend (Edge Functions):** TypeScript on Deno runtime.
- **Markup:** Markdown for all AI system artifacts.

---

## TypeScript Rules

### General

- Use `strict: true` in all TypeScript configurations.
- Prefer `const` over `let`. Never use `var`.
- Use explicit return types on exported functions.
- Use `interface` for object shapes, `type` for unions and intersections.
- Avoid `any`. Use `unknown` when the type is genuinely unknown, then narrow.
- Prefer optional chaining (`?.`) and nullish coalescing (`??`) over manual checks.

### Naming Conventions

| Element | Convention | Example |
|---|---|---|
| Variables, functions | camelCase | `getUserStories` |
| Components | PascalCase | `StoryPlayer` |
| Types, Interfaces | PascalCase | `StoryConfig` |
| Constants | UPPER_SNAKE_CASE | `MAX_STORY_LENGTH` |
| Files (components) | PascalCase.tsx | `StoryPlayer.tsx` |
| Files (utilities) | camelCase.ts | `storyAgeConstraints.ts` |
| Directories | kebab-case | `story-player/` |
| Edge Functions | kebab-case | `generate-story/` |

### Imports

- Use path aliases: `@/components/...`, `@/hooks/...`, `@/lib/...`.
- Group imports: external libraries first, then internal modules, then relative paths.
- No circular imports.

---

## React Rules

- Functional components only. No class components.
- Use named exports for components (not default exports).
- Co-locate component-specific hooks and utilities with the component.
- Keep components under 200 lines. Extract sub-components if larger.
- Use React Query for all server state. No manual fetch-in-useEffect patterns.
- Use Zod schemas for form validation with React Hook Form.
- Memoize expensive computations with `useMemo`. Memoize callbacks with `useCallback` only when passed to child components.

---

## Styling Rules

- Use Tailwind CSS utility classes. No custom CSS unless absolutely necessary.
- Use shadcn-ui components for standard UI elements (buttons, inputs, dialogs, etc.).
- Follow the existing theme tokens in `tailwind.config.ts`.
- Use `cn()` utility from `@/lib/utils` for conditional class composition.
- Responsive design: mobile-first (`sm:`, `md:`, `lg:` breakpoints).

---

## Supabase Edge Function Rules

- One function per directory in `supabase/functions/`.
- Import shared utilities from `../_shared/`.
- CORS headers are in `../_shared/core/response.ts` (`CORS_HEADERS`, `withCors`). The middleware `corsMiddleware` is in `../_shared/core/middleware.ts`.
- Use the `compose()` pipeline from `../_shared/core/middleware.ts` with `corsMiddleware`, `authMiddleware`, and `validateJsonBody` middlewares.
- Follow the reference pattern (`help-assistant`): `index.ts` + `request.ts` + `response.ts` + `use-case.ts` + `repository.ts`.
- Validate all inputs at the function boundary.
- Return structured JSON responses with appropriate HTTP status codes.
- Handle errors gracefully — never expose internal details to the client.
- Environment secrets accessed via `Deno.env.get()`.

---

## Error Handling

- Use try/catch at service boundaries.
- Log errors with context (function name, input summary, error message).
- Never swallow errors silently.
- User-facing errors must be human-readable and actionable.
- Use Zod for runtime validation of external inputs.

---

## Git Conventions

- **Commit messages:** `type(scope): description` (e.g., `feat(story): add branching story support`).
- **Types:** `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`.
- **Branches:** `feature/{featureId}`, `fix/{issueId}`, `chore/{description}`.
- **No large binary files** committed to Git.
- **No secrets** committed to Git. Use `.env` (gitignored) or Supabase Dashboard.

---

## Documentation Rules

- All AI system artifacts are markdown.
- Use ATX-style headers (`#`, `##`, `###`).
- Use tables for structured data.
- Use fenced code blocks with language tags for code examples.
- Keep lines under 120 characters where practical.

---

## Security Rules

- Never commit API keys, tokens, or secrets.
- Validate and sanitize all user inputs.
- Use parameterized queries (Supabase handles this via its client).
- Apply principle of least privilege for Supabase Row-Level Security (RLS).
- All edge functions must verify authentication where applicable.

---

## Performance Rules

- Lazy-load routes and heavy components.
- Use React Query caching — do not duplicate fetches.
- Optimize images (use WebP where possible, appropriate dimensions).
- Keep bundle size in check — avoid importing entire libraries for single utilities.
- Edge functions should respond within 10 seconds for standard operations.
