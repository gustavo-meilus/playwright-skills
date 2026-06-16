---
name: playwright-plan-from-prd
description: Convert PRDs, manual QA notes, and feature notes into Playwright test plans and scenario packets.
---

# Playwright Plan From PRD

Use this skill when the input is a PRD, manual QA checklist, feature note, bug bash note, or broad request for Playwright coverage.

Inputs:

- source PRD, manual QA notes, or feature notes
- seed test, setup map, fixture map, or existing test examples
- target application route or user journey
- known auth, data, and environment constraints

Rules:

- require seed test or setup-map context before generating scenario packets
- produce a plan using `references/plan-template.md`
- slice broad coverage into focused scenario packets
- keep each scenario packet to one user-visible behavior
- mark app-vs-spec uncertainty explicitly
- route approved scenario packets to `playwright-generate-scenario`
- do not write Playwright test code directly from an unapproved broad PRD

Output:

- save plans under `docs/specs/*.plan.md` when writing to disk
- include scenario packet titles, intent, setup, steps, assertions, target file, and focused run command
