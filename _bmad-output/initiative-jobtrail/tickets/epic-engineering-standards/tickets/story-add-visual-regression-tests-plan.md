---
ticket: 11
status: done
---

# Add visual regression tests

[Issue #55](https://github.com/kalagar/JobTrail/issues/55), built in [PR #94](https://github.com/kalagar/JobTrail/pull/94). The test is `tests/e2e/visual.e2e.ts`. The local command and image review steps are in `docs/visual-tests.md`.

## Verification

Checked on 2026-12-22. The test compares home, detail and new application at 390px and 1280px, with fake records, fixed dates, Public Sans and the pinned Playwright browser.

- **Approved images:** The six Linux images came from [a CI run](https://github.com/kalagar/JobTrail/actions/runs/51176315975) that failed on purpose, with only those images missing. The maintainer approved them before they were committed.
- **Unchanged runs:** [JobTrail CI](https://github.com/kalagar/JobTrail/actions/runs/51176805987) passed twice on commit 79a1f14 with all six images matching.
- **Spacing change:** Checked on macOS with temporary local images, not in CI. Changing `mb-8` to `mb-10` on home failed at both sizes, and the diff marked the moved table and footer. It passed after the revert.
- **Approved designs:** New application matches closely at 390px and mostly at 1280px. Home and detail do not match yet, because that work belongs to open issues. Their images record today's screens, not the finished design.
