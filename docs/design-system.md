# Design references

These are the approved JobTrail screens. You do not need Figma, a plugin or a
network connection to use them: every screen has a PNG in this repository.

## Approved screens

Figma file: [JobTrail — Application Tracking (Desktop)](https://www.figma.com/design/wWUCFAGzf3FGrVBms0WVP6/JobTrail-%E2%80%94-Application-Tracking--Desktop-?node-id=0-1)

| Screen             | Figma frame                | Version | Approved   | Image                                                           |
| ------------------ | -------------------------- | ------- | ---------- | --------------------------------------------------------------- |
| Home               | [01 Search][home]          | 2       | 2026-12-20 | [home.png](design/screens/home.png)                             |
| Company            | [02 Acme GmbH][company]    | 2       | 2026-12-20 | [company.png](design/screens/company.png)                       |
| Application detail | [03 Beta Ltd][detail]      | 2       | 2026-12-20 | [application-detail.png](design/screens/application-detail.png) |
| Delete dialog      | [04 Delete dialog][delete] | 1       | 2026-12-20 | [delete-dialog.png](design/screens/delete-dialog.png)           |
| New application    | [05 New application][new]  | 2       | 2026-12-20 | [new-application.png](design/screens/new-application.png)       |

[home]: https://www.figma.com/design/wWUCFAGzf3FGrVBms0WVP6/JobTrail-%E2%80%94-Application-Tracking--Desktop-?node-id=13-2
[company]: https://www.figma.com/design/wWUCFAGzf3FGrVBms0WVP6/JobTrail-%E2%80%94-Application-Tracking--Desktop-?node-id=14-2
[detail]: https://www.figma.com/design/wWUCFAGzf3FGrVBms0WVP6/JobTrail-%E2%80%94-Application-Tracking--Desktop-?node-id=15-2
[delete]: https://www.figma.com/design/wWUCFAGzf3FGrVBms0WVP6/JobTrail-%E2%80%94-Application-Tracking--Desktop-?node-id=16-2
[new]: https://www.figma.com/design/wWUCFAGzf3FGrVBms0WVP6/JobTrail-%E2%80%94-Application-Tracking--Desktop-?node-id=17-2

Only the screens in this table are approved. Drafts, older variants and files
under `resources/` are not.

## Known problems in the images

The screens are approved with these problems. Do not build them into the app.

- **Company:** the list of two applications and the empty state appear
  together. The empty state is for a company with no applications.
- **Fake data:** records do not agree between screens. For example, Home shows
  one application at Acme GmbH and Company shows two.

## When designs conflict

If two screens disagree, or a screen disagrees with a requirement or an issue,
do not choose one yourself. Comment on the issue before you write code. Name the
screens and the difference, and wait for a maintainer to decide.

## Updating a screen

A maintainer approves every design change on an issue first. Then, in one pull
request:

1. Update the frame in the Figma file.
2. Export the full frame as a PNG at 1× and replace its file in `docs/design/screens/`.
3. Check the frame link and local image side by side. Raise the version and set the approval date in the table.
4. Open the Figma link in a private window. Check that you can view the frame
   but cannot edit it.

Use fake data only. Keep drafts and older variants out of the public Figma file.
