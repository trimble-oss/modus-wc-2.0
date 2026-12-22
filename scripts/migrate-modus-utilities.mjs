/* eslint-env node */
/**
 * Phase 5: consumer utility migration (dry-run by default).
 *
 * Rewrites modus-wc-* Tailwind/Daisy utilities → moduswc:* and applies §4.4 Daisy remaps.
 * Does NOT rewrite tag names or SCSS hook classes (modus-wc-btn, modus-wc-btn-filled).
 *
 * Usage: see docs/MIGRATION-2.0.md (`migrate:utilities` npm scripts).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import globPkg from 'glob';

const globSync = globPkg.sync.bind(globPkg);

const DAISY_REMAPS = new Map([
  ['modus-wc-card-bordered', 'moduswc:card-border'],
  ['modus-wc-card-compact', 'moduswc:card-sm'],
  ['modus-wc-tabs-bordered', 'moduswc:tabs-border'],
  ['modus-wc-tabs-lifted', 'moduswc:tabs-lift'],
  ['modus-wc-tabs-boxed', 'moduswc:tabs-box'],
  ['modus-wc-input-bordered', 'moduswc:input'],
  ['modus-wc-select-bordered', 'moduswc:select'],
  ['modus-wc-textarea-bordered', 'moduswc:textarea'],
]);

/** Exact tokens that must not become moduswc: utilities (SCSS hooks). */
const HOOK_TOKENS = new Set([
  'modus-wc-btn',
  'modus-wc-btn-filled',
  'modus-wc-btn-outline',
  'modus-wc-btn-borderless',
  'modus-wc-btn-disabled',
  'modus-wc-btn-active',
]);

const SELF_TEST_INPUT = `
<modus-wc-button class="modus-wc-flex">Save</modus-wc-button>
<div class="modus-wc-w-full modus-wc-card-bordered"></div>
modus-wc-button .modus-wc-btn.modus-wc-btn-filled { color: red; }
`;

const SELF_TEST_EXPECT = `
<modus-wc-button class="moduswc:flex">Save</modus-wc-button>
<div class="moduswc:w-full moduswc:card-border"></div>
modus-wc-button .modus-wc-btn.modus-wc-btn-filled { color: red; }
`;

function protectFragments(text) {
  const saved = [];
  let index = 0;
  const save = (value) => {
    const key = `__MODUS_MIGRATE_${index}__`;
    index += 1;
    saved.push([key, value]);
    return key;
  };

  let out = text.replace(/<\/?modus-wc-[a-z0-9-]+/gi, save);
  out = out.replace(
    /(^|[\s,{])(modus-wc-[a-z0-9-]+)(?=\s+[.#[{])/gm,
    (_, lead, tag) => `${lead}${save(tag)}`
  );
  return { out, saved };
}

function restoreFragments(text, saved) {
  let out = text;
  for (const [key, value] of saved) {
    out = out.replaceAll(key, value);
  }
  return out;
}

function migrateText(text) {
  const { out: protectedText, saved } = protectFragments(text);
  let out = protectedText;
  for (const [from, to] of DAISY_REMAPS) {
    out = out.replaceAll(from, to);
  }
  out = out.replace(/\bmodus-wc-([a-z][a-z0-9-]*)\b/g, (match, rest) => {
    if (HOOK_TOKENS.has(match)) {
      return match;
    }
    return `moduswc:${rest}`;
  });
  return restoreFragments(out, saved);
}

function parseArgs(argv) {
  const opts = { write: false, selfTest: false, paths: [] };
  for (let i = 2; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--write') {
      opts.write = true;
    } else if (arg === '--self-test') {
      opts.selfTest = true;
    } else if (arg === '--paths') {
      opts.paths.push(argv[++i]);
    }
  }
  return opts;
}

function runSelfTest() {
  const got = migrateText(SELF_TEST_INPUT);
  if (got !== SELF_TEST_EXPECT) {
    console.error('SELF-TEST FAIL\n--- expected ---\n', SELF_TEST_EXPECT);
    console.error('--- got ---\n', got);
    process.exit(1);
  }
  console.log(
    'PASS: migrate-modus-utilities self-test (tags and modus-wc-btn hooks preserved).'
  );
}

const opts = parseArgs(process.argv);

if (opts.selfTest) {
  runSelfTest();
  process.exit(0);
}

if (opts.paths.length === 0) {
  console.error('Provide --paths "glob" or --self-test');
  process.exit(1);
}

runSelfTest();

const files = opts.paths.flatMap((pattern) =>
  globSync(pattern, {
    nodir: true,
    ignore: ['**/node_modules/**', '**/dist/**'],
  })
);

let changed = 0;
for (const file of files) {
  const before = readFileSync(file, 'utf8');
  const after = migrateText(before);
  if (after === before) {
    continue;
  }
  changed += 1;
  if (opts.write) {
    writeFileSync(file, after);
    console.log(`wrote ${file}`);
  } else {
    console.log(`would update ${file}`);
  }
}

console.log(
  opts.write
    ? `Done. ${changed} file(s) updated.`
    : `Dry-run complete. ${changed} file(s) would change. Re-run with --write to apply.`
);
