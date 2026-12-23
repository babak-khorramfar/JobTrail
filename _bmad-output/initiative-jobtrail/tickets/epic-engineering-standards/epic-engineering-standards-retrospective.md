---
epic: epic-engineering-standards
date: 2026-12-22
verdict: accepted-with-open-items
criteria: declared
headless: false
---

# Engineering Standards & Contributor Experience: retrospective

## Epic summary

[Epic file](epic-engineering-standards.md) · [GitHub #44](https://github.com/kalagar/JobTrail/issues/44). Reviewed on `master` at `c8fbe9b`, then checked again at `cdd9d50` after the network fix. All 13 stories are `done`. None is unfinished or still at `built`, and all 13 story issues are closed.

| Story | Commit | Pull request |
| --- | --- | --- |
| 2.1 ESLint and Prettier | `de02a94` | [#59](https://github.com/kalagar/JobTrail/pull/59) |
| 2.2 Local checks and CI | `6b912b4` | [#60](https://github.com/kalagar/JobTrail/pull/60) |
| 2.3 Coding and architecture standards | `ce58781` | [#61](https://github.com/kalagar/JobTrail/pull/61) |
| 2.4 AI agent instructions | `3e6c8f5` | [#63](https://github.com/kalagar/JobTrail/pull/63) |
| 2.5 Approved design references | `03e3ecc` | [#64](https://github.com/kalagar/JobTrail/pull/64) |
| 2.6 Design tokens | `d467257` | [#65](https://github.com/kalagar/JobTrail/pull/65) |
| 2.7 Shared UI components | `29f07d7` | [#66](https://github.com/kalagar/JobTrail/pull/66) |
| 2.8 PR and issue templates | `418aa9d` | [#70](https://github.com/kalagar/JobTrail/pull/70) |
| 2.9 End-to-end tests | `1967956` | [#78](https://github.com/kalagar/JobTrail/pull/78) |
| 2.10 Accessibility checks | `dd17250` | [#82](https://github.com/kalagar/JobTrail/pull/82) |
| 2.11 Visual regression tests | `10e5210` | [#94](https://github.com/kalagar/JobTrail/pull/94) |
| 2.12 Storybook decision | `69a5443` | [#96](https://github.com/kalagar/JobTrail/pull/96) |
| 2.13 Dependency updates | `20255d9` | [#84](https://github.com/kalagar/JobTrail/pull/84) |

**Ranges.** The status files record no `baseline_revision`, so each range is the story's squash commit, `<commit>~1..<commit>`. Status-only commits are left out. For story 2.4, the related PRs #68 and #70 were not measured as part of its range.

**Trace.** `tickets.py trace` reports all 13 requirements covered and no dangling IDs. There are no OKRs. No status file names its requirement or invariant IDs.

**Evidence read:** the epic, all 13 stories and status files, the 13 commits, the pull requests with their CI results and reviews, and the current code and docs.

**Missing or narrowed:**

- Session logs were not read, so there are no lessons about how the sessions went.
- There are no run folders and no earlier retrospective.
- The adversarial, edge-case and verification-gap lenses ran one after another in one session, without separate reviewers. The full diff was staged, but the docs, templates and configuration were mostly judged from their current state.
- The module graph was read from imports. No dependency tool was run.

## Findings

### Security

1. **The app accepted connections from the network. Fixed.** `npm start` and `npm run dev` listened on every network address, so another device on the same network could have reached the app. This broke INV-1. It was there before this epic, but the browser tests hid it because they set their own host. [Issue #99](https://github.com/kalagar/JobTrail/issues/99) and [PR #100](https://github.com/kalagar/JobTrail/pull/100) (`cdd9d50`) fixed it and added a test for each command. Lesson: test the start command that users run, not only the one the tests use.

A security finding is held back, as [SECURITY.md](../../../../SECURITY.md) asks.

### Pattern divergence

2. **A failed status change is silent.** The [status route](../../../../src/app/api/applications/[id]/status/route.ts) (line 12) ignores every error. The [coding standards](../../../../docs/coding-standards.md) (line 66) forbid that. Sending an unknown status returned to the page with no message. No test calls this route. The code is older than the rule (`8bac3a5`, then `ce58781`). **Defer** to [#25](https://github.com/kalagar/JobTrail/issues/25). Lesson: when a standard lands, list the existing code that breaks it.
3. **The posting link is not checked on the server.** The [save route](../../../../src/app/api/applications/route.ts) (line 31) stored `not a url`. The standards (line 32) ask the server to repeat browser checks. **Defer** to [#18](https://github.com/kalagar/JobTrail/issues/18).
4. **Form styles sit in the global stylesheet.** [globals.css](../../../../src/app/globals.css) (lines 72–74) has three `.new-application` selectors, added by story 2.7. The [design guide](../../../../docs/design-system.md) (line 103) from story 2.6 says to keep one screen's changes in its own stylesheet. **Defer** to the next change to that form.

### Duplication

5. **The status list exists three times,** in [applications.ts](../../../../src/lib/applications.ts) (line 4), [new application](../../../../src/app/applications/new/page.tsx) (line 6) and [detail](../../../../src/app/applications/[id]/page.tsx) (line 7). Home adds a label map (line 6). A new status could be missed in one place. **Defer** to #25.

### Spec and docs against the result

6. **The README is out of date.** [README.md](../../../../README.md) still says the first story is being built (line 12), calls the stack planned (line 16), and says "Once the app lands" (line 22). It uses `npm install` where the contributor guide uses `npm ci`. **Fix now.**
7. **Home, detail and the layout still use old colors.** They have 35 Tailwind `stone` and `green` classes instead of tokens. Story 2.6 only asked for one screen, so its criteria are met. **Accept.** [#22](https://github.com/kalagar/JobTrail/issues/22) and [#19](https://github.com/kalagar/JobTrail/issues/19) cover the approved designs.
8. **Some states have no approved image:** form error, empty file picker, hover and focus. The design guide already records this. **Defer** to #18.
9. **The Storybook table will go out of date.** It lists `PrimaryAction` on Home, and [PR #93](https://github.com/kalagar/JobTrail/pull/93) removes it there. **Defer** to that PR.

### Process

10. **No story had an independent review on GitHub.** All 13 story PRs passed CI and show zero reviews. The contributor guide allows this for a sole maintainer. **Accept.**
11. **Acceptance criteria were never ticked.** All 13 story issues are closed with 4 of 4 boxes open. The evidence is in the PRs and status files instead. **Accept** for this epic. Lesson: tick the boxes when closing, or say in the workflow guide that the status file is the record.
12. **`npm run lint` skips `scripts/` and config files.** [package.json](../../../../package.json) (line 10) covers `src` and `tests`. Prettier does check the others. **Accept.**

### Clean

- No file is too large: the biggest new code file is `new-application.css` at 232 added lines.
- Shared UI imports no storage code, and no import cycle was seen in the changed files.
- The deletion check found no lost behavior in the tokens and shared controls changes.
- The documented three-day wait for new versions matches GitHub's Dependabot default.

### What worked

- The accessibility check found a real contrast problem on its first run and fixed it (`dd17250`).
- The end-to-end tests found that the production build froze the home list (`1967956`).
- CI blocks the TypeScript 7 update, as intended ([#89](https://github.com/kalagar/JobTrail/pull/89)).

## Behavior verification

Run on macOS on 2026-12-22, in a fresh temporary checkout of `c8fbe9b`, with fake data.

| Step | Result |
| --- | --- |
| `npm ci` and `npm run check` | Passed: 39 unit tests, 5 browser tests, 2 visual tests skipped without local images |
| Add an unused import | `npm run lint` failed and named it. It passed after the revert |
| Change `mb-8` to `mb-10` on Home | The visual test failed at 390px and 1280px, on Home only. It passed after the revert |
| Save and download a 64 KB file with outside network blocked for the server | The bytes were identical |
| Compare New application with its offline images | Close at 390px. At 1280px the header button, picker text and icons differ. #18 is open |
| Keyboard access | The maintainer confirmed the checklist on 2026-12-22. It was not repeated here |

[CI on `master`](https://github.com/kalagar/JobTrail/actions/runs/51184849709) passed for the same commit. The visual test on macOS used local images, not the approved Linux ones. The live Figma frames were not opened again.

After the fix, on `cdd9d50`:

- `npm ci` and `npm run check` passed on macOS: 39 unit tests and 7 browser tests, with the 2 visual tests skipped.
- [CI on `master`](https://github.com/kalagar/JobTrail/actions/runs/51189195050) passed.
- Both network tests failed before the fix and pass after it. Access from a second device was not tested.

## Previous-retro follow-through

Nothing to follow up. The other epic, Application tracking, has no retrospective file.

## Action items

Action 1 is done. The others are proposed and have not been applied.

| # | Action | Owner |
| --- | --- | --- |
| 1 | Done in #100: only accept connections from this computer, with a test | @kalagar |
| 2 | Update the README status, stack and setup steps | @kalagar |
| 3 | Add findings 2 and 5 to #25: show a failed status change, test the route and keep one status list | @kalagar |
| 4 | Add findings 3 and 8 to #18: check the link on the server and add the missing images | @kalagar |
| 5 | Decide whether to tick criteria on issues or name the status file as the record in `docs/bmad.md` | @kalagar |

## Decision records

None proposed. The larger decisions are already recorded: Storybook in the design guide, Linux-only images in the visual test guide, and update rules in the contributor guide.

## Acceptance verdict

**Accepted with open items.** The maintainer decided this on 2026-12-22. The criteria are declared in the epic file.

- All 13 requirements are met.
- Every "Done when" step has evidence. The Figma and keyboard checks rely on earlier records.
- INV-2, INV-3 and INV-4 hold in what was checked.
- INV-1 failed in the first review because of finding 1. That is fixed and tested.

The open items are findings 2 to 6, 8 and 9. The maintainer knew about the held-back security finding when accepting the epic. It is handled separately.

## Open questions

None.
