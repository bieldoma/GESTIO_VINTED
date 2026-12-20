import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: process.env.URL_BASE ?? 'http://localhost:5173',
  },
});
