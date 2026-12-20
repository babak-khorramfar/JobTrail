---
id: 2
type: story
title: "Standardize local checks and CI"
parent: epic-engineering-standards
covers: [E02-REQ-02]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: [".github/workflows/ci.yml","package.json","CONTRIBUTING.md"]
after: [1]
refined: true
hitl: false
risk: medium
---

# Standardize local checks and CI

## Description

Contributors can reproduce the required GitHub checks locally.

P0 · [#46](https://github.com/kalagar/JobTrail/issues/46) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-02 — Standardize local checks and CI:** JobTrail CI shall run the same checks as a local checkout.

## Acceptance criteria

- [ ] Run format:check, lint, typecheck, tests and a production build through npm run check. Return a failure if any step fails.
- [ ] Use npm ci and the same check in JobTrail CI on master pushes and PRs. Keep the required job name and git diff --check.
- [ ] Document the Node version, setup and fixes. Use temporary data for tests and builds. Leave real user files untouched.
- [ ] Run the command from a clean checkout and compare the PR log. A temporary format error fails both runs. Removing it restores green checks.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
Start after [S1 — Configure ESLint and Prettier](https://github.com/kalagar/JobTrail/issues/45).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-02 | Run the command from a clean checkout and compare the PR log | A temporary format error fails both runs. Removing it restores green checks. | PR checks and review |

Verify: Run the command from a clean checkout and compare the PR log. A temporary format error fails both runs. Removing it restores green checks.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [.github/workflows/ci.yml](../../../../../.github/workflows/ci.yml)
- [package.json](../../../../../package.json)
- [CONTRIBUTING.md](../../../../../CONTRIBUTING.md)
