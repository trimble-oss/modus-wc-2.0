import {
  expectBorderRadiusMatchesHostToken,
  expectCssToken,
} from '../../../assertions/css-token.js';
import { expect, test } from '../../../fixtures/test.js';
import { MODUS_THEMES } from '../../../fixtures/themes.js';

/**
 * `--rounded-badge` is the full pill radius. All six themes in `MODUS_THEMES`
 * define it as 32px, so a different value on the host means a theme or the
 * token lookup changed.
 */
const ROUNDED_BADGE_RADIUS = '32px';

test.describe('Switch CSS tokens across themes', () => {
  for (const theme of MODUS_THEMES) {
    test(`should resolve --rounded-badge on host and apply to toggle for ${theme}`, async ({
      page,
      switchPage,
    }) => {
      await switchPage.gotoDefault({ value: true }, theme);
      await expectCssToken(
        page,
        switchPage.hostSelector,
        '--rounded-badge',
        ROUNDED_BADGE_RADIUS
      );
      await expectBorderRadiusMatchesHostToken(
        page,
        switchPage.switchInput,
        switchPage.hostSelector,
        '--rounded-badge'
      );
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    });
  }

  test('should not read --rounded-badge from document root', async ({
    page,
    switchPage,
  }) => {
    await switchPage.gotoDefault({ value: true });
    const rootValue = await page.evaluate(() =>
      getComputedStyle(document.documentElement)
        .getPropertyValue('--rounded-badge')
        .trim()
    );
    await expectCssToken(
      page,
      switchPage.hostSelector,
      '--rounded-badge',
      ROUNDED_BADGE_RADIUS
    );
    expect(rootValue).not.toBe(ROUNDED_BADGE_RADIUS);
  });
});
