import type Database from 'better-sqlite3'

export interface HomeCompany {
  id: number
  name: string
  application_count: number
  last_change: string | null
  status: string | null
}

export interface HomeActivity {
  id: number
  application_id: number
  company_id: number
  company_name: string
  status: string
  changed_at: string
}

export function getHomeData(db: Database.Database): {
  companies: HomeCompany[]
  activity: HomeActivity[]
} {
  const companies = db
    .prepare<[], HomeCompany>(
      `
      WITH company_counts AS (
        SELECT company_id, COUNT(*) AS application_count
        FROM applications GROUP BY company_id
      ), latest AS (
        SELECT a.company_id, sc.status, sc.changed_at,
          ROW_NUMBER() OVER (PARTITION BY a.company_id ORDER BY sc.changed_at DESC, sc.id DESC) AS position
        FROM status_changes sc JOIN applications a ON a.id = sc.application_id
      )
      SELECT c.id, c.name, COALESCE(counts.application_count, 0) AS application_count,
        latest.changed_at AS last_change, latest.status
      FROM companies c
      LEFT JOIN company_counts counts ON counts.company_id = c.id
      LEFT JOIN latest ON latest.company_id = c.id AND latest.position = 1
      ORDER BY company_search_key(c.name), c.name, c.id
    `,
    )
    .all()

  const activity = db
    .prepare<[], HomeActivity>(
      `
      SELECT sc.id, sc.application_id, a.company_id, c.name AS company_name,
        sc.status, sc.changed_at
      FROM status_changes sc
      JOIN applications a ON a.id = sc.application_id
      JOIN companies c ON c.id = a.company_id
      ORDER BY sc.changed_at DESC, sc.id DESC
      LIMIT 4
    `,
    )
    .all()

  return { companies, activity }
}
