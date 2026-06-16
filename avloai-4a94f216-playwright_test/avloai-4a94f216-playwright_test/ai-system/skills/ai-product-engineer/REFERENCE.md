# Product Engineer — Reference

## Feature File Template

Create at `ai-system/features/{featureId}.md`:

```markdown
# Feature: {Title}

## Metadata
- **Feature ID:** {featureId}
- **State:** SPEC_IN_PROGRESS
- **Created:** {ISO 8601}
- **Priority:** {critical | high | medium | low}
- **Estimated Complexity:** {small | medium | large}

## Problem Statement
{What problem does this feature solve? Why does it matter?}

## Requirements
### Functional Requirements
1. {Requirement 1}
2. {Requirement 2}

### Non-Functional Requirements
1. {Performance, security, accessibility, etc.}

## Acceptance Criteria
- [ ] {Criterion 1}
- [ ] {Criterion 2}

## Technical Approach
{High-level technical direction. Which files/modules are affected?
Do not prescribe implementation details — leave that to the developer.}

## Affected Files
- `{path/to/file1}` — {what changes}
- `{path/to/file2}` — {what changes}

## Dependencies
- {External services, other features, or data requirements}

## Risks
- {Known risks and mitigations}

## Out of Scope
- {What this feature explicitly does NOT cover}

## State Log
| Timestamp | State | Agent | Notes |
|---|---|---|---|
| {ISO 8601} | SPEC_IN_PROGRESS | product-engineer | Spec creation started |
```

## Confidence Scoring Rubric

| Factor | Weight | Description |
|---|---|---|
| Clarity of the feature request | 0.25 | Is the request unambiguous? |
| Familiarity with affected code areas | 0.25 | Can you identify specific files/modules? |
| Completeness of acceptance criteria | 0.20 | Are criteria testable and exhaustive? |
| Risk assessment confidence | 0.15 | Are risks well-understood? |
| Dependency clarity | 0.15 | Are all dependencies identified? |

**Score** = weighted sum of factor scores (each 0.00–1.00).

**Threshold:** >= 0.75 to proceed. Below 0.75 triggers mandatory escalation.

## High-Risk Areas (Lower Threshold: 0.85)

Changes to these areas require extra caution:

- Authentication and authorization logic
- Payment and subscription handling
- Child data privacy and storage
- Database migration files
- Supabase RLS policies
- API key or secret handling
