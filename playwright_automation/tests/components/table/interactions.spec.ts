import { expectHostEvent } from '../../../assertions/events.js';
import { expect, test } from '../../../fixtures/test.js';

/**
 * Each test drives the interaction and asserts the state that changed: the
 * sort order, the selected rows, the visible page, or the expanded rows.
 */
test.describe('Table interactions', () => {
  test(
    'should sort the rows and set aria-sort when a sortable header is pressed',
    { annotation: { type: 'tc', description: 'table-sorting' } },
    async ({ tablePage }) => {
      await tablePage.gotoStory({ storyId: tablePage.storyIds.sorting });
      const nameHeader = tablePage.sortHeader('Name');
      await expect(nameHeader).not.toHaveAttribute('aria-sort');
      await expect(tablePage.bodyRows.first()).toContainText('User 1');

      const ascending = await expectHostEvent(
        tablePage.host,
        'sortChange',
        () => nameHeader.click()
      );
      expect(ascending.detail).toMatchObject([{ desc: false }]);
      await expect(nameHeader).toHaveAttribute('aria-sort', 'ascending');

      const descending = await expectHostEvent(
        tablePage.host,
        'sortChange',
        () => nameHeader.click()
      );
      expect(descending.detail).toMatchObject([{ desc: true }]);
      await expect(nameHeader).toHaveAttribute('aria-sort', 'descending');
      // Descending puts the last user first, so the order really changed.
      await expect(tablePage.bodyRows.first()).toContainText('User 5');
    }
  );

  test(
    'should clear the sort when a sorted header is pressed a third time',
    { annotation: { type: 'tc', description: 'table-sorting' } },
    async ({ tablePage }) => {
      await tablePage.gotoStory({ storyId: tablePage.storyIds.sorting });
      const nameHeader = tablePage.sortHeader('Name');

      await nameHeader.click();
      await nameHeader.click();
      await nameHeader.click();

      await expect(nameHeader).not.toHaveAttribute('aria-sort');
      await expect(tablePage.bodyRows.first()).toContainText('User 1');
    }
  );

  test(
    'should select one row and mark select-all as partly checked when a row checkbox is checked',
    { annotation: { type: 'tc', description: 'table-selection' } },
    async ({ tablePage }) => {
      await tablePage.gotoStory({ storyId: tablePage.storyIds.rowSelection });
      await expect(tablePage.rowCheckboxes).toHaveCount(5);
      await expect(tablePage.selectAllCheckbox).not.toBeChecked();

      const selection = await expectHostEvent(
        tablePage.host,
        'rowSelectionChange',
        () => tablePage.rowCheckboxes.first().check()
      );

      await expect(tablePage.rowCheckboxes.first()).toBeChecked();
      await expect(tablePage.rowCheckboxes.nth(1)).not.toBeChecked();
      // Select-all shows the mixed state through the `indeterminate` property.
      await expect(tablePage.selectAllCheckbox).toHaveJSProperty(
        'indeterminate',
        true
      );
      expect(selection.detail).toMatchObject({
        selectedRowIds: expect.arrayContaining([expect.any(String)]),
      });
    }
  );

  test(
    'should check every row when select-all is checked and clear them when it is unchecked',
    { annotation: { type: 'tc', description: 'table-selection' } },
    async ({ tablePage }) => {
      await tablePage.gotoStory({ storyId: tablePage.storyIds.rowSelection });

      await tablePage.selectAllCheckbox.check();
      await expect(tablePage.selectAllCheckbox).toBeChecked();
      for (let i = 0; i < 5; i++) {
        await expect(tablePage.rowCheckboxes.nth(i)).toBeChecked();
      }

      await tablePage.selectAllCheckbox.uncheck();
      for (let i = 0; i < 5; i++) {
        await expect(tablePage.rowCheckboxes.nth(i)).not.toBeChecked();
      }
    }
  );

  test(
    'should show the next page of rows when the next page button is pressed',
    { annotation: { type: 'tc', description: 'table-pagination' } },
    async ({ tablePage }) => {
      await tablePage.gotoStory({ storyId: tablePage.storyIds.pagination });
      const previous = tablePage.pagination.getByRole('button', {
        name: 'Previous page',
      });
      await expect(tablePage.bodyRows).toHaveCount(5);
      await expect(tablePage.bodyRows.first()).toContainText('User 1');
      await expect(previous).toBeDisabled();

      const paged = await expectHostEvent(
        tablePage.host,
        'paginationChange',
        () =>
          tablePage.pagination
            .getByRole('button', { name: 'Next page' })
            .click()
      );

      expect(paged.detail).toMatchObject({ currentPage: 2 });
      await expect(tablePage.bodyRows.first()).toContainText('User 6');
      await expect(previous).toBeEnabled();
    }
  );

  test(
    'should reveal sub rows and relabel the control when a row is expanded',
    { annotation: { type: 'tc', description: 'table-expand' } },
    async ({ tablePage }) => {
      await tablePage.gotoStory({
        storyId: tablePage.storyIds.expandableSubrows,
      });
      const collapsedRows = await tablePage.bodyRows.count();
      await expect(tablePage.expandButtons.first()).toBeVisible();

      await tablePage.expandButtons.first().click();

      await expect
        .poll(() => tablePage.bodyRows.count())
        .toBeGreaterThan(collapsedRows);
      await expect(
        tablePage.host.getByRole('button', { name: 'Collapse row' })
      ).toHaveCount(1);

      await tablePage.host
        .getByRole('button', { name: 'Collapse row' })
        .click();
      await expect
        .poll(() => tablePage.bodyRows.count())
        .toBe(collapsedRows);
    }
  );
});
