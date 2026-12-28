import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  timeout: 10_000,
  reporter: process.env.CI ? 'list' : 'dot',
  use: { baseURL: 'http://localhost:3100' },
  webServer: {
    command: 'npm run build && npm run start -- -p 3100',
    url: 'http://localhost:3100',
    timeout: 180_000,
    reuseExistingServer: false,
  },
});
