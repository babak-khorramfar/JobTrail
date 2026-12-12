---
title: "Application tracking (JobTrail v1)"
template: prd-epic
label: "Epic PRD"
version: 1.2.0
status: final
created: "2026-12-12"
updated: "2026-12-12"
sources: ["user brief, session 2026-12-12"]
---

# Application tracking (JobTrail v1)

## Table of Contents

- [Context](#context)
- [Invariants](#invariants)
- [Journeys and flows](#journeys-and-flows)
- [Requirements](#requirements)
- [Rules, edge cases and failure modes](#rules-edge-cases-and-failure-modes)
- [Instrumentation](#instrumentation)
- [Chunky story slice map](#chunky-story-slice-map)
- [Open questions](#open-questions)

## Context

**Problem.** During a short, intense job search the user loses track of which companies he applied to, where each conversation stands, and what he sent. Months or years later, the lessons of each process (questions asked, how interviews went) are gone.

**Who.** One user (the author). Free, personal, non-profit. Open source on GitHub later: each person runs a private copy with their own data.

**Out of scope for v1 (explicit).**
- Multi-device, accounts, login, sync, cloud hosting, Docker, PostgreSQL.
- Follow-up reminders, application source, saved copy of the job-ad page, dashboard and response-rate charts (all v2, not discussed yet).
- Backlog idea: a view across all Meetings, such as "skills I miss most". v1 shows Skill gaps per Meeting only.
- Sending email, scraping job sites, parsing resumes, AI features.

**Nouns.**
- **Company**: an employer the user applied to. Each Company exists once. One Company has many Applications (1:n).
- **Application**: one application to one job posting. It belongs to exactly one Company.
- **Document**: a file sent with an Application (resume, cover letter). PDF is the main case; any file type is accepted.
- **Meeting**: one call or interview linked to an Application.
- **Interviewer**: a person met in a Meeting.
- **Status**: where an Application stands.
- **Skill gap**: a skill or question the user could not answer in a Meeting, such as CSS or Tailwind.

**Key results** `[ASSUMPTION: bands are the author's wording, confirm]` (no in-app telemetry; read from public feedback)
- KR-1 (community): People who try JobTrail say in chat or on YouTube that it works and that they use it. Passable: one person says so. Good: several people say so. Excellent: people recommend it unasked.
- KR-2 (the author): The author uses it for his own search and no longer re-applies to a Company by accident.

## Invariants

- **INV-1 — Local only:** The system shall keep all user data on the user's own machine.
- **INV-2 — No account:** The system shall not require sign-in or any network connection.
- **INV-3 — Sent means unchanged:** The system shall keep each Document exactly as the user attached it.
- **INV-4 — Data apart from code:** The system shall keep user data outside the files that Git tracks, because the repo is public. The database and uploaded files stay in `.gitignore`.

## Journeys and flows

**UJ-1 — "Did I already apply here?"** Ali finds a posting at Acme. He opens JobTrail and types "Acme". Company Acme exists. He clicks it and sees its Applications: one from 3 weeks ago, status `screening`, last event "phone screen, 4 Dec". He skips it. *(REQ-05, REQ-06, REQ-17)*

**UJ-2 — Record what I sent.** Ali applies to Beta Ltd. He picks company "Beta Ltd" (or creates it if new), adds the posting link, applied date, attaches `ali-resume-v7.pdf` and `cover-beta.pdf`, pastes the job description, sets status `applied`. Everything appears on one Application page. *(REQ-01 to REQ-04)*

**UJ-3 — Log what happened.** Beta replies. Ali changes status to `interview` and adds a Meeting: date, type "technical", interviewers "Sara, Tom", and a free-text note where he pastes the questions he was asked and how it went. He adds two Skill gaps: "Tailwind" and "CSS grid". The page now shows the status, the last change date, the Meeting and its Skill gaps. *(REQ-07 to REQ-11, REQ-23 to REQ-25)*

**UJ-4 — Learn from the past.** Five years later Ali has an interview. He opens an old Application, reads the Meetings, the questions, his notes and the Skill gaps, and reuses them. *(REQ-12, REQ-13, REQ-25)*

Alternate flow: the process ends. Ali sets `rejected` or `ghosted`. The Application stays visible and searchable. *(REQ-14)*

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
- **REQ-22 — Company page:** When the user selects a Company, the system shall list all Applications of that Company.
- **REQ-18 — Search first:** When the user opens the app, the system shall show the Company search field without extra navigation.
- **REQ-19 — Delete safely:** IF the user deletes an Application, THEN the system shall ask for confirmation first.
- **REQ-20 — Survive restart:** When the user restarts the app, the system shall show all previously saved data.
- **REQ-23 — Add skill gap:** When the user adds a Skill gap to a Meeting, the system shall store its name and an optional note.
- **REQ-24 — Many skill gaps:** The system shall allow several Skill gaps for one Meeting.
- **REQ-25 — Show skill gaps:** When the user opens a Meeting, the system shall list its Skill gaps.
- **REQ-26 — Edit skill gap:** When the user edits or removes a Skill gap, the system shall save the change.
- **REQ-21 (OKR-1) — No usage data:** The system shall not collect or send usage data about the user.

## Rules, edge cases and failure modes

| Case | What the product does |
|---|---|
| Company name typed with different case or spacing ("acme", "Acme ") | Treated as the same Company (REQ-17). `[ASSUMPTION]` |
| Second Application to the same Company, same or different role | Allowed; it joins the existing Company (REQ-17, REQ-22). |
| Company with no Applications left after a delete | Stays until the user deletes it. `[ASSUMPTION]` |
| Attached file cannot be read or copied | Application is not saved with a broken Document; user sees the error. |
| Posting link missing or dead | Allowed; link is optional. `[ASSUMPTION]` |
| User edits a Status backward (offer to screening) | Allowed; history keeps both entries. |
| Same Skill gap name entered twice in one Meeting | Allowed; the user decides. `[ASSUMPTION]` |
| Delete | Needs confirmation (REQ-19). |

## Instrumentation

By design the app measures nothing (INV-1, REQ-21). KR-1 is read from what people write in chat and on YouTube, by the author. KR-2 is the author's own judgment.

## Chunky story slice map

*To be done after the requirements settle; Sofia refines it.* Draft shape `[ASSUMPTION]`:
1. **Record an application** with documents and details (UJ-2): REQ-01 to 04, 13, 15, 16, 20, 21 (OKR-1), INV-1 to 4.
2. **Find and check** a company (UJ-1): REQ-05, 06, 17, 18, 22.
3. **Track status and meetings** (UJ-3, UJ-4): REQ-07 to 12, 14, 19, 23 to 26.

## Open questions

- **OQ-1 (settled):** One Company record per name, many Applications. Matching ignores case and outer spaces. Fuzzy matching ("Acme GmbH") is not in v1.
- **OQ-2 (settled):** Success is community feedback (KR-1), not in-app numbers.
- **OQ-3 (settled):** One free-text note per Meeting and per Application, copy-paste friendly. Whether it shows as rich text or a plain text area is a later UI decision.
- **OQ-4 (settled):** The database and uploaded files never enter Git and stay in `.gitignore` (INV-4).
- **OQ-5:** UI and UX are not decided here. Owner: Sally/user, after Sofia's slicing.
