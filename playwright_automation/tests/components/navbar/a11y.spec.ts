import { runAxeOnStory } from '../../../fixtures/a11y.js';
import { test, tc } from '../../../fixtures/test.js';
import { MODUS_THEMES } from '../../../fixtures/themes.js';

test.describe('Navbar accessibility', () => {
  for (const theme of MODUS_THEMES) {
    test(
      `should pass axe on the default render in ${theme}`,
      tc(`navbar-a11y-${theme}`),
      async ({ navbarPage, page }, testInfo) => {
        await navbarPage.gotoDefault({ 'logo-name': 'trimble' }, theme);
        await runAxeOnStory(page, testInfo, {
          context: navbarPage.hostSelector,
          theme,
        });
      }
    );
  }
});
