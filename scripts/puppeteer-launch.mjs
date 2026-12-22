import puppeteer from 'puppeteer';

/**
 * Launches headless Chromium for CI check scripts.
 * GitHub-hosted Linux runners disable unprivileged user namespaces (AppArmor).
 */
export async function launchBrowser(launchOptions = {}) {
  return puppeteer.launch({
    headless: true,
    args: process.env.CI ? ['--no-sandbox', '--disable-setuid-sandbox'] : [],
    ...launchOptions,
  });
}
