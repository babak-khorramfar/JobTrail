import js from '@eslint/js'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'

export default [
  js.configs.recommended,
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    // Shared UI gets data through props. See docs/architecture.md.
    files: ['src/components/**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^(@/|(\\.\\./)+)lib(/|$)',
              allowTypeImports: true,
              message: 'Shared UI must not import storage code. Pass data in as props.',
            },
            {
              regex: '^(better-sqlite3$|(node:)?fs(/|$))',
              allowTypeImports: true,
              message: 'Shared UI must not read the database or files. Pass data in as props.',
            },
          ],
        },
      ],
    },
  },
  {
    ignores: [
      '.next/**',
      'out/**',
      'coverage/**',
      'test-results/**',
      'resources/**',
      'data/**',
      'next-env.d.ts',
      'node_modules/**',
      '.agents/**',
      '.claude/**',
      '.context/**',
      '.github/**',
      '_bmad/**',
      '_bmad-output/**',
    ],
  },
]
