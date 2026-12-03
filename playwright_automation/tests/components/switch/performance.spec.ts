import {
  expectWithinBudget,
  measureAndReportUpdate,
  notePerformance,
  STORY_READY_BUDGET_MS,
  timeStoryReady,
} from '../../../assertions/performance.js';
import { expect, tc, test } from '../../../fixtures/test.js';

test.describe('Switch performance', () => {
  test(
    'should show the default story within the ready budget',
    tc('switch-performance-1'),
    async ({ switchPage }, testInfo) => {
      const ms = await timeStoryReady(() =>
        switchPage.gotoDefault({ value: true, disabled: false })
      );
      notePerformance(testInfo, 'switch story ready', ms);
      await expect(switchPage.switchInput).toBeChecked();
      expectWithinBudget(ms, STORY_READY_BUDGET_MS, 'switch story ready');
    }
  );

  test(
    'should apply a value change within the update budget',
    tc('switch-performance-2'),
    async ({ switchPage }, testInfo) => {
      await switchPage.gotoDefault({ value: true, disabled: false });
      await switchPage.setValue(true);

      await measureAndReportUpdate(
        switchPage.host,
        'value',
        false,
        'switch value update',
        testInfo
      );

      await expect(switchPage.switchInput).not.toBeChecked();
    }
  );
});
