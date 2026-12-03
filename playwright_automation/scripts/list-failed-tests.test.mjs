import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { failedLines } from './list-failed-tests.mjs';

describe('failedLines', () => {
  it('keeps a functional failure and drops a pass and a performance failure', () => {
    const xml = `
      <testsuites>
        <testcase name="should stay" classname="logo props" file="tests/components/logo/props.spec.ts"/>
        <testcase name="should update" classname="logo props" file="tests/components/logo/props.spec.ts">
          <failure message="Expected visible">stack</failure>
        </testcase>
        <testcase name="should ignore" classname="logo performance" file="tests/components/logo/performance.spec.ts">
          <failure message="slow"/>
        </testcase>
      </testsuites>`;
    assert.deepEqual(failedLines(xml), [
      'tests/components/logo/props.spec.ts :: should update :: Expected visible',
    ]);
  });
});
