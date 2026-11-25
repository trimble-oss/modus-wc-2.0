/* eslint-env node */
/**
 * Dev-only: re-run embed scripts when Tailwind output or component SCSS changes.
 * Used by wireit `embed:watch` alongside `tailwind:watch` for `npm start`.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, watch } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

let pending = false;
let running = false;

function runEmbed() {
  if (running) {
    pending = true;
    return;
  }
  running = true;
  try {
    execFileSync('node', [join(root, 'scripts/embed-css.js')], {
      cwd: root,
      stdio: 'inherit',
    });
    execFileSync('node', [join(root, 'scripts/generate-variables-css.js')], {
      cwd: root,
      stdio: 'inherit',
    });
    execFileSync('node', [join(root, 'scripts/embed-component-css.js')], {
      cwd: root,
      stdio: 'inherit',
    });
  } catch {
    process.exitCode = 1;
  } finally {
    running = false;
    if (pending) {
      pending = false;
      runEmbed();
    }
  }
}

const outputPath = join(root, 'src/styles/output.css');

function watchOutput() {
  watch(outputPath, () => runEmbed());
}

if (existsSync(outputPath)) {
  runEmbed();
  watchOutput();
} else {
  const interval = setInterval(() => {
    if (!existsSync(outputPath)) {
      return;
    }
    clearInterval(interval);
    runEmbed();
    watchOutput();
  }, 300);
}

const scssRoot = join(root, 'src/components');
watch(scssRoot, { recursive: true }, (_event, filename) => {
  if (filename?.endsWith('.scss')) {
    runEmbed();
  }
});

process.stdin.resume();
