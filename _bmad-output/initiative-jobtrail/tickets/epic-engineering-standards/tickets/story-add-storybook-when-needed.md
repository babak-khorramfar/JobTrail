---
id: 12
type: story
title: "Add Storybook when needed"
parent: epic-engineering-standards
covers: [E02-REQ-12]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: ["package.json","tailwind.config.ts","resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md"]
after: [7]
refined: true
hitl: true
risk: low
---

# Add Storybook when needed

## Description

The maintainer can decide when a component catalog is worth maintaining.

P2 · [#56](https://github.com/kalagar/JobTrail/issues/56) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-12 — Add Storybook when needed:** The maintainer shall record whether the shared controls need Storybook.

## Acceptance criteria

- [ ] List shared components, their states and gaps in current examples. Record the maintainer decision and reasons before installing anything.
- [ ] If deferred, record a clear trigger for review and leave dependencies unchanged. If approved, set up a local Storybook with the same tokens and local assets.
- [ ] For approval, include button, input and form error examples with relevant disabled, focus and loading states. Document local use and the static build.
- [ ] Review the recorded decision. For deferral verify no package changes. For adoption build and open the examples offline with no production dependency on Storybook.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
Start after [S7 — Build shared UI components](https://github.com/kalagar/JobTrail/issues/51).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-12 | Review the recorded decision | For deferral verify no package changes. For adoption build and open the examples offline with no production dependency on Storybook. | Maintainer review |

Verify: Review the recorded decision. For deferral verify no package changes. For adoption build and open the examples offline with no production dependency on Storybook.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [package.json](../../../../../package.json)
- [tailwind.config.ts](../../../../../tailwind.config.ts)
- [resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md](../../../../../resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md)
