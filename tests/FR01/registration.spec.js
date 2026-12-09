
const { test, expect } = require('@playwright/test');
const testData = require('../../test-data/fr01-data.json');

test.describe('FR-01 - Account Registration', () => {
  for (const data of testData) {
    test(`${data.id} - ${data.description}`, async ({ page }, testInfo) => {
      await page.goto('/register');

      const inputs = page.locator('form input');

      // Fill registration form
      await inputs.nth(0).fill(data.name);

      const uniqueSuffix = `${testInfo.project.name}-${Date.now()}`;
      const email = data.email.replace('{{unique}}', uniqueSuffix);

      await inputs.nth(1).fill(email);
      await inputs.nth(2).fill(data.password);

      // Submit registration
      await page.getByRole('button', { name: 'Đăng Ký' }).click();

      // Allow the application to finish processing
      await page.waitForTimeout(500);

      // Capture actual application behavior
      const actualPath = new URL(page.url()).pathname;
      const actualResult = actualPath === '/login' ? 'success' : 'reject';

      // Compare with HW02 reference and manual observation
      console.log(`\n[${data.id}] Browser: ${testInfo.project.name}`);
      console.log(`[${data.id}] HW02 Expected: ${data.expected}`);
      console.log(`[${data.id}] Manual Observed: ${data.observed}`);
      console.log(`[${data.id}] Automation Actual: ${actualResult}`);
      console.log(`[${data.id}] URL: ${page.url()}`);

      // Verify automation matches the manually observed behavior
     // Verify actual application behavior against HW02 expected result
expect(
  actualResult,
  `${data.id}: Expected ${data.expected}, but observed ${actualResult}`
).toBe(data.expected);
    });
  }
});
