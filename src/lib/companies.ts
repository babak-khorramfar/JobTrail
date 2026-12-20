import type Database from 'better-sqlite3'

export interface Company {
  id: number
  name: string
  created_at: string
}

// A blank query lists all companies in name order.
export function searchCompanies(db: Database.Database, text: string): Company[] {
  const literal = text.trim().replace(/[!%_]/g, '!$&')
  return db.prepare<[string], Company>(`
    SELECT id, name, created_at FROM companies
    WHERE name LIKE ? ESCAPE '!'
    ORDER BY name COLLATE NOCASE
  `).all(`%${literal}%`)
}
