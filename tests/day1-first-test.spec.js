import { test, expect } from '@playwright/test';

test('Open Playwright website', async ({ page }) => {

  // Open the website
  await page.goto('https://playwright.dev');

  // Verify the page title
  await expect(page).toHaveTitle(/Playwright/);

});