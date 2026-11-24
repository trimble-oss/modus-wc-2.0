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
