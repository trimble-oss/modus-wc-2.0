import {
  test as base,
  expect,
  type ConsoleMessage,
  type TestDetails,
} from '@playwright/test';
import { LogoPage } from '../pages/logo.page.js';
import { NavbarPage } from '../pages/navbar.page.js';
import { SwitchPage } from '../pages/switch.page.js';
import { TablePage } from '../pages/table.page.js';

type Fixtures = {
  switchPage: SwitchPage;
  logoPage: LogoPage;
  navbarPage: NavbarPage;
  tablePage: TablePage;
  /** Fails the test on uncaught page errors and unexpected console errors. */
  pageGuard: void;
  /** Replaces cross-origin images with a local stand-in. */
  hermeticImages: void;
};

/**
 * Stand-in for any image hosted outside Storybook. Some stories load remote
 * artwork (the navbar user avatar comes from i1.sndcdn.com). A real download
 * made layout depend on network speed: until the image arrived the avatar
 * button measured 12x19 px, and axe `target-size` failed about one run in
 * six. With the network blocked it would fail every run. A fixed local image
 * removes both. The size is small so it does not decide the layout.
 */
const STUB_IMAGE_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64">' +
  '<rect width="64" height="64" fill="#9aa0a6"/></svg>';

/**
 * Known, harmless Storybook console errors. Keep this list short and specific:
 * match on the failing URL, not just the message text, so a new broken
 * resource still fails the test.
 */
const KNOWN_STORYBOOK_NOISE: Array<(message: ConsoleMessage) => boolean> = [
  // `.storybook/preview-head.html` links a stylesheet whose path depends on
  // the hostname: `public/output.css` for 127.0.0.1 (the suite's default and
  // CI) and `../src/styles/output.css` for `localhost`. Depending on the
  // server and the build, that one request can 404. It is the same file, so
  // both paths are allowed, and nothing else is.
  (message) =>
    /Failed to load resource: .*404/i.test(message.text()) &&
    /\/(public|src\/styles)\/output\.css$/.test(message.location().url),
];

/** Scenario id for the plan scripts. One id belongs to one test. */
export function tc(id: string): TestDetails {
  return { annotation: { type: 'tc', description: id } };
}

export const test = base.extend<Fixtures>({
  pageGuard: [
    async ({ page }, use) => {
      const problems: string[] = [];

      page.on('pageerror', (error) =>
        problems.push(`pageerror: ${error.message}`)
      );
      page.on('console', (message) => {
        if (message.type() !== 'error') {
          return;
        }
        if (KNOWN_STORYBOOK_NOISE.some((isNoise) => isNoise(message))) {
          return;
        }
        problems.push(`console.error: ${message.text()}`);
      });

      await use();
      expect(problems, 'unexpected browser errors').toEqual([]);
    },
    { auto: true },
  ],

  hermeticImages: [
    async ({ page, baseURL }, use) => {
      const localOrigin = baseURL ? new URL(baseURL).origin : undefined;
      await page.route(
        (url) => url.origin !== localOrigin,
        (route) =>
          route.request().resourceType() === 'image'
            ? route.fulfill({
                status: 200,
                contentType: 'image/svg+xml',
                body: STUB_IMAGE_SVG,
              })
            : route.continue()
      );
      await use();
    },
    { auto: true },
  ],

  switchPage: async ({ page }, use) => use(new SwitchPage(page)),
  logoPage: async ({ page }, use) => use(new LogoPage(page)),
  navbarPage: async ({ page }, use) => use(new NavbarPage(page)),
  tablePage: async ({ page }, use) => use(new TablePage(page)),
});

export { expect };
