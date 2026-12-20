---
id: 11
type: story
title: "Add visual regression tests"
parent: epic-engineering-standards
covers: [E02-REQ-11]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: ["src/app/page.tsx",".github/workflows/ci.yml","resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md"]
after: [7,9]
refined: true
hitl: true
risk: medium
---

# Add visual regression tests

## Description

Reviewers can see unintended layout changes before merge.

P2 · [#55](https://github.com/kalagar/JobTrail/issues/55) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-11 — Add visual regression tests:** The visual tests shall detect unintended changes at phone and desktop sizes.

## Acceptance criteria

- [ ] Approve Playwright baselines for home, new application and detail at fixed mobile and desktop sizes. Compare them to approved designs.
- [ ] Fix browser, fonts, time, data and motion. Save expected, actual and diff images on CI failure using fake data only.
- [ ] Document the local command and manual baseline review. Never update snapshots automatically to pass CI.
- [ ] Run twice without changes and see no diff. A temporary spacing change fails and shows the right area. Revert it and pass again.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
Start after [S7 — Build shared UI components](https://github.com/kalagar/JobTrail/issues/51) and [S9 — Add end-to-end tests](https://github.com/kalagar/JobTrail/issues/53).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-11 | Run twice without changes and see no diff | A temporary spacing change fails and shows the right area. Revert it and pass again. | Maintainer review |

Verify: Run twice without changes and see no diff. A temporary spacing change fails and shows the right area. Revert it and pass again.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [src/app/page.tsx](../../../../../src/app/page.tsx)
- [.github/workflows/ci.yml](../../../../../.github/workflows/ci.yml)
- [resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md](../../../../../resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md)
