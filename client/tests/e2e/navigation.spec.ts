import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test('should navigate between pages', async ({ page }) => {
    await page.goto('/');
    
    // Test home page
    await expect(page.locator('h1:has-text("Welcome to Your")')).toBeVisible();
    
    // Test library navigation
    await page.click('button:has-text("Library")');
    await expect(page).toHaveURL('/library');
    await expect(page.locator('h1:has-text("Meditation Library")')).toBeVisible();
    
    // Test breathe navigation
    await page.click('button:has-text("Breathe")');
    await expect(page).toHaveURL('/breathe');
    await expect(page.locator('h1:has-text("Mindful Breathing")')).toBeVisible();
    
    // Test affirmations navigation
    await page.click('button:has-text("Affirmations")');
    await expect(page).toHaveURL('/affirmations');
    await expect(page.locator('text=Daily Affirmations')).toBeVisible();
  });

  test('should show protected route message for unauthenticated users', async ({ page }) => {
    await page.goto('/create');
    
    // Should redirect to login
    await expect(page).toHaveURL('/login');
  });
});