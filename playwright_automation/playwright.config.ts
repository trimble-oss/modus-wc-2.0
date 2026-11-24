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

export default defineConfig({
  testDir: './tests',
  globalSetup: './global-setup.ts',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports', open: 'never' }],
    ['junit', { outputFile: 'reports/results.xml' }],
  ],
  use: {
    baseURL: storybookBaseUrl,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1280, height: 720 },
  },
  outputDir: 'test-results',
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
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
