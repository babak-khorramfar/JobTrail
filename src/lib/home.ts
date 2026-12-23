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
      ), ranked_changes AS (
        SELECT a.company_id, a.status, sc.changed_at,
          ROW_NUMBER() OVER (PARTITION BY a.company_id ORDER BY sc.changed_at DESC, sc.id DESC) AS latest_position,
          ROW_NUMBER() OVER (
            PARTITION BY a.company_id
            ORDER BY CASE WHEN a.status IN ('applied', 'screening', 'interview', 'offer') THEN 0 ELSE 1 END,
              sc.changed_at DESC, sc.id DESC
          ) AS status_position
        FROM status_changes sc JOIN applications a ON a.id = sc.application_id
      )
      SELECT c.id, c.name, COALESCE(counts.application_count, 0) AS application_count,
        latest.changed_at AS last_change, preferred.status
      FROM companies c
      LEFT JOIN company_counts counts ON counts.company_id = c.id
      LEFT JOIN ranked_changes latest ON latest.company_id = c.id AND latest.latest_position = 1
      LEFT JOIN ranked_changes preferred ON preferred.company_id = c.id AND preferred.status_position = 1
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
