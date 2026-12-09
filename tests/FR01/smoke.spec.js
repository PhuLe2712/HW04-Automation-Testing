
const { test, expect } = require('@playwright/test');

test('FR01 - Registration page loads', async ({ page }) => {
  await page.goto('/register');

  await expect(page).toHaveURL(/register/);
  await expect(page.locator('body')).toBeVisible();
});
