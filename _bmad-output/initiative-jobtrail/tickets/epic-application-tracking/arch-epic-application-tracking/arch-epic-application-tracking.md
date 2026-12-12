---
type: arch-epic
title: "Application tracking — technical decisions"
parent: epic-application-tracking
status: draft
sources: ["_bmad-output/initiative-jobtrail/tickets/epic-application-tracking/epic-application-tracking.md", "_bmad-output/initiative-jobtrail/tickets/epic-application-tracking/tickets/story-record-an-application-with-documents-and-details.md"]
---

# Application tracking — technical decisions

A short note, not a full architecture. Hobby stakes: one user, one machine, no network. Every decision below was made with the user (Persian-language session with Winston, 2026-12-12).

## Context and inherited spine

- Epic: [epic-application-tracking](../epic-application-tracking.md). PRD: [prd-epic-application-tracking](../prd-epic-application-tracking/prd-epic-application-tracking.md). First story: [S1 — Record an application](../tickets/story-record-an-application-with-documents-and-details.md).
- No parent `arch-spine` exists. This note sets the stack for S1, S2 and S3.
- Binding invariants: `INV-1` (local only), `INV-2` (no account, no network), `INV-3` (sent means unchanged), `INV-4` (data apart from code). Also `REQ-21` (no usage data).
- Not decided here: UI and UX. Plain forms until Sally or the user decides (epic open question).

## Codebase grounding

Greenfield. The repo holds no application code yet. S1 creates the project.

## Data schema and migrations

S1 creates tables for Company, Application, Status change and Document. Company names match ignoring case and outer spaces (`REQ-17`). A Document row holds the original file name, MIME type, size, SHA-256 checksum and the stored file id (a UUID). S2 needs no new tables. S3 adds Meeting, Interviewer and Skill gap in its own story.

Schema lives in one `schema.sql` file. The app applies it at start-up, for each table that does not exist yet. No migration tool: a later story that must change an existing table adds an explicit `ALTER` step to that file in the same change.

## Component and state flows

Save an Application with files (`REQ-02`, `INV-3`):

```mermaid
sequenceDiagram
    participant U as User
    participant H as Route Handler
    participant F as data/uploads
    participant D as SQLite
    U->>H: POST form with files
    H->>F: copy each file to uploads/<uuid>
    alt a copy fails
        H->>F: delete the copies already made
        H-->>U: error names the file; nothing saved
    else all copies done
        H->>D: one transaction: Company, Application, Documents, Status
        alt insert fails
            H->>F: delete all copies
            H-->>U: error; nothing saved
        else insert done
            H-->>U: saved
        end
    end
```

## Invariants and decisions

### AD-1 — Next.js App Router with TypeScript [ADOPTED]
- **Binds:** all stories.
- **Prevents:** a second runtime or a separate front-end project.
- **Rule:** The app is one Next.js project (App Router, TypeScript). The user starts it with `npm install && npm run dev`.
- **Why:** The user chose it; one project covers forms, uploads, downloads and later stories.

### AD-2 — No network, no telemetry [ADOPTED]
- **Binds:** `INV-2`, `REQ-21`.
- **Prevents:** Next.js sending anonymous usage data; build-time downloads.
- **Rule:** The project shall set `NEXT_TELEMETRY_DISABLED=1` in every `package.json` script that starts Next.js, and in a committed `.env`. The project shall not use `next/font/google` or any remote asset. The app shall make no outgoing request.
- **Why:** Next.js collects anonymous telemetry by default. `NEXT_TELEMETRY_DISABLED` turns it off (verified in the Next.js documentation and source via Context7, 2026-12-12). The manual check "no outgoing request" in S1 covers it.

### AD-3 — SQLite through better-sqlite3 with plain SQL [ADOPTED]
- **Binds:** all stories that store data; `REQ-20`.
- **Prevents:** an ORM or a migration tool.
- **Rule:** All data access goes through one `db` module that uses `better-sqlite3` and plain SQL. The `next.config` file shall list `better-sqlite3` in `serverExternalPackages` (verified in the Next.js documentation). A multi-row save shall run in one transaction.
- **Why:** Few tables; stable library; no code generation.

