# Architecture

JobTrail is one Next.js app (App Router, TypeScript) that runs on the user's
computer. It stores records in SQLite and attached documents as plain files.
See the [product rules](../CONTRIBUTING.md#ground-rules) and, for the reasons
behind the stack, the
[decision note](../_bmad-output/initiative-jobtrail/tickets/epic-application-tracking/arch-epic-application-tracking/arch-epic-application-tracking.md).

## Where code belongs

| Code | Path | Job |
| --- | --- | --- |
| Pages | [`src/app/`](../src/app), for example [`page.tsx`](../src/app/page.tsx) | Read data through `src/lib` and render it |
| Route handlers | [`src/app/api/`](../src/app/api) | Read the request, validate it, call `src/lib`, return a response |
| Shared UI | `src/components/` (controls go in `src/components/ui/`) | Render what it receives through props |
| Storage | [`src/lib/`](../src/lib) | Database, files and the rules for saved data |
| Tests | [`tests/`](../tests) | Vitest, and Playwright in `tests/e2e/`, against a temporary data folder |

See [shared controls](design-system.md#shared-controls) for examples.

Within storage:

- [`applications.ts`](../src/lib/applications.ts) saves and reads applications.
- [`db.ts`](../src/lib/db.ts) opens the database and creates the tables.
- [`files.ts`](../src/lib/files.ts) writes and deletes stored documents.
- [`data-dir.ts`](../src/lib/data-dir.ts) is the only place that picks the data folder.

## Which imports are safe

Imports go one way: pages and route handlers use storage and shared UI. Shared
UI uses neither.

ESLint rejects these imports in `src/components/`:

- values from `src/lib`, by alias (`@/lib/…`) or relative path (`../lib/…`)
- `fs`, `node:fs` and `better-sqlite3`

Type imports are allowed because they are removed at build time.

```tsx
// src/components/company-name.tsx
import type { ApplicationSummary } from '@/lib/applications' // allowed: type only

export function CompanyName({ application }: { application: ApplicationSummary }) {
  return <span>{application.company_name}</span>
}
```

```tsx
// src/components/company-list.tsx
import { listApplications } from '@/lib/applications' // lint error: storage
```

Load the data in a page and pass it down instead. The lint rule checks `import`
statements, not `import()` calls, so reviewers check those.

Pages and route handlers run on the server. A file marked `'use client'` runs in
the browser and must not import values from `src/lib` either.

## Offline use

- The app makes no outgoing requests. Do not add CDN links, remote fonts or
  images, `next/font/google`, analytics or error reporting services.
- Run Next.js through the `npm` scripts. They use
  [`scripts/next.cjs`](../scripts/next.cjs), which turns off Next.js telemetry
  and only accepts connections from this computer.
- [`src/proxy.ts`](../src/proxy.ts) answers only to `localhost`, `127.0.0.1` and
  `[::1]`, and refuses changes sent by another website. Keep its matcher narrow:
  Next.js cuts uploads over 10 MB when a proxy handles them.
- A link the user clicks, such as a job posting, is fine. The app must not
  fetch it.

## Documents and exact downloads

A downloaded document must have the same bytes as the file the user attached.

- [`files.ts`](../src/lib/files.ts) writes the uploaded bytes to
  `uploads/<uuid>` in the data folder and records the size and SHA-256 checksum.
  The original name is stored in the database and never used as a path.
- The [download route](../src/app/api/documents/[id]/route.ts) returns the
  stored bytes as an attachment.
- Do not convert, compress, re-encode or rename the stored file, and do not read
  it as text.

The download route queries the database itself. Put new queries in `src/lib`.
