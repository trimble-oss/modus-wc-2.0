import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { AUTOMATION_ROOT, slugFromTag } from './paths.js';
import { PLAYWRIGHT_CLI } from './playwright-cli.js';

export interface IndexedTest {
  /** Spec file name, for example `props.spec.ts`. */
  file: string;
  title: string;
  /** Tags from `{ tag }` metadata, for example `@smoke`. */
  tags: string[];
  /** Scenario ids from `{ annotation: { type: 'tc', description } }`. */
  scenarioIds: string[];
  /** True for `test.skip` and `test.fixme`, such as plan stubs. */
  skipped: boolean;
}

interface JsonAnnotation {
  type: string;
  description?: string;
}

interface JsonSpec {
  title: string;
  file: string;
  tags?: string[];
  tests: Array<{
    annotations?: JsonAnnotation[];
    expectedStatus?: string;
  }>;
}

interface JsonSuite {
  specs?: JsonSpec[];
  suites?: JsonSuite[];
}

/** Annotation type that carries a scenario id. */
export const SCENARIO_ANNOTATION = 'tc';

let cache: Array<IndexedTest & { relPath: string }> | undefined;

function* walk(suite: JsonSuite): Generator<JsonSpec> {
  yield* suite.specs ?? [];
  for (const child of suite.suites ?? []) {
    yield* walk(child);
  }
}

/**
 * Asks Playwright for the tests it would run. This sees real titles, tags,
 * annotations and skips, so templated titles such as `in ${theme}` and
 * `test.describe` nesting are handled by the runner and not by a regex.
 * `--list` does not start the web server or run `globalSetup`.
 */
function loadAllTests(): Array<IndexedTest & { relPath: string }> {
  if (cache) {
    return cache;
  }

  let stdout: string;
  try {
    stdout = execFileSync(
      process.execPath,
      [
        PLAYWRIGHT_CLI,
        'test',
        '--list',
        '--reporter=json',
        // The performance specs live in their own project. Without it the
        // index would not see them, and the audit would report them missing.
        '--project=chromium',
        '--project=chromium-perf',
      ],
      {
        cwd: AUTOMATION_ROOT,
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'pipe'],
      }
    );
  } catch (error) {
    const stderr =
      error instanceof Error && 'stderr' in error ? String(error.stderr) : '';
    throw new Error(`playwright test --list failed.\n${stderr}`.trim());
  }

  const report = JSON.parse(stdout) as JsonSuite;
  cache = [...walk(report)].map((spec) => {
    const relPath = spec.file.split(path.sep).join('/');
    const test = spec.tests[0];
    return {
      relPath,
      file: path.posix.basename(relPath),
      title: spec.title,
      tags: spec.tags ?? [],
      scenarioIds: (test?.annotations ?? [])
        .filter((a) => a.type === SCENARIO_ANNOTATION && a.description)
        .map((a) => a.description as string),
      skipped: test?.expectedStatus === 'skipped',
    };
  });
  return cache;
}

export function indexTestsForTag(tag: string): IndexedTest[] {
  const folder = `/${slugFromTag(tag)}/`;
  return loadAllTests()
    .filter((t) => `/${t.relPath}`.includes(`/components${folder}`))
    .map(({ relPath: _relPath, ...test }) => test);
}

/** Case-insensitive, because plan ids are upper case and annotations are not. */
export function testMatchesScenario(
  test: IndexedTest,
  id: string,
  title?: string
): boolean {
  const wanted = id.toLowerCase();
  return (
    test.scenarioIds.some((s) => s.toLowerCase() === wanted) ||
    (title !== undefined && test.title === title)
  );
}
