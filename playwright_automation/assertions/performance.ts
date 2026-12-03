import { expect, type Locator, type TestInfo } from '@playwright/test';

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

/**
 * Times opening a story from the test process. The interval includes
 * navigation, so it is a hang check, not a paint time. Update timing uses
 * `measureAndReportUpdate`, which stays inside the page.
 */
export async function timeStoryReady(
  open: () => Promise<void>
): Promise<number> {
  const start = performance.now();
  await open();
  return performance.now() - start;
}

/**
 * Times a property write inside the page, from the assignment until two
 * animation frames later, and reports it through Playwright.
 *
 * Both timestamps use the page's `performance.now()`, so the number does not
 * include the Playwright round-trip. The result is a `Performance` annotation
 * and a `performance.json` attachment, and the budget is asserted.
 *
 * @returns the elapsed time in milliseconds
 */
export async function measureAndReportUpdate(
  host: Locator,
  prop: string,
  value: string | number | boolean,
  operation: string,
  testInfo: TestInfo,
  budgetMs = UPDATE_BUDGET_MS
): Promise<number> {
  const elapsedMs = await host.evaluate(
    (el, { name, next }) =>
      new Promise<number>((resolve) => {
        const start = performance.now();
        (el as unknown as Record<string, unknown>)[name] = next;
        requestAnimationFrame(() =>
          requestAnimationFrame(() => resolve(performance.now() - start))
        );
      }),
    { name: prop, next: value }
  );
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
