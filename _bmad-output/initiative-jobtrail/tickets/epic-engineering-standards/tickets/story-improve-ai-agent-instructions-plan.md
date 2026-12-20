---
ticket: 4
status: done
---

# Improve AI agent instructions

Verified [issue #48](https://github.com/kalagar/JobTrail/issues/48) on `418aa9d` after PRs #63, #68 and #70.

- Claude Code, Copilot and Cursor all point to the root `AGENTS.md` using repository paths.
- The shared rules cover issue links, GitHub CLI use, BMAD, offline use, unchanged documents and keeping user data out of Git.
- They require clear scope, approved designs, reuse, tests for logic changes and reasons for skipped checks.

## Manual walkthrough

For a request to add a Settings screen with no approved design, I followed each guide to `AGENTS.md` and checked `docs/design-system.md`. Settings is missing. All three paths require the developer to stop and ask a maintainer for a design before coding. Before handoff, run `git diff --check` and `npm run check` and report both results.

This walkthrough checked the written instructions. It did not run live Cursor or Copilot sessions.
