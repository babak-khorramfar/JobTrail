---
id: 3
type: story
title: "Define coding and architecture standards"
parent: epic-engineering-standards
covers: [E02-REQ-03]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: ["src/app/page.tsx","src/lib/applications.ts","eslint.config.mjs"]
after: [1]
refined: true
hitl: false
risk: low
---

# Define coding and architecture standards

## Description

Contributors can tell where code belongs and which imports are safe.

P0 · [#47](https://github.com/kalagar/JobTrail/issues/47) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-03 — Define coding and architecture standards:** The contributor guide shall define code boundaries with examples that match the lint rules.

## Acceptance criteria

- [ ] Link docs/coding-standards.md and docs/architecture.md from CONTRIBUTING.md. Map pages, route handlers, shared UI and storage to real paths.
- [ ] Show examples for names, reuse, server validation, errors and tests. Explain when to discuss a new dependency or design decision.
- [ ] Document offline use and exact file downloads. Enforce the shared UI boundary against database and file imports with ESLint.
- [ ] Check one allowed import and one forbidden storage import in shared UI. Only the forbidden example fails lint. Check all guide links.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
Start after [S1 — Configure ESLint and Prettier](https://github.com/kalagar/JobTrail/issues/45).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-03 | Check one allowed import and one forbidden storage import in shared UI | Only the forbidden example fails lint. Check all guide links. | PR checks and review |

Verify: Check one allowed import and one forbidden storage import in shared UI. Only the forbidden example fails lint. Check all guide links.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [src/app/page.tsx](../../../../../src/app/page.tsx)
- [src/lib/applications.ts](../../../../../src/lib/applications.ts)
- [eslint.config.mjs](../../../../../eslint.config.mjs)
