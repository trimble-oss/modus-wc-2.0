import ts from 'typescript';

type Range = [start: number, end: number];

const TEST_MODIFIERS = new Set(['only', 'skip', 'fixme', 'fail', 'slow']);

/**
 * Classifies a call as a Playwright `test(...)` / `test.skip(...)` case or a
 * `test.describe(...)` group. Anything else returns null.
 */
function callKind(call: ts.CallExpression): 'test' | 'describe' | null {
  const chain: string[] = [];
  let current: ts.Expression = call.expression;
  while (ts.isPropertyAccessExpression(current)) {
    chain.unshift(current.name.text);
    current = current.expression;
  }
  if (!ts.isIdentifier(current) || current.text !== 'test') {
    return null;
  }
  if (chain.length === 0) {
    return 'test';
  }
  if (chain[0] === 'describe') {
    return 'describe';
  }
  return chain.length === 1 && TEST_MODIFIERS.has(chain[0]) ? 'test' : null;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * True when the id appears in the call's title or options argument. The test
 * body is skipped on purpose, so an id mentioned inside another test's code
 * cannot cause a removal.
 */
function callMentionsId(call: ts.CallExpression, id: RegExp): boolean {
  return call.arguments.some(
    (arg) =>
      !ts.isArrowFunction(arg) &&
      !ts.isFunctionExpression(arg) &&
      id.test(arg.getText())
  );
}

function describeBody(call: ts.CallExpression): ts.Block | undefined {
  const callback = call.arguments.at(-1);
  if (
    callback &&
    (ts.isArrowFunction(callback) || ts.isFunctionExpression(callback)) &&
    ts.isBlock(callback.body)
  ) {
    return callback.body;
  }
  return undefined;
}

/**
 * Collects the ranges to delete. Returns true when every statement in the
 * list was removed, which lets the caller drop a group that became empty.
 */
function collect(
  statements: readonly ts.Statement[],
  id: RegExp,
  ranges: Range[]
): boolean {
  let allRemoved = true;
  for (const stmt of statements) {
    const call =
      ts.isExpressionStatement(stmt) && ts.isCallExpression(stmt.expression)
        ? stmt.expression
        : undefined;
    const kind = call ? callKind(call) : null;
    // getFullStart() includes leading trivia, so a comment written for the
    // removed test goes with it.
    const range: Range = [stmt.getFullStart(), stmt.getEnd()];

    if (call && kind === 'test' && callMentionsId(call, id)) {
      ranges.push(range);
      continue;
    }

    // Not a matching test. It only counts as removed when it is a describe
    // whose contents were all removed.
    let removedThisOne = false;
    const body = call && kind === 'describe' ? describeBody(call) : undefined;
    if (body) {
      const inner: Range[] = [];
      const innerAllRemoved = collect(body.statements, id, inner);
      if (inner.length > 0 && innerAllRemoved) {
        ranges.push(range);
        removedThisOne = true;
      } else {
        ranges.push(...inner);
      }
    }
    allRemoved = allRemoved && removedThisOne;
  }
  return allRemoved;
}

/**
 * Removes every Playwright test whose title or options mention `scenarioId`.
 * A `test.describe` that ends up empty is removed with them. Uses the
 * TypeScript parser, so nested braces and template titles are safe.
 */
export function removeTestsById(
  source: string,
  scenarioId: string
): { text: string; removed: number } {
  const file = ts.createSourceFile(
    'spec.ts',
    source,
    ts.ScriptTarget.Latest,
    true
  );
  const id = new RegExp(
    `(?<![A-Za-z0-9_-])${escapeRegExp(scenarioId)}(?![A-Za-z0-9_-])`,
    'i'
  );

  const ranges: Range[] = [];
  collect(file.statements, id, ranges);

  let text = source;
  for (const [start, end] of ranges.sort((a, b) => b[0] - a[0])) {
    text = text.slice(0, start) + text.slice(end);
  }
  return { text, removed: ranges.length };
}
