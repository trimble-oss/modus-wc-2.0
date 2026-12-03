import {
  expectWithinBudget,
  measureAndReportUpdate,
  notePerformance,
  STORY_READY_BUDGET_MS,
  timeStoryReady,
} from '../../../assertions/performance.js';
import { expect, tc, test } from '../../../fixtures/test.js';

test.describe('Logo performance', () => {
  test(
    'should show the default story within the ready budget',
    tc('logo-performance-1'),
    async ({ logoPage }, testInfo) => {
      const ms = await timeStoryReady(() =>
        logoPage.gotoDefault({ emblem: false })
      );
      notePerformance(testInfo, 'logo story ready', ms);
      await expect(logoPage.logoRoot).toBeVisible();
      expectWithinBudget(ms, STORY_READY_BUDGET_MS, 'logo story ready');
    }
  );

  test(
    'should apply a name change within the update budget',
    tc('logo-performance-2'),
    async ({ logoPage }, testInfo) => {
      await logoPage.gotoDefault({ emblem: false });
      await logoPage.setName('trimble');

      await measureAndReportUpdate(
        logoPage.host,
        'name',
        'connect',
        'logo name update',
        testInfo
      );

      await expect(logoPage.logoRoot).toHaveAccessibleName(/connect/i);
    }
  );

  test(
    'should apply an emblem change within the update budget',
    tc('logo-performance-3'),
    async ({ logoPage }, testInfo) => {
      await logoPage.gotoDefault({ emblem: false });
      await logoPage.setEmblem(false);

      await measureAndReportUpdate(
        logoPage.host,
        'emblem',
        true,
        'logo emblem update',
        testInfo
      );

      await expect(logoPage.logoRoot).toHaveClass(/logo-emblem/);
    }
  );
});
