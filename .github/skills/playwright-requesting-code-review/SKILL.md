---
name: playwright-requesting-code-review
description: Use before declaring Playwright implementation complete or ready to merge.
---

# Playwright Requesting Code Review

Source adaptation: Copied from Superpowers skill `requesting-code-review` and adapted for the Cornerstone Playwright Copilot ecosystem.

## Required Behavior

- Provide reviewers with a list of every changed file, the spec it implements (`docs/superpowers/specs/`), and the exact commands run with their output.
- Ask reviewers explicitly to check spec compliance, Playwright best practices, annotation correctness, and evidence completeness.
- Do not declare the work complete or merge until review feedback is addressed and evidence is refreshed.

## Playwright Workflow

Before requesting review, run `npm test`, `npm run typecheck`, `npm run validate:skills`, `npm run validate:hooks`, `npm run guards`, and `npm run annotations:validate`, and record results in `references/evidence-template.md`. In the review request, list changed files under `.github/skills/`, `.github/agents/`, `docs/superpowers/`, and test directories. Ask reviewers to verify alignment with the approved spec, adherence to Cornerstone Playwright Copilot conventions, correctness of annotations and guards, and completeness of evidence. Address all blocking feedback before marking ready to merge.
