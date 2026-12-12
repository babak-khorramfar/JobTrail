---
id: 1
type: story
title: "Record an application with documents and details"
parent: epic-application-tracking
covers: [REQ-01, REQ-02, REQ-03, REQ-04, REQ-07, REQ-08, REQ-13, REQ-15, REQ-16, REQ-17, REQ-20, REQ-21]
okrs: [OKR-1]
invariants: [INV-1, INV-2, INV-3, INV-4]
context: []
after: []
refined: true
hitl: false
risk: medium
---

# Record an application with documents and details

## Description

The user saves a job application with its Company, posting link, dates, documents, job description, notes and Status, and it is all still there after a restart. First story: it also sets up local storage so data and uploads never enter Git.

## Requirements

- **REQ-01 — Create application:** When the user saves a new Application, the system shall store its Company, posting link and applied date.
- **REQ-17 — One company once:** IF the user enters a Company name that already exists, THEN the system shall use the existing Company and not create another.
- **REQ-02 — Attach documents:** When the user attaches a file to an Application, the system shall store a copy of that file with that Application.
- **REQ-02 — Unreadable file:** IF an attached file cannot be read or copied, THEN the system shall refuse to save the Application and show the error.
- **REQ-03 — Document types:** The system shall accept PDF, DOC, DOCX, text and other file types as Documents.
- **REQ-16 — Download document:** When the user selects a Document, the system shall open or download the stored file.
- **REQ-04 — Job description:** Where the user enters a job description, the system shall store it with the Application.
- **REQ-13 — Free notes:** The system shall allow free-form notes on an Application.
- **REQ-15 — Salary and location:** Where the user enters a salary range or a work location, the system shall store it with the Application.
- **REQ-07 — Status values:** The system shall offer the Status values applied, screening, interview, offer, rejected and ghosted.
- **REQ-08 — Status change date:** When the user changes a Status, the system shall record the date of the change.
- **REQ-20 — Survive restart:** When the user restarts the app, the system shall show all previously saved data.
- **REQ-21 (OKR-1) — No usage data:** The system shall not collect or send usage data about the user.

## Invariants & Boundaries

- Binding invariants: `INV-1` (local only), `INV-2` (no account), `INV-3` (sent means unchanged), `INV-4` (data apart from code).
- Must not change: nothing yet; this is the first story. It owns the storage setup, including the `.gitignore` entries for the database and uploads.
- Out of this story: search, Company overview, Meetings, Skill gaps, delete.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| REQ-01 | Save Application: Company "Beta Ltd", link, date | Application shows those three values | Automated test |
| REQ-01 | Save with no link | Saved; link empty | Automated test |
| REQ-17 | Save two Applications with "Acme" then " acme " | One Company, two Applications | Automated test |
| REQ-02, REQ-03, REQ-16 | Attach PDF, `.doc`, `.docx`, `.txt` and an unlisted type (`.zip`), then select each | All listed; each downloads | Automated test |
| REQ-02 (failure) | Attach a good file, then a second file whose copy fails | Error shown; no Application saved; no orphan file left in uploads | Negative test |
| REQ-11 | Paste 50,000 characters into the Application note | Stored and shown in full | Automated test |
| REQ-02, INV-3 | Attach `resume.pdf` to two different Applications with different content | Both stored; neither overwrites the other; each downloads its own bytes | Automated test |
| REQ-02 (failure) | Attach an unreadable file | Error names the file and says the Application was not saved | Negative test |
| REQ-01 (first run) | Fresh clone, follow the start steps, open the app | App starts; empty list shown; an Application can be saved | Manual run |
| REQ-04, REQ-13, REQ-15 | Enter job description, note, salary, location | All shown on the Application page | Automated test |
| REQ-07, REQ-08 | Set Status applied, change it to interview after saving, then back to applied | Six values offered; each change date recorded | Automated test |
| REQ-20 | Save data, restart the app | Everything still shown | Manual run |
| REQ-20 | Restart again at the end of the epic | Data of all three stories still shown | Manual run |
| REQ-21 | Use all flows with network logging | No outgoing request | Manual check |
| INV-1, INV-2 | Run with network off | All flows work; no sign-in | Manual run |
| INV-3 | Compare checksum of original and downloaded file | Identical | Automated test |
| INV-4 | Save data, run `git status` and `git check-ignore` | No database or upload file listed; both ignored | CLI check |

Verify: Save an application to a new Company with two attached PDFs, restart the app, open it, download a PDF byte-identical to the original, and see that git status lists no database or upload file.

## References

- parent — _bmad-output/initiative-jobtrail/tickets/epic-application-tracking/epic-application-tracking.md, section Requirements
- prd — _bmad-output/initiative-jobtrail/tickets/epic-application-tracking/prd-epic-application-tracking/prd-epic-application-tracking.md, section Rules, edge cases and failure modes

## Notes

- Suggested write order for a save: copy the file first, insert the row second, delete the copy if the insert fails.
- Open question: where the database appears on a fresh clone and how the user starts the app is chosen in the build; the plan states it and the first-run row checks it.
- Suggested build order inside this story: first save and reopen an Application without files (with local storage set up), then attach, download and the file-failure case.
- Decision: 2026-12-12 The stack (local web app, SQLite, files stored locally) is chosen in the build of this story, with a short note on why.
- Assumption: Company names match ignoring case and outer spaces; the posting link is optional.
- Assumption: No UX design exists (hobby stakes); the builder keeps plain forms and records the layout choice in the plan.
- Risk medium: the stack and the Git rule are set here. Extra check: add a repo-level check that fails if the database or an upload file is tracked.
