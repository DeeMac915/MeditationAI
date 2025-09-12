import { test, expect } from '@playwright/test';

test.describe('Meditation Creation Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Mock logged in state
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('accessToken', 'mock-access-token');
      localStorage.setItem('user', JSON.stringify({ email: 'test@example.com' }));
    });
    await page.reload();
  });

  test('should complete full meditation creation flow', async ({ page }) => {
    // Navigate to create page
    await page.click('button:has-text("Create Your Customised Meditation")');
    await expect(page).toHaveURL('/create');

    // Step 1: Select goals
    await expect(page.locator('h2:has-text("Goals")')).toBeVisible();
    await page.click('button:has-text("Anxiety")');
    await page.click('button:has-text("Focus")');
    await page.click('button:has-text("Continue")');

    // Step 2: Select duration
    await expect(page.locator('h2:has-text("Duration")')).toBeVisible();
    await page.click('button:has-text("15")');
    await page.click('button:has-text("Continue")');

    // Step 3: Select voice and tone
    await expect(page.locator('h2:has-text("Voice & Tone")')).toBeVisible();
    await page.click('button:has-text("Soothing")');
    await page.click('[data-testid="voice-female"]');
    await page.click('button:has-text("Continue")');

    // Step 4: Select background
    await expect(page.locator('h2:has-text("Background")')).toBeVisible();
    await page.click('button:has-text("Healing 432Hz")');

    // Generate script
    await page.click('button:has-text("Generate Script")');
    
    // Wait for script generation
    await expect(page.locator('text=Your Meditation Script')).toBeVisible({ timeout: 10000 });

    // Edit script
    await page.click('button:has-text("Edit")');
    await page.fill('textarea', 'Welcome to your custom meditation session. Take a deep breath and relax. [PAUSE_2S]');
    await page.click('button:has-text("Save Changes")');

    // Generate audio
    await page.click('button:has-text("Generate Audio")');
    
    // Wait for audio generation
    await expect(page.locator('text=Audio Ready')).toBeVisible({ timeout: 15000 });

    // Download audio
    await page.click('button:has-text("Download MP3")');
    
    // Should show download success message
    await expect(page.locator('text=Your meditation audio is downloading')).toBeVisible();
  });

  test('should validate script markers', async ({ page }) => {
    // Navigate to create page and complete steps to reach script editor
    await page.goto('/create');
    
    // Mock completing all steps to reach script editor
    await page.evaluate(() => {
      // Mock the meditation data and show script editor
      window.localStorage.setItem('test-script', 'Test script with invalid markers');
    });

    // Navigate through steps quickly for testing
    await page.click('button:has-text("Anxiety")');
    await page.click('button:has-text("Continue")');
    await page.click('button:has-text("15")');
    await page.click('button:has-text("Continue")');
    await page.click('button:has-text("Soothing")');
    await page.click('[data-testid="voice-female"]');
    await page.click('button:has-text("Continue")');
    await page.click('button:has-text("Healing 432Hz")');
    await page.click('button:has-text("Generate Script")');

    // Wait for script editor
    await expect(page.locator('text=Your Meditation Script')).toBeVisible({ timeout: 10000 });

    // Edit script with invalid markers
    await page.click('button:has-text("Edit")');
    await page.fill('textarea', 'Invalid script [INVALID_MARKER] and [PAUSE_] bad marker');

    // Should show validation errors
    await expect(page.locator('text=Script validation errors')).toBeVisible();
    await expect(page.locator('text=Unknown marker')).toBeVisible();
    await expect(page.locator('text=Invalid pause marker')).toBeVisible();

    // Generate Audio button should be disabled
    await expect(page.locator('button:has-text("Generate Audio")')).toBeDisabled();
  });
});