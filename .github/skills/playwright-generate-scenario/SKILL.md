---
name: playwright-generate-scenario
description: Generate exactly one Playwright scenario from an approved spec or plan.
---

# Playwright Generate Scenario

Inputs:

- scenario title
- spec or plan excerpt
- seed test or fixture
- target file
- focused run command

Rules:

- generate one scenario only
- use user-facing locators
- assert visible user behavior
- add required annotations
- avoid unrelated coverage
- run focused test when possible

After generation, invoke annotation validation, spec review, quality review, and evidence report.

Template:

- Use `references/scenario-packet-template.md` when receiving or producing scenario packets.
