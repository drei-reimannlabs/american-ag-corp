import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";

const baseURL = "http://127.0.0.1:4497";
export default defineConfig({
  testDir: "tests",
  workers: 2,
  use: {
    baseURL,
    launchOptions: {
      executablePath:
        process.env.CHROMIUM_PATH ||
        (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    },
    reducedMotion: "reduce",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "python3 -m http.server 4497 --bind 127.0.0.1 --directory dist",
    url: baseURL,
    stderr: "ignore",
  },
  reporter: "list",
});
