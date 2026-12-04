import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  expect: { timeout: 10_000 },
  use: { baseURL: "http://127.0.0.1:3100", channel: process.env.PORTFOLIO_BROWSER_CHANNEL },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3100",
    url: "http://127.0.0.1:3100/es",
    timeout: 120_000,
  },
});
