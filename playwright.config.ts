import { defineConfig, devices } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'https://hao-vibecode.vercel.app';
const BROWSER = process.env.BROWSER?.toLowerCase() || 'chrome';

function getBrowserDevice() {
  switch (BROWSER) {
    case 'chrome':
      return devices['Desktop Chrome'];
    case 'firefox':
      return devices['Desktop Firefox'];
    case 'webkit':
    case 'safari':
      return devices['Desktop Safari'];
    case 'mobile-chrome':
      return devices['Pixel 5'];
    default:
      throw new Error(`Unknown browser: "${BROWSER}". Use: chrome, firefox, webkit, safari, or mobile-chrome`);
  }
}

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],

  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },

  projects: [
    {
      name: 'e2e',
      testDir: './tests/e2e',
      use: { ...getBrowserDevice() },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: { extraHTTPHeaders: { Accept: 'application/json' } },
    },
  ],
});