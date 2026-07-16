import { test, expect } from '@playwright/test';
test('Verify Google Title', async ({ page }) => {
    // Go to Google
    await page.goto('https://google.com');
    // Verify the page title contains 'Google'
    await expect(page).toHaveTitle(/Google/);
});
