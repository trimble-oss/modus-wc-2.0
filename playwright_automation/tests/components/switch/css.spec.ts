import {
  expectBorderRadiusMatchesHostToken,
  expectCssToken,
  readDeclaredCssToken,
} from '../../../assertions/css-token.js';
import { expect, tc, test } from '../../../fixtures/test.js';
import { MODUS_THEMES } from '../../../fixtures/themes.js';

/**
 * The switch sets `--rounded-badge` on its own host, which overrides the theme
 * value (`0.25rem` or `2px`) with a full pill radius. The expected value is
 * read from that rule at run time, so the spec does not repeat the number. It
 * checks that the rule is what reaches the host in every theme: a theme that
 * started to win over the component rule would fail it.
 */
const TOKEN = '--rounded-badge';

test.describe('Switch CSS tokens across themes', () => {
  for (const theme of MODUS_THEMES) {
    test(
      `should resolve --rounded-badge on host and apply to toggle for ${theme}`,
      tc(`switch-css-${theme}`),
      async ({ page, switchPage }) => {
      await switchPage.gotoDefault({ value: true }, theme);
      const declared = await readDeclaredCssToken(
        page,
        switchPage.hostSelector,
        TOKEN
      );
      await expectCssToken(page, switchPage.hostSelector, TOKEN, declared);
      await expectBorderRadiusMatchesHostToken(
        page,
        switchPage.switchInput,
        switchPage.hostSelector,
        TOKEN
      );
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    });
  }

  test(
    'should not read --rounded-badge from document root',
    tc('switch-css-1'),
    async ({ page, switchPage }) => {
    await switchPage.gotoDefault({ value: true });
    const declared = await readDeclaredCssToken(
      page,
      switchPage.hostSelector,
      TOKEN
    );
    const rootValue = await page.evaluate(
      (name) =>
        getComputedStyle(document.documentElement)
          .getPropertyValue(name)
          .trim(),
      TOKEN
    );
    await expectCssToken(page, switchPage.hostSelector, TOKEN, declared);
    // The theme's own value differs, so the component rule is what applies.
    expect(rootValue).not.toBe(declared);
  });
});
