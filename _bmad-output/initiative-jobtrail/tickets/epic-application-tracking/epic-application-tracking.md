---
type: epic
title: Application tracking
parent: initiative-jobtrail
covers: []
okrs: [OKR-1]
invariants: [INV-1, INV-2, INV-3, INV-4]
sources: ["_bmad-output/initiative-jobtrail/tickets/epic-application-tracking/prd-epic-application-tracking/prd-epic-application-tracking.md"]
companions: ["_bmad-output/initiative-jobtrail/tickets/epic-application-tracking/prd-epic-application-tracking/prd-epic-application-tracking.md", "_bmad-output/initiative-jobtrail/tickets/epic-application-tracking/arch-epic-application-tracking/arch-epic-application-tracking.md"]
after: []
refined: true
risk: medium
---

# Application tracking

## Description

The user records each job application with its Company, documents and details, checks whether he already applied to a Company, and keeps Status, Meetings and Skill gaps for each process. All data stays on his own machine. Input: the settled epic PRD (companion).

## Outcome

A job seeker no longer loses track of where he applied, what he sent and what each interview taught him, with no account and no network.

## OKRs

| ID | Measure | Baseline | Passable | Good | Excellent | How Measured | Owning Stories |
| --- | --- | --- | --- | --- | --- | --- | --- |
| OKR-1 | KR-1: people who try JobTrail say it works and that they use it | none | One person says so | Several people say so | People recommend it unasked | Public chat and YouTube feedback, read by the author; no in-app telemetry | S1 |

## Invariants

- **INV-1 — Local only:** The system shall keep all user data on the user's own machine.
- **INV-2 — No account:** The system shall not require sign-in or any network connection.
- **INV-3 — Sent means unchanged:** The system shall keep each Document exactly as the user attached it.
- **INV-4 — Data apart from code:** The system shall keep user data outside the files that Git tracks, because the repo is public. The database and uploaded files stay in `.gitignore`.

## Requirements

- **REQ-01 — Create application:** When the user saves a new Application, the system shall store its Company, posting link and applied date.
- **REQ-02 — Attach documents:** When the user attaches a file to an Application, the system shall store a copy of that file with that Application.
- **REQ-03 — Document types:** The system shall accept PDF, DOC, DOCX, text and other file types as Documents.
- **REQ-04 — Job description:** Where the user enters a job description, the system shall store it with the Application.
- **REQ-05 — Company search:** When the user types in the search field, the system shall list Companies whose name contains the text.
- **REQ-06 — Company overview:** When the user opens a Company, the system shall show all its Applications with Status and last-change date.
- **REQ-07 — Status values:** The system shall offer the Status values applied, screening, interview, offer, rejected and ghosted.
- **REQ-08 — Status change date:** When the user changes a Status, the system shall record the date of the change.
- **REQ-09 — Add meeting:** When the user adds a Meeting, the system shall store its date, type, interviewers and one free-text note.
- **REQ-10 — Many meetings:** The system shall allow several Meetings and several Interviewers for one Application.
- **REQ-11 — Free text:** The system shall accept pasted plain text of any length in every note field.
- **REQ-12 — Full history:** When the user opens an Application, the system shall show its Documents, Meetings, notes and Status history.
- **REQ-13 — Free notes:** The system shall allow free-form notes on an Application.
- **REQ-14 — Keep closed ones:** The system shall keep Applications with Status rejected or ghosted until the user deletes them.
- **REQ-15 — Salary and location:** Where the user enters a salary range or a work location, the system shall store it with the Application.
- **REQ-16 — Download document:** When the user selects a Document, the system shall open or download the stored file.
- **REQ-17 — One company once:** IF the user enters a Company name that already exists, THEN the system shall use the existing Company and not create another.
- **REQ-18 — Search first:** When the user opens the app, the system shall show the Company search field without extra navigation.
- **REQ-19 — Delete safely:** IF the user deletes an Application, THEN the system shall ask for confirmation first.
- **REQ-20 — Survive restart:** When the user restarts the app, the system shall show all previously saved data.
- **REQ-21 (OKR-1) — No usage data:** The system shall not collect or send usage data about the user.
- **REQ-22 — Company page:** When the user selects a Company, the system shall list all Applications of that Company.
- **REQ-23 — Add skill gap:** When the user adds a Skill gap to a Meeting, the system shall store its name and an optional note.
- **REQ-24 — Many skill gaps:** The system shall allow several Skill gaps for one Meeting.
- **REQ-25 — Show skill gaps:** When the user opens a Meeting, the system shall list its Skill gaps.
- **REQ-26 — Edit skill gap:** When the user edits or removes a Skill gap, the system shall save the change.

