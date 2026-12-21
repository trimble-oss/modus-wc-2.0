/* eslint-env node */
/* global document, window, getComputedStyle */
/**
 * Phase 4 follow-up: Connect themes + DaisyUI 5 on upgraded components.
 * Prereq: `npm run build:ci` and static server on repo `dist/` (e.g. `npx serve dist -p 6010`).
 * Usage: MODUS_DIST_URL=http://localhost:6010 npm run check:connect-theme
 * (Serve `dist/` extensionless URLs; see docs/PHASE4-TOOLING.md.)
 */
import { copyFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './puppeteer-launch.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const distDir = join(root, 'dist');
const BASE = process.env.MODUS_DIST_URL ?? 'http://localhost:6010';

const runnerSrc = join(__dirname, 'connect-smoke-runner.html');
const runnerDist = join(distDir, 'connect-smoke-runner.html');

if (!existsSync(join(distDir, 'modus-wc-styles.css'))) {
  console.error('Missing dist/modus-wc-styles.css — run npm run build:ci');
  process.exit(1);
}

copyFileSync(runnerSrc, runnerDist);

function runnerUrl(fixture) {
  // `serve` (and similar) 301-strips `?query` when redirecting `*.html` → extensionless paths.
  return `${BASE}/connect-smoke-runner?fixture=${encodeURIComponent(fixture)}`;
}

const cases = [
  {
    name: 'Connect-light: secondary filled (white label)',
    url: runnerUrl('button-filled'),
    async assert(page) {
      await page.waitForFunction(() => window.__modusReady === true, {
        timeout: 60000,
      });
      const color = await page.evaluate(() => {
        const el =
          document.querySelector('modus-wc-button .modus-wc-btn') ??
          document
            .querySelector('modus-wc-button')
            ?.shadowRoot?.querySelector('.modus-wc-btn');
        return el ? getComputedStyle(el).color : '';
      });
      if (color !== 'rgb(255, 255, 255)') {
        throw new Error(`expected rgb(255, 255, 255), got ${color}`);
      }
    },
  },
  {
    name: 'Connect-light: secondary outlined (yellow + moduswc)',
    url: runnerUrl('button-outlined'),
    async assert(page) {
      await page.waitForFunction(() => window.__modusReady === true, {
        timeout: 60000,
      });
      const info = await page.evaluate(() => {
        const el =
          document.querySelector('modus-wc-button .modus-wc-btn') ??
          document
            .querySelector('modus-wc-button')
            ?.shadowRoot?.querySelector('.modus-wc-btn');
        if (!el) {
          return null;
        }
        return {
          color: getComputedStyle(el).color,
          hasOutline: el.classList.contains('modus-wc-btn-outline'),
          hasModuswc: el.className.includes('moduswc:btn'),
        };
      });
      if (!info?.hasOutline || !info?.hasModuswc) {
        throw new Error('missing outline or moduswc:btn class');
      }
      // connect-light secondary outline uses --modus-wc-color-yellow (see modus-wc-button.scss).
      const expectedInk = await page.evaluate(() =>
        getComputedStyle(document.documentElement)
          .getPropertyValue('--modus-wc-color-yellow')
          .trim()
      );
      const toRgb = (cssColor) =>
        cssColor.startsWith('#')
          ? `rgb(${[
              parseInt(cssColor.slice(1, 3), 16),
              parseInt(cssColor.slice(3, 5), 16),
              parseInt(cssColor.slice(5, 7), 16),
            ].join(', ')})`
          : cssColor;
      const want = toRgb(expectedInk || '#fbad26');
      if (info.color !== want) {
        throw new Error(`expected outline ink ${want}, got ${info.color}`);
      }
    },
  },
  {
    name: 'Connect-light: toast success (main #1732)',
    url: runnerUrl('toast'),
    async assert(page) {
      await page.waitForFunction(() => window.__modusReady === true, {
        timeout: 60000,
      });
      const bg = await page.evaluate(() => {
        const el =
          document.querySelector('modus-wc-alert .modus-wc-alert') ??
          document.querySelector('modus-wc-alert');
        return el ? getComputedStyle(el).backgroundColor : '';
      });
      if (bg !== 'rgb(94, 147, 49)') {
        throw new Error(`expected rgb(94, 147, 49), got ${bg}`);
      }
    },
  },
  {
    name: 'Connect-light: radio dual class',
    url: runnerUrl('radio'),
    async assert(page) {
      await page.waitForFunction(() => window.__modusReady === true, {
        timeout: 60000,
      });
      const ok = await page.evaluate(() => {
        const el =
          document.querySelector('modus-wc-radio input.modus-wc-radio') ??
          document
            .querySelector('modus-wc-radio')
            ?.shadowRoot?.querySelector('input.modus-wc-radio');
        return (
          el?.className.includes('moduswc:radio') &&
          el?.className.includes('modus-wc-radio')
        );
      });
      if (!ok) {
        throw new Error('radio missing moduswc:radio dual class');
      }
    },
  },
  {
    name: 'Connect-light: date input dual class',
    url: runnerUrl('date'),
    async assert(page) {
      await page.waitForFunction(() => window.__modusReady === true, {
        timeout: 60000,
      });
      const ok = await page.evaluate(() => {
        const el =
          document.querySelector('modus-wc-date input.modus-wc-date-input') ??
          document
            .querySelector('modus-wc-date')
            ?.shadowRoot?.querySelector('input.modus-wc-date-input');
        return (
          el?.className.includes('moduswc:input') &&
          el?.className.includes('modus-wc-input')
        );
      });
      if (!ok) {
        throw new Error('date input missing moduswc:input dual class');
      }
    },
  },
];

const browser = await launchBrowser();
let failed = 0;

for (const c of cases) {
  const page = await browser.newPage();
  try {
    await page.goto(c.url, { waitUntil: 'networkidle0', timeout: 60000 });
    await c.assert(page);
    console.log(`PASS: ${c.name}`);
  } catch (err) {
    failed += 1;
    console.error(`FAIL: ${c.name} — ${err.message}`);
  } finally {
    await page.close();
  }
}

await browser.close();
process.exit(failed ? 1 : 0);
