---
name: playwright-tdd
description: Use when implementing Playwright skill, guard, hook, validator, or test behavior with a red-green-refactor loop.
---

# Playwright TDD

Source adaptation: Copied from Matt Pocock skill `tdd` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Use When

- When adding a new skill validator, guard, or hook and you want a failing assertion to define the expected behavior before writing the implementation.
- When implementing a new Playwright test fixture, page-object helper, or annotation logic that must satisfy a documented spec.
- When refactoring an existing skill or agent and you need a safety net of focused tests to confirm behavior is preserved before and after the change.

## Playwright Adaptation

Write the smallest possible failing test first: a Vitest unit test for a validator or guard, a minimal Playwright fixture asserting a locator strategy, or a skill annotation assertion that describes the intended outcome. Run the focused command (`npx vitest run <file>` or `npx playwright test <file> --project=<project>`) to confirm the test is red for the right reason. Implement only the code needed to make that specific test pass — resist expanding scope during the green phase. Once green, refactor for clarity, naming alignment with `docs/agents/cornerstone-playwright.md` conventions, and removal of duplication. Finally, run broader verification (full validator suite or test suite) to confirm no regressions were introduced.
