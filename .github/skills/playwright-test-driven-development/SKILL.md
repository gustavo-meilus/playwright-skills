---
name: playwright-test-driven-development
description: Use when implementing Playwright repo behavior that can be protected by tests, guards, validators, or fixtures.
---

# Playwright Test-Driven Development

Source adaptation: Copied from Superpowers skill `test-driven-development` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Required Behavior

- Write a focused failing test, guard, annotation check, validator assertion, or Playwright test fixture before writing any implementation code.
- Implement the minimum code needed to make the focused check pass without breaking existing checks.
- Refactor only after the focused check and all relevant broad checks (`npm test`, `npm run guards`, `npm run validate:skills`) are green.

## Playwright Workflow

Red phase: add a Vitest unit test, a guard rule, an annotation validator assertion, or a Playwright fixture that fails for the intended reason and only that reason. Green phase: write the smallest implementation change in the target skill file, agent file, hook, or guard that makes the focused check pass. Run `npm run validate:skills` and `npm run validate:hooks` to confirm no regressions. Refactor phase: clean up naming, structure, and duplication, then rerun `npm test`, `npm run guards`, and `npm run annotations:validate` to confirm the full suite stays green before committing.
