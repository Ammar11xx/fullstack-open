import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',

  fullyParallel: false,

  workers: 1,

  timeout: 30000,

  reporter: 'html',

  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry'
  },

  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium'
      }
    }
  ]
})