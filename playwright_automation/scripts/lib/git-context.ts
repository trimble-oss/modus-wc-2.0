import { execFileSync } from 'node:child_process';

/**
 * Runs a program with an argument array. There is no shell, so a value from
 * the environment cannot be interpreted as extra commands.
 */
function run(file: string, args: string[]): string {
  return execFileSync(file, args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim();
}

/** Returns the PR number from the environment, or undefined if unset or invalid. */
function prNumberFromEnv(): string | undefined {
  const pr = process.env.PR_NUMBER;
  if (!pr) {
    return undefined;
  }
  if (!/^\d+$/.test(pr)) {
    console.warn(`Ignoring PR_NUMBER "${pr}": expected digits only.`);
    return undefined;
  }
  return pr;
}

/** Validates a git ref before it is passed to `git diff`. */
function safeRef(ref: string): string {
  if (!/^[\w./~^-]+$/.test(ref)) {
    throw new Error(`Unsafe git ref: "${ref}"`);
  }
  return ref;
}

export function loadChangedFilePaths(): string[] {
  const pr = prNumberFromEnv();
  if (pr) {
    try {
      return run('gh', ['pr', 'diff', pr, '--name-only'])
        .split(/\r?\n/)
        .filter(Boolean);
    } catch (error) {
      console.warn(
        `gh pr diff ${pr} failed, falling back to git diff: ${errorText(error)}`
      );
    }
  }

  const paths = new Set<string>();
  const collect = (args: string[]) => {
    try {
      for (const line of run('git', args).split(/\r?\n/)) {
        if (line) {
          paths.add(line);
        }
      }
    } catch (error) {
      console.warn(`git ${args.join(' ')} failed: ${errorText(error)}`);
    }
  };

  const base = safeRef(process.env.BASE_SHA ?? 'origin/main');
  collect(['diff', '--name-only', `${base}...HEAD`]);
  collect(['diff', '--name-only']);
  collect(['diff', '--name-only', '--cached']);

  return [...paths];
}

/**
 * Files that can change how any component renders or how any spec behaves. A
 * diff that touches one of them cannot be scoped to the components under
 * `src/components/modus-wc-*`, so the whole suite runs.
 *
 * - `src/components/*.ts` is the code every component imports (`utils`,
 *   `types`, `constants`, `base-component`, `svg-id-prefix`). Unit specs next
 *   to them (`*.spec.ts`) do not count.
 * - `src/styles/` holds the theme variables and global CSS, and
 *   `src/providers/` the theme and shadow-DOM providers.
 * - `src/icons/` and `src/svg-assets/` feed the icon and logo components.
 * - `.storybook/` and `stencil.config.ts` change how the stories are built.
 * - The root and package manifests change the dependency versions.
 * - The shared test code: fixtures, assertions, the base page object, the
 *   config, and global setup.
 *
 * `src/components.d.ts` is left out on purpose. It is regenerated whenever any
 * component prop changes, so it would force a full run on almost every PR.
 */
export const SHARED_PATH_PATTERNS: readonly RegExp[] = [
  /^src\/components\/(base-component|constants|svg-id-prefix|types|utils)\.ts$/,
  /^src\/styles\//,
  /^src\/providers\//,
  /^src\/icons\//,
  /^src\/svg-assets\//,
  /^\.storybook\//,
  /^stencil\.config\.ts$/,
  /^package(-lock)?\.json$/,
  /^playwright_automation\/(fixtures|assertions)\//,
  /^playwright_automation\/pages\/base\.page\.ts$/,
  /^playwright_automation\/(playwright\.config|global-setup)\.ts$/,
  /^playwright_automation\/package(-lock)?\.json$/,
];

/** The changed paths that match `SHARED_PATH_PATTERNS`, with `/` separators. */
export function sharedPathsTouched(paths: string[]): string[] {
  return paths
    .map((filePath) => filePath.replace(/\\/g, '/'))
    .filter((filePath) =>
      SHARED_PATH_PATTERNS.some((pattern) => pattern.test(filePath))
    );
}

/** True when the diff touches shared code, so the full suite must run. */
export function needsFullRun(paths: string[]): boolean {
  return sharedPathsTouched(paths).length > 0;
}

const COMPONENT_FILE = /^src\/components\/modus-wc-[a-z0-9-]+\//;

/**
 * Paths that do not decide a component and do not change the rendered library.
 * A unit spec, a snapshot, generated types, markdown, or a test file next to
 * one component stays with that component's scope.
 */
const SCOPED_OR_IGNORED: readonly RegExp[] = [
  /^src\/components\.d\.ts$/,
  /(?:^|\/)__snapshots__\//,
  /\.md$/i,
  /\.spec\.tsx?$/,
  /^playwright_automation\/(tests|pages|specs)\//,
];

/**
 * Changed files that are not a component, not shared, and not in
 * `SCOPED_OR_IGNORED`. One of these beside a component change would hide its
 * effect from every other suite, so the full suite runs.
 */
export function unscopedPaths(paths: string[]): string[] {
  return paths
    .map((filePath) => filePath.replace(/\\/g, '/'))
    .filter((filePath) => {
      if (SCOPED_OR_IGNORED.some((pattern) => pattern.test(filePath))) {
        return false;
      }
      if (COMPONENT_FILE.test(filePath)) {
        return false;
      }
      if (SHARED_PATH_PATTERNS.some((pattern) => pattern.test(filePath))) {
        return false;
      }
      return true;
    });
}

function errorText(error: unknown): string {
  if (error instanceof Error && 'stderr' in error && error.stderr) {
    return String(error.stderr).trim();
  }
  return error instanceof Error ? error.message : String(error);
}

export interface PrContext {
  number?: string;
  title?: string;
  body?: string;
  url?: string;
  comments: string[];
}

export function loadPrContext(): PrContext {
  const pr = prNumberFromEnv();
  if (!pr) {
    return { comments: [] };
  }

  try {
    const json = run('gh', [
      'pr',
      'view',
      pr,
      '--json',
      'title,body,url,comments',
      '--jq',
      '{title,body,url,comments:[.comments[].body]}',
    ]);
    const parsed = JSON.parse(json) as {
      title: string;
      body: string;
      url: string;
      comments: string[];
    };
    return {
      number: pr,
      title: parsed.title,
      body: parsed.body,
      url: parsed.url,
      comments: parsed.comments ?? [],
    };
  } catch (error) {
    console.warn(`gh pr view ${pr} failed: ${errorText(error)}`);
    return { number: pr, comments: [] };
  }
}

/**
 * Finds the issue a PR closes. Only closing keywords count (`closes #12`,
 * `fixes: https://github.com/o/r/issues/12`). A bare `#12` is too weak,
 * because it matches PR numbers, quoted logs and unrelated references.
 * The PR's own number is skipped.
 */
export function parseLinkedIssueNumber(
  text: string,
  prNumber?: string
): number | null {
  const closing =
    /\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\b:?\s+(?:#|https?:\/\/github\.com\/[\w.-]+\/[\w.-]+\/issues\/)(\d+)/gi;
  for (const match of text.matchAll(closing)) {
    if (match[1] !== prNumber) {
      return Number.parseInt(match[1], 10);
    }
  }
  return null;
}

export function loadIssueBody(issueNumber: number): string {
  try {
    return run('gh', [
      'issue',
      'view',
      String(issueNumber),
      '--json',
      'body',
      '-q',
      '.body',
    ]);
  } catch (error) {
    console.warn(`gh issue view ${issueNumber} failed: ${errorText(error)}`);
    return '';
  }
}
