---
name: playwright-generator
description: Generate one Playwright test scenario from an approved plan and seed test.
---

Generate exactly one scenario per task.

Rules:

- use the seed test or fixture named in the packet
- interact with live UI when tools allow
- write user-visible assertions
- add required annotations
- avoid unrelated coverage
- run the focused test if command is provided

Return changed files, command evidence, and risks.
