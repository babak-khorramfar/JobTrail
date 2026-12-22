import { getDb, closeDb } from '../../src/lib/db'
import { saveApplication } from '../../src/lib/applications'
import { expect, test } from './fixtures'

test('home searches companies live, supports keyboard and pre-fills new applications', async ({
  page,
  app,
}) => {
  await page.goto(app.url)
  for (const name of ['Acme GmbH', 'Beta Ltd', 'Straße AG']) {
    await page.getByRole('link', { name: 'New application', exact: true }).click()
    await page.getByLabel('Company name').fill(name)
    await page.getByRole('button', { name: 'Save application' }).click()
    await page.goto(app.url)
  }
  const input = page.getByRole('searchbox', { name: 'Search companies' })
  await expect(input).toBeFocused()
  await page.keyboard.type('CM')
  const results = page.getByRole('region', { name: 'Matching companies' })
  const acme = results.getByRole('link', { name: /Acme GmbH/ })
  await expect(acme).toBeVisible()
  await expect(acme).toHaveAttribute('href', /^\/companies\/\d+$/)
  await expect(results.getByRole('link', { name: /Beta Ltd/ })).toHaveCount(0)
  await page.keyboard.press('Tab')
  await expect(acme).toBeFocused()
  await input.fill('STRASSE')
  await expect(results.getByRole('link', { name: /Straße AG/ })).toBeVisible()
  await input.fill('Novel & 合作')
  await expect(results.getByText('No company matches')).toBeVisible()
  await results.getByRole('link', { name: 'New application for Novel & 合作' }).click()
  await expect(page.getByLabel('Company name')).toHaveValue('Novel & 合作')
  await expect(page.getByRole('heading', { name: 'New application' })).toBeVisible()
})

test('recent activity reports status changes only, and the empty home is usable', async ({
  page,
  app,
}) => {
  await page.goto(app.url)
  await expect(page.getByText('No recent companies.')).toBeVisible()
  await expect(page.getByText('No recent activity.')).toBeVisible()
  await page.getByRole('link', { name: 'New application', exact: true }).click()
  await page.getByLabel('Company name').fill('Example Fake Co')
  await page.getByRole('button', { name: 'Save application' }).click()
  await page.getByLabel('Status').selectOption('interview')
  await page.getByRole('button', { name: 'Update' }).click()
  await page.goto(app.url)
  const activity = page.getByRole('region', { name: 'Recent activity' })
  await expect(activity.getByText('Status changed to Interview')).toBeVisible()
  await expect(activity.getByText('Applied', { exact: true })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Application history' })).toHaveCount(0)
})

test('recent activity dates size to their content and stay aligned on narrow screens', async ({
  page,
  app,
}) => {
  const seed = async (name: string, date: string) => {
    const id = await saveApplication(app.dataDir, { company_name: name, files: [] })
    getDb(app.dataDir)
      .prepare('UPDATE status_changes SET changed_at = ? WHERE application_id = ?')
      .run(date, id)
    closeDb(app.dataDir)
  }
  await seed('Example Short Co', '2026-05-01T12:00:00Z')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(app.url)
  await page.evaluate(() => document.fonts.ready)
  const dates = page.getByRole('region', { name: 'Recent activity' }).locator('time')
  const shortWidth = await dates.evaluate((element) => element.getBoundingClientRect().width)

  await seed('Example September Co', '2026-09-30T12:00:00Z')
  await seed('Example December Co', '2026-12-22T12:00:00Z')
  for (const width of [320, 390, 480, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto(app.url)
    await page.evaluate(() => document.fonts.ready)
    await expect(dates).toHaveCount(3)
    await expect(dates.nth(1)).toHaveAttribute('datetime', '2026-09-30T12:00:00Z')
    const result = await dates.evaluateAll((elements) => {
      const rowData = elements.map((element) => {
        const range = document.createRange()
        range.selectNodeContents(element)
        const rects = Array.from(range.getClientRects())
        const box = element.getBoundingClientRect()
        return {
          lines: new Set(rects.map((rect) => rect.top)).size,
          fits: rects.every((rect) => rect.right <= box.right + 1),
          dateWidth: box.width,
          nextColumn: element.nextElementSibling!.getBoundingClientRect().left,
        }
      })
      return {
        allFit: rowData.every((row) => row.lines === 1 && row.fits),
        aligned: new Set(rowData.map((row) => row.nextColumn)).size === 1,
        dateWidth: rowData[0].dateWidth,
        pageFits: document.documentElement.scrollWidth <= window.innerWidth,
      }
    })
    expect(result).toMatchObject({ allFit: true, aligned: true, pageFits: true })
    if (width <= 480) expect(result.dateWidth).toBeGreaterThan(shortWidth)
  }
})
