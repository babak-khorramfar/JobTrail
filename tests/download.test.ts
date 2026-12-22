import { mkdtempSync, rmSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import { NextRequest } from 'next/server'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { GET } from '@/app/api/documents/[id]/route'
import { getApplication, saveApplication } from '@/lib/applications'
import { closeDb } from '@/lib/db'

let dataDir: string

beforeEach(() => {
  dataDir = mkdtempSync(join(tmpdir(), 'jobtrail-test-'))
  vi.stubEnv('JOBTRAIL_DATA_DIR', dataDir)
})

afterEach(() => {
  vi.unstubAllEnvs()
  closeDb(dataDir)
  rmSync(dataDir, { recursive: true, force: true })
})

it('downloads a document with a non-Latin name byte-for-byte', async () => {
  const name = 'رزومه "final".pdf'
  const content = Buffer.from([0x25, 0x50, 0x44, 0x46, 0x00, 0xff, 0x0d, 0x0a])
  const appId = await saveApplication(dataDir, {
    company_name: 'Example Co',
    status: 'applied',
    files: [
      {
        name,
        type: 'application/pdf',
        arrayBuffer: async () => new Uint8Array(content).buffer,
      },
    ],
  })
  const id = String(getApplication(dataDir, appId)!.documents[0].id)

  const response = await GET(new NextRequest('http://localhost'), {
    params: Promise.resolve({ id }),
  })

  expect(response.status).toBe(200)
  expect(response.headers.get('Content-Disposition')).toBe(
    `attachment; filename="_____ \\"final\\".pdf"; filename*=UTF-8''${encodeURIComponent(name)}`,
  )
  expect(Buffer.from(await response.arrayBuffer())).toEqual(content)
})
