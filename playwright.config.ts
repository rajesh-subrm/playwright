import { defineConfig, devices } from '@playwright/test';


export const authBaseURL = 'http://localhost:3004';
export const bookBaseURL = 'http://localhost:3000';

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    headless: false,
    //storageState: process.env.STORAGE_STATE || undefined,
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: 'http://localhost:3003',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Setups run before their corresponding test project, including filtered runs. */
  projects: [
    {
      name: 'api-setup',
      testMatch: '**/api/auth/login.spec.ts',
      use: { baseURL: authBaseURL },
    },
    {
      name: 'ui-setup',
      testMatch: '**/ui/auth/authentication.spec.ts',
    },
    {
      name: 'API',
      testMatch: '**/api/**/*.spec.ts',
      testIgnore: '**/api/auth/login.spec.ts',
      dependencies: ['api-setup'],
    },
    {
      name: 'UI',
      testMatch: '**/ui/**/*.spec.ts',
      testIgnore: '**/ui/auth/authentication.spec.ts',
      dependencies: ['ui-setup'],
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
