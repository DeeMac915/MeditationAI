import { test, expect } from '@playwright/test';

test('library shows Free presets', async ({ page }) => {
  await page.goto('/library');
  await expect(page.getByRole('heading', { name: /library/i })).toBeVisible({ timeout: 15000 });
  await expect(page.getByText(/free/i).first()).toBeVisible();
});

test('creations link to session', async ({ page }) => {
  await page.goto('/library');
  const creation = page.locator('a[href^="/session/"]').first();
  const hasCreation = await creation.count();
  test.skip(hasCreation === 0, 'no creations yet');
  if (hasCreation > 0) {
    await creation.click();
    await expect(page).toHaveURL(/\/session\//);
    await expect(page.getByRole('heading')).toBeVisible();
  }
});