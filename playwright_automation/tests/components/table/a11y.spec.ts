import { runAxeOnStory } from '../../../fixtures/a11y.js';
import { test } from '../../../fixtures/test.js';
import { MODERN_THEMES } from '../../../fixtures/themes.js';

test.describe('Table accessibility', () => {
  for (const theme of MODERN_THEMES) {
    test(
      `should pass axe on the default render in ${theme}`,
      { annotation: { type: 'tc', description: 'table-a11y' } },
      async ({ tablePage, page }, testInfo) => {
        await tablePage.gotoDefault({}, theme);
        await runAxeOnStory(page, testInfo, {
          context: tablePage.hostSelector,
        });
      }
    );
  }
});
