import { expect, test } from '../../../fixtures/test.js';

test.describe('Table props', () => {
  test(
    'should apply density and hover classes to the table',
    { annotation: { type: 'tc', description: 'table-props' } },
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
});
