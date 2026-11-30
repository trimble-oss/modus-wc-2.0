import { defineConfig, devices } from '@playwright/test';

const DEFAULT_STORYBOOK_URL = 'http://127.0.0.1:6006';

// STORYBOOK_URL points the suite at a Storybook that something else runs (a
// deployed preview, or a server you started yourself). The suite then does
// not start one.
const externalStorybookUrl = process.env.STORYBOOK_URL?.replace(/\/$/, '');
const storybookBaseUrl = externalStorybookUrl ?? DEFAULT_STORYBOOK_URL;

const skipWebServer =
  process.env.PLAYWRIGHT_SKIP_WEBSERVER === '1' ||
  externalStorybookUrl !== undefined;

const storybookPort = new URL(storybookBaseUrl).port || '6006';

// CI builds Storybook first (see the "Build Storybook" workflow step) and
// serves the static output: faster per page and deterministic compared with
// the dev server, which compiles on demand. Local runs start the dev server,
// which also keeps the Stencil build in watch mode.
const webServerCommand = process.env.CI
  ? `npx --yes http-server@14.1.1 storybook-static -p ${storybookPort} -s`
  : 'npm run storybook:start';

// A second run in the same job (the performance project) must not clear the
// first run's report and traces, so both folders can be redirected.
const reportDir = process.env.PLAYWRIGHT_REPORT_DIR ?? 'reports';
const outputDir = process.env.PLAYWRIGHT_OUTPUT_DIR ?? 'test-results';

// Timing specs measure wall-clock time, so they cannot share the machine with
// parallel workers. They live in their own project, run on their own with
// `--workers=1`, and never block a merge. See `chromium-perf` below.
const PERFORMANCE_SPECS = /performance\.spec\.ts/;

export default defineConfig({
  testDir: './tests',
  globalSetup: './global-setup.ts',
  // Every test sets up its own story, so tests do not depend on each other and
  // can run in parallel.
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  // Undefined lets Playwright use half the CPU cores locally.
  workers: process.env.CI ? 4 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: reportDir, open: 'never' }],
    ['junit', { outputFile: `${reportDir}/results.xml` }],
  ],
  use: {
    baseURL: storybookBaseUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1280, height: 720 },
  },
  outputDir,
  webServer: skipWebServer
    ? undefined
    : {
        command: webServerCommand,
        cwd: '..',
        url: `${storybookBaseUrl}/index.json`,
        reuseExistingServer: !process.env.CI,
        timeout: 480_000,
      },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: PERFORMANCE_SPECS,
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
      testIgnore: PERFORMANCE_SPECS,
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
      testIgnore: PERFORMANCE_SPECS,
    },
    {
      // Run it alone: `npm run test:perf` (`--no-deps --workers=1`). Without
      // `--no-deps`, Playwright runs the whole `chromium` project first.
      name: 'chromium-perf',
      use: { ...devices['Desktop Chrome'] },
      testMatch: PERFORMANCE_SPECS,
      dependencies: ['chromium'],
    },
  ],
});
