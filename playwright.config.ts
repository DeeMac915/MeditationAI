import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: { baseURL: process.env.E2E_BASE_URL || 'http://localhost:5173' },
  retries: 0,
  reporter: 'list',
  timeout: 30000
});