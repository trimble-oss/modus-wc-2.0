import { runAxeOnStory } from '../../../fixtures/a11y.js';
import { expect, test } from '../../../fixtures/test.js';
import { MODERN_THEMES } from '../../../fixtures/themes.js';

test.describe('Logo accessibility', () => {
  for (const theme of MODERN_THEMES) {
    test(`should pass axe on full wordmark in ${theme}`, async ({
      logoPage,
      page,
    }, testInfo) => {
      await logoPage.gotoDefault({ emblem: false }, theme);
      await logoPage.setName('trimble');
      await logoPage.setEmblem(false);
      await runAxeOnStory(page, testInfo, { context: logoPage.hostSelector });
    });

    test(`should pass axe on emblem variant in ${theme}`, async ({
      logoPage,
      page,
    }, testInfo) => {
      await logoPage.gotoDefault({ emblem: true }, theme);
      await logoPage.setName('trimble');
      await logoPage.setEmblem(true);
      await runAxeOnStory(page, testInfo, { context: logoPage.hostSelector });
    });
  }

  test('should match ARIA snapshot for img role', async ({ logoPage }) => {
    await logoPage.gotoDefault({ emblem: true });
    await logoPage.setName('trimble');
    await logoPage.setAlt('Trimble');
    await expect(logoPage.logoRoot).toBeVisible();
    await expect(logoPage.logoRoot).toMatchAriaSnapshot(`
      - img "Trimble"
    `);
  });
});
