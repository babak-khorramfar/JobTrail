import Database from 'better-sqlite3'
import { companySearchKey } from './company-search-key'
import { mkdirSync } from 'fs'
import path from 'path'

// Use globalThis for dev-mode HMR persistence
const g = globalThis as typeof globalThis & { _jtDbCache?: Map<string, Database.Database> }

function cache(): Map<string, Database.Database> {
  if (!g._jtDbCache) g._jtDbCache = new Map()
  return g._jtDbCache
}

function applySchema(db: Database.Database): void {
  db.prepare(
    `CREATE TABLE IF NOT EXISTS companies (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
    UNIQUE (name COLLATE NOCASE)
  )`,
  ).run()

  db.prepare(
    `CREATE TABLE IF NOT EXISTS applications (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    company_id      INTEGER NOT NULL REFERENCES companies(id),
    posting_url     TEXT,
    applied_date    TEXT,
    status          TEXT NOT NULL DEFAULT 'applied',
    job_description TEXT,
    notes           TEXT,
    salary_range    TEXT,
    work_location   TEXT,
    created_at      TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
  )`,
  ).run()

  db.prepare(
    `CREATE TABLE IF NOT EXISTS status_changes (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    application_id INTEGER NOT NULL REFERENCES applications(id),
    status         TEXT NOT NULL,
    changed_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
  )`,
  ).run()

  db.prepare(
    `CREATE TABLE IF NOT EXISTS documents (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    application_id INTEGER NOT NULL REFERENCES applications(id),
    stored_id      TEXT NOT NULL UNIQUE,
    original_name  TEXT NOT NULL,
    mime_type      TEXT NOT NULL,
    size           INTEGER NOT NULL,
    sha256         TEXT NOT NULL,
    created_at     TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
  )`,
  ).run()
}

export function getDb(dataDir: string): Database.Database {
  const c = cache()
  if (c.has(dataDir)) return c.get(dataDir)!

  mkdirSync(path.join(dataDir, 'uploads'), { recursive: true })

  const db = new Database(path.join(dataDir, 'jobtrail.db'))
  db.pragma('journal_mode = WAL')
  db.pragma('foreign_keys = ON')
  // SQLite's built-in LIKE and NOCASE only fold ASCII letters.
  db.function('company_search_key', { deterministic: true }, (value) =>
    companySearchKey(String(value)),
  )
  applySchema(db)

  c.set(dataDir, db)
  return db
}

export function closeDb(dataDir: string): void {
  const c = cache()
  const db = c.get(dataDir)
  if (db) {
    db.close()
    c.delete(dataDir)
  }
}
