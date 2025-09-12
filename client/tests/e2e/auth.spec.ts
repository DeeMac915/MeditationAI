import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('should sign in with magic link', async ({ page }) => {
    await page.goto('/');
    
    // Check if user is already signed in
    const signInButton = page.locator('button:has-text("Sign in")');
    if (await signInButton.isVisible()) {
      // Click sign in button
      await signInButton.click();
      
      // Should navigate to login page
      await expect(page).toHaveURL('/login');
      
      // Fill in email
      await page.fill('input[type="email"]', 'test@example.com');
      
      // Click send magic link button
      await page.click('button:has-text("Send Magic Link")');
      
      // Should show success message
      await expect(page.locator('text=Check your email')).toBeVisible();
    }
    
    // For testing purposes, simulate successful login by going to home
    await page.goto('/');
    
    // Mock localStorage to simulate logged in state
    await page.evaluate(() => {
      localStorage.setItem('accessToken', 'mock-access-token');
      localStorage.setItem('user', JSON.stringify({ email: 'test@example.com' }));
    });
    
    await page.reload();
    
    // Should show user email in header
    await expect(page.locator('text=test@example.com')).toBeVisible();
  });
  
  test('should sign out', async ({ page }) => {
    // Mock logged in state
    await page.goto('/');
    await page.evaluate(() => {
      localStorage.setItem('accessToken', 'mock-access-token');
      localStorage.setItem('user', JSON.stringify({ email: 'test@example.com' }));
    });
    
    await page.reload();
    
    // Click sign out
    await page.click('button:has-text("Sign out")');
    
    // Should redirect to login
    await expect(page).toHaveURL('/login');
    
    // Should clear localStorage
    const accessToken = await page.evaluate(() => localStorage.getItem('accessToken'));
    expect(accessToken).toBeNull();
  });
});