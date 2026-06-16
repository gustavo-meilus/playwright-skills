---
name: playwright-test-architecture-review
description: Use when reviewing or improving the architecture of Playwright test suites, skills, agents, hooks, or validation scripts.
---

# Playwright Test Architecture Review

Source adaptation: Copied from Matt Pocock skill `improve-codebase-architecture` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Use When

- When the boundary between two skills or agents in `.github/skills` or `.github/agents` has become unclear and responsibilities are bleeding across files.
- When duplicated workflow rules appear in multiple skills (e.g., locator conventions repeated in both generation and healing skills) and a shared reference or canonical doc would reduce drift.
- When adding a new workflow stage (such as a new annotation type or a new verification gate) and you need to assess how it fits without breaking existing generation, healing, or review flows.

## Playwright Adaptation

Review the domain language used across `.github/skills`, `.github/agents`, and `docs/agents/cornerstone-playwright.md` to identify terminology mismatches or overlapping responsibilities. Assess coupling between workflow stages: planning, generation, healing, annotation, spec review, quality review, and verification should each have a clear owner and evidence gate. Flag duplicated workflow rules — such as the same locator preference stated in multiple skills — and propose a single source of truth. Prefer architectural changes that make each stage easier to reason about independently: clear input/output contracts, explicit acceptance criteria, and validation commands that a future agent or session can run without additional context. Document any proposed change with the files affected, the responsibility shift, and the verification command that confirms the new boundary holds.
