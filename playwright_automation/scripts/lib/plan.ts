import type { SheetRow } from './master-sheet.js';
import { testMatchesScenario, type IndexedTest } from './spec-index.js';

export type PlanAction = 'keep' | 'add' | 'remove' | 'manual';

export interface PlanScenario {
  id: string;
  action: PlanAction;
  automate: boolean;
  title: string;
  source: string;
}

export interface SheetPlan {
  scenarios: PlanScenario[];
  /** Reasons the plan cannot be trusted. Any entry sets the status to NEED CLARIFICATION. */
  conflicts: string[];
}

/**
 * When more than this share of the tests on disk would be removed because the
 * sheet does not list them, the sheet is more likely to be out of step with the
 * tests than the tests are to be obsolete. The plan asks instead of deleting.
 */
const MAX_REMOVED_SHARE = 0.5;

const idKey = (id: string): string => id.trim().toLowerCase();

function describeRows(rows: SheetRow[]): string {
  return rows.map((row) => `row ${row.rowNumber}`).join(', ');
}

/** Ids on a test, lower case, in the order the annotations list them. */
function idsOf(test: IndexedTest): string[] {
  return test.scenarioIds.map(idKey).filter(Boolean);
}

/**
 * Plans a component from its master-sheet rows and the tests already on disk.
 *
 * - `add`: the sheet wants a test that does not exist, or only exists as a
 *   skipped stub.
 * - `keep`: a test with that id (or title) is already implemented.
 * - `manual`: the sheet says not to automate it, or the row is in conflict.
 * - `remove`: the sheet marks the case obsolete, or a test carries an id the
 *   sheet no longer lists.
 *
 * Conflicts are returned in `conflicts` and the rows involved stay `manual`, so
 * nothing is added or deleted on a guess.
 */
export function planFromSheet(
  rows: SheetRow[],
  existing: IndexedTest[]
): SheetPlan {
  const conflicts: string[] = [];
  const scenarios: PlanScenario[] = [];
  const implemented = existing.filter((test) => !test.skipped);

  // Rows with no id cannot be matched to any test.
  const identified: SheetRow[] = [];
  for (const row of rows) {
    if (idKey(row.scenarioId) === '') {
      conflicts.push(
        `Row ${row.rowNumber} ("${row.title}") has no id, so it cannot be matched to a test.`
      );
      scenarios.push({
        id: `ROW-${row.rowNumber}`,
        action: 'manual',
        automate: false,
        title: row.title,
        source: 'master-sheet (no id)',
      });
    } else {
      identified.push(row);
    }
  }

  // The same id on several rows is fine when the rows agree. When they differ
  // (title, automate flag, or obsolete flag) the sheet contradicts itself.
  const byId = new Map<string, SheetRow[]>();
  for (const row of identified) {
    const key = idKey(row.scenarioId);
    byId.set(key, [...(byId.get(key) ?? []), row]);
  }
  const conflicted = new Set<string>();
  for (const [key, group] of byId) {
    const [first] = group;
    const disagree = group.some(
      (row) =>
        row.title !== first.title ||
        row.automate !== first.automate ||
        row.obsolete !== first.obsolete
    );
    if (disagree) {
      conflicted.add(key);
      conflicts.push(
        `Id ${first.scenarioId} is on ${describeRows(group)} with different titles or flags.`
      );
    }
  }

  const sheetIds = new Set(byId.keys());
  const planned = new Set<string>();
  for (const row of identified) {
    const key = idKey(row.scenarioId);
    if (planned.has(key)) {
      continue;
    }
    planned.add(key);

    if (conflicted.has(key)) {
      scenarios.push({
        id: row.scenarioId,
        action: 'manual',
        automate: false,
        title: row.title,
        source: 'master-sheet (conflict)',
      });
      continue;
    }

    const onDisk = existing.filter((test) =>
      testMatchesScenario(test, row.scenarioId, row.title)
    );

    if (row.obsolete) {
      // Nothing to remove when no test carries the id.
      if (onDisk.length > 0) {
        scenarios.push({
          id: row.scenarioId,
          action: 'remove',
          automate: false,
          title: row.title,
          source: 'master-sheet (obsolete)',
        });
      }
      continue;
    }

    if (!row.automate) {
      if (onDisk.some((test) => !test.skipped)) {
        conflicts.push(
          `Id ${row.scenarioId} is marked manual in row ${row.rowNumber}, but a test for it already exists. Remove the test or mark the row for automation.`
        );
      }
      scenarios.push({
        id: row.scenarioId,
        action: 'manual',
        automate: false,
        title: row.title,
        source: 'master-sheet',
      });
      continue;
    }

    const done = implemented.some((test) =>
      testMatchesScenario(test, row.scenarioId, row.title)
    );
    scenarios.push({
      id: row.scenarioId,
      action: done ? 'keep' : 'add',
      automate: true,
      title: row.title,
      source: 'master-sheet',
    });
  }

  // Tests whose id the sheet no longer lists. Tests without an id cannot be
  // matched or removed by id, so they are left alone.
  const orphans = new Map<string, IndexedTest>();
  const identifiedOnDisk = new Set<string>();
  for (const test of existing) {
    const ids = idsOf(test);
    if (ids.length === 0) {
      continue;
    }
    identifiedOnDisk.add(ids[0]);
    if (!ids.some((id) => sheetIds.has(id)) && !orphans.has(ids[0])) {
      orphans.set(ids[0], test);
    }
  }

  if (orphans.size > 0) {
    const share = orphans.size / identifiedOnDisk.size;
    if (share > MAX_REMOVED_SHARE) {
      const sample = [...orphans.keys()].slice(0, 5).join(', ');
      conflicts.push(
        `${orphans.size} of ${identifiedOnDisk.size} tests on disk carry ids that the master sheet does not list (${sample}${orphans.size > 5 ? ', ...' : ''}). Removing that many is refused. Add the ids to the sheet, or mark the rows obsolete.`
      );
    } else {
      for (const [key, test] of orphans) {
        scenarios.push({
          id: test.scenarioIds.find((id) => idKey(id) === key) ?? key,
          action: 'remove',
          automate: false,
          title: test.title,
          source: `existing:${test.file}`,
        });
      }
    }
  }

  return { scenarios, conflicts };
}
