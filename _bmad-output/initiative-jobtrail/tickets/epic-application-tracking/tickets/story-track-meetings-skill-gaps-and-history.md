---
id: 3
type: story
title: "Track meetings, skill gaps and history"
parent: epic-application-tracking
covers: [REQ-09, REQ-10, REQ-11, REQ-12, REQ-14, REQ-19, REQ-23, REQ-24, REQ-25, REQ-26]
okrs: []
invariants: [INV-1, INV-2]
context: []
after: [1]
refined: true
hitl: false
risk: low
---

# Track meetings, skill gaps and history

## Description

The user logs Meetings with interviewers, notes and Skill gaps, moves an Application through Statuses, reads the full history years later, and deletes only after confirmation.

## Requirements

- **REQ-09 — Add meeting:** When the user adds a Meeting, the system shall store its date, type, interviewers and one free-text note.
- **REQ-10 — Many meetings:** The system shall allow several Meetings and several Interviewers for one Application.
- **REQ-11 — Free text:** The system shall accept pasted plain text of any length in every note field.
- **REQ-23 — Add skill gap:** When the user adds a Skill gap to a Meeting, the system shall store its name and an optional note.
- **REQ-24 — Many skill gaps:** The system shall allow several Skill gaps for one Meeting.
- **REQ-25 — Show skill gaps:** When the user opens a Meeting, the system shall list its Skill gaps.
- **REQ-26 — Edit skill gap:** When the user edits or removes a Skill gap, the system shall save the change.
- **REQ-12 — Full history:** When the user opens an Application, the system shall show its Documents, Meetings, notes and Status history.
- **REQ-14 — Keep closed ones:** The system shall keep Applications with Status rejected or ghosted until the user deletes them.
- **REQ-19 — Delete safely:** IF the user deletes an Application, THEN the system shall ask for confirmation first.

## Invariants & Boundaries

- Binding invariants: `INV-1` (local only), `INV-2` (no account).
- Must not change: Document storage and download from story 1 (`INV-3` stays true), and Status values and change dates.
- Out of this story: a view across all Meetings ("skills I miss most"), reminders.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| REQ-09, REQ-10 | Add two Meetings, one with two Interviewers | Both Meetings stored with date, type, Interviewers, note | Automated test |
| REQ-11 | Paste 50,000 characters into a Meeting note, a Skill gap note and an Application note | All stored and shown in full | Automated test |
| REQ-23, REQ-24, REQ-25 | Add Skill gaps "Tailwind" and "CSS grid", one with a note | Both listed on the Meeting | Automated test |
| REQ-23 | Add "CSS grid" twice to one Meeting | Both entries kept | Automated test |
| REQ-26 | Edit one Skill gap, remove the other | Edit shown; removed one gone after reload | Automated test |
| REQ-12 | Change Status offer to screening in the UI, restart the app, open the Application | Documents, Meetings, Skill gaps, notes shown; Status history keeps both entries with dates | Automated test |
| REQ-14 | Set one Application rejected and another ghosted, restart, search their Company | Both found in the Company list and openable | Automated test |
| REQ-19 | Delete an Application, then cancel | Confirmation asked; Application still present | Automated test |
| REQ-19 | Delete an Application, then confirm, then restart | Application gone; its Company still found in search with an empty Application list | Automated test |

Verify: Add two Meetings with Skill gaps to an Application, set it to rejected, reopen it and see all history; deleting it asks for confirmation first.

## References

- parent — _bmad-output/initiative-jobtrail/tickets/epic-application-tracking/epic-application-tracking.md, section Requirements
- prd — _bmad-output/initiative-jobtrail/tickets/epic-application-tracking/prd-epic-application-tracking/prd-epic-application-tracking.md, section Journeys and flows (UJ-3, UJ-4)

## Notes

- Assumption: No UX design exists (hobby stakes); the builder keeps a plain layout and decides rich text versus plain text area (PRD OQ-3).
- Assumption: The same Skill gap name may repeat in one Meeting; the user decides.
- Assumption: Status moves in any direction, and history keeps every entry.
