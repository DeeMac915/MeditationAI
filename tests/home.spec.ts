import { test, expect } from '@playwright/test';

test('home renders', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Meditation|Home/i);
  await expect(page.getByRole('button', { name: /create/i })).toBeVisible();
});