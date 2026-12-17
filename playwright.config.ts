import { defineConfig, devices } from '@playwright/test';

const sauceDemo = 'https://www.saucedemo.com';
const jsonPlaceholder = 'https://jsonplaceholder.typicode.com';

export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['html'], ['github']] : 'html',
  use: {
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'ui',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: sauceDemo,
      },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: jsonPlaceholder,
      },
    },
  ],
});
