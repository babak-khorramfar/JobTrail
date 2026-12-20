import { tmpdir } from 'node:os'
import { mkdtempSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { NextRequest } from 'next/server'
import { expect, it, vi } from 'vitest'
import { POST } from '@/app/api/applications/route'
import { getApplication } from '@/lib/applications'
import { closeDb } from '@/lib/db'

it.each([
  [{ salary_min: '60k', salary_max: '80k', currency: 'EUR' }, '60k–80k EUR'],
  [{ salary_min: '60k' }, 'From 60k'],
  [{ salary_max: '80k' }, 'Up to 80k'],
  [{ salary_range: 'Negotiable' }, 'Negotiable'],
  [{}, null],
] as const)('saves salary fields %j in the existing range', async (fields, expected) => {
  const dir = mkdtempSync(join(tmpdir(), 'jobtrail-form-'))
  vi.stubEnv('JOBTRAIL_DATA_DIR', dir)
  try {
    const body = new FormData()
    body.set('company_name', 'Beta Ltd')
    for (const [key, value] of Object.entries(fields)) body.set(key, value)
    const result = await POST(
      new NextRequest('http://localhost/api/applications', { method: 'POST', body }),
    )
    expect(result.headers.get('location')).toBe('http://localhost/applications/1')
    expect(getApplication(dir, 1)?.salary_range).toBe(expected)
  } finally {
    vi.unstubAllEnvs()
    closeDb(dir)
    rmSync(dir, { recursive: true, force: true })
  }
})
