---
ticket: 10
status: done
---

# Add accessibility checks

[Issue #54](https://github.com/kalagar/JobTrail/issues/54), built in [PR #82](https://github.com/kalagar/JobTrail/pull/82). The test is `tests/e2e/accessibility.e2e.ts`. The keyboard checklist and the steps for documenting an exception are in `docs/accessibility.md`.

## Verification

The automated results were recorded in PR #82. The keyboard checklist was confirmed after the merge, on 2026-12-22.

- **Automated check:** axe-core runs on home, new application and detail, including a form error. Serious and critical findings fail `npm run check` and JobTrail CI. There are no exceptions.
- **First finding:** Pale grey text on home, detail and the footer failed the contrast check. It now uses the approved `--muted` token.
- **Missing name:** Removing the Save button's text failed the check with the page, the `button-name` rule and the button element. The text was restored. A permanent test covers a button without a name.
- **Keyboard flow:** A scripted keyboard-only run in Chromium passed at 390 and 1280 pixels. The maintainer then confirmed that the checklist passed by hand. The browser and widths of that manual run were not recorded.
