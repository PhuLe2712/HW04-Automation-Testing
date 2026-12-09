
const { defineConfig, devices } = require('@playwright/test');

const generatedAt = new Date().toISOString();

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: 0,

  metadata: {
    'Run by': '23120325',
    'Generated at': generatedAt,
  },

  reporter: [
    ['list'],
    ['html', {
      outputFolder:
        process.env.PLAYWRIGHT_HTML_OUTPUT_DIR || 'playwright-report',
      open: 'never',
      title: `Run by: 23120325 | Generated at: ${generatedAt}`,
    }],
  ],

  use: {
    baseURL: 'http://localhost:5173',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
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
