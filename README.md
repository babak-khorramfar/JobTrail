# ![JobTrail](assets/brand/jobtrail-logo.svg)

Keep track of every job application — the company, what you sent, and what each
interview taught you — entirely on your own machine.

- **Local only.** All data stays on your computer. No account, no network, no telemetry.
- **Your documents, unchanged.** Résumés and cover letters are stored exactly as you attached them.
- **Never apply twice by accident.** Search a company and see what you already sent.

## Status

Early stage, with no releases yet. You can add an application with its documents,
open it again, change its status, see its status history and download the documents.

Company search, meetings and skill gaps are not ready yet. See the
[project board](https://github.com/users/kalagar/projects/3) and
[open issues](https://github.com/kalagar/JobTrail/issues).

Built with Next.js (App Router, TypeScript), SQLite via `better-sqlite3` and
Vitest. Details in the
[architecture note](_bmad-output/initiative-jobtrail/tickets/epic-application-tracking/arch-epic-application-tracking/arch-epic-application-tracking.md).

## Getting started

You need Git and Node.js 22.18 or later.

```bash
git clone https://github.com/kalagar/JobTrail.git
cd JobTrail
npm ci
npm run dev
```

Open <http://localhost:3000>. The app only accepts connections from this computer.
Only the setup needs the internet, to download the code and packages.

Your data lives in `./data/` (git-ignored). Set `JOBTRAIL_DATA_DIR` to use another folder.

To back up your data, stop the app and copy the whole data folder. To restore it,
stop the app and replace the data folder with your copy.

## Contributing

See the [approved screen designs](docs/design-system.md).

Contributions are welcome — start with [CONTRIBUTING.md](CONTRIBUTING.md) and look
for issues labelled [`good first issue`](https://github.com/kalagar/JobTrail/labels/good%20first%20issue).
Questions and ideas go to [Discussions](https://github.com/kalagar/JobTrail/discussions).

Please read our [Code of Conduct](CODE_OF_CONDUCT.md). To report a vulnerability,
see [SECURITY.md](SECURITY.md).

## Contributors

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/kalagar"><img src="https://avatars.githubusercontent.com/u/6311592?v=4&size=100" width="100px" height="100px" alt="Mansour Kalagar"/><br /><sub><b>Mansour Kalagar</b></sub></a><br /><a href="https://github.com/kalagar/JobTrail/commits?author=kalagar" title="Code">💻</a> <a href="https://github.com/kalagar/JobTrail/commits?author=kalagar" title="Documentation">📖</a> <a href="https://github.com/kalagar/JobTrail/commits?author=kalagar" title="Tests">⚠️</a> <a href="https://github.com/kalagar/JobTrail/pulls?q=is%3Apr+reviewed-by%3Akalagar" title="Reviewed Pull Requests">👀</a> <a href="#maintenance-kalagar" title="Maintenance">🚧</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/babak-khorramfar"><img src="https://avatars.githubusercontent.com/u/36890291?v=4&size=100" width="100px" height="100px" alt="Babak Khorramfar"/><br /><sub><b>Babak Khorramfar</b></sub></a><br /><a href="https://github.com/kalagar/JobTrail/commits?author=babak-khorramfar" title="Code">💻</a> <a href="https://github.com/kalagar/JobTrail/issues?q=author%3Ababak-khorramfar" title="Bug reports">🐛</a> <a href="#ideas-babak-khorramfar" title="Ideas, Planning, & Feedback">🤔</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

## License

[MIT](LICENSE)
