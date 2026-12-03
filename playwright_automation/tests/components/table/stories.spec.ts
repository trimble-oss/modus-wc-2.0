import { expect, tc, test } from '../../../fixtures/test.js';

test.describe('Table stories', () => {
  test(
    'should cover default stories for table',
    tc('table-stories-1'),
    async ({ tablePage }) => {
      await tablePage.gotoDefault();
      await expect(tablePage.host).toBeAttached();
      await expect(tablePage.tableRoot).toBeVisible();
      await expect(tablePage.headerCells).not.toHaveCount(0);
      await expect(tablePage.bodyRows).not.toHaveCount(0);
    }
  );
});
