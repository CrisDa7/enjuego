import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4179';

export default defineConfig({
  testDir: './e2e',
  outputDir: './test-results',
  fullyParallel: false,
  forbidOnly: true,
  retries: 0,
  workers: 1,
  timeout: 30000,
  expect: {
    timeout: 10000,
  },
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
  ],
  use: {
    baseURL,
    browserName: 'chromium',
    headless: true,
    locale: 'es-EC',
    timezoneId: 'America/Guayaquil',
    serviceWorkers: 'block',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'off',
  },
  projects: [
    {
      name: 'chromium-desktop',
      testIgnore: '**/responsive.spec.ts',
      use: {
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: 'chromium-mobile',
      testMatch: '**/responsive.spec.ts',
      use: {
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 1,
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: 'npm run test:e2e:serve',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120000,
    stdout: 'pipe',
    stderr: 'pipe',
    gracefulShutdown: {
      signal: 'SIGTERM',
      timeout: 5000,
    },
    env: {
      NODE_ENV: 'production',
      VITE_APP_NAME: 'EnJuego',
      VITE_APP_ENV: 'test',
      VITE_API_BASE_URL: '/api/v1',
      VITE_PUBLIC_APP_URL: baseURL,
      DEV_SERVER_HOST: '127.0.0.1',
      DEV_SERVER_PORT: '4179',
      DEV_API_PROXY_TARGET: 'http://127.0.0.1:1',
    },
  },
});
