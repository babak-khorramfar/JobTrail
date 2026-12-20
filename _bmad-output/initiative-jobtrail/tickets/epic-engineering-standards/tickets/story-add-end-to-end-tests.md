---
id: 9
type: story
title: "Add end-to-end tests"
parent: epic-engineering-standards
covers: [E02-REQ-09]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: ["tests/storage.test.ts","src/lib/data-dir.ts",".github/workflows/ci.yml"]
after: [2]
refined: true
hitl: false
risk: medium
---

# Add end-to-end tests

## Description

A contributor can test the application workflow without touching real data.

P1 · [#53](https://github.com/kalagar/JobTrail/issues/53) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-09 — Add end-to-end tests:** The browser tests shall verify the offline application flow with isolated data.

## Acceptance criteria

- [ ] Run Playwright against an isolated app with a temporary data directory and port. Use fake records and clean up on failure too.
- [ ] Create an application with a fake document, restart, reopen it, change status and compare the download byte for byte.
- [ ] Fail on external browser requests. Document the browser setup and local command and run the suite in CI.
- [ ] Run twice from clean fixtures. Check a temporary external request fails before it leaves the browser and verify the normal run leaves user data unchanged.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
Start after [S2 — Standardize local checks and CI](https://github.com/kalagar/JobTrail/issues/46).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-09 | Run twice from clean fixtures | Check a temporary external request fails before it leaves the browser and verify the normal run leaves user data unchanged. | PR checks and review |

Verify: Run twice from clean fixtures. Check a temporary external request fails before it leaves the browser and verify the normal run leaves user data unchanged.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [tests/storage.test.ts](../../../../../tests/storage.test.ts)
- [src/lib/data-dir.ts](../../../../../src/lib/data-dir.ts)
- [.github/workflows/ci.yml](../../../../../.github/workflows/ci.yml)
