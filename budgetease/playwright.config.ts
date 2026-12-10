import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:3100';

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run build && npm run start -- --hostname 127.0.0.1 --port 3100',
    url: baseURL,
    timeout: 180_000,
    reuseExistingServer: false,
    env: {
      DATABASE_URL: 'postgres://postgres:postgres@127.0.0.1:5435/budgetease_test',
    },
  },
});
