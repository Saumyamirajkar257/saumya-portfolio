import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  timeout: 90000,
  workers: 1,
  use: {
    launchOptions: { executablePath: process.env.CHROME_PATH },
    baseURL: "http://127.0.0.1:4100",
    reducedMotion: "reduce",
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run start",
    url: "http://127.0.0.1:4100",
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
