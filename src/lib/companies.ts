import type Database from 'better-sqlite3'

export interface Company {
  id: number
  name: string
  created_at: string
}

// A blank query lists all companies in name order.
export function searchCompanies(db: Database.Database, text: string): Company[] {
  return db
    .prepare<[string], Company>(
      `
    SELECT id, name, created_at FROM companies
    WHERE instr(company_search_key(name), company_search_key(?)) > 0
    ORDER BY company_search_key(name), name
  `,
    )
    .all(text.trim())
}
