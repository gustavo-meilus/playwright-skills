---
name: playwright-systematic-debugging
description: Use when a Playwright test, skill validator, hook, guard, or generated workflow fails unexpectedly.
---

# Playwright Systematic Debugging

Source adaptation: Copied from Matt Pocock skill `diagnose and Superpowers systematic-debugging` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Use When

- When a generated Playwright test fails in CI and the trace or error message alone is insufficient to identify the root cause.
- When a skill validator, hook, or guard reports an unexpected error during skill authoring or pipeline execution.
- When a previously passing spec-review, quality-review, or verification step suddenly regresses after a workflow or locator change.

## Playwright Adaptation

Start by reproducing the failure with the narrowest possible command — run only the single failing test file or validator script rather than the full suite. Minimize the case by isolating the failing locator, annotation, fixture, or hook invocation. Inspect Playwright traces (via `npx playwright show-trace`) or validator output to gather concrete evidence before forming any hypothesis. Propose and test one hypothesis at a time: instrument the code with targeted logging or a focused `page.pause()` rather than changing behavior immediately. Once the root cause is confirmed, fix it at the source — not the symptom — then add or update a regression test, validator assertion, or guard condition to prevent recurrence.
