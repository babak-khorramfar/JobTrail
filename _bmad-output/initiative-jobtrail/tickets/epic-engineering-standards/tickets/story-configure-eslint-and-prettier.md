---
id: 1
type: story
title: "Configure ESLint and Prettier"
parent: epic-engineering-standards
covers: [E02-REQ-01]
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
context: ["eslint.config.mjs","package.json"]
after: []
refined: true
hitl: false
risk: medium
---

# Configure ESLint and Prettier

## Description

Contributors can format code and catch common errors before review.

P0 · [#45](https://github.com/kalagar/JobTrail/issues/45) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Requirements

- **E02-REQ-01 — Configure ESLint and Prettier:** The project shall enforce consistent formatting and code quality rules for TypeScript and React.

## Acceptance criteria

- [ ] Enable compatible Next.js, React Hooks and TypeScript rules with the locked ESLint version. Catch unused imports and explicit any.
- [ ] Add Prettier, Tailwind class sorting, EditorConfig and format / format:check scripts. Keep single quotes, no semicolons, two spaces, LF and width 100.
- [ ] Exclude generated files, BMAD output, reference exports and local data. Keep bulk formatting separate from logic changes.
- [ ] Run format twice on a clean install. The second pass changes nothing. A temporary unused import and a formatting error fail their own checks.

## Invariants & Boundaries

Keep user data local. The app needs no account or network. Preserve document bytes. Keep user data out of Git. See INV-1 through INV-4 in the epic.
No prerequisites.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| E02-REQ-01 | Run format twice on a clean install | The second pass changes nothing. A temporary unused import and a formatting error fail their own checks. | PR checks and review |

Verify: Run format twice on a clean install. The second pass changes nothing. A temporary unused import and a formatting error fail their own checks.

## References

- parent — [Engineering Standards & Contributor Experience](../epic-engineering-standards.md#requirements)
- [eslint.config.mjs](../../../../../eslint.config.mjs)
- [package.json](../../../../../package.json)