## Story Coverage Matrix

| Story | Chunky Vertical Slice | Requirements Covered | Binding Invariants | OKRs Moved |
| --- | --- | --- | --- | --- |
| **S1** | Record an application with Company, documents, details and Status (UJ-2) | REQ-01, REQ-02, REQ-03, REQ-04, REQ-07, REQ-08, REQ-13, REQ-15, REQ-16, REQ-17, REQ-20, REQ-21 | INV-1, INV-2, INV-3, INV-4 | OKR-1 |
| **S2** | Find and check a Company (UJ-1) | REQ-05, REQ-06, REQ-18, REQ-22 | INV-1, INV-2 | |
| **S3** | Track Meetings and Skill gaps; review history (UJ-3, UJ-4) | REQ-09, REQ-10, REQ-11, REQ-12, REQ-14, REQ-19, REQ-23, REQ-24, REQ-25, REQ-26 | INV-1, INV-2 | |

## Done when

- On a fresh local copy with no network, the user walks UJ-1 to UJ-4 end to end without an account.
- After the app restarts, every saved Company, Application, Document, Meeting and Skill gap still shows (REQ-20).
- A downloaded Document is byte-identical to the file attached (INV-3).
- `git status` after saving data shows no database or uploaded file, and `.gitignore` names both (INV-4).
- The app makes no network request and collects no usage data (INV-2, REQ-21).
- OKR-1 reaches Passable once one person other than the author reports that it works.

## Boundaries

- Non-goal: multi-device, accounts, login, sync, cloud hosting, Docker, PostgreSQL.
- Non-goal: follow-up reminders, application source, saved copy of the job-ad page, dashboard and response-rate charts (all v2).
- Non-goal: view across all Meetings, such as "skills I miss most" (backlog); v1 shows Skill gaps per Meeting only.
- Non-goal: sending email, scraping job sites, parsing resumes, AI features, fuzzy Company matching ("Acme GmbH").

## References

- parent — _bmad-output/initiative-jobtrail/initiative-jobtrail.md
- prd — _bmad-output/initiative-jobtrail/tickets/epic-application-tracking/prd-epic-application-tracking/prd-epic-application-tracking.md, section Requirements

## Notes

- Decision: 2026-12-12 Slice departs from the PRD's draft map: REQ-07, REQ-08 and REQ-17 move into S1, because UJ-2 sets Status `applied` and creates the Company, and S2 shows Status in the Company overview.
- Decision: 2026-12-12 Order S1, S2, S3; S2 and S3 each wait only on S1.
- Decision: 2026-12-12 Hobby stakes: no unprompted UX or architecture offer. Stack choices (local web app, SQLite, local file store, `.gitignore` entries) are made in the build of S1.
- Decision: 2026-12-12 PRD "KR-1" is OKR-1, as REQ-21 cites it.
- Parked: PRD "KR-2" (the author uses it and no longer re-applies by accident) has no owning story; the author judges it himself.
- Assumption: Company names match ignoring case and outer spaces (PRD OQ-1, settled).
- Assumption: A Company with no Applications left stays until the user deletes it; the posting link is optional; the same Skill gap name may repeat in one Meeting.
- Assumption: OKR-1 bands are the author's wording; confirm.
- Open question: UI and UX are not decided. Owner: Sally or the user. Does not block S1; the builder keeps plain forms until decided.
