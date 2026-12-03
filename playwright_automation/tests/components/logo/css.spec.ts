import { expectColorMatchesTokenOrRgbOklch } from '../../../assertions/css-token.js';
import { expect, tc, test } from '../../../fixtures/test.js';
import { MODUS_THEMES } from '../../../fixtures/themes.js';

test.describe('Logo CSS tokens across themes', () => {
  for (const theme of MODUS_THEMES) {
    test(
      `should resolve logo fill tokens on host for ${theme}`,
      tc(`logo-css-${theme}`),
      async ({ logoPage, page }) => {
      await logoPage.gotoDefault({ emblem: true }, theme);
      await logoPage.setName('trimble');
      await logoPage.setEmblem(true);
      // Every accent path takes the same fill token, so the first one stands
      // for all of them. This is a token check, so a class locator is right.
      const accent = logoPage.host.locator('svg .logo-accent').first();
      await expect(accent).toBeAttached();
      await expectColorMatchesTokenOrRgbOklch(
        page,
        accent,
        logoPage.hostSelector,
        '--modus-wc-color-primary'
      );
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    });
  }
});
