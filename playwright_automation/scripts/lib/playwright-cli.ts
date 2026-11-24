import { createRequire } from 'node:module';

/**
 * Absolute path to the Playwright CLI entry point. Scripts run it with
 * `process.execPath`, so no shell and no `npx` are involved. That keeps the
 * invocation identical on Windows and Linux and avoids shell quoting.
 */
export const PLAYWRIGHT_CLI = createRequire(import.meta.url).resolve(
  '@playwright/test/cli'
);
