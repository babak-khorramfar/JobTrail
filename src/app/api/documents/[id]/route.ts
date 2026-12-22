import { type NextRequest } from 'next/server'
import { readFileSync } from 'fs'
import path from 'path'
import { getDb } from '@/lib/db'
import { getDataDir } from '@/lib/data-dir'

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const dataDir = getDataDir()
  const db = getDb(dataDir)

  const doc = db
    .prepare<
      [number],
      {
        stored_id: string
        original_name: string
        mime_type: string
        size: number
      }
    >('SELECT stored_id, original_name, mime_type, size FROM documents WHERE id = ?')
    .get(parseInt(id, 10))

  if (!doc) return new Response('Not found', { status: 404 })

  try {
    const bytes = readFileSync(path.join(dataDir, 'uploads', doc.stored_id))
    // Headers only accept Latin-1: ASCII fallback here, the real name goes in filename*.
    const fallback = doc.original_name.replace(/[^ -~]/g, '_').replace(/["\\]/g, '\\$&')
    const encoded = encodeURIComponent(doc.original_name)
    return new Response(bytes, {
      headers: {
        'Content-Type': doc.mime_type,
        'Content-Disposition': `attachment; filename="${fallback}"; filename*=UTF-8''${encoded}`,
        'Content-Length': String(doc.size),
      },
    })
  } catch {
    return new Response('File not found', { status: 404 })
  }
}
