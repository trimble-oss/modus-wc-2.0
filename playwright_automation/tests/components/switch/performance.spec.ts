import {
  expectWithinBudget,
  measureAndReportUpdate,
  notePerformance,
  setHostProperty,
  STORY_READY_BUDGET_MS,
  timeStoryReady,
} from '../../../assertions/performance.js';
import { expect, test } from '../../../fixtures/test.js';

test.describe('Switch performance', () => {
  test('should show the default story within the ready budget', async ({
    switchPage,
  }, testInfo) => {
    const ms = await timeStoryReady(() =>
      switchPage.gotoDefault({ value: true, disabled: false })
    );
    notePerformance(testInfo, 'switch story ready', ms);
    await expect(switchPage.switchInput).toBeChecked();
    expectWithinBudget(ms, STORY_READY_BUDGET_MS, 'switch story ready');
  });

  test('should apply a value change within the update budget', async ({
    page,
    switchPage,
  }, testInfo) => {
    await switchPage.gotoDefault({ value: true, disabled: false });
    await switchPage.setValue(true);

    await measureAndReportUpdate(
      switchPage.host,
      () => setHostProperty(page, switchPage.hostSelector, 'value', false),
      'switch value update',
      testInfo
    );

    await expect(switchPage.switchInput).not.toBeChecked();
  });
});
