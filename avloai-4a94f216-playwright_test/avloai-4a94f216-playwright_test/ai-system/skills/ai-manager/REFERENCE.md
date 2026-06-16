# Manager — Reference

## Approval Template

Append to the feature file:

```markdown
## Manager Decision
- **Agent:** manager
- **Timestamp:** {ISO 8601}
- **Confidence:** {0.00–1.00}
- **Decision:** {APPROVED | REJECTED}

### Workflow Audit
| Phase | Agent | Log Present | Confidence | Status |
|---|---|---|---|---|
| Specification | product-engineer | Yes/No | {score} | {status} |
| Implementation | developer | Yes/No | {score} | {status} |
| Testing | qa | Yes/No | {score} | {status} |
| Review | reviewer | Yes/No | {score} | {status} |

### HITL Gates
| Gate | Approved | Approver | Date |
|---|---|---|---|
| Spec Approval | Yes/No | {name} | {date} |
| QA Approval | Yes/No | {name} | {date} |
| Final Approval | Yes/No | {name} | {date} |

### Decision Rationale
{2-3 sentences explaining the decision.}
```

## Confidence Scoring Rubric

| Factor | Weight | Description |
|---|---|---|
| Workflow completeness | 0.30 | Were all phases completed in order? |
| Agent log consistency | 0.20 | Do all logs align and tell a coherent story? |
| Acceptance criteria fulfillment | 0.25 | Were all criteria met and verified? |
| Risk assessment confidence | 0.15 | Are risks understood and mitigated? |
| Overall quality impression | 0.10 | Holistic quality judgment |

**Score** = weighted sum of factor scores (each 0.00–1.00).

**Threshold:** >= 0.75 to proceed. Below 0.75 triggers mandatory escalation.

## Workflow Audit Checklist

### Phase Completion
- [ ] Product engineer log exists and confidence >= 0.75
- [ ] Developer log exists and confidence >= 0.75
- [ ] QA log exists and confidence >= 0.75
- [ ] Reviewer log exists and confidence >= 0.75

### HITL Gates
- [ ] Spec Approval section exists in feature file with approver name and date
- [ ] QA Approval section exists in feature file with approver name and date
- [ ] No gates were bypassed

### Consistency
- [ ] Feature file state log shows correct transition sequence
- [ ] No contradictions between agent reports
- [ ] Implementation notes match actual code changes
- [ ] QA report and review report align

### Business Rules
- [ ] Feature stays within defined scope
- [ ] No scope creep beyond original spec
- [ ] Business rules from project-rules.md respected
- [ ] Security requirements met

## Metrics Template

After approval, append to `ai-system/metrics/metrics.md`:

```markdown
| {featureId} | {title} | {duration} | {avg confidence} | {escalations} | {review cycles} | {date} |
```

Update summary counters and recalculate averages.
