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

## Setup

The app setup below requires Node.js 22+ and the scaffold from
[#9](https://github.com/kalagar/JobTrail/issues/9). Check for `package.json`
before running the npm commands.

```bash
git clone https://github.com/<you>/JobTrail.git
cd JobTrail
npm install
npm run dev
npm test
```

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

## Reporting bugs and requesting features

Use the [issue forms](https://github.com/kalagar/JobTrail/issues/new/choose).
Never include your own application data, documents or personal details in an issue.

Security problems: do **not** open a public issue — follow [SECURITY.md](SECURITY.md).

## AI-assisted contributions

Using AI tools is fine. You are responsible for every line you submit: read it,
test it, and be able to explain it in review.

## License

By contributing, you agree that your contributions are licensed under the
[MIT License](LICENSE).
