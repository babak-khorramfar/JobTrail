---
id: 8
type: story
title: "Improve PR and issue templates"
parent: epic-engineering-standards
covers: [E02-REQ-08]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: [".github/pull_request_template.md",".github/ISSUE_TEMPLATE/feature_request.yml","AGENTS.md"]
after: [4,5]
refined: true
hitl: false
risk: low
---

# Improve PR and issue templates

## Description

Reviewers can see the design, scope and checks for each change.

P1 · [#52](https://github.com/kalagar/JobTrail/issues/52) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-08 — Improve PR and issue templates:** The issue and PR forms shall request evidence for the proposed change.

## Acceptance criteria

- [ ] Ask for scope, dependencies and testable acceptance criteria in feature requests. For UI work ask for a frame or local reference and required states.
- [ ] Keep issue links and privacy checks. Ask for before and after images with fake data, viewport sizes, keyboard checks and AI review when relevant.
- [ ] Allow non-UI changes to skip design fields. Link the design guide from templates and AGENTS.md. Keep private reports out of public forms.
- [ ] Preview a UI request and a docs-only PR. Verify both render, links work and the docs change requires no screenshot.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
Start after [S4 — Improve AI agent instructions](https://github.com/kalagar/JobTrail/issues/48) and [S5 — Publish approved design references](https://github.com/kalagar/JobTrail/issues/49).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-08 | Preview a UI request and a docs-only PR | Verify both render, links work and the docs change requires no screenshot. | PR checks and review |

Verify: Preview a UI request and a docs-only PR. Verify both render, links work and the docs change requires no screenshot.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [.github/pull_request_template.md](../../../../../.github/pull_request_template.md)
- [.github/ISSUE_TEMPLATE/feature_request.yml](../../../../../.github/ISSUE_TEMPLATE/feature_request.yml)
- [AGENTS.md](../../../../../AGENTS.md)
