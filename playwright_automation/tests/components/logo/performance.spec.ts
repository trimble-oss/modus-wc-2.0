import {
  expectWithinBudget,
  measureAndReportUpdate,
  notePerformance,
  setHostProperty,
  STORY_READY_BUDGET_MS,
  timeStoryReady,
} from '../../../assertions/performance.js';
import { expect, test } from '../../../fixtures/test.js';

test.describe('Logo performance', () => {
  test('should show the default story within the ready budget', async ({
    logoPage,
  }, testInfo) => {
    const ms = await timeStoryReady(() =>
      logoPage.gotoDefault({ emblem: false })
    );
    notePerformance(testInfo, 'logo story ready', ms);
    await expect(logoPage.logoRoot).toBeVisible();
    expectWithinBudget(ms, STORY_READY_BUDGET_MS, 'logo story ready');
  });

  test('should apply a name change within the update budget', async ({
    logoPage,
    page,
  }, testInfo) => {
    await logoPage.gotoDefault({ emblem: false });
    await logoPage.setName('trimble');

    await measureAndReportUpdate(
      logoPage.host,
      () => setHostProperty(page, logoPage.hostSelector, 'name', 'connect'),
      'logo name update',
      testInfo
    );

    await expect(logoPage.logoRoot).toHaveAccessibleName(/connect/i);
  });

  test('should apply an emblem change within the update budget', async ({
    logoPage,
    page,
  }, testInfo) => {
    await logoPage.gotoDefault({ emblem: false });
    await logoPage.setEmblem(false);

    await measureAndReportUpdate(
      logoPage.host,
      () => setHostProperty(page, logoPage.hostSelector, 'emblem', true),
      'logo emblem update',
      testInfo
    );

    await expect(logoPage.logoRoot).toHaveClass(/logo-emblem/);
  });
});
