import { describe, expect, it } from 'vitest';
import { scanForFixmeOnlyHealing } from '../scripts/copilot/guards/detect-fixme-only-healing.js';
import { scanForUnsafeWaits } from '../scripts/copilot/guards/detect-networkidle-sleeps.js';

describe('Playwright guard scanners', () => {
  it('reports waitForTimeout and networkidle use with line numbers', () => {
    const result = scanForUnsafeWaits('sample.spec.ts', [
      "await page.goto('/orders', { waitUntil: 'networkidle' });",
      'await page.waitForTimeout(1000);'
    ].join('\n'));

    expect(result).toEqual([
      { file: 'sample.spec.ts', line: 1, rule: 'networkidle', message: "Avoid waitUntil: 'networkidle'; assert user-visible readiness instead." },
      { file: 'sample.spec.ts', line: 2, rule: 'waitForTimeout', message: 'Avoid page.waitForTimeout; use locators and auto-retrying assertions.' }
    ]);
  });

  it('reports test.skip and test.fixme as unsafe healing shortcuts', () => {
    const result = scanForFixmeOnlyHealing('broken.spec.ts', [
      "test.skip('checkout works', async ({ page }) => {});",
      "test.fixme('profile saves', async ({ page }) => {});"
    ].join('\n'));

    expect(result.map((finding) => finding.rule)).toEqual(['test.skip', 'test.fixme']);
  });
});
