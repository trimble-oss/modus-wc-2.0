/**
 * Writes one line per failed functional Playwright test from a JUnit report.
 * Performance specs are omitted. The heal workflow uses the file to decide
 * whether a pull-request failure has tests that can be updated.
 */
import { readFileSync, writeFileSync } from 'node:fs';

export function failedLines(xml) {
  const lines = [];
  const cases = xml.match(/<testcase\b[\s\S]*?(?:\/>|<\/testcase>)/g) ?? [];
  for (const block of cases) {
    if (!/<failure\b/.test(block) && !/<error\b/.test(block)) {
      continue;
    }
    const file = attr(block, 'file');
    const classname = attr(block, 'classname');
    const name = attr(block, 'name');
    const blob = [classname, name, file].filter(Boolean).join(' ');
    if (blob.includes('performance.spec')) {
      continue;
    }
    const message = attr(block, 'message')?.split('\n')[0]?.slice(0, 300) ?? '';
    lines.push(`${file || classname || 'unknown'} :: ${name} :: ${message}`);
  }
  return lines;
}

function attr(block, name) {
  const match = block.match(new RegExp(`\\b${name}="([^"]*)"`));
  return match ? decode(match[1]) : '';
}

function decode(value) {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

if (process.argv[1]?.endsWith('list-failed-tests.mjs')) {
  const [xmlPath, outputPath] = process.argv.slice(2);
  const lines = failedLines(readFileSync(xmlPath, 'utf8'));
  writeFileSync(outputPath, lines.length ? `${lines.join('\n')}\n` : '');
}
