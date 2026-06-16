# Reviewer — Reference

## Review Report Template

Append to the feature file after review:

```markdown
## Review Report
- **Agent:** reviewer
- **Timestamp:** {ISO 8601}
- **Confidence:** {0.00–1.00}
- **Verdict:** {APPROVED | CHANGES_REQUESTED | REJECTED}

### Correctness
- {Assessment summary}

### Quality
- {Assessment summary}

### Architecture
- {Assessment summary}

### Standards Compliance
- {Assessment summary}

### Issues
| # | Severity | File | Description | Recommendation |
|---|---|---|---|---|
| 1 | {blocker/suggestion} | `{file path}` | {description} | {fix} |

### Summary
{Overall assessment — 2-3 sentences justifying the verdict.}
```

## Confidence Scoring Rubric

| Factor | Weight | Description |
|---|---|---|
| Code comprehension completeness | 0.25 | Did you fully understand all changed code? |
| Review thoroughness | 0.25 | Were all files and changes examined? |
| Correctness assessment confidence | 0.25 | Are you confident the code is correct? |
| Architectural fit assessment | 0.15 | Does the code fit the existing codebase? |
| QA report agreement | 0.10 | Do your findings align with QA? |

**Score** = weighted sum of factor scores (each 0.00–1.00).

**Threshold:** >= 0.75 to proceed. Below 0.75 triggers mandatory escalation.

## Review Checklist

### Correctness
- [ ] All acceptance criteria addressed
- [ ] Edge cases handled
- [ ] Error paths covered
- [ ] No logic bugs

### Quality
- [ ] Code is readable and self-documenting
- [ ] Functions/components are focused and small
- [ ] No dead code or commented-out blocks
- [ ] Consistent patterns throughout

### Architecture
- [ ] Files in correct locations per project-map.md
- [ ] No unnecessary abstractions
- [ ] Dependencies are appropriate
- [ ] Follows existing codebase patterns

### Standards
- [ ] TypeScript strict — no `any`, proper typing
- [ ] Naming conventions match coding-standards.md
- [ ] Imports use `@/` aliases
- [ ] Tailwind/shadcn-ui for styling
- [ ] Edge functions follow the standard pattern
