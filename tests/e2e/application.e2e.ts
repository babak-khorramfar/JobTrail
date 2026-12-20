import { once } from 'events'
import { readFileSync } from 'fs'
import { createServer } from 'http'
import { expect, test } from './fixtures'

// Every byte value, so any text decoding or re-encoding changes the file.
const resume = Buffer.from(Array.from({ length: 4096 }, (_, i) => i % 256))

test('keeps an application and its document across a restart', async ({ page, app }) => {
  await page.goto(app.url)
  await page.getByRole('link', { name: 'New application' }).click()
  await page.getByLabel('Company name').fill('Example Fake Co')
  await page
    .locator('input[type=file]')
    .setInputFiles({ name: 'fake-resume.pdf', mimeType: 'application/pdf', buffer: resume })
  await page.getByRole('button', { name: 'Save application' }).click()
  await expect(page.getByRole('heading', { name: 'Example Fake Co' })).toBeVisible()

  await app.restart()

  await page.goto(app.url)
  await page.getByRole('link', { name: 'Example Fake Co' }).click()
  await page.getByLabel('Status').selectOption('interview')
  await page.getByRole('button', { name: 'Update' }).click()
  await expect(page.getByRole('definition').first()).toHaveText('interview')
  await expect(page.getByRole('listitem').filter({ hasText: /^interview —/ })).toBeVisible()

  const downloading = page.waitForEvent('download')
  await page.getByRole('link', { name: 'fake-resume.pdf' }).click()
  const download = await downloading
  expect(readFileSync(await download.path()).equals(resume)).toBe(true)
})

test('blocks an external request before it leaves the browser', async ({ page, app, blocked }) => {
  await page.goto(app.url)
  const error = await page.evaluate(() =>
    fetch('https://example.invalid/').then(
      () => null,
      (err: Error) => err.message,
    ),
  )
  expect(error).not.toBeNull()
  expect(blocked).toEqual(['https://example.invalid/'])
  // Expected here. Anything left in the list fails the test.
  blocked.length = 0
})

test('blocks a redirect to another origin', async ({ page, app, blocked }) => {
  let received = 0
  const other = createServer((_request, response) => {
    received++
    response.end()
  })
  await once(other.listen(0, 'localhost'), 'listening')
  const address = other.address()
  if (!address || typeof address === 'string') throw new Error('No port')
  const target = `http://localhost:${address.port}/`

  try {
    await page.route(`${app.url}/redirect`, (route) =>
      route.fulfill({ status: 302, headers: { location: target } }),
    )
    await page.goto(`${app.url}/redirect`)
    expect(received).toBe(0)
    expect(blocked).toEqual([target])
    blocked.length = 0
  } finally {
    other.closeAllConnections()
    other.close()
  }
})
