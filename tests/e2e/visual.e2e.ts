import { existsSync } from 'fs'
import { saveApplication } from '../../src/lib/applications'
import { closeDb, getDb } from '../../src/lib/db'
import { expect, test } from './fixtures'

const resume = {
  name: 'fake-resume.pdf',
  mimeType: 'application/pdf',
  buffer: Buffer.alloc(188_000),
}

/** Saves two fake applications, then replaces the times that change on every run. */
async function seed(dataDir: string) {
  await saveApplication(dataDir, {
    company_name: 'Example Bare Co',
    status: 'rejected',
    files: [],
  })
  await saveApplication(dataDir, {
    company_name: 'Example Full Co',
    posting_url: 'https://example.invalid/job',
    applied_date: '2026-01-15',
    salary_range: '70000–85000 EUR',
    work_location: 'Remote (Berlin)',
    job_description: 'Build the fake product.\n\n- Write fake code\n- Review fake designs',
    notes: 'Fake team of six. The next step is a fake interview.',
    files: [new File([resume.buffer], resume.name, { type: resume.mimeType })],
  })
  getDb(dataDir).exec(`
    UPDATE applications SET created_at = '2026-01-15T09:00:0' || id || 'Z';
    UPDATE status_changes SET changed_at = '2026-01-15T09:00:00Z';
  `)
  closeDb(dataDir)
}

for (const { width, height } of [
  { width: 390, height: 844 },
  { width: 1280, height: 960 },
]) {
  test(`core screens look the same at ${width}px`, async ({ page, app }, testInfo) => {
    const image = (name: string) => `${name}-${width}.png`

    // Text looks different on each system. Only the Linux images are in Git.
    test.skip(
      process.platform !== 'linux' &&
        testInfo.config.updateSnapshots === 'default' &&
        !existsSync(testInfo.snapshotPath(image('home'), { kind: 'screenshot' })),
      'No local images. See docs/visual-tests.md',
    )

    // Soft, so one run reports every screen.
    const compare = async (name: string) => {
      // Some screens use the system font, which differs between computers.
      await page.addStyleTag({ content: `body { font-family: 'Public Sans' !important }` })
      await page.evaluate(() => document.fonts.load(`1rem 'Public Sans'`))
      await expect.soft(page).toHaveScreenshot(image(name), { fullPage: true })
    }

    await page.setViewportSize({ width, height })
    await seed(app.dataDir)

    await page.goto(app.url)
    await compare('home')

    await page.getByRole('link', { name: 'Example Full Co', exact: true }).click()
    await expect(page.getByRole('heading', { name: 'Example Full Co' })).toBeVisible()
    await compare('detail')

    await page.goto(`${app.url}/applications/new`)
    await page.locator('input[type=file]').setInputFiles(resume)
    await expect(page.getByRole('button', { name: 'Remove fake-resume.pdf' })).toBeVisible()
    await compare('new-application')
  })
}
