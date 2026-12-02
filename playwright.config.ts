import { defineConfig } from "@playwright/test";

// Uses the system Chrome when CHROME_PATH is set (CI can use Playwright's own browsers instead).
export default defineConfig({
  testDir: "tests",
  timeout: 30000,
  retries: 0,
  use: {
    baseURL: "http://localhost:4173",
    launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH, args: ["--no-sandbox"] } : {},
  },
  webServer: { command: "npx vite preview --port 4173 --strictPort", url: "http://localhost:4173", reuseExistingServer: true },
});
