import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests/e2e',
  // Not *.spec.ts, so Vitest leaves these files alone.
  testMatch: '**/*.e2e.ts',
  globalSetup: './tests/e2e/build.ts',
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  workers: 1,
  // A service worker could make requests that the network guard does not see.
  use: { serviceWorkers: 'block' },
})
