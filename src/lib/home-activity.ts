import { getDb } from './db'

export interface HomeActivity {
  id: number
  company_id: number
  status: string
  changed: string
}

export function getHomeActivity(dataDir: string): HomeActivity[] {
  return getDb(dataDir).prepare<[], HomeActivity>(`
    SELECT a.id, a.company_id, a.status, COALESCE(MAX(s.changed_at), a.created_at) AS changed
    FROM applications a LEFT JOIN status_changes s ON s.application_id = a.id
    GROUP BY a.id ORDER BY changed DESC, a.id DESC
  `).all()
}
