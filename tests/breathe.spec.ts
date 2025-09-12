import { test, expect } from '@playwright/test';

test('breathe renders', async ({ page }) => {
  await page.goto('/breathe');
  await expect(page.getByText(/breathe in|hold|breathe out/i)).toBeVisible();
});