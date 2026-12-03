import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { splitMissingTests } from './component-graph.js';
import { parseLinkedIssueNumber, unscopedPaths } from './git-context.js';
import {
  parseCsvRecords,
  sheetRowsForTag,
  type SheetRow,
} from './master-sheet.js';
import { planFromSheet } from './plan.js';
import { removeTestsById } from './remove-tests.js';
import type { IndexedTest } from './spec-index.js';

function row(
  partial: Partial<SheetRow> & Pick<SheetRow, 'scenarioId' | 'title'>
): SheetRow {
  return {
    rowNumber: partial.rowNumber ?? 2,
    component: partial.component ?? 'modus-wc-button',
    scenarioId: partial.scenarioId,
    title: partial.title,
    automate: partial.automate ?? true,
    obsolete: partial.obsolete ?? false,
    raw: partial.raw ?? {},
  };
}

function indexed(
  partial: Partial<IndexedTest> & Pick<IndexedTest, 'title'>
): IndexedTest {
  return {
    file: partial.file ?? 'props.spec.ts',
    title: partial.title,
    tags: partial.tags ?? [],
    scenarioIds: partial.scenarioIds ?? [],
    skipped: partial.skipped ?? false,
  };
}

describe('removeTestsById', () => {
  const source = `
    test.describe('logo', () => {
      test('one', { annotation: { type: 'tc', description: 'LOGO-1' } }, async () => {});
      test('ten', { annotation: { type: 'tc', description: 'LOGO-10' } }, async () => {});
    });
  `;

  it('removes the matching id and leaves the longer id', () => {
    const { text, removed } = removeTestsById(source, 'LOGO-1');
    assert.equal(removed, 1);
    assert.match(text, /LOGO-10/);
    assert.doesNotMatch(text, /description: 'LOGO-1'/);
    assert.match(text, /test\.describe/);
  });

  it('removes an empty describe without dropping a brace', () => {
    const only = `
      test.describe('logo', () => {
        test('one', { annotation: { type: 'tc', description: 'LOGO-1' } }, async () => {});
      });
    `;
    const { text } = removeTestsById(only, 'LOGO-1');
    const open = text.match(/\{/g)?.length ?? 0;
    const close = text.match(/\}/g)?.length ?? 0;
    assert.equal(open, close);
    assert.doesNotMatch(text, /test\(/);
    assert.doesNotMatch(text, /test\.describe/);
  });
});

describe('planFromSheet', () => {
  it('emits remove when an obsolete row still has a test', () => {
    const { scenarios, conflicts } = planFromSheet(
      [row({ scenarioId: 'B-1', title: 'old', obsolete: true })],
      [indexed({ title: 'old', scenarioIds: ['B-1'] })]
    );
    assert.deepEqual(conflicts, []);
    assert.equal(scenarios[0]?.action, 'remove');
  });

  it('asks for clarification when one id has two titles', () => {
    const { scenarios, conflicts } = planFromSheet(
      [
        row({ scenarioId: 'B-1', title: 'one', rowNumber: 2 }),
        row({ scenarioId: 'B-1', title: 'two', rowNumber: 3 }),
      ],
      []
    );
    assert.equal(conflicts.length, 1);
    assert.equal(scenarios[0]?.action, 'manual');
  });
});

describe('parseLinkedIssueNumber', () => {
  it('reads a closing keyword and skips the pull request number', () => {
    assert.equal(parseLinkedIssueNumber('Fixes #12', '8'), 12);
    assert.equal(parseLinkedIssueNumber('see #12 and Fixes #8', '8'), null);
    assert.equal(parseLinkedIssueNumber('Fixes #8 and Resolves #12', '8'), 12);
  });
});

describe('sheetRowsForTag', () => {
  it('does not return a longer component name', () => {
    const rows = [
      row({ component: 'modus-wc-button', scenarioId: 'a', title: 'a' }),
      row({
        component: 'modus-wc-button-group',
        scenarioId: 'b',
        title: 'b',
      }),
    ];
    assert.deepEqual(
      sheetRowsForTag(rows, 'modus-wc-button').map((entry) => entry.scenarioId),
      ['a']
    );
  });
});

describe('parseCsvRecords', () => {
  it('keeps a line break inside a quoted cell', () => {
    const records = parseCsvRecords(
      'component,id,title\nmodus-wc-button,B-1,"line one\nline two"\n'
    );
    assert.equal(records.length, 2);
    assert.equal(records[1][2], 'line one\nline two');
  });
});

describe('unscopedPaths', () => {
  it('flags a file that is not a component and not an ignored doc', () => {
    assert.deepEqual(
      unscopedPaths([
        'src/components/modus-wc-logo/modus-wc-logo.tsx',
        'eslint.config.js',
        'README.md',
        'playwright_automation/tests/components/logo/props.spec.ts',
      ]),
      ['eslint.config.js']
    );
  });
});

describe('splitMissingTests', () => {
  it('blocks a changed component and warns a graph-only tag', () => {
    const split = splitMissingTests(
      ['src/components/modus-wc-badge/modus-wc-badge.tsx'],
      ['modus-wc-badge', 'modus-wc-button']
    );
    assert.deepEqual(split.blocking, ['modus-wc-badge']);
    assert.deepEqual(split.warning, ['modus-wc-button']);
  });
});
