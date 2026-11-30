import { runAxeOnStory } from '../../../fixtures/a11y.js';
import { expect, test } from '../../../fixtures/test.js';
import { MODUS_THEMES } from '../../../fixtures/themes.js';

test.describe('Table accessibility', () => {
  for (const theme of MODUS_THEMES) {
    test(
      `should pass axe on the default render in ${theme}`,
      { annotation: { type: 'tc', description: 'table-a11y' } },
      async ({ tablePage, page }, testInfo) => {
        await tablePage.gotoDefault({}, theme);
        await runAxeOnStory(page, testInfo, {
          context: tablePage.hostSelector,
          theme,
        });
      }
    );
  }

  test(
    'should pass axe after a column is sorted',
    { annotation: { type: 'tc', description: 'table-a11y' } },
    async ({ tablePage, page }, testInfo) => {
      // A sortable header gets role="button", which replaces its columnheader
      // role. Once it is sorted it also carries aria-sort, which is not allowed
      // on a button, so axe reports aria-allowed-attr. Remove this line when
      // the table keeps the columnheader role on sortable headers.
      test.fail(
        true,
        'Sorted header has aria-sort on role="button" (axe aria-allowed-attr)'
      );

      await tablePage.gotoStory({ storyId: tablePage.storyIds.sorting });
      await tablePage.sortHeader('Name').click();
      await expect(tablePage.sortHeader('Name')).toHaveAttribute(
        'aria-sort',
        'ascending'
      );
      await runAxeOnStory(page, testInfo, { context: tablePage.hostSelector });
    }
  );
});
