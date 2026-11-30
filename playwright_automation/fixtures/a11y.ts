import AxeBuilder from '@axe-core/playwright';
import type { Page, TestInfo } from '@playwright/test';
import { expect } from '@playwright/test';

/** WCAG 2.0, 2.1 and 2.2 level A and AA rules. */
export const WCAG = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
];

export interface RunAxeOptions {
  /** CSS selector scoped as axe context (defaults to document). */
  context?: string;
  /** axe tags to include. Defaults to `WCAG`. */
  tags?: string[];
  /**
   * The theme the test asked for. When set, the run first checks that
   * Storybook applied it, so a mistyped id cannot pass in the wrong theme.
   */
  theme?: string;
}

/**
 * Runs axe, attaches the raw report to the test, and asserts there are no
 * violations. The attachment makes a failure debuggable from the HTML report.
 */
export async function runAxeOnStory(
  page: Page,
  testInfo: TestInfo,
  options: RunAxeOptions = {}
): Promise<void> {
  const { context, tags = WCAG, theme } = options;
  if (theme) {
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
  }
  let builder = new AxeBuilder({ page }).withTags(tags);
  if (context) {
    builder = builder.include(context);
  }
  const results = await builder.analyze();

  await testInfo.attach('axe.json', {
    body: JSON.stringify(results, null, 2),
    contentType: 'application/json',
  });
  expect(results.violations, formatViolations(results.violations)).toEqual([]);
}

function formatViolations(
  violations: Awaited<ReturnType<AxeBuilder['analyze']>>['violations']
): string {
  if (violations.length === 0) {
    return '';
  }
  return violations
    .map(
      (v) =>
        `${v.id}: ${v.description}\n${v.nodes.map((n) => n.html).join('\n')}`
    )
    .join('\n\n');
}
