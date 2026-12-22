# Coding standards

Prettier and ESLint decide formatting and basic code quality. Run
`npm run check` before opening a pull request. See
[Architecture](architecture.md) for where code belongs.

## Names

| What | Style | Example |
| --- | --- | --- |
| Files and folders | kebab-case (Next.js names such as `page.tsx` and `[id]` stay) | `data-dir.ts` |
| Components and types | PascalCase | `ApplicationDetail` |
| Functions and variables | camelCase, functions start with a verb | `saveApplication` |
| Fixed lists and lookups | UPPER_SNAKE_CASE | `VALID_STATUSES` |
| Database columns and form fields, and object fields that mirror them | snake_case | `company_name` |

## Reuse

Look for existing code before writing new code. For example, ask
`getDataDir()` for the data folder:

```ts
const applications = listApplications(getDataDir()) // good
const applications = listApplications('./data') // ignores JOBTRAIL_DATA_DIR
```

When a second screen needs the same control, move it to `src/components/ui/`
and use it in both places. Do not add props or variants that nothing uses.

## Server validation

Browser attributes such as `required` help the user but protect nothing. Check
input again on the server.

- The route handler checks the shape of the request:

```ts
const companyName = formData.get('company_name')
if (!companyName || typeof companyName !== 'string' || !companyName.trim()) {
  // redirect back to the form with an error message
}
```

- `src/lib` checks the rules for saved data, so every caller gets them. See
  `assertValidStatus` in [`applications.ts`](../src/lib/applications.ts).
- Pass values to SQL as `?` parameters. Never build SQL from input.
- Never build a file path from a name the user supplied.

## Errors

- `src/lib` throws an `Error` that says what was wrong and what is accepted.
- The route handler turns it into something the user sees. For a form, redirect
  with status 303 and show the message on the page:

```ts
try {
  await saveApplication(getDataDir(), input)
} catch (err) {
  const url = new URL('/applications/new', request.url)
  url.searchParams.set('error', err instanceof Error ? err.message : 'Failed to save application')
  return Response.redirect(url.toString(), 303)
}
```

- A failed save leaves nothing behind: no rows and no copied files.
- Do not ignore an error silently. An ignored cleanup error needs a comment.
- Do not put document contents or personal details in logs.

## Tests

Add or update a test when you change logic. Tests use fake data and a temporary
folder, never `data/`:

```ts
let dataDir: string

beforeEach(() => {
  dataDir = mkdtempSync(join(tmpdir(), 'jobtrail-test-'))
})

afterEach(() => {
  closeDb(dataDir)
  rmSync(dataDir, { recursive: true, force: true })
})

it('rejects an unknown status', async () => {
  await expect(
    saveApplication(dataDir, { company_name: 'Example Co', status: 'maybe', files: [] }),
  ).rejects.toThrow('Invalid status')
})
```

For document handling, compare the stored bytes with the original bytes. See
[`storage.test.ts`](../tests/storage.test.ts).

Browser tests live in `tests/e2e/` and are named `*.e2e.ts`. Run them with
`npm run test:e2e`. Import `test` from
[`fixtures.ts`](../tests/e2e/fixtures.ts): it starts the built app with an empty
data folder and its own port, and fails the test on any request that leaves the
app. When you add a screen or a state, add it to the
[accessibility checks](accessibility.md).

## When to discuss first

Comment on the issue, or open a
[Discussion](https://github.com/kalagar/JobTrail/discussions), before you:

- add, replace or remove a dependency. Say why the platform or an installed
  package is not enough, and whether it makes any network requests.
- change the database tables or how documents are stored.
- add a new top-level folder or move a boundary in
  [Architecture](architecture.md).
- change anything that affects a [product rule](../CONTRIBUTING.md#ground-rules).
