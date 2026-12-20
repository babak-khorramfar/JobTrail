---
ticket: 9
status: done
---

# Add end-to-end tests

[Issue #53](https://github.com/kalagar/JobTrail/issues/53). Playwright tests live in `tests/e2e/` and run as the last step of `npm run check`.

## Verification recorded before the pull request

A fake document matched byte for byte after a restart and a status change. A temporary external image failed the suite, and an external `fetch` was blocked. So was a redirect to another origin, with no request reaching it. The suite passed twice, left `data/` unchanged and removed its temporary folders.

The tests found that the production build froze the home page list. The maintainer approved fixing it in this story.
