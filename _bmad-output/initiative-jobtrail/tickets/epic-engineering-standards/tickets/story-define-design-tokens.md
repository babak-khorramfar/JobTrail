---
id: 6
type: story
title: "Define design tokens"
parent: epic-engineering-standards
covers: [E02-REQ-06]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: ["tailwind.config.ts","src/app/globals.css","resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md"]
after: [5]
refined: true
hitl: true
risk: low
---

# Define design tokens

## Description

Developers can use approved design values by name.

P1 · [#50](https://github.com/kalagar/JobTrail/issues/50) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-06 — Define design tokens:** The app shall use named design tokens from approved screens.

## Acceptance criteria

- [ ] Map approved colors, text sizes, spacing, corners and focus styles to named tokens in Tailwind or CSS. Document each mapping.
- [ ] Use the tokens on one existing screen. Keep fonts and assets local. Record contrast checks for normal text and focus.
- [ ] Explain how to add or change a token and how to avoid duplicate values.
- [ ] Compare the sample screen with its approved frame at mobile and desktop widths. Change one token locally and confirm its uses update together.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
Start after [S5 — Publish approved design references](https://github.com/kalagar/JobTrail/issues/49).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-06 | Compare the sample screen with its approved frame at mobile and desktop widths | Change one token locally and confirm its uses update together. | Maintainer review |

Verify: Compare the sample screen with its approved frame at mobile and desktop widths. Change one token locally and confirm its uses update together.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [tailwind.config.ts](../../../../../tailwind.config.ts)
- [src/app/globals.css](../../../../../src/app/globals.css)
- [resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md](../../../../../resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md)
