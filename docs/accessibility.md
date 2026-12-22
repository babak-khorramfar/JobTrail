# Accessibility checks

An automated check finds common problems. Only a person can tell whether the
app is usable with a keyboard, so a change to a screen needs both parts below.

## Automated check

[`accessibility.e2e.ts`](../tests/e2e/accessibility.e2e.ts) runs
[axe-core](https://github.com/dequelabs/axe-core) on home, new application and
detail, including a form error. It is part of `npm run check` and JobTrail CI.
To run it alone:

```bash
npm run test:e2e -- accessibility
```

Serious and critical findings fail the check. Each one names the page, the rule
and the element:

```text
new application: button-name (critical) Buttons must have discernible text: .primary-action <button …>
```

Fix the element. For low contrast, use a color from the
[design tokens](design-system.md#design-tokens).

### Exceptions

There are none. If a finding cannot be fixed, ask a maintainer on the issue
before you add one. Limit it to one rule on one element, and add a row here in
the same pull request.

| Page | Rule | Element | Reason | Approved in |
| --- | --- | --- | --- | --- |

## Keyboard checklist

Run the app with fake data in a temporary folder:

```bash
JOBTRAIL_DATA_DIR="$(mktemp -d)" npm run dev
```

Put the mouse away. Use Tab, Shift+Tab, Enter, Space and the arrow keys at a
phone width (390px) and a desktop width (1280px). In Safari, first turn on
**Settings → Advanced → Press Tab to highlight each item on a webpage**.

- [ ] **Tab order:** focus follows the reading order on home, new application
      and detail. It reaches every link, field and button, and never gets stuck.
- [ ] **Visible focus:** you can always see which item has focus, including the
      file picker.
- [ ] **Labels:** every field has a visible label or, in the salary group, a
      name that a screen reader announces. Each file's Remove button names the file.
- [ ] **Errors:** save with an empty company name. The browser moves focus to
      the field and says what is missing. Save with a single space. The page
      shows the server message above the form.
- [ ] **Status text:** change the status on the detail page. The new status
      appears as text in the details and in the history, not only as a color.
- [ ] **Whole flow:** add an application with a fake file, open it from home,
      change its status and download the file.

Record the browser, the widths and the result in the pull request.
