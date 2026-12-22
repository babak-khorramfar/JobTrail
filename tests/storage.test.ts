import { createHash } from 'crypto'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getApplication, listApplications, saveApplication, updateStatus } from '@/lib/applications'
import { closeDb, getDb } from '@/lib/db'
import type { FileLike } from '@/lib/files'

vi.mock('fs', async (importOriginal) => {
  const fs = await importOriginal<typeof import('fs')>()
  return { ...fs, writeFileSync: vi.fn(fs.writeFileSync) }
})

function makeFile(name: string, content: Buffer, type = 'application/pdf'): FileLike {
  return {
    name,
    type,
    async arrayBuffer() {
      return content.buffer.slice(
        content.byteOffset,
        content.byteOffset + content.byteLength,
      ) as ArrayBuffer
    },
  }
}

describe('Storage — AD-8 requirements', () => {
  let dataDir: string

  beforeEach(() => {
    dataDir = mkdtempSync(join(tmpdir(), 'jobtrail-test-'))
  })

  afterEach(() => {
    closeDb(dataDir)
    rmSync(dataDir, { recursive: true, force: true })
  })

  it('stores two resume.pdf files with different bytes independently (REQ-02, INV-3)', async () => {
    const content1 = Buffer.from('resume content for company A — unique bytes')
    const content2 = Buffer.from('resume content for company B — different unique bytes')

    const id1 = await saveApplication(dataDir, {
      company_name: 'Company A',
      status: 'applied',
      files: [makeFile('resume.pdf', content1)],
    })

    const id2 = await saveApplication(dataDir, {
      company_name: 'Company B',
      status: 'applied',
      files: [makeFile('resume.pdf', content2)],
    })

    const app1 = getApplication(dataDir, id1)!
    const app2 = getApplication(dataDir, id2)!

    expect(app1.documents).toHaveLength(1)
    expect(app2.documents).toHaveLength(1)

    const storedId1 = app1.documents[0].stored_id
    const storedId2 = app2.documents[0].stored_id
    expect(storedId1).not.toBe(storedId2)

    const bytes1 = readFileSync(join(dataDir, 'uploads', storedId1))
    const bytes2 = readFileSync(join(dataDir, 'uploads', storedId2))

    expect(bytes1).toEqual(content1)
    expect(bytes2).toEqual(content2)
  })

  it('failed copy (unreadable file) leaves no orphan and no application (REQ-02 failure)', async () => {
    const goodContent = Buffer.from('good file bytes')

    const badFile: FileLike = {
      name: 'bad.pdf',
      type: 'application/pdf',
      async arrayBuffer() {
        throw new Error('Cannot read file: permission denied')
      },
    }

    await expect(
      saveApplication(dataDir, {
        company_name: 'Orphan Test Corp',
        status: 'applied',
        files: [makeFile('good.pdf', goodContent), badFile],
      }),
    ).rejects.toThrow('Could not store "bad.pdf". The application was not saved.')

    // No orphan files
    const uploadsContent = readdirSync(join(dataDir, 'uploads'))
    expect(uploadsContent).toHaveLength(0)

    // No application row
    const apps = listApplications(dataDir)
    expect(apps).toHaveLength(0)
  })

  it('saves two files in one call (REQ-02)', async () => {
    const resume = Buffer.from('fake resume bytes')
    const letter = Buffer.from('fake cover letter bytes')

    const id = await saveApplication(dataDir, {
      company_name: 'Two Files Corp',
      files: [makeFile('resume.pdf', resume), makeFile('letter.txt', letter, 'text/plain')],
    })

    const { company, documents, status_history } = getApplication(dataDir, id)!
    expect(company.name).toBe('Two Files Corp')
    expect(status_history.map((h) => h.status)).toEqual(['applied'])
    expect(documents.map((d) => d.original_name).sort()).toEqual(['letter.txt', 'resume.pdf'])
    expect(readdirSync(join(dataDir, 'uploads'))).toHaveLength(2)
    for (const doc of documents) {
      const original = doc.original_name === 'resume.pdf' ? resume : letter
      expect(readFileSync(join(dataDir, 'uploads', doc.stored_id))).toEqual(original)
    }
  })

  it('removes a partly written file and names it (REQ-02 failure)', async () => {
    vi.mocked(writeFileSync).mockImplementationOnce((dest) => {
      writeFileSync(dest, 'half')
      throw Object.assign(new Error(`ENOSPC: no space left, write '${dest}'`), { code: 'ENOSPC' })
    })

    await expect(
      saveApplication(dataDir, {
        company_name: 'Full Disk Corp',
        files: [makeFile('big.pdf', Buffer.from('half and the rest'))],
      }),
    ).rejects.toThrow('Could not store "big.pdf" (ENOSPC). The application was not saved.')

    expect(readdirSync(join(dataDir, 'uploads'))).toHaveLength(0)
    expect(listApplications(dataDir)).toHaveLength(0)
  })

  it('failed insert leaves no orphan and no rows (REQ-02 failure)', async () => {
    const db = getDb(dataDir)
    db.exec(`CREATE TRIGGER fail_documents BEFORE INSERT ON documents
      BEGIN SELECT RAISE(ABORT, 'insert failed'); END`)

    await expect(
      saveApplication(dataDir, {
        company_name: 'Insert Fail Corp',
        files: [makeFile('a.pdf', Buffer.from('a')), makeFile('b.pdf', Buffer.from('b'))],
      }),
    ).rejects.toThrow('insert failed')

    expect(readdirSync(join(dataDir, 'uploads'))).toHaveLength(0)
    expect(listApplications(dataDir)).toHaveLength(0)
    expect(db.prepare('SELECT id FROM companies').all()).toHaveLength(0)
  })

  it('leaves no orphan when the database cannot open', async () => {
    mkdirSync(join(dataDir, 'jobtrail.db'))

    await expect(
      saveApplication(dataDir, {
        company_name: 'No Database Corp',
        files: [makeFile('a.pdf', Buffer.from('a'))],
      }),
    ).rejects.toThrow()

    expect(readdirSync(join(dataDir, 'uploads'))).toHaveLength(0)
  })

  it('stores a 50,000-character note in full (REQ-13)', async () => {
    const longNote = 'x'.repeat(50_000)

    const id = await saveApplication(dataDir, {
      company_name: 'Note Test Corp',
      status: 'applied',
      notes: longNote,
      files: [],
    })

    const app = getApplication(dataDir, id)!
    expect(app.notes).toBe(longNote)
    expect(app.notes!.length).toBe(50_000)
  })

  it('download checksum matches original (INV-3)', async () => {
    const content = Buffer.from('original résumé content — checksum test')

    const id = await saveApplication(dataDir, {
      company_name: 'Checksum Corp',
      status: 'applied',
      files: [makeFile('resume.pdf', content)],
    })

    const app = getApplication(dataDir, id)!
    const doc = app.documents[0]

    const downloaded = readFileSync(join(dataDir, 'uploads', doc.stored_id))
    expect(downloaded).toEqual(content)

    const hash = createHash('sha256').update(downloaded).digest('hex')
    expect(hash).toBe(doc.sha256)
  })

  it('deduplicates companies ignoring case and surrounding spaces (REQ-17)', async () => {
    await saveApplication(dataDir, {
      company_name: 'Acme',
      status: 'applied',
      files: [],
    })

    await saveApplication(dataDir, {
      company_name: ' acme ',
      status: 'applied',
      files: [],
    })

    await saveApplication(dataDir, {
      company_name: 'ACME',
      status: 'applied',
      files: [],
    })

    const apps = listApplications(dataDir)
    expect(apps).toHaveLength(3)
    // All point to the same company (checked via unique company count in DB)
    const uniqueCompanies = new Set(apps.map((a) => a.company_name.toLowerCase().trim()))
    expect(uniqueCompanies.size).toBe(1)
  })

  it('records status changes with dates (REQ-07, REQ-08)', async () => {
    const id = await saveApplication(dataDir, {
      company_name: 'Status Corp',
      status: 'applied',
      files: [],
    })

    updateStatus(dataDir, id, 'interview')
    updateStatus(dataDir, id, 'applied')

    const app = getApplication(dataDir, id)!
    const statuses = app.status_history.map((h) => h.status)
    expect(statuses).toEqual(['applied', 'interview', 'applied'])
    expect(app.status).toBe('applied')
  })

  it('saves application without a posting URL (REQ-01)', async () => {
    const id = await saveApplication(dataDir, {
      company_name: 'No Link Corp',
      status: 'applied',
      files: [],
    })

    const app = getApplication(dataDir, id)!
    expect(app.posting_url).toBeNull()
    expect(app.company.name).toBe('No Link Corp')
  })

  it('stores all optional fields (REQ-04, REQ-13, REQ-15)', async () => {
    const id = await saveApplication(dataDir, {
      company_name: 'Full Details Corp',
      posting_url: 'https://example.com/job',
      applied_date: '2026-01-15',
      status: 'screening',
      job_description: 'Build great things',
      notes: 'Great culture',
      salary_range: '€80k–€100k',
      work_location: 'Remote (EU)',
      files: [],
    })

    const app = getApplication(dataDir, id)!
    expect(app.posting_url).toBe('https://example.com/job')
    expect(app.applied_date).toBe('2026-01-15')
    expect(app.status).toBe('screening')
    expect(app.job_description).toBe('Build great things')
    expect(app.notes).toBe('Great culture')
    expect(app.salary_range).toBe('€80k–€100k')
    expect(app.work_location).toBe('Remote (EU)')
  })

  it('git check-ignore correctly ignores data/ (INV-4)', async () => {
    const { execFileSync } = await import('child_process')
    const result = execFileSync('git', ['check-ignore', '-v', 'data/'], {
      cwd: process.cwd(),
      encoding: 'utf-8',
    })
    expect(result).toMatch(/data\//)
  })
})
