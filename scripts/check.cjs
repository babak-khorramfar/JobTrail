const { spawnSync } = require('node:child_process')
const { mkdtempSync, rmSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { join } = require('node:path')

// The end-to-end step runs the production build, which can read the database while rendering pages.
const dataDir = mkdtempSync(join(tmpdir(), 'jobtrail-check-'))
try {
  for (const step of ['format:check', 'lint', 'typecheck', 'test', 'test:e2e']) {
    const result = spawnSync(process.execPath, [process.env.npm_execpath, 'run', step], {
      env: { ...process.env, JOBTRAIL_DATA_DIR: dataDir },
      stdio: 'inherit',
    })
    if (result.error) throw result.error
    if (result.status !== 0) {
      process.exitCode = result.status ?? 1
      break
    }
  }
} finally {
  rmSync(dataDir, { recursive: true, force: true })
}
