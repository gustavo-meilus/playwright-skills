---
name: playwright-prd
description: Use when converting a Playwright testing, skill, agent, or workflow idea into an implementation-ready PRD.
---

# Playwright PRD

Source adaptation: Copied from Matt Pocock skill `to-prd` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Use When

- When a vague idea for a new Playwright skill, agent, or workflow stage needs to be formalized before implementation begins.
- When a stakeholder request for new test coverage or a new annotation type must be translated into acceptance criteria and validation commands before work is assigned.
- When scoping a change to an existing skill or hook that touches multiple workflow stages and non-goals must be explicit to prevent scope creep.

## Playwright Adaptation

Structure the PRD with the following sections. User problem: describe the gap in the current generation, healing, annotation, review, or verification workflow that this change addresses. Target workflows: name the specific skill files under `.github/skills` or agent files under `.github/agents` that will be created or modified. Constraints: list requirements drawn from official Playwright documentation, Copilot skill conventions in `.github/copilot-instructions.md`, and existing patterns in `docs/agents/cornerstone-playwright.md`. Acceptance criteria: write testable statements that map to specific Playwright locator behaviors, annotation formats, or validator assertions. Risks: identify edge cases in test generation, locator fragility, or annotation conflicts. Non-goals: explicitly exclude scope that is out of bounds for this iteration. Validation commands: provide the exact `npx playwright test` or `npm test` commands that confirm the PRD's acceptance criteria are met.
