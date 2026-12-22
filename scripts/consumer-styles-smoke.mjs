/* eslint-env node */
/**
 * Phase 4: smoke packaged modus-wc-styles.css (same bytes as src/styles/output.css).
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const distStyles = join(root, 'dist/modus-wc-styles.css');
const outputCss = join(root, 'src/styles/output.css');

let failed = false;

function fail(msg) {
  console.error(`FAIL: ${msg}`);
  failed = true;
}

if (!existsSync(distStyles)) {
  fail('dist/modus-wc-styles.css missing — run npm run build:ci');
  process.exit(1);
}

const distText = readFileSync(distStyles, 'utf8');

// Tailwind v4 prefix(moduswc) → HTML class `moduswc:flex`; minified CSS uses `.moduswc\:flex`.
const hasModuswcUtilities =
  distText.includes('moduswc\\:') || distText.includes('moduswc:');
if (!hasModuswcUtilities) {
  fail(
    'dist/modus-wc-styles.css does not contain moduswc-prefixed utilities (.moduswc\\:…)'
  );
}

if (existsSync(outputCss)) {
  const outText = readFileSync(outputCss, 'utf8');
  if (distText !== outText) {
    fail(
      'dist/modus-wc-styles.css is not a byte copy of src/styles/output.css (stencil copy step)'
    );
  }
}

if (!failed) {
  console.log(
    'PASS: consumer modus-wc-styles.css smoke (%s bytes).',
    statSync(distStyles).size
  );
  process.exit(0);
}

process.exit(1);