### AD-4 — Data folder `./data/`, outside Git [ADOPTED]
- **Binds:** `INV-1`, `INV-4`, `REQ-20`.
- **Prevents:** user data in a tracked file.
- **Rule:** The database is `data/jobtrail.db`. Uploads are in `data/uploads/`. The app creates both at first start. `.gitignore` shall contain `data/`. The env var `JOBTRAIL_DATA_DIR` overrides the folder. All code shall get the folder from one function; tests pass a temp folder.
- **Why:** Easy to find and back up. Risk: a wrong `.gitignore` leaks data to a public repo, so AD-8 tests it.

### AD-5 — Stored files get a UUID name [ADOPTED]
- **Binds:** `INV-3`, `REQ-02`, `REQ-16`.
- **Prevents:** two files named `resume.pdf` overwriting each other; path traversal through a file name.
- **Rule:** The system shall store each upload as `uploads/<uuid>`, with no extension and no part of the original name. The original name, MIME type, size and SHA-256 checksum live in the Document row. The download shall send the original name in `Content-Disposition: attachment`, with the stored bytes unchanged.
- **Why:** The user's file name never touches the file system. `attachment` also stops an uploaded HTML or SVG file from running in the app (Next.js guide, verified via Context7). Cost: Finder cannot identify the files; the app is the way to open them.

### AD-6 — Save order: copy, insert, clean up [ADOPTED]
- **Binds:** `REQ-02` failure rule, S1 file-failure rows.
- **Prevents:** an orphan file; a row that points to a missing file.
- **Rule:** The system shall copy every file first, insert all rows in one transaction second, and delete the copies if a copy or the insert fails. A failed copy shall refuse the whole save and the error shall name the file.

### AD-7 — Uploads through a Route Handler [ADOPTED]
- **Binds:** `REQ-02`, `REQ-03`.
- **Prevents:** the Server Action body-size limit on large files (from memory; not checked).
- **Rule:** File upload and file download shall use Route Handlers, not Server Actions. Upload reads `request.formData()`.
- **Why:** `formData()` is the documented way to read a POST form. It reads the body into memory (Next.js guide recommends streaming for big files). Ceiling accepted: a résumé or cover letter is small; if someone attaches very large files, switch to streaming `request.body` to disk.

### AD-8 — Vitest on the data and save layer [ADOPTED]
- **Binds:** S1 Verification table.
- **Prevents:** browser-test upkeep for a hobby project.
- **Rule:** Automated tests use Vitest on functions that take a data folder, run on a temp folder. They shall cover: two `resume.pdf` files with different bytes both stored and each downloads its own bytes; a failed copy leaves no orphan file and no Application; a 50,000-character note kept in full; download checksum equals the original; `git check-ignore data/` succeeds (a repo-level check). First run, restart and no-network checks stay manual, as the S1 Verification table says.

## Stack

| Name | Version |
| --- | --- |
| Node.js | 22 or newer (`better-sqlite3` needs 22+; Next.js needs 20.9+) |
| next | 16.5.1 (npm latest, checked 2026-12-12) |
| react | 19.3.1 (npm latest, checked 2026-12-12) |
| better-sqlite3 | 13.2.0 (npm latest, checked 2026-12-12) |
| vitest | 5.1.2 (npm latest, checked 2026-12-12) |
| typescript | 7.0.2 (npm latest, checked 2026-12-12) |

The builder pins the versions in `package.json` at project creation and records any change.

## Spine impact and deferred

- Spine impact: None. No parent spine exists.
- Deferred to `bmad-build` (S1 plan): exact table columns, folder layout of the source code, form layout, README start steps, the repo-level check that fails if the database or an upload file is tracked.

## Open questions

- Does `better-sqlite3` 13.x have a prebuilt binary for the user's Node and OS, or does `npm install` compile it? Owner: builder, at the first `npm install`. If it compiles on a common setup, revisit with the user (fallback: `node:sqlite`).
- Does the epic list this note under `companions:`? Owner: user.
