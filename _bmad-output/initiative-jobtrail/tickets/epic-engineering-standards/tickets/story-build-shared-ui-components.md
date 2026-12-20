---
id: 7
type: story
title: "Build shared UI components"
parent: epic-engineering-standards
covers: [E02-REQ-07]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: ["src/app/page.tsx","src/app/applications/new/page.tsx","resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md"]
after: [6,3]
refined: true
hitl: true
risk: medium
---

# Build shared UI components

## Description

Developers can reuse accessible controls across application screens.

P1 · [#51](https://github.com/kalagar/JobTrail/issues/51) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-07 — Build shared UI components:** The application pages shall reuse accessible controls with shared styles.

## Acceptance criteria

- [ ] Extract repeated controls into src/components/ui using tokens. Cover buttons and labelled inputs on existing screens. Keep application status labels outside generic UI.
- [ ] Use shared controls at current call sites. Preserve form names, submission, links, focus and visible error messages. Show status with text.
- [ ] Document supported states and add tests for the rendered controls or their behavior. Avoid unused variants.
- [ ] Use the keyboard to open and submit a fake application. Check errors and success on phone and desktop layouts against approved screenshots.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
Start after [S6 — Define design tokens](https://github.com/kalagar/JobTrail/issues/50) and [S3 — Define coding and architecture standards](https://github.com/kalagar/JobTrail/issues/47).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-07 | Use the keyboard to open and submit a fake application | Check errors and success on phone and desktop layouts against approved screenshots. | Maintainer review |

Verify: Use the keyboard to open and submit a fake application. Check errors and success on phone and desktop layouts against approved screenshots.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [src/app/page.tsx](../../../../../src/app/page.tsx)
- [src/app/applications/new/page.tsx](../../../../../src/app/applications/new/page.tsx)
- [resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md](../../../../../resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md)
