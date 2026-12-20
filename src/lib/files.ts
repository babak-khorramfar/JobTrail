import { createHash, randomUUID } from 'crypto'
import { mkdirSync, unlinkSync, writeFileSync } from 'fs'
import path from 'path'

export interface StoredFile {
  storedId: string
  originalName: string
  mimeType: string
  size: number
  sha256: string
}

export interface FileLike {
  name: string
  type: string
  arrayBuffer(): Promise<ArrayBuffer>
}

export function uploadsDir(dataDir: string): string {
  return path.join(dataDir, 'uploads')
}

export async function copyFilesToStorage(
  dataDir: string,
  files: FileLike[],
): Promise<StoredFile[]> {
  const dir = uploadsDir(dataDir)
  mkdirSync(dir, { recursive: true })

  const results: StoredFile[] = []
  const written: string[] = []

  try {
    for (const file of files) {
      const bytes = await file.arrayBuffer()
      const buf = Buffer.from(bytes)
      const storedId = randomUUID()
      const dest = path.join(dir, storedId)

      writeFileSync(dest, buf)
      written.push(dest)

      results.push({
        storedId,
        originalName: file.name,
        mimeType: file.type || 'application/octet-stream',
        size: buf.length,
        sha256: createHash('sha256').update(buf).digest('hex'),
      })
    }
    return results
  } catch (err) {
    for (const p of written) {
      try {
        unlinkSync(p)
      } catch {
        /* ignore */
      }
    }
    throw err
  }
}

export function deleteStoredFiles(dataDir: string, storedIds: string[]): void {
  const dir = uploadsDir(dataDir)
  for (const id of storedIds) {
    try {
      unlinkSync(path.join(dir, id))
    } catch {
      /* ignore */
    }
  }
}
