import {
  expect,
  type Locator,
  type Page,
  type TestInfo,
} from '@playwright/test';

/** Wall-clock budget for opening a story and seeing the host. */
export const STORY_READY_BUDGET_MS = Number(
  process.env.PLAYWRIGHT_STORY_BUDGET_MS ?? 8_000
);

/**
 * Default budget from triggering an update until the browser has painted it.
 * A Logo emblem swap measured about 520ms locally, so 1000ms still fails a
 * stalled update.
 */
export const UPDATE_BUDGET_MS = Number(
  process.env.PLAYWRIGHT_UPDATE_BUDGET_MS ?? 1_000
);

export function notePerformance(
  testInfo: TestInfo,
  label: string,
  ms: number
): void {
  testInfo.annotations.push({
    type: 'Performance',
    description: `${label}: ${Math.round(ms)}ms`,
  });
}

export function expectWithinBudget(
  ms: number,
  budgetMs: number,
  label: string
): void {
  expect(
    Math.round(ms),
    `${label} took ${Math.round(ms)}ms; budget is ${budgetMs}ms`
  ).toBeLessThanOrEqual(budgetMs);
}

export async function timeStoryReady(
  open: () => Promise<void>
): Promise<number> {
  const start = performance.now();
  await open();
  return performance.now() - start;
}

export async function setHostProperty(
  page: Page,
  hostSelector: string,
  prop: string,
  value: string | number | boolean
): Promise<void> {
  await page.evaluate(
    ({ selector, name, next }) => {
      const host = document.querySelector(selector) as
        | (HTMLElement & Record<string, unknown>)
        | null;
      if (!host) {
        throw new Error(`Host not found: ${selector}`);
      }
      host[name] = next;
    },
    { selector: hostSelector, name: prop, next: value }
  );
}

/**
 * Times an update from the moment `action` starts until the browser has
 * painted the result, and reports it through Playwright.
 *
 * The end of the interval is a double `requestAnimationFrame` inside the
 * browser: the first frame callback runs before the next paint and the second
 * runs after it. Waiting for both means the update is on screen, without a
 * locator poll adding its own delay to the measurement.
 *
 * The result is added to the test as a `Performance` annotation and a
 * `performance.json` attachment, and the budget is asserted.
 *
 * @returns the elapsed time in milliseconds
 */
export async function measureAndReportUpdate(
  host: Locator,
  action: () => Promise<void>,
  operation: string,
  testInfo: TestInfo,
  budgetMs = UPDATE_BUDGET_MS
): Promise<number> {
  const start = performance.now();
  await action();
  await host.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      })
  );
  const elapsedMs = performance.now() - start;
  const passed = elapsedMs <= budgetMs;

  testInfo.annotations.push({
    type: 'Performance',
    description: `${operation}: ${Math.round(elapsedMs)}ms (budget ${budgetMs}ms)`,
  });
  await testInfo.attach('performance.json', {
    body: JSON.stringify(
      {
        test: testInfo.titlePath.join(' > '),
        operation,
        elapsedMs: Math.round(elapsedMs),
        budgetMs,
        passed,
      },
      null,
      2
    ),
    contentType: 'application/json',
  });

  expectWithinBudget(elapsedMs, budgetMs, operation);
  return elapsedMs;
}
