/* eslint-env node */
/**
 * Phase 4: unlayered Daisy ul/li vs consumer list utilities (modus-events-and-overrides).
 * Usage: node scripts/list-cascade-check.mjs
 * Requires: dist/modus-wc-styles.css (npm run build:ci).
 */
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const stylesPath = join(root, 'dist/modus-wc-styles.css');

if (!existsSync(stylesPath)) {
  console.error(
    'Missing dist/modus-wc-styles.css — run npm run build:ci first.'
  );
  process.exit(1);
}

const modusCss = readFileSync(stylesPath, 'utf8');

const html = `<!DOCTYPE html>
<html data-theme="modus-modern-light" class="light">
<head>
<meta charset="utf-8">
<style id="modus-styles">${modusCss.replace(/<\/style/gi, '<\\/style')}</style>
<style>
  .app-checklist-rows {
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  .app-checklist-rows > li {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .app-checklist-rows > li::marker {
    content: none;
  }
</style>
</head>
<body>
  <ul class="moduswc:list-none app-checklist-rows" id="rows">
    <li class="moduswc:flex" id="row"><span id="icon">icon</span><span id="label">Label</span></li>
  </ul>
</body>
</html>`;

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'networkidle0' });

/* eslint-disable no-undef -- Puppeteer: runs in the browser */
const result = await page.evaluate(() => {
  const li = document.getElementById('row');
  const cs = getComputedStyle(li);
  return {
    display: cs.display,
    listStyleType: cs.listStyleType,
    flexDirection: cs.flexDirection,
  };
});
/* eslint-enable no-undef */

await browser.close();

const pass =
  result.display === 'flex' &&
  (result.listStyleType === 'none' || result.listStyleType === '') &&
  result.flexDirection === 'row';

console.log('List row computed styles:', result);

if (pass) {
  console.log(
    'PASS: scoped unlayered rows beat Daisy ul/li defaults (flex row, no disc).'
  );
  process.exit(0);
}

console.error(
  'FAIL: Daisy ul/li base rules may still override consumer list utilities without scoped CSS.'
);
process.exit(1);
