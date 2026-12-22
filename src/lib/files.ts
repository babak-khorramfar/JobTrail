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
  const storedIds: string[] = []

  for (const file of files) {
    const storedId = randomUUID()
    // Recorded before the write so a partly written file is deleted too.
    storedIds.push(storedId)

    try {
      const buf = Buffer.from(await file.arrayBuffer())
      writeFileSync(path.join(dir, storedId), buf)

      results.push({
        storedId,
        originalName: file.name,
        mimeType: file.type || 'application/octet-stream',
        size: buf.length,
        sha256: createHash('sha256').update(buf).digest('hex'),
      })
    } catch (err) {
      deleteStoredFiles(dataDir, storedIds)
      // Show the code (such as ENOSPC), not the message: that contains the full local path.
      const code = (err as NodeJS.ErrnoException)?.code
      const reason = typeof code === 'string' ? ` (${code})` : ''
      throw new Error(`Could not store "${file.name}"${reason}. The application was not saved.`, {
        cause: err,
      })
    }
  }

  return results
}

export function deleteStoredFiles(dataDir: string, storedIds: string[]): void {
  const dir = uploadsDir(dataDir)
  for (const id of storedIds) {
    try {
      unlinkSync(path.join(dir, id))
    } catch {
      // The file may never have been written, and the save error matters more.
    }
  }
}
