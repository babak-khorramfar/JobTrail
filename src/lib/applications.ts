import { getDb } from './db'
import { copyFilesToStorage, deleteStoredFiles, type FileLike } from './files'

const VALID_STATUSES = [
  'applied',
  'screening',
  'interview',
  'offer',
  'rejected',
  'ghosted',
] as const
export type Status = (typeof VALID_STATUSES)[number]

function assertValidStatus(status: string): asserts status is Status {
  if (!VALID_STATUSES.includes(status as Status)) {
    throw new Error(`Invalid status: ${status}. Must be one of: ${VALID_STATUSES.join(', ')}`)
  }
}

export interface ApplicationInput {
  company_name: string
  posting_url?: string
  applied_date?: string
  status?: string
  job_description?: string
  notes?: string
  salary_range?: string
  work_location?: string
  files: FileLike[]
}

export interface ApplicationSummary {
  id: number
  company_name: string
  posting_url: string | null
  applied_date: string | null
  status: string
  created_at: string
}

export interface ApplicationDetail {
  id: number
  company: { id: number; name: string }
  posting_url: string | null
  applied_date: string | null
  status: string
  job_description: string | null
  notes: string | null
  salary_range: string | null
  work_location: string | null
  created_at: string
  documents: Array<{
    id: number
    original_name: string
    mime_type: string
    size: number
    sha256: string
    stored_id: string
  }>
  status_history: Array<{ status: string; changed_at: string }>
}

export async function saveApplication(dataDir: string, input: ApplicationInput): Promise<number> {
  const status = input.status ?? 'applied'
  assertValidStatus(status)

  const fileData = await copyFilesToStorage(dataDir, input.files)

  try {
    const db = getDb(dataDir)
    const appId = db.transaction(() => {
      const companyName = input.company_name.trim()

      // Find or create company (case-insensitive)
      let company = db
        .prepare<[string], { id: number }>('SELECT id FROM companies WHERE name = ? COLLATE NOCASE')
        .get(companyName)

      if (!company) {
        const r = db.prepare('INSERT INTO companies (name) VALUES (?)').run(companyName)
        company = { id: r.lastInsertRowid as number }
      }

      const r = db
        .prepare(
          `
        INSERT INTO applications
          (company_id, posting_url, applied_date, status, job_description, notes, salary_range, work_location)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
        )
        .run(
          company.id,
          input.posting_url || null,
          input.applied_date || null,
          status,
          input.job_description || null,
          input.notes || null,
          input.salary_range || null,
          input.work_location || null,
        )
      const appId = r.lastInsertRowid as number

      db.prepare('INSERT INTO status_changes (application_id, status) VALUES (?, ?)').run(
        appId,
        status,
      )

      for (const f of fileData) {
        db.prepare(
          `
          INSERT INTO documents (application_id, stored_id, original_name, mime_type, size, sha256)
          VALUES (?, ?, ?, ?, ?, ?)
        `,
        ).run(appId, f.storedId, f.originalName, f.mimeType, f.size, f.sha256)
      }

      return appId
    })()

    return appId
  } catch (err) {
    deleteStoredFiles(
      dataDir,
      fileData.map((f) => f.storedId),
    )
    throw err
  }
}

export function updateStatus(dataDir: string, appId: number, status: string): void {
  assertValidStatus(status)
  const db = getDb(dataDir)
  db.transaction(() => {
    db.prepare('UPDATE applications SET status = ? WHERE id = ?').run(status, appId)
    db.prepare('INSERT INTO status_changes (application_id, status) VALUES (?, ?)').run(
      appId,
      status,
    )
  })()
}

export function listApplications(dataDir: string): ApplicationSummary[] {
  const db = getDb(dataDir)
  return db
    .prepare<[], ApplicationSummary>(
      `
    SELECT a.id, c.name AS company_name, a.posting_url, a.applied_date, a.status, a.created_at
    FROM applications a
    JOIN companies c ON c.id = a.company_id
    ORDER BY a.created_at DESC
  `,
    )
    .all()
}

export function getApplication(dataDir: string, appId: number): ApplicationDetail | null {
  const db = getDb(dataDir)

  const row = db
    .prepare<
      [number],
      {
        id: number
        company_id: number
        company_name: string
        posting_url: string | null
        applied_date: string | null
        status: string
        job_description: string | null
        notes: string | null
        salary_range: string | null
        work_location: string | null
        created_at: string
      }
    >(
      `
    SELECT a.*, c.name AS company_name, c.id AS company_id
    FROM applications a
    JOIN companies c ON c.id = a.company_id
    WHERE a.id = ?
  `,
    )
    .get(appId)

  if (!row) return null

  const documents = db
    .prepare<
      [number],
      {
        id: number
        original_name: string
        mime_type: string
        size: number
        sha256: string
        stored_id: string
      }
    >(
      'SELECT id, original_name, mime_type, size, sha256, stored_id FROM documents WHERE application_id = ?',
    )
    .all(appId)

  const status_history = db
    .prepare<[number], { status: string; changed_at: string }>(
      'SELECT status, changed_at FROM status_changes WHERE application_id = ? ORDER BY changed_at',
    )
    .all(appId)

  return {
    id: row.id,
    company: { id: row.company_id, name: row.company_name },
    posting_url: row.posting_url,
    applied_date: row.applied_date,
    status: row.status,
    job_description: row.job_description,
    notes: row.notes,
    salary_range: row.salary_range,
    work_location: row.work_location,
    created_at: row.created_at,
    documents,
    status_history,
  }
}
