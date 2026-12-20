import { ESLint } from 'eslint'
import { describe, expect, it } from 'vitest'

const eslint = new ESLint()

async function lintSharedUi(code: string): Promise<string[]> {
  const [result] = await eslint.lintText(code, { filePath: 'src/components/example.ts' })
  return result.messages.map((m) => m.ruleId ?? m.message)
}

describe('Shared UI import boundary', () => {
  it('allows a type-only import from storage', async () => {
    const code =
      "import type { Status } from '@/lib/applications'\nexport const status: Status = 'applied'\n"
    expect(await lintSharedUi(code)).toEqual([])
  }, 30_000)

  it.each(['@/lib/db', '../lib/files', '../../lib/applications', 'node:fs', 'better-sqlite3'])(
    'rejects an import of %s',
    async (source) => {
      const code = `import * as storage from '${source}'\nexport const value = storage\n`
      expect(await lintSharedUi(code)).toEqual(['@typescript-eslint/no-restricted-imports'])
    },
    30_000,
  )
})
