import js from '@eslint/js'

export default [
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      '.agents/**',
      '.claude/**',
      '.context/**',
      '.github/**',
      '_bmad/**',
      '_bmad-output/**',
    ],
  },
  {
    // Only lint our own JS/MJS — TypeScript is covered by `npm run typecheck`
    files: ['**/*.{js,mjs,cjs}'],
    rules: {
      ...js.configs.recommended.rules,
    },
    languageOptions: {
      globals: { process: 'readonly', Buffer: 'readonly', console: 'readonly' },
    },
  },
]
