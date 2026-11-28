import { defineConfig } from "@playwright/test";

// A separate port so the tests never talk to a dev server you already have running on 3000.
const port = 3100;
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "tests/ui",
  // In CI: fail if a test.only was left in, retry once to tell flaky from broken,
  // and also write an HTML report that the workflow uploads.
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: isCI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${port}`,
    // Locally: the Microsoft Edge already installed on Windows, so no browser download is needed.
    // In CI: Playwright's own Chromium. PW_CHANNEL overrides either (e.g. "chrome").
    channel: process.env.PW_CHANNEL || (isCI ? undefined : "msedge"),
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node src/index.js",
    url: `http://localhost:${port}`,
    env: { PORT: String(port) },
    reuseExistingServer: false,
  },
});
