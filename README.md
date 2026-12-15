# ![JobTrail](assets/brand/jobtrail-logo.svg)

Keep track of every job application — the company, what you sent, and what each
interview taught you — entirely on your own machine.

- **Local only.** All data stays on your computer. No account, no network, no telemetry.
- **Your documents, unchanged.** Résumés and cover letters are stored exactly as you attached them.
- **Never apply twice by accident.** Search a company and see what you already sent.

## Status

Early stage. Planning is done; the first story is being built. See the
[project board](https://github.com/users/kalagar/projects/3) and
[open issues](https://github.com/kalagar/JobTrail/issues).

Planned stack: Next.js (App Router, TypeScript), SQLite via `better-sqlite3`,
Vitest. Node.js 22+. Details in the
[architecture note](_bmad-output/initiative-jobtrail/tickets/epic-application-tracking/arch-epic-application-tracking/arch-epic-application-tracking.md).

## Getting started

Once the app lands:

```bash
npm install
npm run dev
```

Your data lives in `./data/` (git-ignored). Set `JOBTRAIL_DATA_DIR` to use another folder.

## Contributing

Contributions are welcome — start with [CONTRIBUTING.md](CONTRIBUTING.md) and look
for issues labelled [`good first issue`](https://github.com/kalagar/JobTrail/labels/good%20first%20issue).
Questions and ideas go to [Discussions](https://github.com/kalagar/JobTrail/discussions).

Please read our [Code of Conduct](CODE_OF_CONDUCT.md). To report a vulnerability,
see [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
