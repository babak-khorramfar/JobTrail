---
id: 10
type: story
title: "Add accessibility checks"
parent: epic-engineering-standards
covers: [E02-REQ-10]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: ["src/app/page.tsx","src/app/applications/new/page.tsx",".github/workflows/ci.yml","resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md"]
after: [7,9]
refined: true
hitl: true
risk: low
---

# Add accessibility checks

## Description

Reviewers can detect accessibility problems in core flows.

P1 · [#54](https://github.com/kalagar/JobTrail/issues/54) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-10 — Add accessibility checks:** The accessibility checks shall report barriers in the main application flow.

## Acceptance criteria

- [ ] Run axe-core in Playwright on home, new application and detail, including a form error. Fail CI on serious or critical findings.
- [ ] Report the page, rule and affected element. Document any reviewed exception with its reason and scope.
- [ ] Add a manual keyboard checklist for tab order, visible focus, labels, errors and status text.
- [ ] Remove the accessible name of a test control temporarily. Verify the check reports it, restore it and complete the keyboard flow.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
Start after [S7 — Build shared UI components](https://github.com/kalagar/JobTrail/issues/51) and [S9 — Add end-to-end tests](https://github.com/kalagar/JobTrail/issues/53).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-10 | Remove the accessible name of a test control temporarily | Verify the check reports it, restore it and complete the keyboard flow. | Maintainer review |

Verify: Remove the accessible name of a test control temporarily. Verify the check reports it, restore it and complete the keyboard flow.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [src/app/page.tsx](../../../../../src/app/page.tsx)
- [src/app/applications/new/page.tsx](../../../../../src/app/applications/new/page.tsx)
- [.github/workflows/ci.yml](../../../../../.github/workflows/ci.yml)
- [resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md](../../../../../resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md)
