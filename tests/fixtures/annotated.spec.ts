import { test } from '@playwright/test';

test('sample annotated flow', {
  annotation: [
    { type: 'type', description: 'e2e' },
    { type: 'category', description: 'regression' },
    { type: 'pages', description: 'Sample' },
    { type: 'components', description: 'Sample form' },
    { type: 'info', description: 'Documents expected annotation shape.' },
    { type: 'coverage', description: 'sample flow metadata validation' }
  ]
}, async ({ page }) => {
  await page.getByRole('button', { name: 'Continue' }).click();
});
