---
id: 2
type: story
title: "Find a company and see what I already applied to"
parent: epic-application-tracking
covers: [REQ-05, REQ-06, REQ-18, REQ-22]
okrs: []
invariants: [INV-1, INV-2]
context: []
after: [1]
refined: true
hitl: false
risk: low
---

# Find a company and see what I already applied to

## Description

On opening the app the user types a Company name, picks the Company and sees all its Applications with Status and last-change date.

## Requirements

- **REQ-18 — Search first:** When the user opens the app, the system shall show the Company search field without extra navigation.
- **REQ-05 — Company search:** When the user types in the search field, the system shall list Companies whose name contains the text.
- **REQ-22 — Company page:** When the user selects a Company, the system shall list all Applications of that Company.
- **REQ-06 — Company overview:** When the user opens a Company, the system shall show all its Applications with Status and last-change date.

## Invariants & Boundaries

- Binding invariants: `INV-1` (local only), `INV-2` (no account).
- Must not change: how story 1 saves Companies and Applications, including one Company per name.
- Out of this story: fuzzy matching ("Acme GmbH"), Meetings.

## Verification

| Case / ID | Input / Condition | Expected Observable Output | Check Method |
| --- | --- | --- | --- |
| REQ-18 | Open the app | Search field visible, no click needed | Manual / UI test |
| REQ-05 | Type "cm" with Acme and Beta saved | Acme listed; Beta not | Automated test |
| REQ-05 | Type "ACME" | Acme listed | Automated test |
| REQ-05 | Type text matching no Company | Empty list | Automated test |
| REQ-22, REQ-06 | Open Acme with two Applications | Both listed, each with Status and last-change date | Automated test |

Verify: Open the app, type part of a saved Company name, open it, and see every Application with Status and last-change date.

## References

- parent — _bmad-output/initiative-jobtrail/tickets/epic-application-tracking/epic-application-tracking.md, section Requirements
- prd — _bmad-output/initiative-jobtrail/tickets/epic-application-tracking/prd-epic-application-tracking/prd-epic-application-tracking.md, section Journeys and flows (UJ-1)

## Notes

- Assumption: No UX design exists (hobby stakes); the builder keeps a plain layout.
- Assumption: Search ignores case.
