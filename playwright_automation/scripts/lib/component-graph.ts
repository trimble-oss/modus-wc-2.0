import fs from 'node:fs';
import { GRAPH_PATH } from './paths.js';

export interface GraphEdge {
  source: string;
  target: string;
  type: string;
}

export interface ComponentGraph {
  edges?: GraphEdge[];
  reverseImpact?: Record<string, string[]>;
}

export function loadGraph(): ComponentGraph {
  const raw = fs.readFileSync(GRAPH_PATH, 'utf8');
  return JSON.parse(raw) as ComponentGraph;
}

const TAG_FROM_PATH =
  /src\/components\/(modus-wc-[a-z0-9-]+)\//;

export function tagsFromDiffPaths(paths: string[]): string[] {
  const tags = new Set<string>();
  for (const filePath of paths) {
    const match = TAG_FROM_PATH.exec(filePath.replace(/\\/g, '/'));
    if (match) {
      tags.add(match[1]);
    }
  }
  return [...tags].sort();
}

export interface MissingTestSplit {
  /** Changed component source or stories, and no Playwright test folder. */
  blocking: string[];
  /** No test folder, but the component's own source was not changed. */
  warning: string[];
}

/**
 * Splits tags that have no test folder into those a PR must not leave that
 * way and those that only deserve a warning.
 *
 * A tag blocks when the diff changes its component (`*.tsx`, not a unit
 * `*.spec.tsx`) or its stories (`*.stories.ts`): behavior or documented usage
 * changed and nothing in Playwright covers it. A tag listed only because the
 * graph pulled it in as a parent or a child has no such change, so it warns.
 */
export function splitMissingTests(
  changedPaths: string[],
  missingTags: string[]
): MissingTestSplit {
  const normalized = changedPaths.map((p) => p.replace(/\\/g, '/'));
  const split: MissingTestSplit = { blocking: [], warning: [] };

  for (const tag of missingTags) {
    const prefix = `src/components/${tag}/`;
    const changesBehavior = normalized.some(
      (p) =>
        p.startsWith(prefix) &&
        ((p.endsWith('.tsx') && !p.endsWith('.spec.tsx')) ||
          p.endsWith('.stories.ts'))
    );
    (changesBehavior ? split.blocking : split.warning).push(tag);
  }
  return split;
}

export function composeChildren(graph: ComponentGraph, tag: string): string[] {
  const edges = graph.edges ?? [];
  const children = new Set<string>();
  for (const edge of edges) {
    if (
      edge.source === tag &&
      (edge.type === 'composes' || edge.type === 'slot' || edge.type === 'hosts')
    ) {
      children.add(edge.target);
    }
  }
  return [...children].sort();
}

export function parentDependents(
  graph: ComponentGraph,
  tag: string
): string[] {
  return [...(graph.reverseImpact?.[tag] ?? [])].sort();
}

export interface ResolvedScope {
  changedTags: string[];
  parentTags: string[];
  composeChildTags: string[];
  /** Tags to run Playwright folders for (slugs derived separately). */
  runTags: string[];
}

export function resolveScope(
  changedTags: string[],
  options: { includeParents?: boolean; parentCap?: number } = {}
): ResolvedScope {
  const graph = loadGraph();
  const parentCap = options.parentCap ?? 3;
  const parentSet = new Set<string>();
  const childSet = new Set<string>();

  for (const tag of changedTags) {
    for (const child of composeChildren(graph, tag)) {
      childSet.add(child);
    }
    if (options.includeParents) {
      for (const parent of parentDependents(graph, tag)) {
        parentSet.add(parent);
      }
    }
  }

  const parentTags = [...parentSet].sort().slice(0, parentCap);
  const composeChildTags = [...childSet].sort();
  const runSet = new Set<string>(changedTags);
  if (options.includeParents) {
    for (const p of parentTags) {
      runSet.add(p);
    }
  }

  return {
    changedTags,
    parentTags,
    composeChildTags,
    runTags: [...runSet].sort(),
  };
}
