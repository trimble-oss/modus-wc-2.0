import { expect, tc, test } from '../../../fixtures/test.js';

test.describe('Table props', () => {
  test(
    'should apply density and hover classes to the table',
    tc('table-props-1'),
    async ({ tablePage }) => {
      await tablePage.gotoDefault({ hover: true });
      await tablePage.setHover(true);
      await tablePage.setDensity('compact');

      // The classes are the behavior under test, so these are class assertions.
      await expect(tablePage.tableRoot).toHaveClass(
        /modus-wc-table-density-compact/
      );
      await expect(tablePage.tableRoot).toHaveClass(/modus-wc-table-hover/);
    }
  );

  test(
    'should add and remove the select-all and row checkboxes when selectable changes',
    tc('table-props-2'),
    async ({ tablePage }) => {
      await tablePage.gotoDefault();
      await expect(tablePage.selectAllCheckbox).toHaveCount(0);
      await expect(tablePage.rowCheckboxes).toHaveCount(0);

      await tablePage.setSelectable('multi');
      await expect(tablePage.selectAllCheckbox).toBeVisible();
      await expect(tablePage.rowCheckboxes).not.toHaveCount(0);

      await tablePage.setSelectable('none');
      await expect(tablePage.selectAllCheckbox).toHaveCount(0);
      await expect(tablePage.rowCheckboxes).toHaveCount(0);
    }
  );

  test(
    'should render a selection column without select-all when selectable is single',
    tc('table-props-3'),
    async ({ tablePage }) => {
      await tablePage.gotoDefault();
      await tablePage.setSelectable('single');

      await expect(tablePage.rowCheckboxes).not.toHaveCount(0);
      await expect(tablePage.selectAllCheckbox).toHaveCount(0);
    }
  );

  test(
    'should apply hover through Storybook controls',
    tc('table-props-4'),
    async ({ tablePage }) => {
      await tablePage.gotoDefault();
      await tablePage.setHover(false);
      await tablePage.setPropViaControls('hover', true);
      await expect(tablePage.tableRoot).toHaveClass(/modus-wc-table-hover/);
    }
  );
});
