---
id: 5
type: story
title: "Publish approved design references"
parent: epic-engineering-standards
covers: [E02-REQ-05]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: ["resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md","README.md","CONTRIBUTING.md"]
after: []
refined: true
hitl: true
risk: medium
---

# Publish approved design references

## Description

Contributors can find the approved screen without editing Figma or needing an AI plugin.

P0 · [#49](https://github.com/kalagar/JobTrail/issues/49) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-05 — Publish approved design references:** The design guide shall pair each approved Figma frame with an offline image.

## Acceptance criteria

- [ ] Select approved home, new application, detail and company frames. Separate drafts and older variants from the public file. Use fake data only.
- [ ] Publish view-only Figma links and matching local PNGs under docs/design/screens. Map each frame, version and image in docs/design-system.md.
- [ ] Link the guide from README and CONTRIBUTING. Explain how to update both copies and flag design conflicts before implementation.
- [ ] Open each link signed out and confirm view access without editing. Disconnect and find one approved image for each screen in the checkout.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
No prerequisites.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-05 | Open each link signed out and confirm view access without editing | Disconnect and find one approved image for each screen in the checkout. | Maintainer review |

Verify: Open each link signed out and confirm view access without editing. Disconnect and find one approved image for each screen in the checkout.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md](../../../../../resources/stitch_jobtrail_application_tracking_demo/jobtrail_field_notes/DESIGN.md)
- [README.md](../../../../../README.md)
- [CONTRIBUTING.md](../../../../../CONTRIBUTING.md)
