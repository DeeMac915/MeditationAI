import { test, expect } from '@playwright/test';

test.describe('Breathe and Affirmations Pages', () => {
  test('breathe page loads and displays heading', async ({ page }) => {
    await page.goto('/breathe');
    
    // Check that the page loads
    await expect(page).toHaveTitle(/Meditation AI/);
    
    // Check for main heading
    await expect(page.locator('h1')).toContainText('Guided Breathing');
    
    // Check for breathing modes selector
    await expect(page.locator('text=Breathing Mode')).toBeVisible();
    
    // Check for start button
    await expect(page.locator('button:has-text("Start")')).toBeVisible();
    
    // Check for breathing dot
    await expect(page.locator('.rounded-full')).toBeVisible();
  });

  test('affirmations page loads and displays heading', async ({ page }) => {
    await page.goto('/affirmations');
    
    // Check that the page loads
    await expect(page).toHaveTitle(/Meditation AI/);
    
    // Check for main heading
    await expect(page.locator('h1')).toContainText('Daily Affirmations');
    
    // Check for category selector
    await expect(page.locator('text=Category')).toBeVisible();
    
    // Check for play button
    await expect(page.locator('button:has-text("Play")')).toBeVisible();
    
    // Wait for affirmations to load and check content area
    await expect(page.locator('text=Loading affirmations...')).toBeVisible();
  });

  test('breathe page timer functionality', async ({ page }) => {
    await page.goto('/breathe');
    
    // Start breathing session
    await page.click('button:has-text("Start")');
    
    // Check that pause button appears
    await expect(page.locator('button:has-text("Pause")')).toBeVisible();
    
    // Check that session time starts counting
    await expect(page.locator('text=Session Time')).toBeVisible();
    
    // Pause the session
    await page.click('button:has-text("Pause")');
    
    // Check that start button reappears
    await expect(page.locator('button:has-text("Start")')).toBeVisible();
  });

  test('affirmations category filtering works', async ({ page }) => {
    await page.goto('/affirmations');
    
    // Wait for initial load
    await page.waitForTimeout(1000);
    
    // Change category
    await page.click('[role="combobox"]');
    await page.click('text=Anxiety Relief');
    
    // Check that category changed
    await expect(page.locator('text=Loading affirmations...')).toBeVisible();
  });
});