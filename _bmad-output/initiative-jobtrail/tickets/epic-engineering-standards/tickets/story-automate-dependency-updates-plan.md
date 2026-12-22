---
ticket: 13
status: done
---

# Automate dependency updates

[Issue #57](https://github.com/kalagar/JobTrail/issues/57), built in [PR #84](https://github.com/kalagar/JobTrail/pull/84). Settings live in `.github/dependabot.yml`. The review and rollback steps are in `CONTRIBUTING.md`.

## Verification recorded after the merge

On 2026-12-22 GitHub accepted the settings. The first npm and GitHub Actions runs succeeded and opened seven pull requests. Next.js and its ESLint config shared one patch update. Each major update had its own pull request, and `@types/node` 26 was skipped.

Every title linked the tracking issue [#83](https://github.com/kalagar/JobTrail/issues/83). JobTrail CI ran on each pull request, code owner review was required and automatic merging was off. The weekly schedule was confirmed in the settings file.
