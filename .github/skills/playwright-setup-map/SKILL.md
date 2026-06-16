---
name: playwright-setup-map
description: Map target Playwright setup: config, projects, fixtures, seed tests, auth, reports, and commands.
---

# Playwright Setup Map

Use before generation or healing.

Inspect:

- `playwright.config.*`
- `package.json` scripts
- `tests/fixtures.*`
- `tests/seed.spec.*`
- auth and storage-state files
- existing reports and traces

Return a compact setup map with recommended focused test command.
