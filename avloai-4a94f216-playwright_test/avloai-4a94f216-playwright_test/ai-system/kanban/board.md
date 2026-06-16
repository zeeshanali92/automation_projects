# Kanban Board

> Single source of truth for all active feature tracking. Updated by agents after every state transition.

---

## How to Use

- Each feature occupies exactly one column at any time.
- Agents move features between columns by updating this file after state transitions.
- Feature entries link to their feature file for full details.
- The board must stay consistent with the feature file state at all times.

---

## Board

### Backlog

| Feature ID | Title | Priority | Created |
|---|---|---|---|
| — | *No features in backlog* | — | — |

### Spec In Progress

| Feature ID | Title | Agent | Started |
|---|---|---|---|
| — | *No features in spec* | — | — |

### Spec Review (HITL)

| Feature ID | Title | Waiting Since |
|---|---|---|
| — | *No features awaiting spec review* | — |

### Dev In Progress

| Feature ID | Title | Agent | Started |
|---|---|---|---|
| — | *No features in dev* | — | — |

### Dev Review

| Feature ID | Title | Agent | Started |
|---|---|---|---|
| QA-002 | Hindi Language Verification in Story Creation | developer | 2026-03-15 |

### QA In Progress

| Feature ID | Title | Agent | Started |
|---|---|---|---|
| QA-006 | Create Story fresh comprehensive analysis | qa | 2026-03-29 |
| QA-007 | Create Child Output & Post-Submission Test Cases | qa | 2026-03-29 |

### QA Review (HITL)

| Feature ID | Title | Waiting Since |
|---|---|---|
| QA-005 | Create Story Comprehensive Test Suite | 2026-03-25 |
| QA-003 | Create Story with Voice Clone Selected | 2026-03-18 |

### Manager Review (HITL)

| Feature ID | Title | Waiting Since |
|---|---|---|
| — | *No features awaiting manager review* | — |

### Escalated

| Feature ID | Title | Escalated By | Reason | Since |
|---|---|---|---|---|
| — | *No escalated features* | — | — | — |

### Done

| Feature ID | Title | Completed | Duration |
|---|---|---|---|
| QA-001 | E2E Test Scenario Export | 2026-03-11 | ~30m |
| F-001 | Atomic Design Refactor + Service Layer Extraction (Phase 1) | 2026-02-17 | ~1.5h |
| F-002 | Atomic Design Refactor + Service Layer — Phase 2 | 2026-02-17 | ~1.5h |
| F-003 | Atomic Design Refactor + Service Layer — Phase 3 | 2026-02-18 | ~1h |
| F-004 | Page Folder Refactoring + Route-Level Lazy Loading | 2026-02-18 | ~45m |

### Cancelled

| Feature ID | Title | Cancelled | Reason |
|---|---|---|---|
| — | *No cancelled features* | — | — |

---

## Board Rules

1. A feature appears in exactly one column.
2. Only the active agent (or human for HITL gates) may move a feature.
3. Moving a feature requires updating both this board and the feature file's state log.
4. Escalated features are pulled from their current column into the Escalated column.
5. When an escalation is resolved, the feature returns to its previous column.
6. Done features remain on the board for historical reference until manually archived.
