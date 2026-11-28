import { defineConfig } from "@playwright/test";

// A separate port so the tests never talk to a dev server you already have running on 3000.
const port = 3100;

export default defineConfig({
  testDir: "tests/ui",
  use: {
    baseURL: `http://localhost:${port}`,
    // Uses the Microsoft Edge already installed on Windows, so no browser download is needed.
    // Set PW_CHANNEL to another channel (e.g. "chrome"), or to "" for Playwright's own Chromium.
    channel: process.env.PW_CHANNEL ?? "msedge",
  },
  webServer: {
    command: "node src/index.js",
    url: `http://localhost:${port}`,
    env: { PORT: String(port) },
    reuseExistingServer: false,
  },
});
