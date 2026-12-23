import type { Page } from '@playwright/test'
import axe from 'axe-core'
import { expect, test } from './fixtures'

/** Serious and critical axe findings, one line per element: page, rule, element. */
async function findBarriers(page: Page, name: string): Promise<string[]> {
  await page.evaluate(axe.source)
  const { violations } = await page.evaluate(() =>
    (window as unknown as { axe: typeof axe }).axe.run(),
  )
  return violations
    .filter(({ impact }) => impact === 'serious' || impact === 'critical')
    .flatMap(({ id, impact, help, nodes }) =>
      nodes.map(({ target, html }) => `${name}: ${id} (${impact}) ${help}: ${target} ${html}`),
    )
}

test('core screens have no serious accessibility barriers', async ({ page, app }) => {
  // Soft, so one run reports every page.
  const check = async (name: string) =>
    expect.soft(await findBarriers(page, name), name).toEqual([])

  await page.goto(app.url)
  await expect(page.getByText('No recent companies.')).toBeVisible()
  await check('home, empty')

  await page.goto(`${app.url}/applications/new`)
  await check('new application')

  // A space passes the browser's required check and fails on the server.
  await page.getByLabel('Company name').fill(' ')
  await page.getByRole('button', { name: 'Save application' }).click()
  await expect(page.locator('.new-application').getByRole('alert')).toBeVisible()
  await check('new application, form error')

  await page.getByLabel('Company name').fill('Example Bare Co')
  await page.getByRole('button', { name: 'Save application' }).click()
  await expect(page.getByText('No documents attached.')).toBeVisible()
  await check('detail, required fields only')

  await page.goto(`${app.url}/applications/new`)
  await page.getByLabel('Company name').fill('Example Full Co')
  await page.getByLabel('Link (optional)').fill('https://example.invalid/job')
  await page.getByLabel('Applied date').fill('2026-01-15')
  await page.getByLabel('Work location').fill('Remote')
  await page.locator('#job_description').fill('Fake job description')
  await page.locator('#notes').fill('Fake notes')
  await page.locator('input[type=file]').setInputFiles({
    name: 'fake-resume.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('fake'),
  })
  await expect(page.getByRole('button', { name: 'Remove fake-resume.pdf' })).toBeVisible()
  await check('new application, file chosen')

  await page.getByRole('button', { name: 'Save application' }).click()
  await expect(page.getByRole('link', { name: 'fake-resume.pdf' })).toBeVisible()
  await check('detail, all fields')

  await page.goto(app.url)
  await expect(
    page
      .getByRole('region', { name: 'Recent companies' })
      .getByRole('link', { name: /Example Full Co/ }),
  ).toBeVisible()
  await check('home, with applications')

  const search = page.getByRole('searchbox', { name: 'Search companies' })
  const results = page.getByRole('region', { name: 'Matching companies' })
  await search.fill('Example Full')
  await expect(results.getByRole('status')).toHaveText('1 match')
  await expect(results.getByRole('link', { name: /Example Full Co/ })).toBeVisible()
  await check('home, search with a match')

  await search.fill('Example Missing Co')
  await expect(results.getByRole('status')).toHaveText('0 matches')
  await expect(results.getByText('No company matches')).toBeVisible()
  await expect(
    results.getByRole('link', { name: 'New application for Example Missing Co' }),
  ).toBeVisible()
  await check('home, search without a match')
})

test('reports the page, rule and element for a button without a name', async ({ page }) => {
  // Static, because React puts a removed name back when it hydrates an app page.
  await page.setContent('<html lang="en"><title>Test</title><button></button></html>')
  expect(await findBarriers(page, 'test page')).toEqual([
    expect.stringMatching(/^test page: button-name \(critical\).*<button/),
  ])
})
