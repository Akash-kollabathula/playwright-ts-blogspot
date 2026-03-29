import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  retries: 1,
  workers: 2,

  use: {
    headless: false,
    screenshot: 'only-on-failure'
  },

  reporter: [['html', { open: 'never' }]]
});