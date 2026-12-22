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
