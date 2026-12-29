import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  forbidOnly: Boolean(process.env.CI),
  fullyParallel: true,
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  ],
  reporter: process.env.CI ? "github" : "list",
  testDir: "./e2e",
  use: { baseURL: "http://localhost:1408" },
  // le vrai serveur de Cloudflare, en local : _headers et _redirects comptent
  webServer: {
    command: "pnpm preview",
    port: 1408,
    reuseExistingServer: !process.env.CI,
  },
});
