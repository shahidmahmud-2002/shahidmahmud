import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 2,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3137",
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3137",
    url: "http://127.0.0.1:3137",
    reuseExistingServer: true,
  },
});
