---
name: playwright-issue-slicing
description: Use when breaking a Playwright PRD, spec, or plan into independently shippable implementation issues.
---

# Playwright Issue Slicing

Source adaptation: Copied from Matt Pocock skill `to-issues` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Use When

- When a completed Playwright PRD needs to be broken into discrete, independently mergeable implementation issues before work begins.
- When a large spec or workflow change spans multiple stages (planning, generation, healing, annotation, review, verification) and parallel tracks need clear boundaries.
- When estimating or prioritizing Playwright workflow improvements and each unit of work must carry its own acceptance criteria and validation command.

## Playwright Adaptation

Slice along vertical workflow value rather than technical layers. Each issue should deliver a complete, observable improvement to one workflow stage. Suggested slices follow the Cornerstone Playwright workflow: (1) Planning — changes to `playwright-plan-from-prd` skill or input schema; (2) Generation — changes to `playwright-generate-scenario` skill or test fixtures; (3) Healing — changes to `playwright-heal-failure` skill or locator strategies; (4) Annotations — changes to `annotate-pw-tests` or `update-pw-annotations` skills; (5) Review — changes to `playwright-spec-review` or `playwright-quality-review` skills; (6) Guards and hooks — changes to validator scripts or `.github/copilot-instructions.md` guard rules; (7) Docs — changes to `docs/agents/cornerstone-playwright.md` or skill descriptions; (8) Verification — changes to `playwright-verification-before-completion` skill or evidence gates. Every issue must specify: the files to create or modify (absolute or repo-relative paths), acceptance criteria written as testable assertions, and the exact validation command (`npx playwright test <file>` or `npm test -- <suite>`) that confirms the issue is complete.
