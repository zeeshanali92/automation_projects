# QA — Reference

## QA Report Template

Append to the feature file after testing:

```markdown
## QA Report
- **Agent:** qa
- **Timestamp:** {ISO 8601}
- **Confidence:** {0.00–1.00}
- **Verdict:** {PASS | FAIL | CONDITIONAL_PASS}

### Acceptance Criteria Results
| # | Criterion | Result | Evidence |
|---|---|---|---|
| 1 | {criterion text} | PASS/FAIL | {file:line or explanation} |
| 2 | {criterion text} | PASS/FAIL | {file:line or explanation} |

### Standards Compliance
| Check | Result | Notes |
|---|---|---|
| TypeScript strict mode | PASS/FAIL | {details} |
| Naming conventions | PASS/FAIL | {details} |
| React patterns | PASS/FAIL | {details} |
| Styling (Tailwind/shadcn) | PASS/FAIL | {details} |
| Error handling | PASS/FAIL | {details} |
| Security | PASS/FAIL | {details} |

### Defects Found
| # | Severity | Description | File | Recommendation |
|---|---|---|---|---|
| 1 | {critical/major/minor} | {description} | {file path} | {fix suggestion} |

### Regression Risk
{Assessment of whether changes risk breaking existing functionality.}
```

## Confidence Scoring Rubric

| Factor | Weight | Description |
|---|---|---|
| Acceptance criteria coverage | 0.30 | Were all criteria testable and tested? |
| Code review thoroughness | 0.25 | How deeply were files analyzed? |
| Regression risk assessment | 0.20 | Was impact on existing code evaluated? |
| Standards compliance verification | 0.15 | Were all coding standards checked? |
| Security review completeness | 0.10 | Were security aspects covered? |

**Score** = weighted sum of factor scores (each 0.00–1.00).

**Threshold:** >= 0.75 to proceed. Below 0.75 triggers mandatory escalation.

## Standards Compliance Checklist

### TypeScript
- Strict mode enabled, no `any` types
- Explicit return types on exported functions
- `interface` for objects, `type` for unions/intersections
- Optional chaining and nullish coalescing preferred

### React
- Functional components, named exports
- React Query for server state
- Zod + React Hook Form for validation
- Components under 200 lines

### Styling
- Tailwind CSS utilities, no custom CSS
- shadcn-ui for standard elements
- `cn()` for conditional classes
- Mobile-first responsive design

### Edge Functions
- One function per directory
- CORS headers from `_shared/cors.ts`
- Input validation at boundary
- Structured JSON responses
- Errors handled gracefully

### Security
- No hardcoded secrets
- Input validation and sanitization
- RLS policies on user-facing tables
- Auth verification where applicable
