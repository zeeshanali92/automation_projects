import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
dotenv.config({ path: path.resolve(__dirname, '..', '.env'), override: true });

const testEnv = (process.env.TEST_ENV || 'local').toLowerCase();
const rawBaseURL = process.env[`BASE_URL_${testEnv.toUpperCase()}`] || process.env.BASE_URL_LOCAL || '';

// Parse the URL to separate the base path from query parameters
// This prevents issues where appending paths results in malformed URLs like /?token/path
let cleanBaseURL = rawBaseURL;
try {
  const url = new URL(rawBaseURL);
  cleanBaseURL = `${url.origin}${url.pathname}`;
} catch (e) {
  // Fallback for potentially malformed or relative URLs
  cleanBaseURL = rawBaseURL.split('?')[0];
}

process.env.BASE_URL = cleanBaseURL;
process.env.START_URL = rawBaseURL; // Use the full URL (including token) for the initial entry point

// Set test credentials based on environment
process.env.TEST_USER_EMAIL = process.env[`USER_EMAIL_${testEnv.toUpperCase()}`];
process.env.TEST_USER_PASSWORD = process.env[`USER_PASSWORD_${testEnv.toUpperCase()}`];
const baseURL = cleanBaseURL;

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  timeout: 60000,
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: baseURL,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    actionTimeout: 15000,
    navigationTimeout: 60000,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: [
            '--use-fake-ui-for-media-stream',
            '--use-fake-device-for-media-stream',
          ]
        }
      },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
