---
type: epic
title: "Engineering Standards & Contributor Experience"
parent: initiative-jobtrail
covers: []
okrs: []
invariants: [INV-1, INV-2, INV-3, INV-4]
sources: ["https://github.com/kalagar/JobTrail/issues/44"]
companions: []
after: []
refined: true
risk: medium
---

# Engineering Standards & Contributor Experience

## Description

[GitHub #44](https://github.com/kalagar/JobTrail/issues/44) · Reserved for @kalagar only. Propose later changes in a separate issue before opening a linked PR.

## Outcome

People and AI agents can prepare a change from a fresh checkout, compare it with approved designs and run the same checks as reviewers.

## Invariants

- INV-1 — The app shall keep user data on this computer.
- INV-2 — The app shall work offline without accounts, telemetry or remote assets.
- INV-3 — The app shall store and return attached files byte-for-byte unchanged.
- INV-4 — Contributors shall keep user data out of Git and public examples.

## Requirements

- **E02-REQ-01 — Configure ESLint and Prettier:** The project shall enforce consistent formatting and code quality rules for TypeScript and React.
- **E02-REQ-02 — Standardize local checks and CI:** JobTrail CI shall run the same checks as a local checkout.
- **E02-REQ-03 — Define coding and architecture standards:** The contributor guide shall define code boundaries with examples that match the lint rules.
- **E02-REQ-04 — Improve AI agent instructions:** The agent guides shall direct each tool to the same project rules.
- **E02-REQ-05 — Publish approved design references:** The design guide shall pair each approved Figma frame with an offline image.
- **E02-REQ-06 — Define design tokens:** The app shall use named design tokens from approved screens.
- **E02-REQ-07 — Build shared UI components:** The application pages shall reuse accessible controls with shared styles.
- **E02-REQ-08 — Improve PR and issue templates:** The issue and PR forms shall request evidence for the proposed change.
- **E02-REQ-09 — Add end-to-end tests:** The browser tests shall verify the offline application flow with isolated data.
- **E02-REQ-10 — Add accessibility checks:** The accessibility checks shall report barriers in the main application flow.
- **E02-REQ-11 — Add visual regression tests:** The visual tests shall detect unintended changes at phone and desktop sizes.
- **E02-REQ-12 — Add Storybook when needed:** The maintainer shall record whether the shared controls need Storybook.
- **E02-REQ-13 — Automate dependency updates:** The repository shall request dependency updates through reviewed pull requests.

## Story Coverage Matrix

| Story | Priority | Requirement | Needs | Issue |
| --- | --- | --- | --- | --- |
| [S1 — Configure ESLint and Prettier](tickets/story-configure-eslint-and-prettier.md) | P0 | E02-REQ-01 | None | [#45](https://github.com/kalagar/JobTrail/issues/45) |
| [S2 — Standardize local checks and CI](tickets/story-standardize-local-checks-and-ci.md) | P0 | E02-REQ-02 | S1 | [#46](https://github.com/kalagar/JobTrail/issues/46) |
| [S3 — Define coding and architecture standards](tickets/story-define-coding-and-architecture-standards.md) | P0 | E02-REQ-03 | S1 | [#47](https://github.com/kalagar/JobTrail/issues/47) |
| [S4 — Improve AI agent instructions](tickets/story-improve-ai-agent-instructions.md) | P0 | E02-REQ-04 | S2, S3 | [#48](https://github.com/kalagar/JobTrail/issues/48) |
| [S5 — Publish approved design references](tickets/story-publish-approved-design-references.md) | P0 | E02-REQ-05 | None | [#49](https://github.com/kalagar/JobTrail/issues/49) |
| [S6 — Define design tokens](tickets/story-define-design-tokens.md) | P1 | E02-REQ-06 | S5 | [#50](https://github.com/kalagar/JobTrail/issues/50) |
| [S7 — Build shared UI components](tickets/story-build-shared-ui-components.md) | P1 | E02-REQ-07 | S6, S3 | [#51](https://github.com/kalagar/JobTrail/issues/51) |
| [S8 — Improve PR and issue templates](tickets/story-improve-pr-and-issue-templates.md) | P1 | E02-REQ-08 | S4, S5 | [#52](https://github.com/kalagar/JobTrail/issues/52) |
| [S9 — Add end-to-end tests](tickets/story-add-end-to-end-tests.md) | P1 | E02-REQ-09 | S2 | [#53](https://github.com/kalagar/JobTrail/issues/53) |
| [S10 — Add accessibility checks](tickets/story-add-accessibility-checks.md) | P1 | E02-REQ-10 | S7, S9 | [#54](https://github.com/kalagar/JobTrail/issues/54) |
| [S11 — Add visual regression tests](tickets/story-add-visual-regression-tests.md) | P2 | E02-REQ-11 | S7, S9 | [#55](https://github.com/kalagar/JobTrail/issues/55) |
| [S12 — Add Storybook when needed](tickets/story-add-storybook-when-needed.md) | P2 | E02-REQ-12 | S7 | [#56](https://github.com/kalagar/JobTrail/issues/56) |
| [S13 — Automate dependency updates](tickets/story-automate-dependency-updates.md) | P2 | E02-REQ-13 | S2 | [#57](https://github.com/kalagar/JobTrail/issues/57) |

## Boundaries

The work covers development tools, shared UI and review. Use the existing application flows as test cases.
Non-goal: new application features, a full redesign or changes to repository permissions.
For shared files, build on the latest merged changes. Keep each story in its own PR.

## Done when

- From a fresh checkout, follow the agent and contributor guides and reproduce JobTrail CI locally.
- Demonstrate a failed lint check and a failed visual comparison. Confirm both pass after correcting the changes.
- Compare a screen with the approved frame and offline image. Check keyboard access and an offline document round trip with fake data.
- Review all 13 stories, including the Storybook decision and a dependency update check. Record the results before closing the epic.

## References

- [JobTrail initiative](../../initiative-jobtrail.md)
- [Product rules](../../../../CONTRIBUTING.md#ground-rules)
- [Agreed scope and issue list](https://github.com/kalagar/JobTrail/issues/44)

## Notes

- Decision: 2026-12-20 The maintainer approved 13 stories in three priority groups. Only @kalagar will implement this first set.
- Decision: 2026-12-20 S1 and S5 can start independently. Priority sets order when several stories are ready. Only listed dependencies block a story.
- Decision: 2026-12-20 S5 selects the approved designs. Do not treat earlier exports as approved by default.
