import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "Desktop 1440",
      use: {
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      name: "Tablet 1024",
      use: {
        viewport: { width: 1024, height: 768 },
      },
    },
    {
      name: "Mobile 768",
      use: {
        viewport: { width: 768, height: 1024 },
      },
    },
    {
      name: "Mobile 390",
      use: {
        viewport: { width: 390, height: 844 },
      },
    },
  ],
  webServer: {
    command: "pnpm dev",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 120 * 1000,
  },
});
