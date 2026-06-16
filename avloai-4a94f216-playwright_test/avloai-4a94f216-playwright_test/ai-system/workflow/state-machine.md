# Workflow State Machine

> Defines all valid states, transitions, and invariants for the feature workflow.

---

## States

| State | Description | Active Agent | HITL Required |
|---|---|---|---|
| `BACKLOG` | Feature identified but not started | None | No |
| `SPEC_IN_PROGRESS` | Product engineer is writing the spec | product-engineer | No |
| `SPEC_REVIEW` | Spec complete, awaiting human approval | None (blocked) | **Yes** |
| `DEV_IN_PROGRESS` | Developer is implementing the feature | developer | No |
| `DEV_REVIEW` | Code complete, reviewer is evaluating | reviewer | No |
| `QA_IN_PROGRESS` | QA is testing the implementation | qa | No |
| `QA_REVIEW` | QA report complete, awaiting human approval | None (blocked) | **Yes** |
| `MANAGER_REVIEW` | All work complete, manager makes final decision | manager | **Yes** |
| `DONE` | Feature approved and complete | None | No |
| `ESCALATED` | Halted due to low confidence or issue | None (blocked) | **Yes** |
| `CANCELLED` | Feature abandoned | None | No |

---

## Transitions

```
BACKLOG
  │
  ▼  [feature accepted]
SPEC_IN_PROGRESS
  │
  ▼  [spec complete]
SPEC_REVIEW  ◄── HITL GATE
  │
  │  [human approves] ──────────────────┐
  ▼                                      │
DEV_IN_PROGRESS ◄───────────────────────┘
  │                     ▲
  ▼  [impl complete]    │ [changes requested / rejected]
DEV_REVIEW ─────────────┘
  │
  ▼  [reviewer approves to QA]
QA_IN_PROGRESS
  │                     ▲
  ▼  [QA complete]      │ [critical defects → back to dev]
QA_REVIEW  ◄── HITL GATE
  │
  ▼  [human approves QA]
MANAGER_REVIEW  ◄── HITL GATE
  │
  ├─ [approved] ──► DONE
  │
  └─ [rejected] ──► DEV_IN_PROGRESS (with rationale)

Any State ──[confidence < 0.75]──► ESCALATED
ESCALATED ──[human resolves]──► Previous State
Any State ──[human cancels]──► CANCELLED
```

---

## Transition Table

| From | Event | To | Guard | Side Effects |
|---|---|---|---|---|
| `BACKLOG` | `feature.accept` | `SPEC_IN_PROGRESS` | None | Create feature file, update kanban |
| `SPEC_IN_PROGRESS` | `spec.complete` | `SPEC_REVIEW` | Confidence >= 0.75 | Write PE log, update kanban |
| `SPEC_REVIEW` | `spec.approve` | `DEV_IN_PROGRESS` | HITL approval exists | Update feature file, update kanban |
| `SPEC_REVIEW` | `spec.reject` | `SPEC_IN_PROGRESS` | HITL rejection noted | Update feature file with feedback |
| `DEV_IN_PROGRESS` | `impl.complete` | `DEV_REVIEW` | Confidence >= 0.75 | Write dev log, update kanban |
| `DEV_REVIEW` | `review.approve_to_qa` | `QA_IN_PROGRESS` | Reviewer verdict = APPROVED | Write reviewer log, update kanban |
| `DEV_REVIEW` | `review.request_changes` | `DEV_IN_PROGRESS` | Reviewer verdict = CHANGES_REQUESTED | Feedback in feature file |
| `DEV_REVIEW` | `review.reject` | `DEV_IN_PROGRESS` | Reviewer verdict = REJECTED | Rejection rationale in feature file |
| `QA_IN_PROGRESS` | `qa.pass` | `QA_REVIEW` | Confidence >= 0.75, no critical defects | Write QA log, update kanban |
| `QA_IN_PROGRESS` | `qa.fail` | `DEV_IN_PROGRESS` | Critical defects found | Defect report in feature file |
| `QA_REVIEW` | `qa.approve` | `MANAGER_REVIEW` | HITL approval exists | Update feature file, update kanban |
| `QA_REVIEW` | `qa.reject` | `QA_IN_PROGRESS` | HITL rejection noted | Feedback in feature file |
| `MANAGER_REVIEW` | `manager.approve` | `DONE` | HITL approval, all gates passed | Write manager log, update metrics, update kanban |
| `MANAGER_REVIEW` | `manager.reject` | `DEV_IN_PROGRESS` | Rejection rationale provided | Update feature file, update kanban |
| *Any* | `confidence.low` | `ESCALATED` | Confidence < 0.75 | Write escalation log, update kanban |
| `ESCALATED` | `escalation.resolve` | *Previous State* | Human resolves | Update feature file, clear escalation |
| *Any* | `feature.cancel` | `CANCELLED` | Human decision | Update feature file, update kanban |

---

## Invariants

These conditions must ALWAYS be true. Any violation is a system error.

1. **Single state:** A feature is in exactly one state at any time.
2. **Forward progression:** Normal transitions move forward through the pipeline. Only rejection or escalation moves backward.
3. **HITL gates are blocking:** `SPEC_REVIEW`, `QA_REVIEW`, and `MANAGER_REVIEW` cannot be exited without a human approval entry in the feature file.
4. **Confidence guard:** No forward transition from a work phase is permitted if confidence < 0.75.
5. **Log before transition:** The agent log must be written before the state transitions.
6. **Kanban consistency:** The kanban board must reflect the current state of every active feature.
7. **Agent exclusivity:** Only the designated agent for a state may perform actions during that state.
8. **Append-only feature file:** Agents append sections to the feature file. They never delete or overwrite previous sections.

---

## State Recording

Every state change must be recorded in the feature file's State Log table:

```markdown
## State Log
| Timestamp | State | Agent | Notes |
|---|---|---|---|
| {ISO 8601} | {new state} | {agent or "human"} | {reason for transition} |
```

This log provides the complete audit trail for the feature lifecycle.

---

## Error Recovery

| Situation | Recovery |
|---|---|
| Agent crashes mid-execution | Re-read feature file, resume from recorded state |
| Conflicting state (stale read) | Re-read feature file, validate current state before acting |
| Missing log file | Escalate — workflow integrity compromised |
| Missing HITL approval | Halt at gate — do not proceed |
| Orphaned feature (no activity > 7 days) | Manager flags for review or cancellation |

---

## Timing Expectations

These are guidelines, not hard limits. Features exceeding these durations should be reviewed:

| Phase | Expected Duration |
|---|---|
| Specification | < 1 agent execution |
| Implementation | 1–3 agent executions |
| QA | 1 agent execution |
| Review | 1 agent execution |
| Manager approval | 1 agent execution |
| HITL gate wait | Depends on human availability |
