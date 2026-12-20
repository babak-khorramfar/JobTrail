# JobTrail agent instructions

These instructions apply across the repository.

Use the GitHub CLI (`gh`) for GitHub tasks. Never use the Codex GitHub connector for JobTrail.

## Before changing code

- Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [BMAD team workflow](docs/bmad.md).
- For work tied to a GitHub issue, read its acceptance criteria, its parent BMAD
  story if it has one, and any linked design or architecture that affects the task.
- Keep each change within the agreed scope. If the scope is unclear or needs to
  change, stop and ask a maintainer before writing code.
- A change to how a screen looks or behaves needs an approved design: a screen
  listed in the [design guide](docs/design-system.md), or a design a maintainer approved on the
  issue. If that file or the screen is missing, or designs conflict, stop and ask
  before writing code. Drafts and files under `resources/` are not approval.

## Issue first

- Every PR needs a matching GitHub issue. Link it when opening a PR.
- Before reviewing a PR, check its description and linked issues. If no
  matching issue is linked, leave one friendly comment asking the author
  to link an existing issue or open one first and link it. Skip the comment
  if someone already asked. Wait for the link before reviewing. Leave the PR open.
- For security problems, follow [SECURITY.md](SECURITY.md). Never ask for
  private details in a public issue or comment.

## Reviewing pull requests

Every step is mandatory for every reviewer, human or AI, including review skills.

1. Follow [Issue first](#issue-first). Read the PR description, linked issue,
   acceptance criteria, parent story, review comments and unresolved threads.
2. Fetch the latest `master` and the PR head, and record both commit SHAs:

   ```bash
   git fetch origin master pull/<PR>/head
   git ls-remote origin refs/heads/master refs/pull/<PR>/head
   ```

3. Check for merge conflicts and whether the branch is behind `master`. Report
   either one; the branch must be updated before merge.
4. Test the PR combined with the latest `master` in a temporary worktree. Never
   switch the user's branch or touch their working files. `npm ci` and the
   checks run code from the PR, so first read its changes to dependencies,
   scripts and config.

   ```bash
   dir=$(mktemp -d)
   git worktree add --detach "$dir" <master-sha>
   git -C "$dir" merge --no-commit --no-ff <head-sha>
   git -C "$dir" diff --cached --check <master-sha>
   (cd "$dir" && npm ci && npm run check)
   ```

   Run `npm ci` in every new worktree, and again if dependencies change. Always
   run the complete `npm run check`; individual checks are not a substitute.

5. Verify that `JobTrail CI` passed on GitHub for the recorded head SHA.
6. Verify in the code that each earlier review finding is actually fixed.
7. Do not approve if a required check is missing, skipped, failing or cannot be
   run. Say which one and why.
8. Run the `git ls-remote` command again immediately before approval. If either
   SHA changed, start the verification again.
9. Approve only the reviewed commit:

   ```bash
   gh api repos/kalagar/JobTrail/pulls/<PR>/reviews -f event=APPROVE -f commit_id=<head-sha>
   ```

10. Remove the worktree, also when a step fails:
    `git worktree remove --force "$dir"`.

Never use administrator bypass (`gh pr merge --admin` or "Merge without waiting
for requirements") to get past failed, missing or outdated CI.

## Product rules

- Keep all user data on the user's computer. The app must work offline,
  without accounts, outgoing requests, telemetry, or remote assets.
- Store and return attached documents byte-for-byte unchanged.
- Keep user data out of Git and public issues. Use fake records and files in
  tests, examples, screenshots, and pull requests.

## Build and review

- Follow [Architecture](docs/architecture.md) and
  [Coding standards](docs/coding-standards.md).
- Reuse existing code, controls and installed packages before adding new ones.
- Add or update tests when you change logic.
- BMAD skills are optional. If you use `bmad-build` for one sub-issue, use the
  sub-issue as the build target and the parent story as context. Leave the parent
  story open until a maintainer verifies the whole story.
- Before handing off any change, run `git diff --check` and `npm run check`.
  Report the results. Name each check you skipped or could not run, and why.
