---
id: 4
type: story
title: "Improve AI agent instructions"
parent: epic-engineering-standards
covers: [E02-REQ-04]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: ["AGENTS.md","CONTRIBUTING.md","docs/bmad.md"]
after: [2,3]
refined: true
hitl: false
risk: low
---

# Improve AI agent instructions

## Description

AI tools follow one set of rules for scope, code, privacy and review.

P0 · [#48](https://github.com/kalagar/JobTrail/issues/48) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-04 — Improve AI agent instructions:** The agent guides shall direct each tool to the same project rules.

## Acceptance criteria

- [ ] Keep AGENTS.md as the main reference. Preserve issue-first review, gh usage, BMAD rules and all four product rules.
- [ ] Add short pointers for Claude Code, Copilot and Cursor. Keep shared rules in one place and use repository paths only.
- [ ] Require reuse, approved designs, tests, npm run check and git diff --check. Report skipped checks and raise unclear scope before coding.
- [ ] Walk through a sample UI issue with a missing design. Each guide leads to the same stop for clarification and the same checks.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
Start after [S2 — Standardize local checks and CI](https://github.com/kalagar/JobTrail/issues/46) and [S3 — Define coding and architecture standards](https://github.com/kalagar/JobTrail/issues/47).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-04 | Walk through a sample UI issue with a missing design | Each guide leads to the same stop for clarification and the same checks. | PR checks and review |

Verify: Walk through a sample UI issue with a missing design. Each guide leads to the same stop for clarification and the same checks.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [AGENTS.md](../../../../../AGENTS.md)
- [CONTRIBUTING.md](../../../../../CONTRIBUTING.md)
- [docs/bmad.md](../../../../../docs/bmad.md)
