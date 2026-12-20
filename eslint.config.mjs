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
    ignores: [
      '.next/**',
      'out/**',
      'coverage/**',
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
