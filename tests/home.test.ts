import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { closeDb, getDb } from '@/lib/db'
import { getHomeData } from '@/lib/home'

describe('home data', () => {
  let dir: string
  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'jobtrail-home-'))
  })
  afterEach(() => {
    closeDb(dir)
    rmSync(dir, { recursive: true, force: true })
  })

  it('returns one company summary per company, counts apps, and keeps companies with none', () => {
    const db = getDb(dir)
    db.exec(`
      INSERT INTO companies (id, name) VALUES (1, 'Acme'), (2, 'Beta'), (3, 'Empty');
      INSERT INTO applications (id, company_id, status) VALUES (1,1,'rejected'), (2,1,'interview'), (3,2,'applied');
      INSERT INTO status_changes (application_id, status, changed_at) VALUES
        (1,'applied','2026-12-01T10:00:00Z'),
        (2,'applied','2026-12-02T10:00:00Z'),
        (3,'applied','2026-12-03T10:00:00Z'),
        (1,'rejected','2026-12-04T10:00:00Z'),
        (2,'interview','2026-12-04T10:00:00Z');
    `)
    const result = getHomeData(db)
    expect(result.companies).toEqual([
      {
        id: 1,
        name: 'Acme',
        application_count: 2,
        last_change: '2026-12-04T10:00:00Z',
        status: 'interview',
      },
      {
        id: 2,
        name: 'Beta',
        application_count: 1,
        last_change: '2026-12-03T10:00:00Z',
        status: 'applied',
      },
      { id: 3, name: 'Empty', application_count: 0, last_change: null, status: null },
    ])
    expect(result.activity.map((a) => [a.company_name, a.status])).toEqual([
      ['Acme', 'interview'],
      ['Acme', 'rejected'],
      ['Beta', 'applied'],
      ['Acme', 'applied'],
    ])
    expect(result.activity[0].application_id).toBe(2)
  })

  it('returns an empty home for a new database', () => {
    expect(getHomeData(getDb(dir))).toEqual({ companies: [], activity: [] })
  })
})
