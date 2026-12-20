---
id: 13
type: story
title: "Automate dependency updates"
parent: epic-engineering-standards
covers: [E02-REQ-13]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: [".github/workflows/ci.yml","package.json"]
after: [2]
refined: true
hitl: true
risk: medium
---

# Automate dependency updates

## Description

The maintainer can review small dependency updates through the normal PR process.

P2 · [#57](https://github.com/kalagar/JobTrail/issues/57) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-13 — Automate dependency updates:** The repository shall request dependency updates through reviewed pull requests.

## Acceptance criteria

- [ ] Configure weekly Dependabot checks for npm and GitHub Actions on master. Group compatible minor and patch updates and keep major updates separate.
- [ ] Document review of lockfile changes, release notes, offline behavior and rollback. Explain how update PRs meet the linked issue rule.
- [ ] Keep required CI and code owner review. Do not enable automatic merging or change app network behavior.
- [ ] Check the config with GitHub and inspect a run or update PR. Verify the schedule, update groups and existing merge checks.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
Start after [S2 — Standardize local checks and CI](https://github.com/kalagar/JobTrail/issues/46).

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-13 | Check the config with GitHub and inspect a run or update PR | Verify the schedule, update groups and existing merge checks. | Maintainer review |

Verify: Check the config with GitHub and inspect a run or update PR. Verify the schedule, update groups and existing merge checks.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [.github/workflows/ci.yml](../../../../../.github/workflows/ci.yml)
- [package.json](../../../../../package.json)
