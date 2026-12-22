---
ticket: 12
status: done
---

# Add Storybook when needed

[Issue #56](https://github.com/kalagar/JobTrail/issues/56), recorded in [PR #96](https://github.com/kalagar/JobTrail/pull/96). The maintainer decided on 2026-12-22 to defer Storybook. The decision is under "Storybook decision" in `docs/design-system.md`.

## Verification

Checked on 2026-12-22 after the merge.

- **Record:** The design guide lists the two shared components, their states, the gaps in current examples and the reasons for deferring.
- **Review trigger:** Look at this again when `src/components/ui/` exports five or more components, or when an approved design gives a shared component a state that Playwright cannot reach on a real page.
- **No package changes:** PR #96 changed only `docs/design-system.md`. `package.json` and `package-lock.json` are unchanged, and Storybook was not installed.

The criterion about Storybook examples applies only to adoption.
