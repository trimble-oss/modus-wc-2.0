/* eslint-env node */
import { spawnSync } from 'node:child_process';

function run(cmd, args) {
  const result = spawnSync(cmd, args, { stdio: 'inherit', shell: false });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

run('npx', ['puppeteer', 'browsers', 'install', 'chrome']);
run(process.execPath, ['scripts/migrate-modus-utilities.mjs', '--self-test']);
run(process.execPath, ['scripts/consumer-styles-smoke.mjs']);
run(process.execPath, ['scripts/shadow-injection-dedup.mjs']);
run(process.execPath, ['scripts/list-cascade-check.mjs']);
run(process.execPath, ['scripts/shadow-property-check.mjs']);
run(process.execPath, ['scripts/run-connect-theme-smoke-ci.mjs']);
