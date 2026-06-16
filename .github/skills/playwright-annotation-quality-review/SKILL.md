---
name: playwright-annotation-quality-review
description: Use after generating, healing, or updating Playwright tests to review test annotations for traceability and usefulness.
---

# Playwright Annotation Quality Review

## Use When

- A generated Playwright test has new or changed annotations.
- A healed Playwright test changed assertions, locators, data setup, or scenario intent.
- `annotate-pw-tests`, `update-pw-annotations`, or `analyse-pw-coverage` was used.

## Review Checklist

- Every scenario-level annotation names the user behavior under test.
- Every healing annotation explains the root cause and the behavior-preserving fix.
- Coverage annotations connect assertions to PRD or spec requirements.
- No annotation claims coverage that the test does not assert.
- No annotation hides a weakened assertion, `test.skip`, `test.fixme`, `waitForTimeout`, or `networkidle`.

## Commands

Run annotation validation before completing review:

```powershell
npm run annotations:validate
```

If annotations were changed in fixtures or generated tests, also run:

```powershell
npm run guards
```

## Output

Report:

- files reviewed
- annotation gaps
- misleading or stale annotations
- commands run
- pass/fail verdict
