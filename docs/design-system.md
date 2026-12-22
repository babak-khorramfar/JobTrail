# Design references

These are the approved JobTrail screens. You do not need Figma, a plugin or a
network connection to use them: every screen has a PNG in this repository.

## Approved screens

Figma file: [JobTrail — Application Tracking (Desktop)](https://www.figma.com/design/wWUCFAGzf3FGrVBms0WVP6/JobTrail-%E2%80%94-Application-Tracking--Desktop-?node-id=0-1)

| Screen                   | Figma frame                | Version | Approved   | Image                                                                   |
| ------------------------ | -------------------------- | ------- | ---------- | ----------------------------------------------------------------------- |
| Home                     | [01 Search][home]          | 2       | 2026-12-20 | [home.png](design/screens/home.png)                                     |
| Company                  | [02 Acme GmbH][company]    | 2       | 2026-12-20 | [company.png](design/screens/company.png)                               |
| Application detail       | [03 Beta Ltd][detail]      | 2       | 2026-12-20 | [application-detail.png](design/screens/application-detail.png)         |
| Delete dialog            | [04 Delete dialog][delete] | 1       | 2026-12-20 | [delete-dialog.png](design/screens/delete-dialog.png)                   |
| New application          | [05 New application][new]  | 2       | 2026-12-20 | [new-application.png](design/screens/new-application.png)               |
| New application (390 px) | [05 Mobile][mobile]        | 1       | 2026-12-20 | [new-application-mobile.png](design/screens/new-application-mobile.png) |

[mobile]: https://www.figma.com/design/wWUCFAGzf3FGrVBms0WVP6/JobTrail?node-id=32-3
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

## Design tokens

A token is a name for a design value. Use the CSS variables in
[globals.css](../src/app/globals.css). The first example is the
[New application form](../src/app/applications/new/new-application.css).
The mobile frame sets the base values. Desktop rules start at 768px.

| Token                                               | Value                              | Use                                                |
| --------------------------------------------------- | ---------------------------------- | -------------------------------------------------- |
| `--paper`, `--surface`                              | #F6F8F7, #FFFFFF                   | Page, input fill and text on the save button       |
| `--ink`, `--muted`                                  | #171717, #525252                   | Main text, hints and file sizes                    |
| `--pine`                                            | #1F6F5C                            | Links, file picker, save button and keyboard focus |
| `--line`                                            | #D4D4D4                            | Control edges and section dividers                 |
| `--warning`, `--warning-bg`                         | #78350F, #FFFBEB                   | Error text and background                          |
| `--font-ui`                                         | Public Sans, system UI, sans-serif | Local text with system fallback                    |
| `--text-label`, `--text-body`                       | 0.875rem, 1rem                     | Labels and field values                            |
| `--text-section`, `--text-brand`                    | 1.125rem, 1.25rem                  | Section titles and JobTrail name                   |
| `--text-title`                                      | 1.75rem, desktop 1.875rem          | Page title                                         |
| `--space-label`, `--space-tight`, `--space-control` | 6px, 8px, 12px                     | Label gap, salary gap, input padding               |
| `--space-field`, `--space-page`                     | 16px, 24px                         | Space between fields and page padding              |
| `--space-section`                                   | 28px, desktop 32px                 | Space between sections                             |
| `--radius-control`                                  | 8px                                | Fields, buttons and errors                         |
| `--focus-ring`, `--focus-offset`                    | 2px solid pine, 2px gap            | Keyboard focus on links and controls               |

Public Sans Latin comes from `@fontsource-variable/public-sans` 5.3.1.
Keep the [license](../public/fonts/public-sans-LICENSE.txt) with the local font.

### Checks for issue #50

Contrast ratios use (lighter luminance + 0.05) / (darker luminance + 0.05).
Ink on paper is 16.81:1. Muted text on paper is 7.33:1 and on white is
7.81:1. White on pine is 6.02:1. Error text on its background is 8.75:1.
The pine focus outline has 5.65:1 contrast on paper and 6.02:1 on white.
The gap keeps it separate from the save button.

Compare the form with the two PNGs above. At 390px the form is 358px wide.
At 1280px it is 672px wide and the date and status share a row. At 320px
and 768px check for horizontal scrolling. Use fake files to test removal.
The browser draws the date picker. The sample company message and file
error in Figma are examples, not permanent content.

### Changing a token

1. Search the table and CSS for the same use and value. Reuse an existing
   token with `var(--pine)`, for example. Add a name only for a new use.
2. Check the approved frame. Change the value in one place and update this
   table. Keep changes to one screen in its own stylesheet.
3. In browser tools, temporarily set `--pine` to `#123456` on the root.
   Check the Home link, file picker and Save button together. Reload to
   undo the change. Check keyboard focus, contrast and both widths again.

### Shared controls

Use [Field and PrimaryAction](../src/components/ui/controls.tsx) on forms.

- Give `Field` a visible label and one input, select or textarea. Keep the
  name, type, placeholder, required flag and current value on the control.
  The page supplies status text and options.
- Use `PrimaryAction` with `href` for navigation and without it to submit
  the form. Hover underlines the text. Keyboard focus shows a pine outline
  on actions and fields.
- The browser checks required fields and URLs. After a failed save, the
  page shows the server message in an alert above the form.

### Storybook decision

**Deferred by the maintainer on 2026-12-22**
([#56](https://github.com/kalagar/JobTrail/issues/56)). Storybook is a separate
tool that shows components and their states outside the app.

| Component       | Used on                       | States in code                        | Not in code       |
| --------------- | ----------------------------- | ------------------------------------- | ----------------- |
| `PrimaryAction` | Home, new application, detail | Default, hover, focus                 | Disabled, loading |
| `Field`         | New application, detail       | Default, placeholder, focus, required | Error, disabled   |

The error alert, file picker, salary inputs and Cancel link are used only on the
new application form and are not shared.

Reasons:

- Two shared components are too few to need a catalog. Playwright can reach all
  their states on real pages.
- Storybook 11.1.0 needs TypeScript 5.9 or later for Next.js. JobTrail uses 5.8.
- It adds about 24 packages to review and update, estimated from npm data.
- It sends telemetry by default. The setting in its config file does not stop the
  first event. That needs a command flag or an environment variable.

Gaps in the current examples:

- No automated test checks hover or focus styles. The
  [keyboard checklist](accessibility.md#keyboard-checklist) covers focus by hand.
- The form error and the empty file picker have accessibility checks but no
  approved image in the [visual tests](visual-tests.md).
- Disabled, loading and field error states are not in the code. Neither is the
  file error shown on the approved new application screens.

Review this decision when either is true:

1. `src/components/ui/` exports five or more components.
2. An approved design gives a shared component a state that Playwright cannot
   reach on a real page.
