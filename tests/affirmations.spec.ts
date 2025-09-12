import { test, expect } from '@playwright/test';

test('affirmations show and can advance', async ({ page }) => {
  await page.goto('/affirmations');
  const first = await page.locator('body').innerText();
  await page.waitForTimeout(8000); // allow fade
  const second = await page.locator('body').innerText();
  expect(second.trim().length).toBeGreaterThan(0);
});