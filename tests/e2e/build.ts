import { execFileSync } from 'child_process'
import { mkdtempSync, rmSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'

/** Builds the app once. The build can open the database, so it gets an empty one. */
export default function build() {
  const dataDir = mkdtempSync(join(tmpdir(), 'jobtrail-e2e-build-'))
  try {
    execFileSync(process.execPath, ['scripts/next.cjs', 'build'], {
      env: { ...process.env, JOBTRAIL_DATA_DIR: dataDir },
      stdio: 'inherit',
    })
  } finally {
    rmSync(dataDir, { recursive: true, force: true })
  }
}
