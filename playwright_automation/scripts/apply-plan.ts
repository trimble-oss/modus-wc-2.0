import fs from 'node:fs';
import path from 'node:path';
import { SPECS_DIR, componentDirFromTag, slugFromTag } from './lib/paths.js';
import { removeTestsById } from './lib/remove-tests.js';
import { SCENARIO_ANNOTATION } from './lib/spec-index.js';

const dryRun = !process.argv.includes('--write');

interface PlanRow {
  id: string;
  title: string;
}

function parsePlan(planPath: string): {
  status: string;
  removes: PlanRow[];
  adds: PlanRow[];
} {
  const text = fs.readFileSync(planPath, 'utf8');
  const statusMatch = /Status:\s*\*\*(READY|DRAFT|NEED CLARIFICATION)\*\*/.exec(
    text
  );
  const status = statusMatch?.[1] ?? 'DRAFT';

  const removes: PlanRow[] = [];
  const adds: PlanRow[] = [];

  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith('|') || line.startsWith('| ---') || line.startsWith('| id')) {
      continue;
    }
    const parts = line
      .split('|')
      .map((p) => p.trim())
      .filter(Boolean);
    if (parts.length < 5) {
      continue;
    }
    const [id, action, automate, , title] = parts;
    if (action === 'remove') {
      removes.push({ id, title });
    }
    if (action === 'add' && automate.toLowerCase() !== 'no') {
      adds.push({ id, title });
    }
  }

  return { status, removes, adds };
}

/** Removes matching tests from every spec in `dir`. Returns files that changed. */
function removeTests(dir: string, scenarioId: string): string[] {
  const changed: string[] = [];
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith('.spec.ts')) {
      continue;
    }
    const filePath = path.join(dir, file);
    const original = fs.readFileSync(filePath, 'utf8');
    const { text, removed } = removeTestsById(original, scenarioId);
    if (removed > 0) {
      changed.push(filePath);
      if (!dryRun) {
        fs.writeFileSync(filePath, text);
      }
    }
  }
  return changed;
}

function quote(text: string): string {
  return `'${text.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
}

/**
 * Adds a `test.fixme` stub. `fixme` shows up as skipped in reports and the
 * audit does not count it as implemented, so a stub cannot pass for coverage.
 * The scenario id goes in an annotation, which `agent:audit` reads.
 */
function stubFor(row: PlanRow): string {
  return `test.fixme(
    ${quote(row.title)},
    { annotation: { type: ${quote(SCENARIO_ANNOTATION)}, description: ${quote(row.id)} } },
    async () => {
      // Implement from the specs plan, then change test.fixme to test.
    }
  );`;
}

function addStub(dir: string, row: PlanRow): void {
  const stubFile = path.join(dir, 'plan-stubs.spec.ts');

  if (!fs.existsSync(stubFile)) {
    if (!dryRun) {
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(
        stubFile,
        `import { test } from '../../../fixtures/test.js';\n\ntest.describe('Plan stubs', () => {\n  ${stubFor(row)}\n});\n`
      );
    }
    return;
  }

  const current = fs.readFileSync(stubFile, 'utf8');
  if (current.includes(quote(row.id))) {
    return;
  }
  if (!dryRun) {
    // Insert before the closing `});` of the describe so the new stub
    // stays inside it.
    const close = current.lastIndexOf('});');
    const next =
      close === -1
        ? `${current}\n${stubFor(row)}\n`
        : `${current.slice(0, close)}  ${stubFor(row)}\n${current.slice(close)}`;
    fs.writeFileSync(stubFile, next);
  }
}

const tag = process.argv.find((a) => a.startsWith('modus-wc-'));
if (!tag) {
  console.error(
    'Usage: tsx scripts/apply-plan.ts modus-wc-switch [--write]'
  );
  process.exit(2);
}

const planPath = path.join(SPECS_DIR, `${slugFromTag(tag)}.md`);
if (!fs.existsSync(planPath)) {
  console.error(`Missing ${planPath}`);
  process.exit(2);
}

const plan = parsePlan(planPath);
if (plan.status !== 'READY') {
  console.error(
    `Plan status is ${plan.status}. Set Status: **READY** before apply.`
  );
  process.exit(2);
}

const dir = componentDirFromTag(tag);
const removedFiles: string[] = [];
if (fs.existsSync(dir)) {
  for (const row of plan.removes) {
    removedFiles.push(...removeTests(dir, row.id));
  }
} else if (plan.removes.length > 0) {
  console.log(`No test dir for ${tag}; nothing to remove.`);
}

if (plan.adds.length > 0 && !fs.existsSync(dir)) {
  console.log(`No test dir for ${tag}; creating it for stubs.`);
}
for (const row of plan.adds) {
  addStub(dir, row);
}

console.log(
  dryRun
    ? 'Dry run (pass --write to change files)'
    : 'Applied plan changes'
);
console.log(`Remove rows: ${plan.removes.length}`);
console.log(`Stub adds: ${plan.adds.length}`);
if (removedFiles.length > 0) {
  console.log(`Files with removed tests:\n${[...new Set(removedFiles)].join('\n')}`);
}
