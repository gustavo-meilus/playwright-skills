---
name: annotate-pw-tests
description: Add required structured annotation metadata to generated or existing Playwright tests.
---

# Annotate Playwright Tests

Required fields:

- type
- category
- pages
- components
- info
- coverage

Infer only from test body, fixture params, locators, navigation, and assertions. Do not infer from title or comments alone.

After editing, run:

```bash
npm run annotations:validate
```
