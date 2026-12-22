# Contributing to JobTrail

Thanks for helping! This guide covers how work is planned, how to set up, and how
to get a change merged.

## Ground rules

JobTrail has four invariants. A change that breaks one will not be merged:

1. **Local only** — user data never leaves the user's machine.
2. **No account, no network** — no sign-in, no outgoing requests, no telemetry,
   no remote fonts or assets.
3. **Sent means unchanged** — stored documents are kept byte-for-byte.
4. **Data apart from code** — user data (`data/`) is never tracked by Git.

## Where work comes from

- **Issues** track tasks, owners, and progress. Comment before you start and
  check the issue's dependencies. New here? Look for a
  [`good first issue`](https://github.com/kalagar/JobTrail/labels/good%20first%20issue).
- **BMAD specs** describe what a story must deliver. Read the issue and its
  parent story. The [team workflow](docs/bmad.md) shows where to find them and
  how to use the optional BMAD skills.
- **Not sure / new idea?** Open a [Discussion](https://github.com/kalagar/JobTrail/discussions)
  first. Large changes without prior agreement may be declined.

## Code guides

- [Design references](docs/design-system.md): approved screens, how to update
  them and what to do when they conflict.
- [Architecture](docs/architecture.md): where code belongs and which imports are safe.
- [Coding standards](docs/coding-standards.md): names, reuse, validation, errors and tests.

## Setup

Use the latest Node.js 22 release to match JobTrail CI.

```bash
git clone https://github.com/<you>/JobTrail.git
cd JobTrail
npm ci
npx playwright install chromium
npm run check
```

The second command downloads the browser for the end-to-end tests. You need it
once, and again after a Playwright update. On Linux, add `--with-deps` to also
install system libraries. This download is for development only. The app itself
never uses the network.

Run `npm run dev` to start the app. Stop the dev server before running checks
because the production build also writes to `.next/`.

## Before opening a pull request

Run `git diff --check` and `npm run check`. JobTrail CI checks the changed
lines and runs the same command on pull requests and pushes to `master`.
The command uses a temporary data folder, even if you set `JOBTRAIL_DATA_DIR`.
It removes the folder after success or failure.

Checks stop at the first failure. Fix that step and run the full check again.

- **Format** — Run `npm run format` and review the diff.
- **Lint and types** — Fix the reported file and line. Run `npm run lint`
  or `npm run typecheck` to check the fix.
- **Tests** — Run `npm test` and compare the expected and actual results.
- **End-to-end tests** — This step builds the app and runs it in a browser. Run
  `npm run test:e2e` to check the fix. For a build error, read the first one. If
  you switched Node versions, run `npm ci` again to reinstall the SQLite module.
  If the browser is missing, run `npx playwright install chromium`.
  For an accessibility finding, see [Accessibility checks](docs/accessibility.md).
  For a changed screen image, see [Visual tests](docs/visual-tests.md).

## Making a change

1. Fork the repo and create a branch from `master`:
   `feat/<short-name>`, `fix/<short-name>`, `docs/<short-name>` or `chore/<short-name>`.
2. Keep the change focused — one issue per pull request.
3. Add or update tests for logic you change (Vitest).
4. Write commits in the imperative mood: `Add company search`, not `Added…`.
5. Open a pull request against `master`, fill in the template, and link the issue
   (`Closes #123`). For a task under a story, also link the parent story or
   spec, and show how you checked the criteria covered by your change.

`master` is protected: every change goes through a pull request, history is kept
linear (squash or rebase merge), and merged branches are deleted automatically.

## Reviewing and merging

Reviewers follow every step in
[Reviewing pull requests](AGENTS.md#reviewing-pull-requests).

Before merge, the branch must contain the latest `master` and `JobTrail CI` must
pass on that commit. If `master` moves, update the branch (**Update branch**, or
rebase and push) and wait for the new run. Review threads must be resolved.
Nobody, including maintainers, can bypass these two rules.

A pull request also needs a code owner's approval. A maintainer cannot approve
their own, so once it is up to date and passing they may use administrator
bypass to merge it (`gh pr merge <PR> --squash --admin`). Bypass works only
through a pull request; direct pushes to `master` are blocked.

## Reporting bugs and requesting features

Use the [issue forms](https://github.com/kalagar/JobTrail/issues/new/choose).
Never include your own application data, documents or personal details in an issue.

Security problems: do **not** open a public issue — follow [SECURITY.md](SECURITY.md).

## Dependency updates

Every Monday, Dependabot checks npm packages and GitHub Actions for new versions
([settings](.github/dependabot.yml)). Minor and patch updates share one pull
request for npm and one for Actions. Each major update gets its own. Security
fixes can arrive on any day. A new version waits three days before Dependabot
suggests it, except for security fixes.

**Linked issue.** Dependabot cannot fill in the pull request template. Its titles
start with `Refs #<issue>` instead, which links the tracking issue set in
`dependabot.yml`. A major update that needs code changes gets its own issue.

These pull requests need the same JobTrail CI and code owner approval as any
other. Never turn on automatic merging. Before approving:

1. **Release notes** — Read them for every package in the pull request. Look for
   breaking changes, a new minimum Node.js version, and new telemetry, downloads
   or network features. A minor update of a `0.x` package can also break things.
2. **Lockfile** — Only expect `package.json` and `package-lock.json` to change.
   In the lockfile, question packages you cannot trace to the update, `resolved`
   addresses outside `https://registry.npmjs.org/`, and new `hasInstallScript`
   entries. For Actions, only the version or commit in `.github/workflows/`
   should change.
3. **Offline behavior** — Check out the pull request, then run `npm ci` and
   `npm run check`. After a Playwright update, run `npx playwright install chromium`
   between the two. The browser tests fail if a page contacts another address, but
   they do not see requests made by the server. For a Next.js, React or SQLite
   update, also turn off the network and start the built app with an empty data
   folder: `JOBTRAIL_DATA_DIR="$(mktemp -d)" npm start`. Save an application with
   a fake document and download it again.
4. **Matching packages** — Keep `next` with `eslint-config-next`, and `react` with
   `react-dom`. If a major update splits a pair, update both in one pull request.

**Rollback.** Revert the merged pull request on GitHub, link the tracking issue in
the new pull request, and merge it after the usual checks. Then run `npm ci` to
restore the old packages. To stop Dependabot suggesting the bad version again, add
it under `ignore` in `dependabot.yml` with the reason, in the same pull request.

## Credit contributors

After a pull request merges into `master`, the [credits workflow](.github/workflows/contributors.yml)
checks merged pull requests for people missing from the README. It opens or
updates one pull request on `automation/contributors`. Keep that branch for
the workflow. Review the names and credit types before merging. The workflow
uses the public GitHub name or username and the profile photo. It skips bots.

The workflow credits the pull request author. It marks docs-only work as
`doc`, tests-only work as `test`, and other work as `code`. Use the manual
steps below for co-authors, ideas, reviews, and corrections.

### One-time setup for maintainers

1. Open a shared issue for contributor credits. Keep it open for future updates.
2. Create a private GitHub App and install it only on JobTrail. Give it
   read and write access to Contents and Pull requests. It needs no webhook.
   The app opens pull requests so JobTrail CI can run and maintainers can review them.
3. In repository Settings → Secrets and variables → Actions, save the app's
   private key as the repository secret `CREDITS_PRIVATE_KEY`. Add its client ID
   as the repository variable `CREDITS_CLIENT_ID`.
4. To turn on the workflow, set the repository variable `CREDITS_ISSUE` to
   the issue number without the # sign. Remove this variable to pause it.
5. In Actions, run **Credit contributors** on `master` to catch up or retry.
   If everyone is listed, no pull request opens.

### Manual updates

To add someone or update their credit, run this example from the project root.
Replace `USERNAME` with their GitHub username and `code,doc` with their
[contribution types](https://allcontributors.org/en/reference/emoji-key/).

```bash
npx --yes @all-contributors/cli@7.2.1 add USERNAME code,doc
```

If you edit `.all-contributorsrc` by hand, run
`npx --yes @all-contributors/cli@7.2.1 generate` to update the table.
Review and include both `.all-contributorsrc` and `README.md` in your pull request.

## AI-assisted contributions

Using AI tools is fine. You are responsible for every line you submit: read it,
test it, and be able to explain it in review.

AI tools follow [AGENTS.md](AGENTS.md). Claude Code, GitHub Copilot and Cursor
each have a short file that points to it, so change shared rules only there.

## License

By contributing, you agree that your contributions are licensed under the
[MIT License](LICENSE).
