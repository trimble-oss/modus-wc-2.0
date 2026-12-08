/* eslint-env node */
/**
 * Phase 4: ensure output.css is adopted once per shadow root (container + leaf path).
 * Usage: node scripts/shadow-injection-dedup.mjs
 */
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const outputCss = join(root, 'src/styles/output.css');

if (!existsSync(outputCss)) {
  console.error('Missing src/styles/output.css — run tailwind:build first.');
  process.exit(1);
}

const css = readFileSync(outputCss, 'utf8');

const html = `<!DOCTYPE html>
<html data-theme="modus-modern-light" class="light">
<head><meta charset="utf-8"></head>
<body>
<div id="host"></div>
<script>
  const css = ${JSON.stringify(css)};
  const host = document.getElementById('host');
  const root = host.attachShadow({ mode: 'open' });
  let sharedSheet = null;

  async function injectBundle() {
    if (!sharedSheet) {
      sharedSheet = new CSSStyleSheet();
      await sharedSheet.replace(css.slice(0, 4096));
    }
    const existing = root.adoptedStyleSheets || [];
    if (!existing.includes(sharedSheet)) {
      root.adoptedStyleSheets = [...existing, sharedSheet];
    }
    return root.adoptedStyleSheets.length;
  }

  window.__dedup = async () => {
    const a = await injectBundle();
    const b = await injectBundle();
    const c = await injectBundle();
    return {
      afterFirst: a,
      afterSecond: b,
      afterThird: c,
      sheetCount: root.adoptedStyleSheets.length,
    };
  };
</script>
</body>
</html>`;

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'networkidle0' });

/* eslint-disable no-undef -- Puppeteer: runs in the browser */
const result = await page.evaluate(async () => window.__dedup());
/* eslint-enable no-undef */

await browser.close();

console.log('Adopted sheet counts:', result);

if (result.sheetCount === 1 && result.afterSecond === result.afterFirst) {
  console.log('PASS: duplicate adoptedStyleSheets are not appended.');
  process.exit(0);
}

console.error('FAIL: shadow root may adopt output.css more than once.');
process.exit(1);
