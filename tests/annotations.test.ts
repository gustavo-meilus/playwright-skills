import { describe, expect, it } from 'vitest';
import { validatePlaywrightAnnotations } from '../scripts/copilot/annotation/validate-pw-annotations.js';

describe('Playwright annotation validator', () => {
  it('accepts tests with all required annotation fields', () => {
    const source = `
      test('checkout succeeds', {
        annotation: [
          { type: 'type', description: 'e2e' },
          { type: 'category', description: 'regression' },
          { type: 'pages', description: 'Checkout' },
          { type: 'components', description: 'Cart summary|Payment form' },
          { type: 'info', description: 'Validates guest checkout happy path.' },
          { type: 'coverage', description: 'guest checkout success' }
        ]
      }, async ({ page }) => {
        await page.getByRole('button', { name: 'Pay' }).click();
      });
    `;

    expect(validatePlaywrightAnnotations('checkout.spec.ts', source)).toEqual([]);
  });

  it('reports missing annotations and missing required fields', () => {
    const source = `
      test('missing metadata', async ({ page }) => {});
      test('partial metadata', {
        annotation: [
          { type: 'type', description: 'e2e' }
        ]
      }, async ({ page }) => {});
    `;

    const findings = validatePlaywrightAnnotations('checkout.spec.ts', source);

    expect(findings).toContainEqual({
      file: 'checkout.spec.ts',
      line: 2,
      testTitle: 'missing metadata',
      message: 'Missing annotation metadata.'
    });
    expect(findings).toContainEqual({
      file: 'checkout.spec.ts',
      line: 3,
      testTitle: 'partial metadata',
      message: 'Missing annotation fields: category, pages, components, info, coverage.'
    });
  });
});
